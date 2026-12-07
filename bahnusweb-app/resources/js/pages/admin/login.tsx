import { Head, useForm } from '@inertiajs/react';
import { AlertCircle, Shield } from 'lucide-react';
import { FormEventHandler } from 'react';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function AdminLogin() {
    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        password: '',
    });

    const errorMessages = Object.values(errors).filter(Boolean);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (processing || !data.username.trim() || !data.password) {
            return;
        }
        post(route('admin.login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Admin Access">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="auth-bg">
                <img src="/images/logo.png" alt="Bahari Nusantara" className="auth-logo" />

                <div className="auth-glass-card">
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10">
                            <Shield className="h-6 w-6 text-white" aria-hidden="true" />
                        </div>
                        <h1 className="auth-title">Admin Panel</h1>
                        <p className="auth-subtitle">Masukkan username dan password, lalu tekan Enter.</p>
                    </div>

                    {errorMessages.length > 0 && (
                        <div
                            role="alert"
                            className="mt-5 flex items-start gap-3 rounded-xl border border-red-300/60 bg-red-500/20 px-4 py-3 text-sm text-red-100"
                        >
                            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-200" aria-hidden="true" />
                            <div>
                                <p className="font-semibold text-white">Akses Ditolak</p>
                                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                                    {errorMessages.map((msg, idx) => (
                                        <li key={idx}>{msg}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}

                    <form className="mt-6 flex flex-col gap-4" onSubmit={submit}>
                        <div className="grid gap-1.5">
                            <Label htmlFor="username" className="auth-label">
                                Username
                            </Label>
                            <Input
                                id="username"
                                type="text"
                                required
                                autoFocus
                                autoComplete="username"
                                value={data.username}
                                onChange={(e) => setData('username', e.target.value)}
                                disabled={processing}
                                placeholder="admin"
                                className="glass-input"
                            />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="password" className="auth-label">
                                Password
                            </Label>
                            <Input
                                id="password"
                                type="password"
                                required
                                autoComplete="current-password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                disabled={processing}
                                placeholder="••••••••"
                                className="glass-input"
                            />
                        </div>

                        {/* Tombol submit disembunyikan secara visual — tekan Enter di keyboard untuk masuk */}
                        <button type="submit" className="sr-only" tabIndex={-1} aria-hidden="true" />
                    </form>
                </div>
            </div>
        </>
    );
}