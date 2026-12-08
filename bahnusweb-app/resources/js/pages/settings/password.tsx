import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, useRef } from 'react';
import { LoaderCircle, LogOut, Package, Store, User, Search, SquarePlus, BookOpen, PlusSquare, FrownIcon } from 'lucide-react';

import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { type SharedData } from '@/types';

export default function Password() {
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    const { data, setData, errors, put, reset, processing, recentlySuccessful } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });


    const { auth } = usePage<SharedData>().props;

    const updatePassword: FormEventHandler = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current?.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current?.focus();
                }
            },
        });
    };

    return (
        <>
            <Head title="Password settings">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="dash-page">
                <div className="dash-layout dash-layout-wide">
                    {/* Side nav */}
                    <aside className="dash-card dash-sidebar">
                        <nav className="flex flex-col gap-2" aria-label="Dashboard">
                            <Link href={route('listings')} className="dash-nav-btn">
                                <Store className="h-4 w-4" aria-hidden="true" />
                                Market
                            </Link>
                            <Link href={route('search')} className="dash-nav-btn">
                                <Search className="h-4 w-4" aria-hidden="true" />
                                Search
                            </Link>
                            {auth.user.role == 'nelayan' && (
                                <>
                                    <Link href={route('my_listings')} className="dash-nav-btn">
                                        <Package className="h-4 w-4" aria-hidden="true" />
                                        My Listings
                                    </Link>
                                    <Link href={route('createlist')} className="dash-nav-btn">
                                        <PlusSquare className="h-4 w-4" aria-hidden="true" />
                                        Create Listing
                                    </Link>
                                    <Link href={route('complaint')} className="dash-nav-btn">
                                        <FrownIcon className="h-4 w-4" aria-hidden="true" />
                                        Complaint
                                    </Link>
                                    <Link href={route('support')} className="dash-nav-btn">
                                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                                        Bantuan & Pelatihan
                                    </Link>
                                </>
                            )}
                            <Link href={route('profile')} className="dash-nav-btn">
                                <User className="h-4 w-4" aria-hidden="true" />
                                Profile
                            </Link>
                            <Link href={route('dashboard')} className="dash-nav-btn dash-nav-btn-active">
                                <Package className="h-4 w-4" aria-hidden="true" />
                                Dashboard
                            </Link>
                        </nav>

                        <Link
                            className="dash-nav-btn dash-nav-btn-logout"
                            method="post"
                            href={route('logout')}
                            as="button"
                            onClick={() => router.flushAll()}
                        >
                            <LogOut className="h-4 w-4" aria-hidden="true" />
                            Log Out
                        </Link>
                    </aside>

                    {/* Password form */}
                    <main className="dash-main">
                        <section className="dash-card dash-section" aria-labelledby="password-heading">
                            <h1 id="password-heading" className="dash-section-title">
                                Update Password
                            </h1>
                            <p className="mt-2 text-sm text-white/80">Ensure your account is using a long, random password to stay secure.</p>

                            <form onSubmit={updatePassword} className="profile-form max-w-lg">
                                <div className="flex flex-col gap-5">
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="current_password" className="auth-label">
                                            Current Password
                                        </Label>
                                        <Input
                                            id="current_password"
                                            ref={currentPasswordInput}
                                            value={data.current_password}
                                            onChange={(e) => setData('current_password', e.target.value)}
                                            type="password"
                                            required
                                            autoComplete="current-password"
                                            disabled={processing}
                                            placeholder="Current password"
                                            className="glass-input"
                                        />
                                        <InputError message={errors.current_password} className="auth-error" />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="password" className="auth-label">
                                            New Password
                                        </Label>
                                        <Input
                                            id="password"
                                            ref={passwordInput}
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            type="password"
                                            required
                                            autoComplete="new-password"
                                            disabled={processing}
                                            placeholder="New password"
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
                                            value={data.password_confirmation}
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                            type="password"
                                            required
                                            autoComplete="new-password"
                                            disabled={processing}
                                            placeholder="Confirm password"
                                            className="glass-input"
                                        />
                                        <InputError message={errors.password_confirmation} className="auth-error" />
                                    </div>
                                </div>

                                <div className="profile-actions">
                                    <button type="submit" className="btn-save" disabled={processing}>
                                        {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                                        Save Password
                                    </button>
                                    {recentlySuccessful && (
                                        <p className="profile-saved" role="status">
                                            Saved.
                                        </p>
                                    )}
                                </div>
                            </form>
                        </section>
                    </main>
                </div>
            </div>
        </>
    );
}