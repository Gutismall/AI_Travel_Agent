import Link from 'next/link';

export default function NavbarActionButton({ label, href }) {
    return (
        <Link href={href} className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-all shadow-lg shadow-primary/20">
            {label}
        </Link>
    );
}
