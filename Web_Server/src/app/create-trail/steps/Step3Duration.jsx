'use client';

import { memo } from 'react';

const DURATION_OPTIONS = [
    {
        value: '1',
        label: '1 Day',
        icon: 'wb_sunny',
        description: 'A focused single-day adventure. Perfect for a weekend getaway.',
    },
    {
        value: '2',
        label: '2 Days',
        icon: 'nights_stay',
        description: 'Explore further with an overnight stay along the route.',
    },
    {
        value: '3',
        label: '3 Days',
        icon: 'landscape',
        description: 'A full multi-day expedition for the serious explorer.',
    },
];

function Step3Duration({ trailData, updateTrailData }) {
    return (
        <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-slate-custom dark:text-white mb-3">How long is your trip?</h1>
                <p className="text-slate-muted dark:text-gray-400 mb-10 max-w-md mx-auto">Select a duration to help us plan the perfect trail for your schedule.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                {DURATION_OPTIONS.map(({ value, label, icon, description }) => (
                    <label
                        key={value}
                        className={`relative flex flex-col p-5 border-2 rounded-xl cursor-pointer transition-all group ${trailData.duration === value
                                ? 'border-primary bg-primary/5'
                                : 'border-slate-200 dark:border-slate-800 hover:border-primary/50'
                            }`}
                    >
                        <input
                            className="absolute opacity-0"
                            name="duration"
                            type="radio"
                            value={value}
                            checked={trailData.duration === value}
                            onChange={(e) => updateTrailData('duration', e.target.value)}
                        />
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg group-hover:bg-primary/10 transition-colors">
                                <span className="material-symbols-outlined text-primary">{icon}</span>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${trailData.duration === value
                                    ? 'border-primary bg-primary'
                                    : 'border-slate-200 dark:border-slate-700'
                                }`}>
                                {trailData.duration === value && (
                                    <span className="material-symbols-outlined text-[12px] text-white">check</span>
                                )}
                            </div>
                        </div>
                        <h3 className="font-bold text-slate-custom dark:text-white">{label}</h3>
                        <p className="text-sm text-slate-muted dark:text-gray-400">{description}</p>
                    </label>
                ))}
            </div>
        </div>
    );
}

export default memo(Step3Duration);
