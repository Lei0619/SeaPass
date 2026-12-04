import { Form, Head, Link } from '@inertiajs/react';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function SignInScreen() {
    return (
        <>
            <Head title="Welcome to SeaPass" />
            <main className="grid min-h-screen min-w-[1120px] grid-cols-2 bg-white text-[#172d3a]">
                <section className="flex min-h-screen flex-col bg-[#0b2637] px-[9%] py-12 text-white">
                    <div className="flex items-center gap-3">
                        <span className="size-4 rounded-full bg-[#159391]" />
                        <span className="text-lg font-semibold">SeaPass</span>
                    </div>
                    <div className="my-auto max-w-[600px]">
                        <h1 className="max-w-[520px] text-5xl leading-[1.13] font-semibold tracking-[-0.04em]">
                            Every voyage.
                            <br />
                            Accounted for.
                        </h1>
                        <p className="mt-5 max-w-[520px] text-sm text-[#c2d0d7]">
                            A safer, clearer way to manage passenger and voyage
                            information.
                        </p>
                        <div
                            aria-hidden="true"
                            className="mt-8 h-[350px] max-w-[630px] rounded-2xl bg-[#143e5a]"
                        />
                    </div>
                    <p className="text-[9px] font-medium tracking-[0.2em] text-[#a6c1cc]">
                        PASSENGER SAFETY&nbsp; • &nbsp;VOYAGE VISIBILITY&nbsp; •
                        &nbsp;TRUST
                    </p>
                </section>

                <section className="flex min-h-screen items-center justify-center px-16 py-12">
                    <div className="w-full max-w-[430px]">
                        <h2 className="text-[30px] font-semibold tracking-[-0.03em]">
                            Welcome to SeaPass
                        </h2>
                        <p className="mt-2 text-sm text-[#71818b]">
                            Sign in to continue to your workspace.
                        </p>

                        <Form
                            {...store.form()}
                            resetOnSuccess={['password']}
                            className="mt-8"
                        >
                            {({ processing, errors }) => (
                                <div className="space-y-5">
                                    <div className="space-y-2">
                                        <label
                                            htmlFor="email"
                                            className="text-xs font-medium"
                                        >
                                            Email address
                                        </label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoComplete="email"
                                            placeholder="Enter your email address"
                                            className="h-11 border-[#dce5eb] bg-white"
                                        />
                                        <InputError message={errors.email} />
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <label
                                                htmlFor="password"
                                                className="text-xs font-medium"
                                            >
                                                Password
                                            </label>
                                            <Link
                                                href={request()}
                                                className="text-[11px] font-medium text-[#167f7e] hover:underline"
                                            >
                                                Forgot password?
                                            </Link>
                                        </div>
                                        <Input
                                            id="password"
                                            type="password"
                                            name="password"
                                            required
                                            autoComplete="current-password"
                                            placeholder="Enter your password"
                                            className="h-11 border-[#dce5eb] bg-white"
                                        />
                                        <InputError message={errors.password} />
                                    </div>
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="h-12 w-full rounded-lg bg-[#168e8c] text-sm font-semibold text-white hover:bg-[#117d7c]"
                                    >
                                        {processing ? 'Signing in…' : 'Sign in'}
                                    </Button>
                                </div>
                            )}
                        </Form>

                        <div className="my-7 flex items-center gap-4 text-[10px] text-[#9aa8b0]">
                            <span className="h-px flex-1 bg-[#dce5eb]" />
                            OR
                            <span className="h-px flex-1 bg-[#dce5eb]" />
                        </div>

                        <Link
                            href="/passenger-form"
                            className="text-sm font-semibold text-[#167f7e] hover:underline"
                        >
                            Public passenger registration
                        </Link>
                        <p className="mt-2 text-xs leading-5 text-[#71818b]">
                            Register your passenger information before boarding.
                            No staff account needed.
                        </p>
                    </div>
                </section>
            </main>
        </>
    );
}
