'use client';

import Link from 'next/link';

export default function Navbar({
    navItems = [],
    rightContent = null
}) {

    return (
        <nav className="top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 md:px-20 sticky bg-white shadow-sm">
            <div className="flex items-center gap-2">
                <Link href="/" className="flex items-center gap-2">
                    <div className="bg-primary p-1.5 rounded-lg">
                        <span className="material-symbols-outlined text-white">terrain</span>
                    </div>
                    <span className="text-slate-900 text-xl font-bold tracking-tight">TrailApp</span>
                </Link>
            </div>

            {/* Dynamic Navigation Items */}
            <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-10">
                {navItems.map((item, index) => (
                    <Link
                        key={index}
                        href={item.href}
                        className="text-slate-900 text-sm font-semibold hover:text-primary transition-colors"
                    >
                        {item.label}
                    </Link>
                ))}
            </div>

            {/* Optional Action Button or Custom Content */}
            <div>
                {rightContent}
            </div>
        </nav>
    );
}
