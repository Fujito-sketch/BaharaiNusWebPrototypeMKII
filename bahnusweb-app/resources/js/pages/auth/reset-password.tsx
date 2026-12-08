import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface ResetPasswordProps {
    token: string;
    email: string;
}

interface ResetPasswordForm {
    token: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export default function ResetPassword({ token, email }: ResetPasswordProps) {
    const { data, setData, post, processing, errors, reset } = useForm<ResetPasswordForm>({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.store'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Reset password">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&family=Poppins:wght@600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="auth-bg">
                <img src="/images/logo.png" alt="Bahari Nusantara" className="auth-logo" />

                <div className="auth-glass-card">
                    <div className="text-center">
                        <h1 className="auth-title">Reset Password</h1>
                        <p className="auth-subtitle">Please enter your new password below</p>
                    </div>

                    <form className="mt-8 flex flex-col gap-4" onSubmit={submit}>
                        <div className="grid gap-1.5">
                            <Label htmlFor="email" className="auth-label">
                                Email
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                autoComplete="email"
                                value={data.email}
                                readOnly
                                onChange={(e) => setData('email', e.target.value)}
                                className="glass-input"
                            />
                            <InputError message={errors.email} className="auth-error" />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="password" className="auth-label">
                                Password
                            </Label>
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="new-password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                disabled={processing}
                                placeholder="Password"
                                className="glass-input"
                            />
                            <InputError message={errors.password} className="auth-error" />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="password_confirmation" className="auth-label">
                                Confirm Password
                            </Label>
                            <Input
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                required
                                tabIndex={2}
                                autoComplete="new-password"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                disabled={processing}
                                placeholder="Confirm password"
                                className="glass-input"
                            />
                            <InputError message={errors.password_confirmation} className="auth-error" />
                        </div>

                        <button type="submit" className="btn-journey mt-2" tabIndex={3} disabled={processing}>
                            {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                            Reset Password
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}