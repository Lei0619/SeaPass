import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Anchor, ShieldCheck } from 'lucide-react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type PassengerFormData = {
    full_name: string;
    age: string;
    address: string;
    contact_number: string;
    emergency_contact: string;
    emergency_contact_name: string;
    emergency_contact_number: string;
};

export default function PublicPassengerForm({ status }: { status?: string }) {
    const form = useForm<PassengerFormData>({
        full_name: '',
        age: '',
        address: '',
        contact_number: '',
        emergency_contact: '',
        emergency_contact_name: '',
        emergency_contact_number: '',
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        form.transform((data) => ({
            full_name: data.full_name,
            age: data.age,
            address: data.address,
            contact_number: data.contact_number,
            emergency_contact: [
                data.emergency_contact_name,
                data.emergency_contact_number,
            ]
                .filter(Boolean)
                .join(' · '),
        }));
        form.post('/passenger-form', {
            onSuccess: () => form.reset(),
        });
    };

    return (
        <>
            <Head title="Passenger registration" />
            <main className="min-h-screen min-w-[1000px] bg-[#f2f6f9] text-[#142b3a]">
                <header className="flex h-[74px] items-center justify-between border-b border-[#e5ebef] bg-white px-[9%]">
                    <Link href="/" className="flex items-center gap-2.5">
                        <span className="flex size-8 items-center justify-center rounded-full bg-[#159391] text-white">
                            <Anchor className="size-4" />
                        </span>
                        <span className="text-sm font-semibold">SeaPass</span>
                    </Link>
                    <Link
                        href="/login"
                        className="text-xs font-semibold text-[#167f7e] hover:underline"
                    >
                        Already registered? Staff sign in →
                    </Link>
                </header>

                <div className="mx-auto max-w-[850px] px-8 py-10">
                    <Link
                        href="/"
                        className="mb-5 inline-flex items-center gap-2 text-xs font-medium text-[#71818b] hover:text-[#167f7e]"
                    >
                        <ArrowLeft className="size-3.5" />
                        Back to SeaPass
                    </Link>
                    <header className="mb-6">
                        <h1 className="text-[28px] font-semibold tracking-[-0.03em]">
                            Passenger registration
                        </h1>
                        <p className="mt-1 text-sm text-[#73838d]">
                            Provide accurate information so staff can assist you
                            during your voyage.
                        </p>
                    </header>

                    <form onSubmit={submit} className="space-y-4">
                        <section className="rounded-xl border border-[#e3eaf0] bg-white p-5">
                            <p className="mb-4 text-[10px] font-semibold tracking-[0.1em] text-[#71838d] uppercase">
                                Personal information
                            </p>
                            <div className="grid grid-cols-2 gap-x-5 gap-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="full_name">Full name</Label>
                                    <Input
                                        id="full_name"
                                        name="full_name"
                                        autoComplete="name"
                                        value={form.data.full_name}
                                        onChange={(event) =>
                                            form.setData(
                                                'full_name',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="Enter your full name"
                                        required
                                        className="h-10 border-[#dce5eb] bg-white"
                                    />
                                    {form.errors.full_name && (
                                        <p className="text-xs text-red-600">
                                            {form.errors.full_name}
                                        </p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="age">Age</Label>
                                    <Input
                                        id="age"
                                        name="age"
                                        type="number"
                                        min="0"
                                        max="120"
                                        value={form.data.age}
                                        onChange={(event) =>
                                            form.setData(
                                                'age',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="Enter your age"
                                        required
                                        className="h-10 border-[#dce5eb] bg-white"
                                    />
                                    {form.errors.age && (
                                        <p className="text-xs text-red-600">
                                            {form.errors.age}
                                        </p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input
                                        id="address"
                                        name="address"
                                        autoComplete="street-address"
                                        value={form.data.address}
                                        onChange={(event) =>
                                            form.setData(
                                                'address',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="Enter your address"
                                        required
                                        className="h-10 border-[#dce5eb] bg-white"
                                    />
                                    {form.errors.address && (
                                        <p className="text-xs text-red-600">
                                            {form.errors.address}
                                        </p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contact_number">
                                        Contact number
                                    </Label>
                                    <Input
                                        id="contact_number"
                                        name="contact_number"
                                        type="tel"
                                        autoComplete="tel"
                                        value={form.data.contact_number}
                                        onChange={(event) =>
                                            form.setData(
                                                'contact_number',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="Enter your phone number"
                                        required
                                        className="h-10 border-[#dce5eb] bg-white"
                                    />
                                    {form.errors.contact_number && (
                                        <p className="text-xs text-red-600">
                                            {form.errors.contact_number}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </section>

                        <section className="rounded-xl border border-[#e3eaf0] bg-white p-5">
                            <p className="mb-4 text-[10px] font-semibold tracking-[0.1em] text-[#71838d] uppercase">
                                Emergency contact
                            </p>
                            <div className="grid grid-cols-2 gap-x-5 gap-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="emergency_contact_name">
                                        Emergency contact name
                                    </Label>
                                    <Input
                                        id="emergency_contact_name"
                                        name="emergency_contact_name"
                                        value={form.data.emergency_contact_name}
                                        onChange={(event) =>
                                            form.setData(
                                                'emergency_contact_name',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="Enter contact name"
                                        required
                                        className="h-10 border-[#dce5eb] bg-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="emergency_contact_number">
                                        Emergency contact number
                                    </Label>
                                    <Input
                                        id="emergency_contact_number"
                                        name="emergency_contact_number"
                                        type="tel"
                                        value={
                                            form.data.emergency_contact_number
                                        }
                                        onChange={(event) =>
                                            form.setData(
                                                'emergency_contact_number',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="Enter contact number"
                                        required
                                        className="h-10 border-[#dce5eb] bg-white"
                                    />
                                </div>
                                {form.errors.emergency_contact && (
                                    <p className="col-span-2 text-xs text-red-600">
                                        {form.errors.emergency_contact}
                                    </p>
                                )}
                            </div>
                        </section>

                        <div className="flex items-center gap-2 text-[10px] leading-5 text-[#71818b]">
                            <ShieldCheck className="size-4 shrink-0 text-[#168e8c]" />
                            Your information is accessible only to authorized
                            SeaPass staff and handled according to the privacy
                            notice.
                        </div>

                        {(status || form.wasSuccessful) && (
                            <p
                                role="status"
                                className="rounded-lg bg-[#e5f4f0] px-4 py-3 text-xs font-medium text-[#176f68]"
                            >
                                {status ??
                                    'Passenger information submitted successfully.'}
                            </p>
                        )}

                        <Button
                            type="submit"
                            disabled={form.processing}
                            className="h-12 rounded-lg bg-[#168e8c] px-7 text-xs font-semibold text-white hover:bg-[#117d7c]"
                        >
                            {form.processing
                                ? 'Submitting…'
                                : 'Submit passenger information'}
                        </Button>
                    </form>
                </div>
            </main>
        </>
    );
}
