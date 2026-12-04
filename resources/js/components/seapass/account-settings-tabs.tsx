import { Link } from '@inertiajs/react';

export default function AccountSettingsTabs({
    active,
}: {
    active: 'profile' | 'security';
}) {
    return (
        <nav
            aria-label="Account settings"
            className="flex items-center gap-5 border-b border-[#e1e8ed]"
        >
            <Link
                href="/settings/profile"
                aria-current={active === 'profile' ? 'page' : undefined}
                className={`border-b-2 px-1 pb-3 text-xs font-medium ${
                    active === 'profile'
                        ? 'border-[#168e8c] text-[#168e8c]'
                        : 'border-transparent text-[#75858e] hover:text-[#142b3a]'
                }`}
            >
                Profile
            </Link>
            <Link
                href="/settings/security"
                aria-current={active === 'security' ? 'page' : undefined}
                className={`border-b-2 px-1 pb-3 text-xs font-medium ${
                    active === 'security'
                        ? 'border-[#168e8c] text-[#168e8c]'
                        : 'border-transparent text-[#75858e] hover:text-[#142b3a]'
                }`}
            >
                Security
            </Link>
        </nav>
    );
}
