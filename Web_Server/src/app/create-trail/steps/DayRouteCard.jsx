'use client';

import { memo } from 'react';
import dynamic from 'next/dynamic';

const TrailMap = dynamic(() => import('../../../components/TrailMap'), { ssr: false });

function DayRouteCard({ dayNumber, startPoint, endPoint, routeGeometry, snappedStart, snappedEnd, distance, directions }) {
    return (
        <div className="border border-primary/10 rounded-xl overflow-hidden">
            {/* Day header */}
            <div className="flex items-center justify-between px-5 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-primary/10">
                <h4 className="font-bold text-slate-custom dark:text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-lg">
                        {dayNumber === 1 ? 'wb_sunny' : dayNumber === 2 ? 'nights_stay' : 'landscape'}
                    </span>
                    Day {dayNumber}
                </h4>
                {distance && (
                    <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {distance}
                    </span>
                )}
            </div>

            {/* Map */}
            {startPoint && endPoint && (
                <TrailMap
                    startPoint={startPoint}
                    endPoint={endPoint}
                    routeGeometry={routeGeometry}
                    snappedStart={snappedStart}
                    snappedEnd={snappedEnd}
                    height="280px"
                />
            )}

            {/* Start / End chips */}
            {startPoint && endPoint && (
                <div className="flex flex-col sm:flex-row gap-3 p-4">
                    <div className="flex items-center gap-2 flex-1 min-w-0 p-3 rounded-lg bg-slate-50 dark:bg-primary/5 border border-primary/5">
                        <span className="inline-block w-3 h-3 rounded-full bg-green-500 flex-shrink-0" />
                        <div className="min-w-0">
                            <p className="text-[11px] uppercase tracking-wider text-slate-custom/50 dark:text-white/50 font-medium">Start</p>
                            <p className="text-sm font-semibold text-slate-custom dark:text-white truncate">{startPoint.name}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 flex-1 min-w-0 p-3 rounded-lg bg-slate-50 dark:bg-primary/5 border border-primary/5">
                        <span className="inline-block w-3 h-3 rounded-full bg-red-500 flex-shrink-0" />
                        <div className="min-w-0">
                            <p className="text-[11px] uppercase tracking-wider text-slate-custom/50 dark:text-white/50 font-medium">End</p>
                            <p className="text-sm font-semibold text-slate-custom dark:text-white truncate">{endPoint.name}</p>
                        </div>
                    </div>
                </div>
            )}
            {/* Per-leg directions */}
            {directions && (
                <div className="px-4 pb-4">
                    <div className="flex gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                        <span className="material-symbols-outlined text-blue-500 text-lg flex-shrink-0 mt-0.5">turn_right</span>
                        <p className="text-sm text-blue-800 dark:text-blue-300 leading-relaxed">{directions}</p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default memo(DayRouteCard);
