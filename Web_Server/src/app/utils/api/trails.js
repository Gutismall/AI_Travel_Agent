import apiClient from '../axiosClient';

const ICON_MAP = { bike: 'directions_bike', walking: 'hiking' };

function formatTrail(doc) {
    const firstWaypoint = doc.trailData?.waypoints?.[0] ?? null;
    const firstLeg = doc.trailData?.legs?.[0] ?? null;

    return {
        id: doc._id || doc.id,
        name: doc.name,
        date: doc.createdAt
            ? new Date(doc.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
            : '',
        duration: doc.duration,
        trailType: doc.trailType,
        icon: ICON_MAP[doc.trailType] ?? 'hiking',
        distance: doc.trailData?.totalDistance ?? firstLeg?.distance ?? '—',
        location: firstWaypoint ? `${firstWaypoint.city}, ${firstWaypoint.country}` : '',
        description: doc.trailData?.description ?? '',
        imageUrl: doc.trailData?.imageUrl ?? null,
        trailData: doc.trailData ?? null,
    };
}

/**
 * @param {{ trailType, country, city, duration }} params
 * @returns {Promise<object>}
 */
export const generateTrail = async ({ trailType, country, city, duration }) => {
    try {
        const res = await apiClient.post('/api/ai/create-routes', { trailType, country, city, duration });
        return res.data;
    } catch (err) {
        throw new Error(err.response?.data?.message || 'Failed to generate trail');
    }
};

/**
 * @param {number} page
 * @returns {Promise<{ trails: object[], totalPages: number, hasMore: boolean }>}
 */
export const getTrails = async (page) => {
    try {
        const res = await apiClient.get(`/api/data/trails?page=${page}&limit=10`);
        return {
            trails: res.data.trails.map(formatTrail),
            totalPages: res.data.totalPages,
            hasMore: res.data.hasMore,
        };
    } catch (err) {
        throw new Error(err.response?.data?.message || 'Failed to fetch trails');
    }
};

/**
 * @param {{ name, duration, trailType, trailData }} params
 * @returns {Promise<object>}
 */
export const saveTrail = async ({ name, duration, trailType, trailData }) => {
    try {
        const res = await apiClient.post('/api/data/trails', { name, duration, trailType, trailData });
        return res.data;
    } catch (err) {
        throw new Error(err.response?.data?.message || 'Failed to save trail');
    }
};
