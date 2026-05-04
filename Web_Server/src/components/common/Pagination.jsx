import React from 'react';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    // Create an array of page numbers to render
    // For simplicity right now, showing all pages 1 to totalPages.
    // In the future for very large datasets, we might want to truncate (e.g., 1 ... 4 5 6 ... 10)
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className="mt-10 pt-6 border-t border-border-light dark:border-slate-800 flex justify-center w-full">
            <nav aria-label="Pagination" className="flex items-center gap-1 sm:gap-2">
                {/* Previous Button */}
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="flex items-center justify-center h-10 w-10 text-slate-muted hover:text-slate-dark dark:hover:text-white rounded-lg border border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="material-symbols-outlined text-lg">chevron_left</span>
                </button>

                {/* Page Numbers */}
                {pages.map((page) => (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        className={`flex items-center justify-center h-10 w-10 text-sm rounded-lg transition-colors font-medium border ${currentPage === page
                                ? 'bg-primary text-white border-primary shadow-sm shadow-primary/20'
                                : 'border-border-light dark:border-slate-700 text-slate-muted hover:text-slate-dark dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                            }`}
                    >
                        {page}
                    </button>
                ))}

                {/* Next Button */}
                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="flex items-center justify-center h-10 w-10 text-slate-muted hover:text-slate-dark dark:hover:text-white rounded-lg border border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="material-symbols-outlined text-lg">chevron_right</span>
                </button>
            </nav>
        </div>
    );
}
