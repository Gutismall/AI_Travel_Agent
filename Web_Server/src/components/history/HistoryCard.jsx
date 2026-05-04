import React from 'react';

// Pure function with no dependency on props/state — defined once at module level,
// never recreated on re-renders
function getIconStyles(icon) {
    switch (icon) {
        case 'forest': return 'bg-emerald-50 text-emerald-600';
        case 'map': return 'bg-amber-50 text-amber-600';
        case 'water': return 'bg-sky-50 text-sky-600';
        case 'landscape': return 'bg-rose-50 text-rose-600';
        case 'hiking':
        default: return 'bg-primary/10 text-primary';
    }
}

const HistoryCard = ({ trail, onClick }) => {
    const iconStyles = getIconStyles(trail.icon);
    const imageUrl = trail.imageUrl || trail.image || null;

    return (
        <div
            onClick={() => onClick && onClick(trail)}
            className="group bg-white dark:bg-slate-800 border border-border-light dark:border-slate-700 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer flex items-center justify-between gap-4"
        >
            <div className="flex items-center gap-4 flex-1 min-w-0">
                {/* Icon (fallback when no image) */}
                {!imageUrl && (
                    <div className={`${iconStyles} p-3 rounded-lg hidden sm:flex flex-shrink-0`}>
                        <span className="material-symbols-outlined">{trail.icon || 'hiking'}</span>
                    </div>
                )}
                {/* Image thumbnail */}
                {imageUrl && (
                    <div className="hidden sm:block w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                            src={imageUrl}
                            alt={trail.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}
                <div className="min-w-0">
                    <h3 className="text-base font-bold text-slate-dark dark:text-white group-hover:text-primary transition-colors truncate">
                        {trail.name}
                    </h3>
                    <p className="text-sm text-slate-muted">{trail.date}</p>
                </div>
            </div>
            <div className="flex items-center gap-6 sm:gap-10 flex-shrink-0">
                <div className="flex flex-col items-end sm:items-start">
                    <span className="text-sm font-bold text-slate-dark dark:text-white">{trail.distance}</span>
                    <span className="text-[11px] uppercase tracking-wider text-slate-muted font-medium">Distance</span>
                </div>
                <div className="flex flex-col items-end sm:items-start">
                    <span className="text-sm font-bold text-slate-dark dark:text-white">{trail.duration}</span>
                    <span className="text-[11px] uppercase tracking-wider text-slate-muted font-medium">Duration</span>
                </div>
                <span className="material-symbols-outlined text-slate-muted group-hover:text-primary transition-colors">chevron_right</span>
            </div>
        </div>
    );
};

export default HistoryCard;
