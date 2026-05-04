'use client';

import Navbar from '../components/Navbar';
import NavbarActionButton from '../components/NavbarActionButton';
import HeroSection from '../components/HeroSection';
import FeatureSection from '../components/FeatureSection';
import Footer from '../components/Footer';

export default function Page() {
  const landingNavItems = [
    { label: 'Features', href: '/#features' },
    { label: 'Explore', href: '#' }
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900">
      <Navbar
        navItems={landingNavItems}
        rightContent={<NavbarActionButton label="Log in" href="/auth/login" />}
      />
      <HeroSection />
      <FeatureSection />
      <Footer />
    </div>
  );
}
