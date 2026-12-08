import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <>
            <Head title="Forgot password">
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
                        <h1 className="auth-title">Forgot Password</h1>
                        <p className="auth-subtitle">Enter your email to receive a password reset link</p>
                    </div>

                    {status && (
                        <div className="auth-status" role="status">
                            {status}
                        </div>
                    )}

                    <form className="mt-8 flex flex-col gap-6" onSubmit={submit}>
                        <div className="grid gap-1.5">
                            <Label htmlFor="email" className="auth-label">
                                Email Address
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="off"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                disabled={processing}
                                placeholder="email@example.com"
                                className="glass-input"
                            />
                            <InputError message={errors.email} className="auth-error" />
                        </div>

                        <button type="submit" className="btn-journey" tabIndex={2} disabled={processing}>
                            {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                            Email Password Reset Link
                        </button>

                        <p className="auth-footer-text">
                            Or, return to{' '}
                            <TextLink href={route('login')} tabIndex={3} className="auth-link">
                                log in
                            </TextLink>
                        </p>
                    </form>
                </div>
            </div>
        </>
    );
}