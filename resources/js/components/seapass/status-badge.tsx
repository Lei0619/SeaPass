import type { ReactNode } from 'react';

export type TripStatus = 'Waiting' | 'Underway' | 'Completed';

const statusStyles: Record<TripStatus, string> = {
    Waiting: 'bg-[#fff4df] text-[#9a6a16]',
    Underway: 'bg-[#e2f4f1] text-[#197c72]',
    Completed: 'bg-[#edf1f4] text-[#5b6b75]',
};

export function StatusBadge({ status }: { status: TripStatus }) {
    return (
        <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold ${statusStyles[status]}`}
        >
            {status}
        </span>
    );
}

export function MetricCard({
    label,
    value,
    detail,
}: {
    label: string;
    value: string;
    detail: string;
}) {
    return (
        <div className="rounded-xl border border-[#e3eaf0] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(16,44,61,0.03)]">
            <p className="text-[10px] font-semibold tracking-[0.08em] text-[#728591] uppercase">
                {label}
            </p>
            <p className="mt-2 text-[28px] leading-none font-semibold text-[#162d3c]">
                {value}
            </p>
            <p className="mt-2 text-[11px] text-[#748791]">{detail}</p>
        </div>
    );
}

export function Panel({
    children,
    className = '',
    id,
}: {
    children: ReactNode;
    className?: string;
    id?: string;
}) {
    return (
        <section
            id={id}
            className={`rounded-xl border border-[#e3eaf0] bg-white p-5 shadow-[0_1px_2px_rgba(16,44,61,0.03)] ${className}`}
        >
            {children}
        </section>
    );
}
