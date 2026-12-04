import { Form, Head } from '@inertiajs/react';
import { useRef, useState } from 'react';
import SecurityController from '@/actions/App/Http/Controllers/Settings/SecurityController';
import AccountSettingsTabs from '@/components/seapass/account-settings-tabs';
import { Panel } from '@/components/seapass/status-badge';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import type { Props as ManagePasskeysProps } from '@/components/manage-passkeys';
import ManagePasskeys from '@/components/manage-passkeys';
import type { Props as ManageTwoFactorProps } from '@/components/manage-two-factor';
import ManageTwoFactor from '@/components/manage-two-factor';

type Props = {
    passwordRules: string;
} & ManagePasskeysProps &
    ManageTwoFactorProps;

export default function Security(props: Props) {
    const [showPasswordForm, setShowPasswordForm] = useState(false);
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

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

                <AccountSettingsTabs active="security" />

                <div className="grid grid-cols-2 items-start gap-4">
                    <Panel className="space-y-5">
                        <div>
                            <p className="text-[10px] font-semibold tracking-[0.1em] text-[#71838d] uppercase">
                                Account security
                            </p>
                            <div className="mt-4 flex items-center justify-between gap-4">
                                <div>
                                    <h2 className="text-sm font-semibold">
                                        Password
                                    </h2>
                                    <p className="mt-1 text-[11px] text-[#73838d]">
                                        Last changed 45 days ago
                                    </p>
                                </div>
                                <Button
                                    type="button"
                                    onClick={() =>
                                        setShowPasswordForm(
                                            (visible) => !visible,
                                        )
                                    }
                                    className="h-10 rounded-lg bg-[#168e8c] px-4 text-xs font-semibold text-white hover:bg-[#117d7c]"
                                >
                                    {showPasswordForm
                                        ? 'Cancel'
                                        : 'Change password'}
                                </Button>
                            </div>
                        </div>

                        {showPasswordForm && (
                            <Form
                                {...SecurityController.update.form()}
                                options={{ preserveScroll: true }}
                                resetOnError={[
                                    'password',
                                    'password_confirmation',
                                    'current_password',
                                ]}
                                resetOnSuccess
                                onError={(errors) => {
                                    if (errors.password) {
                                        passwordInput.current?.focus();
                                    }
                                    if (errors.current_password) {
                                        currentPasswordInput.current?.focus();
                                    }
                                }}
                                className="space-y-4 border-t border-[#edf1f3] pt-5"
                            >
                                {({ errors, processing }) => (
                                    <>
                                        <div className="space-y-2">
                                            <Label htmlFor="current_password">
                                                Current password
                                            </Label>
                                            <PasswordInput
                                                id="current_password"
                                                ref={currentPasswordInput}
                                                name="current_password"
                                                autoComplete="current-password"
                                                placeholder="Current password"
                                            />
                                            <InputError
                                                message={
                                                    errors.current_password
                                                }
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="password">
                                                New password
                                            </Label>
                                            <PasswordInput
                                                id="password"
                                                ref={passwordInput}
                                                name="password"
                                                autoComplete="new-password"
                                                placeholder="New password"
                                                passwordrules={
                                                    props.passwordRules
                                                }
                                            />
                                            <InputError
                                                message={errors.password}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="password_confirmation">
                                                Confirm password
                                            </Label>
                                            <PasswordInput
                                                id="password_confirmation"
                                                name="password_confirmation"
                                                autoComplete="new-password"
                                                placeholder="Confirm password"
                                                passwordrules={
                                                    props.passwordRules
                                                }
                                            />
                                            <InputError
                                                message={
                                                    errors.password_confirmation
                                                }
                                            />
                                        </div>
                                        <Button
                                            type="submit"
                                            disabled={processing}
                                            className="h-10 rounded-lg bg-[#168e8c] px-5 text-xs font-semibold text-white hover:bg-[#117d7c]"
                                        >
                                            {processing
                                                ? 'Saving…'
                                                : 'Save password'}
                                        </Button>
                                    </>
                                )}
                            </Form>
                        )}
                    </Panel>

                    <Panel className="space-y-5">
                        <div>
                            <p className="text-[10px] font-semibold tracking-[0.1em] text-[#71838d] uppercase">
                                Active sessions
                            </p>
                            <p className="mt-3 text-sm font-semibold">
                                Windows · This device
                            </p>
                            <p className="mt-1 text-[11px] text-[#73838d]">
                                Active now
                            </p>
                        </div>
                        <div className="border-t border-[#edf1f3] pt-4">
                            <p className="text-sm font-semibold">
                                Two-factor authentication
                            </p>
                            <p className="mt-1 text-[11px] text-[#73838d]">
                                Additional sign-in protection
                            </p>
                        </div>
                    </Panel>
                </div>

                <Panel>
                    <ManageTwoFactor
                        canManageTwoFactor={props.canManageTwoFactor}
                        requiresConfirmation={props.requiresConfirmation}
                        twoFactorEnabled={props.twoFactorEnabled}
                    />
                </Panel>
                <Panel>
                    <ManagePasskeys
                        canManagePasskeys={props.canManagePasskeys}
                        passkeys={props.passkeys}
                    />
                </Panel>
            </div>
        </>
    );
}
