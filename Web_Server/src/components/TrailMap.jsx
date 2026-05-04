'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix Leaflet default icon bug (webpack/next.js strips _getIconUrl)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const greenIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const redIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const solidStyle = { color: '#3b82f6', weight: 4, opacity: 0.85 };
const offRoadStyle = { color: '#3b82f6', weight: 3, dashArray: '10 8', opacity: 0.7 };

function FitBounds({ positions }) {
    const map = useMap();
    useEffect(() => {
        if (positions && positions.length > 1) {
            const bounds = L.latLngBounds(positions);
            map.fitBounds(bounds, { padding: [30, 30] });
        }
    }, [map, positions]);
    return null;
}

// Props: { startPoint, endPoint, routeGeometry, snappedStart, snappedEnd, height }
export default function TrailMap({
    startPoint,
    endPoint,
    routeGeometry,
    snappedStart,
    snappedEnd,
    height = '400px'
}) {
    if (!startPoint || !endPoint) return null;

    const startPos = [startPoint.lat, startPoint.lng];
    const endPos = [endPoint.lat, endPoint.lng];
    const mainPositions = routeGeometry ?? [startPos, endPos];
    // Include original markers in bounds so off-road tails are never clipped
    const allPositions = [startPos, ...mainPositions, endPos];

    const center = [
        (startPoint.lat + endPoint.lat) / 2,
        (startPoint.lng + endPoint.lng) / 2
    ];

    return (
        <div style={{ height, width: '100%' }}>
            <MapContainer
                center={center}
                zoom={13}
                style={{ height: '100%', width: '100%', borderRadius: '8px' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <FitBounds positions={allPositions} />

                {/* Start marker (green) */}
                <Marker position={startPos} icon={greenIcon}>
                    <Popup>{startPoint.name || 'Start'}</Popup>
                </Marker>

                {/* End marker (red) */}
                <Marker position={endPos} icon={redIcon}>
                    <Popup>{endPoint.name || 'End'}</Popup>
                </Marker>

                {/* Dashed off-road tail: startPoint → snappedStart */}
                {routeGeometry && snappedStart && (
                    <Polyline positions={[startPos, snappedStart]} pathOptions={offRoadStyle} />
                )}

                {/* Main route: solid if OSRM succeeded, dashed fallback if not */}
                <Polyline
                    positions={mainPositions}
                    pathOptions={routeGeometry ? solidStyle : offRoadStyle}
                />

                {/* Dashed off-road tail: snappedEnd → endPoint */}
                {routeGeometry && snappedEnd && (
                    <Polyline positions={[snappedEnd, endPos]} pathOptions={offRoadStyle} />
                )}
            </MapContainer>
        </div>
    );
}
