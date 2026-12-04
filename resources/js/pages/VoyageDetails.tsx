import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, MapPin, ShieldAlert } from 'lucide-react';
import { Panel, StatusBadge } from '@/components/seapass/status-badge';
import { voyages } from '@/lib/seapass-demo-data';

type Props = {
    voyageId: string;
};

export default function VoyageDetails({ voyageId }: Props) {
    const voyage = voyages.find((item) => item.id === voyageId) ?? voyages[0];

    return (
        <>
            <Head title="Voyage Details" />
            <div className="space-y-6">
                <header>
                    <h1 className="text-[28px] font-semibold tracking-[-0.03em]">
                        Voyage Details
                    </h1>
                    <p className="mt-1 text-sm text-[#73838d]">
                        Authorized staff only · Passenger manifest and emergency
                        reference
                    </p>
                    <Link
                        href="/board-info"
                        className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#168e8c] hover:underline"
                    >
                        <ArrowLeft className="size-4" />
                        Boarding information
                    </Link>
                </header>

                <section className="flex items-center justify-between rounded-xl bg-[#0b2637] px-6 py-5 text-white">
                    <div>
                        <h2 className="text-lg font-semibold">{voyage.id}</h2>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#c2d0d7]">
                            <MapPin className="size-3.5" />
                            Talim Island · {voyage.route} route
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-[9px] tracking-[0.12em] text-[#b8c8d1] uppercase">
                            Trip status
                        </p>
                        <div className="mt-2">
                            <StatusBadge status={voyage.status} />
                        </div>
                    </div>
                </section>

                <section className="grid grid-cols-[0.95fr_1.2fr_0.9fr] items-start gap-4">
                    <Panel>
                        <p className="text-[10px] font-semibold tracking-[0.08em] text-[#738692] uppercase">
                            Voyage summary
                        </p>
                        <dl className="mt-4 space-y-3 text-xs">
                            <div className="flex justify-between gap-3">
                                <dt className="text-[#73838d]">Departure</dt>
                                <dd className="font-medium">
                                    {voyage.departure}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-[#73838d]">
                                    Expected arrival
                                </dt>
                                <dd className="font-medium">
                                    {voyage.arrival}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-[#73838d]">Route</dt>
                                <dd className="font-medium">{voyage.route}</dd>
                            </div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-[#73838d]">Boat</dt>
                                <dd className="font-medium">SeaPass 01</dd>
                            </div>
                            <div className="flex justify-between gap-3 border-t border-[#edf1f3] pt-3">
                                <dt className="text-[#73838d]">Boarded</dt>
                                <dd className="font-semibold">
                                    {voyage.boarded} / {voyage.capacity}
                                </dd>
                            </div>
                        </dl>
                    </Panel>

                    <Panel>
                        <p className="text-[10px] font-semibold tracking-[0.08em] text-[#738692] uppercase">
                            Selected passenger
                        </p>
                        <div className="mt-3 flex items-start justify-between">
                            <div>
                                <h2 className="text-sm font-semibold">
                                    Maria Santos{' '}
                                    <span className="text-[#87959d]">·</span>{' '}
                                    Age 34
                                </h2>
                                <p className="mt-1 text-[10px] text-[#73838d]">
                                    Boarding time: 08:22 AM
                                </p>
                            </div>
                        </div>
                        <div className="mt-4 border-t border-[#edf1f3] pt-4">
                            <p className="text-[10px] font-semibold tracking-[0.08em] text-[#738692] uppercase">
                                Emergency contact
                            </p>
                            <p className="mt-2 text-xs font-medium">
                                Ana Santos
                            </p>
                            <p className="mt-1 text-[11px] text-[#73838d]">
                                0917 555 0182 · Sister
                            </p>
                        </div>
                        <div className="mt-4 border-t border-[#edf1f3] pt-4">
                            <p className="text-[10px] font-semibold tracking-[0.08em] text-[#738692] uppercase">
                                Boarding photo
                            </p>
                            <div
                                role="img"
                                aria-label="Boarding photo preview unavailable"
                                className="mt-2 h-28 rounded-lg bg-[#e8f0f3]"
                            />
                            <p className="mt-2 text-[10px] text-[#7b8b94]">
                                Secure staff-only photo preview
                            </p>
                        </div>
                    </Panel>

                    <Panel className="border-[#f2e3dc]">
                        <div className="flex items-center gap-2 text-[#a6553f]">
                            <ShieldAlert className="size-4" />
                            <p className="text-[10px] font-semibold tracking-[0.08em] uppercase">
                                Attention required
                            </p>
                        </div>
                        <p className="mt-4 text-sm font-semibold">
                            3 passengers need a follow-up review
                        </p>
                        <p className="mt-2 text-[11px] leading-5 text-[#7c858a]">
                            An unconfirmed arrival is a review flag, not a
                            declaration of an emergency.
                        </p>
                    </Panel>
                </section>
            </div>
        </>
    );
}
