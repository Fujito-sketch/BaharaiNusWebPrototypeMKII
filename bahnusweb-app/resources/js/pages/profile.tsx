import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { AlertCircle, LoaderCircle, LogOut, Package, Search, Store, User, PlusSquare, FrownIcon, BookOpen } from 'lucide-react';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Shape of auth.user for this app (matches your users table).
// `password` is intentionally absent: Laravel hides it from the frontend.
type AuthUser = {
    name: string;
    email: string;
    no_telp: string;
    balance: number;
    role: 'pembeli' | 'nelayan' | 'admin';
    email_verified_at: string | null;
};

const rupiah = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
});

const formatDateTime = (iso: string) =>
    new Date(iso).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export default function Profile() {
    const { auth } = usePage<{ auth: { user: AuthUser } }>().props;
    const user = auth.user;

    // Only the fields a user may edit go into the form state.
    const { data, setData, patch, processing, errors, recentlySuccessful } = useForm({
        name: user.name ?? '',
        email: user.email ?? '',
        no_telp: user.no_telp ?? '',
    });
    const errorMessages = Object.values(errors).filter(Boolean);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        // Starter kit route; make sure its validation also accepts `no_telp`.
        patch(route('profile.update'), { preserveScroll: true });
    };

    return (
        <>
            <Head title="Profile">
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
                            <Link href={route('profile')} className="dash-nav-btn dash-nav-btn-active">
                                <User className="h-4 w-4" aria-hidden="true" />
                                Profile
                            </Link>
                            <Link href={route('dashboard')} className="dash-nav-btn">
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

                    {/* Profile form */}
                    <main className="dash-main">
                        <section className="dash-card dash-section" aria-labelledby="profile-heading">
                            <h1 id="profile-heading" className="dash-section-title">
                                My Profile
                            </h1>
                            {errorMessages.length > 0 && (
                                <div
                                    role="alert"
                                    className="mt-4 flex items-start gap-3 rounded-xl border border-red-300/60 bg-red-500/20 px-4 py-3 text-sm text-red-100"
                                >
                                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-200" aria-hidden="true" />
                                    <div>
                                        <p className="font-semibold text-white">Gagal Menyimpan Perubahan</p>
                                        <ul className="mt-1 list-disc space-y-0.5 pl-4">
                                            {errorMessages.map((msg, idx) => (
                                                <li key={idx}>{msg}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}
                            <form className="profile-form" onSubmit={submit}>
                                <div className="profile-grid">
                                    {/* Editable */}
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="name" className="auth-label">
                                            Full Name
                                        </Label>
                                        <Input
                                            id="name"
                                            type="text"
                                            required
                                            autoComplete="name"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            disabled={processing}
                                            className="glass-input"
                                        />
                                        <InputError message={errors.name} className="auth-error" />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="email" className="auth-label">
                                            Email Address
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            disabled={processing}
                                            className="glass-input"
                                        />
                                        <InputError message={errors.email} className="auth-error" />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="no_telp" className="auth-label">
                                            Phone Number
                                        </Label>
                                        <Input
                                            id="no_telp"
                                            type="tel"
                                            required
                                            autoComplete="tel"
                                            value={data.no_telp}
                                            onChange={(e) => setData('no_telp', e.target.value)}
                                            disabled={processing}
                                            className="glass-input"
                                        />
                                        <InputError message={errors.no_telp} className="auth-error" />
                                    </div>

                                    {/* Read-only: managed by the system, never by the user */}
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="role" className="auth-label">
                                            Role
                                        </Label>
                                        <Input
                                            id="role"
                                            type="text"
                                            readOnly
                                            value={user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                                            className="glass-input"
                                        />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="balance" className="auth-label">
                                            Account Balance
                                        </Label>
                                        <Input id="balance" type="text" readOnly value={rupiah.format(Number(user.balance))} className="glass-input" />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="email_verified_at" className="auth-label">
                                            Email Verified
                                        </Label>
                                        <Input
                                            id="email_verified_at"
                                            type="text"
                                            readOnly
                                            value={user.email_verified_at ? formatDateTime(user.email_verified_at) : 'Not verified yet'}
                                            className="glass-input"
                                        />
                                    </div>

                                    {/* Password: the hash is never sent to the browser, so show a mask and link to the change-password page */}
                                    <div className="grid gap-1.5 md:col-span-2">
                                        <Label htmlFor="password" className="auth-label">
                                            Password
                                        </Label>
                                        <div className="profile-password-row">
                                            <Input id="password" type="password" readOnly value="••••••••" className="glass-input" />
                                            <Link href={route('password.edit')} className="profile-link">
                                                Change password
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div className="profile-actions">
                                    <button type="submit" className="btn-save" disabled={processing}>
                                        {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                                        Save Changes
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