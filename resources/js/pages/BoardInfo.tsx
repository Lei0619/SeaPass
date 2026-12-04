import { Head, Link } from '@inertiajs/react';
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { voyages } from '@/lib/seapass-demo-data';
import {
    MetricCard,
    Panel,
    StatusBadge,
} from '@/components/seapass/status-badge';

export default function BoardInfo() {
    const waiting = voyages.filter(
        (voyage) => voyage.status === 'Waiting',
    ).length;
    const underway = voyages.filter(
        (voyage) => voyage.status === 'Underway',
    ).length;
    const completed = voyages.filter(
        (voyage) => voyage.status === 'Completed',
    ).length;

    return (
        <>
            <Head title="Boarding Information" />
            <div className="space-y-6">
                <header className="pt-1">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-[#7a8c96] uppercase">
                        Monitoring
                    </p>
                    <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.03em]">
                        Boarding Information
                    </h1>
                    <p className="mt-1 text-sm text-[#73838d]">
                        Read-only voyage monitoring · Last updated 08:24 AM
                    </p>
                </header>

                <div className="flex items-center justify-between border-b border-[#e1e8ed] pb-4">
                    <div className="flex items-center gap-5 text-xs">
                        <span className="flex items-center gap-2 font-semibold">
                            <CalendarDays className="size-4 text-[#71838d]" />
                            Today, 04 Dec 2026
                        </span>
                        <span className="text-[#74848e]">
                            All trip statuses
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[#657984]">
                        <MapPin className="size-3.5 text-[#168e8c]" />
                        North · Central · South
                    </div>
                </div>

                <section
                    aria-label="Voyage status totals"
                    className="grid grid-cols-3 gap-4"
                >
                    <MetricCard
                        label="Waiting"
                        value={String(waiting).padStart(2, '0')}
                        detail="Awaiting departure"
                    />
                    <MetricCard
                        label="Underway"
                        value={String(underway).padStart(2, '0')}
                        detail="Currently on route"
                    />
                    <MetricCard
                        label="Completed"
                        value={String(completed).padStart(2, '0')}
                        detail="Arrived / trip closed"
                    />
                </section>

                <section id="voyage-activity" className="space-y-3">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Voyage activity
                        </h2>
                        <p className="mt-1 text-xs text-[#73838d]">
                            Select a voyage row to view its passenger and
                            emergency information. This overview is for
                            monitoring only.
                        </p>
                    </div>

                    {voyages.length > 0 ? (
                        <div className="space-y-3">
                            {voyages.map((voyage) => (
                                <Panel
                                    key={voyage.id}
                                    className="grid grid-cols-[1.25fr_0.8fr_0.7fr_auto] items-center gap-4 px-5 py-4"
                                >
                                    <div>
                                        <p className="text-xs font-semibold">
                                            {voyage.id}
                                        </p>
                                        <p className="mt-1 text-[10px] text-[#73838d]">
                                            Talim Island · {voyage.route} route
                                        </p>
                                    </div>
                                    <div className="text-[11px]">
                                        <p className="font-semibold">
                                            {voyage.departure}
                                        </p>
                                        <p className="mt-1 text-[#73838d]">
                                            {voyage.arrival}
                                        </p>
                                    </div>
                                    <StatusBadge status={voyage.status} />
                                    <Link
                                        href={`/voyages/${encodeURIComponent(voyage.id)}`}
                                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#168e8c] hover:underline"
                                    >
                                        View details
                                        <ArrowRight className="size-3.5" />
                                    </Link>
                                </Panel>
                            ))}
                        </div>
                    ) : (
                        <Panel className="px-8 py-9">
                            <p className="text-[10px] font-semibold tracking-[0.1em] text-[#7a8c96] uppercase">
                                No voyages to display
                            </p>
                            <h3 className="mt-2 text-lg font-semibold">
                                No voyages yet
                            </h3>
                            <p className="mt-1 text-sm text-[#73838d]">
                                When a voyage is scheduled, its boarding
                                activity and trip status will appear here.
                            </p>
                            <p className="mt-4 text-xs font-medium text-[#168e8c]">
                                Check back later
                            </p>
                        </Panel>
                    )}
                </section>
            </div>
        </>
    );
}
