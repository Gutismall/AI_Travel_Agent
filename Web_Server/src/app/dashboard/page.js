'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CardsSection from '../../components/dashboard/CardsSection';
import UserActionButton from '../../components/dashboard/UserActionButton';
import { useAuth } from '../context/AuthContext';
import PageLoader from '../../components/common/PageLoader';

export default function DashboardPage() {
    const navItems = [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Trails', href: '/create-trail' },
        { label: "History", href: '/trail-history' },
    ];

    const { user, loading } = useAuth();

    if (loading) return <PageLoader />;

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen font-display flex flex-col">
            <Navbar navItems={navItems} rightContent={<UserActionButton user={user} />} />
            <main className="p-8 max-w-6xl mx-auto flex-grow w-full">
                <CardsSection />
            </main>
            <Footer />
        </div>
    );
}
