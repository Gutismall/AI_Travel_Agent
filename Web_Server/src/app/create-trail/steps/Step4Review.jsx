'use client';

import { memo } from 'react';
import StatCard from '../../../components/dashboard/StatCard';
import DayRouteCard from './DayRouteCard';

function Step4Review({ trailData, generatedTrail }) {
    const { legs, totalDistance, description, routeExplanation, imageUrl } = generatedTrail;

    return (
        <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-slate-custom dark:text-white mb-3">Your Trail is Ready!</h1>
                <p className="text-slate-custom/60 dark:text-white/60">
                    Review the AI-generated route before saving it to your collection.
                </p>
            </div>

            <div className="bg-white dark:bg-slate-800/10 border border-primary/10 rounded-xl shadow-sm overflow-hidden mb-8">
                {/* Hero image */}
                <div className="h-52 w-full relative overflow-hidden bg-primary/5">
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={`${trailData.city} scenic view`}
                            className="w-full h-full object-cover opacity-90"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/20">
                            <span className="material-symbols-outlined text-primary text-6xl opacity-40">terrain</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-6 text-white">
                        <p className="text-sm font-medium opacity-80">
                            {trailData.trailType === 'bike' ? 'Cycling' : 'Hiking'} Trail
                        </p>
                        <h3 className="text-xl font-bold">
                            {trailData.city || 'Unknown Location'} Adventure
                        </h3>
                    </div>
                </div>

                <div className="p-6 md:p-8 space-y-6">
                    {/* Stats cards — 3 equal columns, text truncated to prevent overflow */}
                    <div className="grid grid-cols-3 gap-4">
                        <StatCard
                            icon="distance"
                            value={totalDistance || '—'}
                            label="Total Distance"
                            iconBgColor="bg-blue-50"
                            iconTextColor="text-blue-600"
                        />
                        <StatCard
                            icon="schedule"
                            value={`${trailData.duration} ${trailData.duration === '1' ? 'Day' : 'Days'}`}
                            label="Duration"
                            iconBgColor="bg-green-50"
                            iconTextColor="text-green-600"
                        />
                        <StatCard
                            icon={trailData.trailType === 'bike' ? 'directions_bike' : 'hiking'}
                            value={trailData.trailType === 'bike' ? 'Cycling' : 'Hiking'}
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
                            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-custom/50 dark:text-white/50 mb-2">About this trail</h4>
                            <p className="text-slate-custom dark:text-white/80 text-sm leading-relaxed">{description}</p>
                        </div>
                    )}
                </div>
            </div>

            <p className="text-center mt-2 text-sm text-slate-custom/40 dark:text-white/40">
                By clicking &quot;Create Trail&quot;, you agree to our Community Guidelines.
            </p>
        </div>
    );
}

export default memo(Step4Review);
