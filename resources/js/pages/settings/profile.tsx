import { Form, Head, Link, usePage } from '@inertiajs/react';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import AccountSettingsTabs from '@/components/seapass/account-settings-tabs';
import DeleteUser from '@/components/delete-user';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { send } from '@/routes/verification';
import type { Auth } from '@/types';

type PageProps = {
    auth: Auth;
    contactNumber: string | null;
};

export default function Profile({
    mustVerifyEmail,
    status,
    contactNumber,
}: {
    mustVerifyEmail: boolean;
    status?: string;
    contactNumber: string | null;
}) {
    const { auth } = usePage<PageProps>().props;

    return (
        <>
            <Head title="Account Settings" />
            <div className="max-w-[1080px] space-y-6">
                <header>
                    <h1 className="text-[28px] font-semibold tracking-[-0.03em]">
                        Account Settings
                    </h1>
                    <p className="mt-1 text-sm text-[#73838d]">
                        Manage your profile and account security.
                    </p>
                </header>

                <AccountSettingsTabs active="profile" />

                <section className="max-w-[760px] rounded-xl border border-[#e3eaf0] bg-white p-6">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-full bg-[#d9efed] text-sm font-semibold text-[#167f7e]">
                            {auth.user.name
                                .split(/\s+/)
                                .map((part) => part[0])
                                .join('')
                                .slice(0, 2)
                                .toUpperCase()}
                        </div>
                        <div>
                            <h2 className="text-[10px] font-semibold tracking-[0.1em] text-[#71838d] uppercase">
                                Profile information
                            </h2>
                            <p className="mt-1 text-xs text-[#73838d]">
                                Keep your contact details up to date.
                            </p>
                        </div>
                    </div>

                    <Form
                        {...ProfileController.update.form()}
                        options={{ preserveScroll: true }}
                        className="max-w-[560px] space-y-4"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full name</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        defaultValue={auth.user.name}
                                        autoComplete="name"
                                        required
                                        className="h-10 border-[#dce5eb] bg-white"
                                    />
                                    <InputError message={errors.name} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email address</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        defaultValue={auth.user.email}
                                        autoComplete="email"
                                        required
                                        className="h-10 border-[#dce5eb] bg-white"
                                    />
                                    <InputError message={errors.email} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contact_number">
                                        Contact number
                                    </Label>
                                    <Input
                                        id="contact_number"
                                        value={contactNumber ?? 'Not provided'}
                                        readOnly
                                        className="h-10 border-[#dce5eb] bg-[#f7f9fa] text-[#667984]"
                                    />
                                </div>

                                {mustVerifyEmail &&
                                    auth.user.email_verified_at === null && (
                                        <p className="text-xs text-[#71818b]">
                                            Your email address is unverified.{' '}
                                            <Link
                                                href={send()}
                                                as="button"
                                                className="font-medium text-[#167f7e] underline"
                                            >
                                                Resend verification email
                                            </Link>
                                            {status ===
                                                'verification-link-sent' &&
                                                ' A new verification link has been sent.'}
                                        </p>
                                    )}

                                {status &&
                                    status !== 'verification-link-sent' && (
                                        <p
                                            role="status"
                                            className="text-xs font-medium text-[#167f7e]"
                                        >
                                            {status}
                                        </p>
                                    )}

                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="h-11 rounded-lg bg-[#168e8c] px-6 text-xs font-semibold text-white hover:bg-[#117d7c]"
                                >
                                    {processing ? 'Saving…' : 'Save changes'}
                                </Button>
                            </>
                        )}
                    </Form>
                </section>

                <section className="max-w-[760px] border-t border-[#e1e8ed] pt-5">
                    <DeleteUser />
                </section>
            </div>
        </>
    );
}
