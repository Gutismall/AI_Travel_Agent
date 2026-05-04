import logger from '../logger.js';
import { callLLM } from '../utils/llm.js';

// Distance per leg (per day), in km
export const distanceGuide = {
    "walking": [5, 10],
    "bike": [30, 70],
};


async function geocodeLocation(name, city, country) {
    // Try to find the exact place first
    let query = `${name}, ${city}, ${country}`;
    let url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`;

    try {
        let res = await fetch(url, { headers: { 'User-Agent': 'AfekaHikingTrailApp' } });
        let data = await res.json();

        if (data && data.length > 0) {
            return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
        }

        // Fallback: If the exact place fails, just get the city center to avoid breaking the app completely
        query = `${city}, ${country}`;
        url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`;
        res = await fetch(url, { headers: { 'User-Agent': 'AfekaHikingTrailApp' } });
        data = await res.json();

        if (data && data.length > 0) {
            return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
        }
    } catch (err) {
        logger.error('Geocoding error', { error: err.message });
    }
    return null;
}

export async function generateTrailDetails({ trailType, country, city, duration }) {
    const [min, max] = distanceGuide[trailType]
    const numDays = parseInt(duration);
    // Total waypoints = start + one endpoint per day
    const numWaypoints = numDays + 1;

    let prompt = ""

    if (trailType === "bike") {
        prompt = `You are a cycling route planner. Plan a ${numDays}-day cycling trip starting near ${city}, ${country}.

        Each day is a route between two different cities or towns.
        Each leg (city-to-city) MUST be between ${min} and ${max} km by road.
        Total waypoints needed: ${numWaypoints} (one city per day boundary).

        Return a JSON object with exactly these fields:
        {
            "waypoints": [{"name": "<waypoint name>", "city": "<city name>", "country": "<country name>"}],
            "description": "<2-3 sentences describing the overall multi-day cycling trip>",
            "legs": [
                {
                    "directions": "<1-2 sentences with specific navigation hints for this leg, e.g. main roads or landmarks to follow>"
                }
            ]
        }

        Requirements:
        - waypoints array must have exactly ${numWaypoints} entries.
        - legs array must have exactly ${numDays} entries (one per day). legs[0] = Day 1 (waypoints[0] → waypoints[1]), legs[1] = Day 2 (waypoints[1] → waypoints[2]), etc.
        - Consecutive cities must be ${min}–${max} km apart by road — choose real neighbouring cities.
        - Do not calculate the distance, just find waypoints that are in the range of ${min}–${max} km apart from each other.`
    }
    else {
        prompt = `You are a hiking trail planner. Plan a ${numDays}-day hiking experience based in ${city}, ${country}.

        The structure is a STAR pattern — all routes share the same starting point (waypoints[0]).
        Each day is an independent out-and-back style route: from the start to a different destination.

        waypoints layout:
        - waypoints[0]: the shared starting point (e.g. a central trailhead, park entrance, or city landmark)
        - waypoints[1]: destination for Day 1  (start → waypoints[1])
        - waypoints[2]: destination for Day 2  (start → waypoints[2])
        - ... and so on for each day

        Total waypoints needed: ${numWaypoints} (1 shared start + ${numDays} unique daily destinations).

        Return a JSON object with exactly these fields:
        {
            "waypoints": [{"name": "<waypoint name>", "city": "<city name>", "country": "<country name>"}],
            "description": "<2-3 sentences describing the overall multi-day hiking experience>",
            "legs": [
                {
                    "directions": "<1-2 sentences with specific navigation hints for this leg, e.g. trails or landmarks to follow>"
                }
            ]
        }

        Requirements:
        - waypoints array must have exactly ${numWaypoints} entries.
        - legs array must have exactly ${numDays} entries. legs[i] describes Day i+1: waypoints[0] → waypoints[i+1].
        - Each daily destination (waypoints[1], waypoints[2], ...) must be between ${min} and ${max} km from the shared starting point (waypoints[0]) on foot. Do NOT exceed ${max} km.
        - All daily destinations must be different locations — no repeats.
        - All waypoints must be real named locations (parks, landmarks, viewpoints, trailheads) within or near ${city}.`;
    }

    const result = await callLLM(prompt);

    logger.debug('LLM Result', { result });

    if (!Array.isArray(result.waypoints) || result.waypoints.length !== numWaypoints) {
        throw new Error(`LLM returned ${result.waypoints?.length} waypoints, expected ${numWaypoints}`);
    }

    // Geocode all waypoints concurrently
    const coords = await Promise.all(
        result.waypoints.map(wp => geocodeLocation(wp.name, wp.city || city, country))
    );

    if (coords.some(c => !c)) {
        throw new Error('Geocoding failed for one or more waypoints');
    }

    result.waypoints = result.waypoints.map((wp, i) => ({
        ...wp,
        lat: coords[i].lat,
        lng: coords[i].lng,
    }));

    return result;
}

// Fetch OSRM route for a single leg (two waypoints).
async function fetchOSRMRouteLeg(start, end, trailType) {
    const osrmProfile = trailType === 'bike' ? 'cycling' : 'foot';
    const coords = `${start.lng},${start.lat};${end.lng},${end.lat}`;
    const osrmUrl = `http://router.project-osrm.org/route/v1/${osrmProfile}/${coords}?overview=full&geometries=geojson`;

    try {
        const osrmRes = await fetch(osrmUrl);
        const osrmData = await osrmRes.json();

        if (osrmData.code === 'Ok' && osrmData.routes?.length > 0) {
            const routeGeometry = osrmData.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng]);
            const distance = (osrmData.routes[0].distance / 1000).toFixed(1) + ' km';
            const snapped = osrmData.waypoints.map(wp => [wp.location[1], wp.location[0]]);

            logger.debug('OSRM leg result', { from: start.name, to: end.name, distance });

            return {
                routeGeometry,
                snappedStart: snapped[0],
                snappedEnd: snapped[1],
                distance
            };
        }
    } catch (osrmError) {
        logger.error('OSRM routing error', { error: osrmError.message });
    }

    return { routeGeometry: null, snappedStart: null, snappedEnd: null, distance: null };
}

// Fetch one OSRM leg per day in parallel and attach startPoint/endPoint.
// Bike: chained  (wp[0]→wp[1], wp[1]→wp[2], ...)
// Walking: star  (wp[0]→wp[1], wp[0]→wp[2], ...) — same start every day
export async function fetchAllLegs(waypoints, trailType) {
    const isWalking = trailType !== 'bike';
    const start = waypoints[0];

    const legs = await Promise.all(
        waypoints.slice(1).map((endWp, i) => {
            const startWp = isWalking ? start : waypoints[i];
            return fetchOSRMRouteLeg(startWp, endWp, trailType);
        })
    );

    return legs.map((leg, i) => ({
        ...leg,
        startPoint: isWalking ? start : waypoints[i],
        endPoint: waypoints[i + 1],
    }));
}

export async function fetchCityImage(city) {
    try {
        const wikiRes = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(city)}`
        );
        const wikiData = await wikiRes.json();
        return wikiData.thumbnail?.source ?? null;
    } catch (wikiError) {
        logger.error('Wikipedia photo error', { error: wikiError.message });
        return null;
    }
}
