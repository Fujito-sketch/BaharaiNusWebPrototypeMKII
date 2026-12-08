import { Head, Link, router, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { LogOut, Package, Search, Store, User, PlusSquare, FrownIcon, BookOpen } from 'lucide-react';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';

const rupiah = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
});

export default function CreateListing() {
    const { auth } = usePage<SharedData>().props;
    // `payment_file` is the uploaded File; on the server you'd store it and fill
    // payment_filepath / payment_filename from it.
    const { data, setData, errors, post } = useForm({
        seller_id: auth.user.id,
        title: '',
        fish_type: '',
        weight: '',
        price_per_kg: '',
        collection_date: '',
        payment_file: null as File | null,
        location_name: '',
        location_link: '',
    });

    const estimatedTotal = Number(data.weight || 0) * Number(data.price_per_kg || 0);

    // Placeholder: no real submit yet.
    // When ready: post(route('listings.store'), { forceFormData: true });
    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('newlist'), { forceFormData: true })
        console.info('Submit clicked (placeholder):', data);
    };

    return (
        <>
            <Head title="Create Listing">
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
                                    <Link href={route('createlist')} className="dash-nav-btn dash-nav-btn-active">
                                        <PlusSquare className="h-4 w-4" aria-hidden="true" />
                                        Create Listing
                                    </Link>
                                    <Link href={route('complaint')} className="dash-nav-btn ">
                                        <FrownIcon className="h-4 w-4" aria-hidden="true" />
                                        Complaint
                                    </Link>
                                    <Link href={route('support')} className="dash-nav-btn">
                                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                                        Bantuan & Pelatihan
                                    </Link>
                                </>
                            )}
                            <Link href={route('profile')} className="dash-nav-btn ">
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
                    {/* Listing form */}
                    <main className="dash-main">
                        <section className="dash-card dash-section" aria-labelledby="listing-heading">
                            <h1 id="listing-heading" className="dash-section-title">
                                Create Listing
                            </h1>

                            <form className="profile-form" onSubmit={submit}>
                                <div className="profile-grid">
                                    <div className="grid gap-1.5 md:col-span-2">
                                        <Label htmlFor="title" className="auth-label">
                                            Title
                                        </Label>
                                        <Input
                                            id="title"
                                            type="text"
                                            required
                                            value={data.title}
                                            onChange={(e) => setData('title', e.target.value)}
                                            placeholder="e.g. Fresh tuna from Pelabuhan Ratu"
                                            className="glass-input"
                                        />
                                        <InputError message={errors.title} className="auth-error" />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="fish_type" className="auth-label">
                                            Fish Type
                                        </Label>
                                        <Input
                                            id="fish_type"
                                            type="text"
                                            required
                                            value={data.fish_type}
                                            onChange={(e) => setData('fish_type', e.target.value)}
                                            placeholder="e.g. Tuna"
                                            className="glass-input"
                                        />
                                        <InputError message={errors.fish_type} className="auth-error" />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="collection_date" className="auth-label">
                                            Collection Date
                                        </Label>
                                        <Input
                                            id="collection_date"
                                            type="date"
                                            required
                                            value={data.collection_date}
                                            onChange={(e) => setData('collection_date', e.target.value)}
                                            className="glass-input"
                                        />
                                        <InputError message={errors.collection_date} className="auth-error" />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="weight" className="auth-label">
                                            Weight (kg)
                                        </Label>
                                        <Input
                                            id="weight"
                                            type="number"
                                            inputMode="numeric"
                                            min={1}
                                            step={1}
                                            required
                                            value={data.weight}
                                            onChange={(e) => setData('weight', e.target.value)}
                                            placeholder="50"
                                            className="glass-input"
                                        />
                                        <InputError message={errors.weight} className="auth-error" />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="price_per_kg" className="auth-label">
                                            Price per kg (Rp)
                                        </Label>
                                        <Input
                                            id="price_per_kg"
                                            type="number"
                                            inputMode="numeric"
                                            min={1}
                                            step={1}
                                            required
                                            value={data.price_per_kg}
                                            onChange={(e) => setData('price_per_kg', e.target.value)}
                                            placeholder="45000"
                                            className="glass-input"
                                        />
                                        <InputError message={errors.price_per_kg} className="auth-error" />
                                    </div>

                                    <p className="listing-total md:col-span-2" aria-live="polite">
                                        Estimated total: <strong>{rupiah.format(estimatedTotal)}</strong>
                                    </p>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="location_name" className="auth-label">
                                            Location Name
                                        </Label>
                                        <Input
                                            id="location_name"
                                            type="text"
                                            required
                                            value={data.location_name}
                                            onChange={(e) => setData('location_name', e.target.value)}
                                            placeholder="e.g. TPI Pelabuhan Ratu"
                                            className="glass-input"
                                        />
                                        <InputError message={errors.location_name} className="auth-error" />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="location_link" className="auth-label">
                                            Location Link
                                        </Label>
                                        <Input
                                            id="location_link"
                                            type="url"
                                            required
                                            value={data.location_link}
                                            onChange={(e) => setData('location_link', e.target.value)}
                                            placeholder="https://maps.google.com/..."
                                            className="glass-input"
                                        />
                                        <InputError message={errors.location_link} className="auth-error" />
                                    </div>

                                    <div className="grid gap-1.5 md:col-span-2">
                                        <Label htmlFor="payment_file" className="auth-label">
                                            Payment Image (JPG / PNG / WebP)
                                        </Label>
                                        <Input
                                            id="payment_file"
                                            type="file"
                                            required
                                            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                                            onChange={(e) => setData('payment_file', e.target.files?.[0] ?? null)}
                                            className="glass-input glass-file"
                                        />
                                        <InputError message={errors.payment_file} className="auth-error" />
                                    </div>
                                </div>

                                <div className="profile-actions">
                                    <button type="submit" className="btn-save">
                                        Create Listing
                                    </button>
                                </div>
                            </form>
                        </section>
                    </main>
                </div>
            </div>
        </>
    );
}