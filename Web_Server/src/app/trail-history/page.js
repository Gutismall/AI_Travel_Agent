'use client';

import { useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../../components/Navbar';
import UserActionButton from '../../components/dashboard/UserActionButton';
import HistoryCard from '../../components/history/HistoryCard';
import TrailDetailModal from '../../components/history/TrailDetailModal';
import Pagination from '../../components/common/Pagination';
import Footer from '../../components/Footer';
import PageLoader from '../../components/common/PageLoader';
import { useTrailHistory } from './useTrailHistory';

const navItems = [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Trails', href: '/create-trail' },
    { label: 'History', href: '/trail-history' },
];

export default function TrailHistoryPage() {
    const { trails, loading, error, page, totalPages, retry, handlePageChange } = useTrailHistory();

    const [selectedTrail, setSelectedTrail] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = useCallback((trail) => {
        setSelectedTrail(trail);
        setIsModalOpen(true);
    }, []);

    const handleCloseModal = useCallback(() => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedTrail(null), 300);
    }, []);

    const { user, loading: authLoading } = useAuth();

    if (authLoading) return <PageLoader />;

    if (loading) return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-5xl animate-spin">refresh</span>
        </div>
    );

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen font-display text-slate-dark dark:text-white flex flex-col">
            <Navbar navItems={navItems} rightContent={<UserActionButton user={user} />} />

            <main className="max-w-3xl mx-auto px-6 py-10 flex-grow w-full">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-dark dark:text-white">Your Activity</h2>
                        <p className="text-slate-muted mt-1">Review your recent adventures and trail stats.</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-border-light dark:border-slate-700 rounded-lg text-sm font-medium text-slate-dark dark:text-white hover:bg-slate-50 transition-colors shadow-sm">
                        <span className="material-symbols-outlined text-lg">filter_list</span>
                        Filter
                    </button>
                </div>

                <div className="flex flex-col gap-4">
                    {error ? (
                        <div className="flex flex-col items-center gap-3 py-12 text-center">
                            <span className="material-symbols-outlined text-red-400 text-4xl">cloud_off</span>
                            <p className="text-red-500 dark:text-red-400 font-medium">{error}</p>
                            <button
                                onClick={retry}
                                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                            >
                                <span className="material-symbols-outlined text-base">refresh</span>
                                Retry
                            </button>
                        </div>
                    ) : (
                        trails.map((trail) => (
                            <HistoryCard key={trail.id} trail={trail} onClick={handleOpenModal} />
                        ))
                    )}

                    <Pagination
                        currentPage={page}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                </div>
            </main>

            <Footer />

            <TrailDetailModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                trail={selectedTrail}
            />
        </div>
    );
}
