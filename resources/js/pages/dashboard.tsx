import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Clock3, MapPin, ShieldAlert } from 'lucide-react';
import { latestScans, voyages } from '@/lib/seapass-demo-data';
import {
    MetricCard,
    Panel,
    StatusBadge,
} from '@/components/seapass/status-badge';

export default function Dashboard() {
    const currentVoyage = voyages[0];
    const progress = Math.round(
        (currentVoyage.boarded / currentVoyage.capacity) * 100,
    );

    return (
        <>
            <Head title="Dashboard" />
            <div className="space-y-6">
                <header className="pt-1">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-[#7a8c96] uppercase">
                        Overview
                    </p>
                    <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.03em]">
                        Good morning, Alex
                    </h1>
                    <p className="mt-1 text-sm text-[#73838d]">
                        Here&apos;s what&apos;s happening across your assigned
                        boat today.
                    </p>
                </header>

                <section
                    aria-label="Today's overview"
                    className="grid grid-cols-4 gap-4"
                >
                    <MetricCard
                        label="Passengers boarded"
                        value="128"
                        detail="Today · current voyage"
                    />
                    <MetricCard
                        label="Active voyage"
                        value="02"
                        detail="1 underway · 1 waiting"
                    />
                    <MetricCard
                        label="Expected arrival"
                        value="09:15"
                        detail="Next scheduled arrival"
                    />
                    <MetricCard
                        label="Needs attention"
                        value="03"
                        detail="Review emergency records"
                    />
                </section>

                <section className="grid grid-cols-[1fr_1.08fr] gap-4">
                    <Panel>
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-[10px] font-semibold tracking-[0.08em] text-[#738692] uppercase">
                                    Current voyage
                                </p>
                                <h2 className="mt-2 text-lg font-semibold">
                                    {currentVoyage.id}
                                </h2>
                                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#73838d]">
                                    <MapPin className="size-3.5" />
                                    Talim Island · {currentVoyage.route} route
                                </p>
                            </div>
                            <StatusBadge status={currentVoyage.status} />
                        </div>

                        <div className="mt-6 flex items-center justify-between text-xs">
                            <span className="text-[#71828c]">
                                Departure {currentVoyage.departure}
                            </span>
                            <span className="text-[#71828c]">
                                Expected {currentVoyage.arrival}
                            </span>
                        </div>
                        <div className="mt-5 flex items-center justify-between text-xs font-medium">
                            <span>Boarding progress</span>
                            <span className="text-[#647984]">{progress}%</span>
                        </div>
                        <div
                            className="mt-2 h-2 overflow-hidden rounded-full bg-[#e8eef1]"
                            role="progressbar"
                            aria-label="Boarding progress"
                            aria-valuenow={currentVoyage.boarded}
                            aria-valuemin={0}
                            aria-valuemax={currentVoyage.capacity}
                        >
                            <div
                                className="h-full rounded-full bg-[#168e8c]"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <p className="mt-2 text-[11px] text-[#73838d]">
                            {currentVoyage.boarded} of {currentVoyage.capacity}{' '}
                            passengers boarded
                        </p>
                    </Panel>

                    <Panel id="latest-scans">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-semibold tracking-[0.08em] text-[#738692] uppercase">
                                    Latest scans
                                </p>
                                <h2 className="mt-1 text-base font-semibold">
                                    Recent boarding activity
                                </h2>
                            </div>
                            <Clock3 className="size-4 text-[#84949d]" />
                        </div>
                        <ul className="mt-4 divide-y divide-[#edf1f3]">
                            {latestScans.map((scan) => (
                                <li
                                    key={scan.name}
                                    className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                                >
                                    <div>
                                        <p className="text-xs font-semibold">
                                            {scan.name}
                                        </p>
                                        <p className="mt-1 text-[10px] text-[#74848e]">
                                            Boarded · {scan.route}
                                        </p>
                                    </div>
                                    <span className="text-[10px] text-[#667984]">
                                        {scan.time}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Panel>
                </section>

                <Panel className="flex items-center justify-between gap-8">
                    <div>
                        <h2 className="text-sm font-semibold">
                            Monitor boarding and voyage activity
                        </h2>
                        <p className="mt-1 text-xs text-[#73838d]">
                            Review voyage details or update your account.
                        </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                        <Link
                            href="/board-info"
                            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#168e8c] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#117d7c]"
                        >
                            View boarding information
                            <ArrowRight className="size-4" />
                        </Link>
                        <Link
                            href="/settings/profile"
                            className="inline-flex h-11 items-center gap-2 rounded-lg px-4 text-xs font-semibold text-[#167f7e] hover:bg-[#eaf5f4]"
                        >
                            <ShieldAlert className="size-4" />
                            Account settings
                        </Link>
                    </div>
                </Panel>
            </div>
        </>
    );
}
