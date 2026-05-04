'use client';

import { memo } from 'react';

function Step1Type({ trailData, updateTrailData }) {
    return (
        <>
            <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-custom dark:text-white mb-2">What type of trail?</h2>
                <p className="text-slate-500 dark:text-slate-400">Select the main activity for this new trail</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                {/* Cycling Card */}
                <div
                    className={`relative group cursor-pointer`}
                    onClick={() => updateTrailData('trailType', 'bike')}
                >
                    <div className={`flex flex-col items-center justify-center p-8 rounded-xl border-2 transition-all duration-200 ${trailData.trailType === 'bike'
                            ? 'border-primary bg-primary/5 dark:bg-primary/10'
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                        }`}>
                        <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${trailData.trailType === 'bike'
                                ? 'bg-primary/10 dark:bg-primary/20'
                                : 'bg-slate-100 dark:bg-slate-700'
                            }`}>
                            <span className={`material-symbols-outlined text-4xl ${trailData.trailType === 'bike' ? 'text-primary' : 'text-slate-500 dark:text-slate-400'
                                }`}>directions_bike</span>
                        </div>
                        <span className="text-lg font-bold text-slate-custom dark:text-white">Cycling</span>
                        {trailData.trailType === 'bike' && (
                            <div className="absolute top-4 right-4 text-primary">
                                <span className="material-symbols-outlined text-2xl">check_circle</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Hiking Card */}
                <div
                    className={`relative group cursor-pointer`}
                    onClick={() => updateTrailData('trailType', 'walking')}
                >
                    <div className={`flex flex-col items-center justify-center p-8 rounded-xl border-2 transition-all duration-200 ${trailData.trailType === 'walking'
                            ? 'border-primary bg-primary/5 dark:bg-primary/10'
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                        }`}>
                        <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${trailData.trailType === 'walking'
                                ? 'bg-primary/10 dark:bg-primary/20'
                                : 'bg-slate-100 dark:bg-slate-700'
                            }`}>
                            <span className={`material-symbols-outlined text-4xl ${trailData.trailType === 'walking' ? 'text-primary' : 'text-slate-500 dark:text-slate-400'
                                }`}>directions_walk</span>
                        </div>
                        <span className="text-lg font-bold text-slate-custom dark:text-white">Hiking</span>
                        {trailData.trailType === 'walking' && (
                            <div className="absolute top-4 right-4 text-primary">
                                <span className="material-symbols-outlined text-2xl">check_circle</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

export default memo(Step1Type);
