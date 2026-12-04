import { Link, usePage } from '@inertiajs/react';
import {
    Anchor,
    ClipboardCheck,
    LayoutDashboard,
    Settings,
    Ship,
    Users,
} from 'lucide-react';
import type { ReactNode } from 'react';

type SharedProps = {
    auth?: {
        user?: {
            name?: string;
        };
    };
};

const navigation = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    {
        label: 'Boarding information',
        href: '/board-info',
        icon: ClipboardCheck,
    },
    { label: 'Passengers', href: '/dashboard#latest-scans', icon: Users },
    { label: 'Voyages', href: '/board-info#voyage-activity', icon: Ship },
    { label: 'Account settings', href: '/settings/profile', icon: Settings },
];

export default function PortalLayout({ children }: { children: ReactNode }) {
    const page = usePage<SharedProps>();
    const { url } = page;
    const { auth } = page.props;
    const currentPath = url.split(/[?#]/, 1)[0];
    const name = auth?.user?.name ?? 'Alex Rivera';
    const initials = name
        .split(/\s+/)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="min-h-screen min-w-[1120px] bg-[#f2f6f9] text-[#142b3a]">
            <aside className="fixed inset-y-0 left-0 z-20 flex w-[256px] flex-col bg-[#0b2637] px-5 py-7 text-white">
                <Link
                    href="/dashboard"
                    className="flex items-center gap-3 px-1"
                >
                    <span className="flex size-9 items-center justify-center rounded-full bg-[#159391]">
                        <Anchor className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                        <span className="block text-lg leading-tight font-semibold">
                            SeaPass
                        </span>
                        <span className="block text-[9px] tracking-[0.16em] text-[#b8c8d1]">
                            PASSENGER SYSTEM
                        </span>
                    </span>
                </Link>

                <nav aria-label="Main navigation" className="mt-12 space-y-2">
                    {navigation.map(({ label, href, icon: Icon }) => {
                        const active =
                            (label === 'Dashboard' &&
                                currentPath === '/dashboard' &&
                                !url.includes('#latest-scans')) ||
                            (label === 'Passengers' &&
                                url.includes('#latest-scans')) ||
                            (label === 'Boarding information' &&
                                currentPath === '/board-info' &&
                                !url.includes('#voyage-activity')) ||
                            (label === 'Voyages' &&
                                ((currentPath === '/board-info' &&
                                    url.includes('#voyage-activity')) ||
                                    currentPath.startsWith('/voyages/'))) ||
                            (label === 'Account settings' &&
                                currentPath.startsWith('/settings/'));

                        return (
                            <Link
                                key={label}
                                href={href}
                                aria-current={active ? 'page' : undefined}
                                className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors ${
                                    active
                                        ? 'bg-white/10 text-white'
                                        : 'text-[#c1ced6] hover:bg-white/5 hover:text-white'
                                }`}
                            >
                                <span
                                    className={`size-1.5 rounded-full ${
                                        active ? 'bg-[#26a8a2]' : 'bg-[#457184]'
                                    }`}
                                />
                                <Icon className="size-4" aria-hidden="true" />
                                <span>{label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto flex items-center gap-3 rounded-lg border border-white/10 p-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#d8efed] text-xs font-semibold text-[#126d70]">
                        {initials}
                    </span>
                    <span className="min-w-0">
                        <span className="block truncate text-xs font-semibold">
                            {name}
                        </span>
                        <span className="block text-[10px] text-[#b8c8d1]">
                            Boat Administrator
                        </span>
                    </span>
                </div>
            </aside>

            <div className="ml-[256px] min-h-screen">
                <header className="flex h-[70px] items-center justify-end px-10">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#55717e]">
                        <span className="size-2 rounded-full bg-[#239b77]" />
                        System online
                        <span className="ml-1 size-4 rounded-full bg-[#d9efed]" />
                    </div>
                </header>
                <main className="mx-auto max-w-[1420px] px-10 pb-12">
                    {children}
                </main>
            </div>
        </div>
    );
}
