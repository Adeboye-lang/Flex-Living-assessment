'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
    { name: 'Overview', href: '/admin' },
    { name: 'Properties', href: '#' }, // Placeholder
    { name: 'Reviews', href: '/admin' },
    { name: 'Settings', href: '#' },
];

export default function Sidebar() {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const pathname = usePathname();

    return (
        <div className="w-64 bg-slate-900 text-white min-h-screen flex flex-col fixed left-0 top-0 overflow-y-auto">
            <div className="p-6">
                <h1 className="text-2xl font-bold tracking-tight">Flex Living</h1>
                <p className="text-xs text-slate-400 mt-1">Manager Dashboard</p>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${(item.href === '/admin' && item.name === 'Reviews') || (item.href === '/admin' && item.name === 'Overview')
                            ? 'bg-slate-800 text-white'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        {item.name}
                    </Link>
                ))}
                <div className="pt-8 mt-8 border-t border-slate-800">
                    <Link
                        href="/"
                        target="_blank"
                        className="block px-4 py-3 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white"
                    >
                        View Public Site
                    </Link>
                </div>
            </nav>
        </div>
    );
}
