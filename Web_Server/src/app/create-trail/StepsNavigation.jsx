import { memo } from 'react';

const StepsNavigation = memo(({ steps, currentStep }) => {
    // Calculate progress percentage for the bar
    const progressPercentage = ((currentStep - 1) / (steps.length - 1)) * 100;

    return (
        <div className="mb-12">
            <div className="flex items-center justify-between relative mb-4">
                {/* Connecting Lines */}
                <div className="absolute top-5 left-0 right-0 h-0.5 -translate-y-1/2 z-0 mx-4">
                    <div className="absolute top-0 left-0 w-full h-full bg-slate-200 dark:bg-slate-800"></div>
                    <div
                        className="absolute top-0 left-0 h-full bg-primary transition-all duration-300 ease-in-out"
                        style={{ width: `${progressPercentage}%` }}
                    ></div>
                </div>

                {steps.map((step) => (
                    <div key={step.number} className="relative z-10 flex flex-col items-center gap-2">
                        <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${currentStep > step.number
                                ? 'bg-primary text-white shadow-sm' // Completed
                                : currentStep === step.number
                                    ? 'bg-primary text-white shadow-lg shadow-primary/30 ring-4 ring-white dark:ring-slate-900' // Active
                                    : 'bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-400' // Pending
                                }`}
                        >
                            {currentStep > step.number ? (
                                <span className="material-symbols-outlined text-xl">check</span>
                            ) : (
                                step.number
                            )}
                        </div>
                        <span className={`text-xs font-semibold uppercase tracking-wider ${currentStep === step.number ? 'text-primary' : 'text-slate-500 dark:text-slate-400'
                            }`}>
                            {step.label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
});

export default StepsNavigation;
