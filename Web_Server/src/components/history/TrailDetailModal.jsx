import React from 'react';
import StatCard from '../dashboard/StatCard';
import DayRouteCard from '../../app/create-trail/steps/DayRouteCard';

const TrailDetailModal = ({ isOpen, onClose, trail }) => {
    if (!trail) return null;

    const { trailData, name, trailType, duration, location, imageUrl, date } = trail;
    const legs = trailData?.legs ?? [];
    const totalDistance = trailData?.totalDistance ?? '—';
    const routeExplanation = trailData?.routeExplanation ?? null;
    const description = trailData?.description ?? null;

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 transition-all duration-300 ${isOpen ? 'bg-black/60 backdrop-blur-sm opacity-100 visible' : 'bg-black/0 backdrop-blur-none opacity-0 invisible'}`}
            onClick={onClose}
        >
            <div
                className={`relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] transition-all duration-300 ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'}`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex-shrink-0">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{name}</h3>
                        {date && <p className="text-sm text-slate-400 mt-0.5">{date}</p>}
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors text-gray-500"
                    >
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                {/* Scrollable content */}
                <div className="overflow-y-auto flex-1">
                    {/* Hero image */}
                    <div className="h-48 w-full relative overflow-hidden bg-primary/5 flex-shrink-0">
                        {imageUrl ? (
                            <img
                                src={imageUrl}
                                alt={`${location} scenic view`}
                                className="w-full h-full object-cover opacity-90"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/20">
                                <span className="material-symbols-outlined text-primary text-6xl opacity-40">terrain</span>
                            </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        {location && (
                            <div className="absolute bottom-4 left-6 text-white">
                                <p className="text-sm font-medium opacity-80">
                                    {trailType === 'bike' ? 'Cycling' : 'Hiking'} Trail
                                </p>
                                <h4 className="text-lg font-bold">{location}</h4>
                            </div>
                        )}
                    </div>

                    <div className="p-6 space-y-6">
                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4">
                            <StatCard
                                icon="distance"
                                value={totalDistance}
                                label="Total Distance"
                                iconBgColor="bg-blue-50"
                                iconTextColor="text-blue-600"
                            />
                            <StatCard
                                icon="schedule"
                                value={`${duration} ${duration === '1' ? 'Day' : 'Days'}`}
                                label="Duration"
                                iconBgColor="bg-green-50"
                                iconTextColor="text-green-600"
                            />
                            <StatCard
                                icon={trailType === 'bike' ? 'directions_bike' : 'hiking'}
                                value={trailType === 'bike' ? 'Cycling' : 'Hiking'}
                                label="Activity"
                                iconBgColor="bg-purple-50"
                                iconTextColor="text-purple-600"
                            />
                        </div>

                        {/* Per-day route cards */}
                        <div className="space-y-6">
                            {legs.map((leg, i) => (
                                <DayRouteCard
                                    key={i}
                                    dayNumber={i + 1}
                                    startPoint={leg.startPoint}
                                    endPoint={leg.endPoint}
                                    routeGeometry={leg.routeGeometry}
                                    snappedStart={leg.snappedStart}
                                    snappedEnd={leg.snappedEnd}
                                    distance={leg.distance}
                                    description={leg.description}
                                    directions={leg.directions}
                                />
                            ))}
                        </div>

                        {/* Route explanation */}
                        {routeExplanation && (
                            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 flex gap-3">
                                <span className="material-symbols-outlined text-blue-500 text-xl flex-shrink-0 mt-0.5">info</span>
                                <p className="text-sm text-blue-800 dark:text-blue-300 leading-relaxed">{routeExplanation}</p>
                            </div>
                        )}

                        {/* Description */}
                        {description && (
                            <div className="pt-4 border-t border-primary/10">
                                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-white/50 mb-2">About this trail</h4>
                                <p className="text-slate-700 dark:text-white/80 text-sm leading-relaxed">{description}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrailDetailModal;
