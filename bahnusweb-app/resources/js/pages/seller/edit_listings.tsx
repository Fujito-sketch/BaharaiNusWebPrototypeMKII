import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, LoaderCircle, LogOut, Package, Store, Upload, User, FrownIcon, PlusSquare } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type SharedData } from '@/types';
//remember me..
type ListingDetail = {
    id: number;
    seller_id: number;
    title: string;
    fish_type: string;
    weight: number;
    price_per_kg: number;
    collection_date: string;
    location_name: string;
    location_link: string;
    payment_filepath: string | null;
    payment_filename: string | null;
    payment_status: string;
    proof_filepath: string | null;
    proof_filename: string | null;
    seller?: {
        name: string;
        no_telp: string;
    } | null;
};

const rupiah = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
});

export default function UpdateListingDetails({ listing }: { listing: ListingDetail }) {
    const { auth } = usePage<SharedData>().props;
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const { data, setData, errors, post, processing } = useForm({
        seller_id: auth.user.id,
        title: listing.title,
        fish_type: listing.fish_type,
        weight: listing.weight,
        price_per_kg: listing.price_per_kg,
        collection_date: listing.collection_date,
        payment_filepath: null as File | null,
        payment_name: null as File | null,
        location_name: listing.location_name,
        location_link: listing.location_link,
        payment_status: listing.payment_status
    });

    const totalPrice = listing.weight * listing.price_per_kg;

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(
            route('update_listing', { id: listing.id }),
            {
                forceFormData: true,
            },
        );
    };

    const approve: FormEventHandler = () => {
        post(
            route('approve', { id: listing.id, sell_id: auth.user.id })
        );
    }

    const handleFileChange = (file: File | null) => {
        setData('payment_filepath', file);
        if (file && file.type.startsWith('image/')) {
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            setPreviewUrl(null);
        }
    };

    const estimatedTotal = Number(data.weight || 0) * Number(data.price_per_kg || 0);

    return (
        <>
            <Head title={`Beli - ${listing.title}`}>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="dash-page">
                <header className="dash-card dash-header">
                    <div className="dash-logo-chip">
                        <img src="/images/logo.png" alt="Bahari Nusantara" className="h-15 w-auto p-0" />
                    </div>
                    <h1 className="dash-title">Hello, {auth?.user?.name ?? 'there'}!</h1>
                </header>

                <div className="dash-layout dash-layout-wide">
                    <aside className="dash-card dash-sidebar">
                        <nav className="flex flex-col gap-2" aria-label="Dashboard">
                            <Link href={route('profile')} className="dash-nav-btn">
                                <User className="h-4 w-4" aria-hidden="true" />
                                Profile
                            </Link>
                            <Link href={route('listings')} className="dash-nav-btn" aria-current="page">
                                <Store className="h-4 w-4" aria-hidden="true" />
                                Market
                            </Link>
                            {(auth.user.role == 'nelayan') &&
                                (<>
                                    <Link href={route('my_listings')} className="dash-nav-btn dash-nav-btn-active">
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
                                </>
                                )
                            }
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

                    <main className="dash-main">
                        {/* Info Ikan & Info Pembayaran Nelayan */}
                        <section className="dash-card dash-section">
                            <div className="mb-4 flex items-center justify-between">
                                <Link href={route('my_listings')} className="btn-buy">
                                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                                    Kembali ke Market
                                </Link>
                            </div>
                            {(listing.proof_filepath != null) && (
                                <div className="grid gap-3 text-sm text-white/90">
                                    <Label htmlFor="title" className="auth-label">
                                        Judul Listing :
                                    </Label>
                                    <Input
                                        id="title"
                                        type="text"
                                        required
                                        value={data.title}
                                        disabled
                                        onChange={(e) => setData('title', e.target.value)}
                                        placeholder="Jual Ikan Salmon Murah"
                                        className="glass-input"
                                    />
                                    <Label htmlFor="jenis_ikan" className="auth-label">
                                        Jenis Ikan
                                    </Label>
                                    <Input
                                        id="jenis_ikan"
                                        type="text"
                                        required
                                        value={data.fish_type}
                                        disabled
                                        onChange={(e) => setData('fish_type', e.target.value)}
                                        placeholder="e.g. Fresh tuna from Pelabuhan Ratu"
                                        className="glass-input"
                                    />
                                    <Label htmlFor="berat" className="auth-label">
                                        Berat :
                                    </Label>
                                    <Input
                                        id="berat"
                                        type="number"
                                        required
                                        value={data.weight}
                                        disabled
                                        onChange={(e) => setData('weight', e.target.valueAsNumber)}
                                        placeholder="22"
                                        className="glass-input"
                                    />
                                    <Label htmlFor="price" className="auth-label">
                                        harga Per KG :
                                    </Label>
                                    <Input
                                        id="price"
                                        type="number"
                                        required
                                        value={data.price_per_kg}
                                        disabled
                                        onChange={(e) => setData('price_per_kg', e.target.valueAsNumber)}
                                        placeholder="40.000"
                                        className="glass-input"
                                    />
                                    <Label htmlFor="total" className="auth-label">
                                        Harga Total :
                                    </Label>
                                    <Input
                                        id="total"
                                        type="text"
                                        required
                                        disabled
                                        value={estimatedTotal}
                                        placeholder="22"
                                        className="glass-input"
                                    />
                                    <Label htmlFor="lok" className="auth-label">
                                        Lokasi Pengambilan :
                                    </Label>
                                    <Input
                                        id="lok"
                                        type="text"
                                        required
                                        value={data.location_name}
                                        disabled
                                        onChange={(e) => setData('location_name', e.target.value)}
                                        placeholder="22"
                                        className="glass-input"
                                    />
                                    <Input
                                        id="berat"
                                        type="text"
                                        required
                                        value={data.location_link}
                                        disabled
                                        onChange={(e) => setData('location_link', e.target.value)}
                                        placeholder="22"
                                        className="glass-input"
                                    />
                                    <Label htmlFor="status" className="auth-label">
                                        Status Pembayaran :
                                    </Label>
                                    <Input
                                        id="status"
                                        type="text"
                                        disabled
                                        value={data.payment_status}
                                        placeholder="22"
                                        className="glass-input"
                                    />
                                </div>
                            ) ||
                                (
                                    <div className="grid gap-3 text-sm text-white/90">
                                        <Label htmlFor="title" className="auth-label">
                                            Judul Listing :
                                        </Label>
                                        <Input
                                            id="title"
                                            type="text"
                                            required
                                            value={data.title}
                                            onChange={(e) => setData('title', e.target.value)}
                                            placeholder="Jual Ikan Salmon Murah"
                                            className="glass-input"
                                        />
                                        <Label htmlFor="jenis_ikan" className="auth-label">
                                            Jenis Ikan
                                        </Label>
                                        <Input
                                            id="jenis_ikan"
                                            type="text"
                                            required
                                            value={data.fish_type}
                                            onChange={(e) => setData('fish_type', e.target.value)}
                                            placeholder="e.g. Fresh tuna from Pelabuhan Ratu"
                                            className="glass-input"
                                        />
                                        <Label htmlFor="berat" className="auth-label">
                                            Berat :
                                        </Label>
                                        <Input
                                            id="berat"
                                            type="number"
                                            required
                                            value={data.weight}
                                            onChange={(e) => setData('weight', e.target.valueAsNumber)}
                                            placeholder="22"
                                            className="glass-input"
                                        />
                                        <Label htmlFor="price" className="auth-label">
                                            harga Per KG :
                                        </Label>
                                        <Input
                                            id="price"
                                            type="number"
                                            required
                                            value={data.price_per_kg}
                                            onChange={(e) => setData('price_per_kg', e.target.valueAsNumber)}
                                            placeholder="40.000"
                                            className="glass-input"
                                        />
                                        <Label htmlFor="total" className="auth-label">
                                            Harga Total :
                                        </Label>
                                        <Input
                                            id="total"
                                            type="text"
                                            required
                                            disabled
                                            value={estimatedTotal}
                                            placeholder="22"
                                            className="glass-input"
                                        />
                                        <Label htmlFor="lok" className="auth-label">
                                            Lokasi Pengambilan :
                                        </Label>
                                        <Input
                                            id="lok"
                                            type="text"
                                            required
                                            value={data.location_name}
                                            onChange={(e) => setData('location_name', e.target.value)}
                                            placeholder="22"
                                            className="glass-input"
                                        />
                                        <Input
                                            id="berat"
                                            type="text"
                                            required
                                            value={data.location_link}
                                            onChange={(e) => setData('location_link', e.target.value)}
                                            placeholder="22"
                                            className="glass-input"
                                        />
                                        <Label htmlFor="status" className="auth-label">
                                            Status Pembayaran :
                                        </Label>
                                        <Input
                                            id="status"
                                            type="text"
                                            disabled
                                            value={data.payment_status}
                                            placeholder="22"
                                            className="glass-input"
                                        />
                                    </div>
                                )
                            }

                            {listing.payment_filepath && (
                                <div className='gap-3'>
                                    <div className="mt-5">
                                        <p className="mb-2 text-sm font-semibold text-white">
                                            Info / QR Pembayaran dari Nelayan:
                                        </p>
                                        <img
                                            src={`/storage/${listing.payment_filepath}`}
                                            alt="Info pembayaran nelayan"
                                            className="max-h-72 rounded-xl border border-white/25 object-contain"
                                        />
                                    </div>
                                    {(listing.proof_filepath != null) && (
                                        <div className="mt-5">
                                            <p className="mb-2 text-sm font-semibold text-white">
                                                Bukti Pembayaran :
                                            </p>
                                            <img
                                                src={`/storage/${listing.proof_filepath}`}
                                                alt="Info pembayaran nelayan"
                                                className="max-h-72 rounded-xl border border-white/25 object-contain"
                                            />
                                            <form className="profile-form" onSubmit={approve}>
                                                <div className="grid gap-2">
                                                    <div className="profile-actions">
                                                        {(listing.payment_status == "paid") && (
                                                            <button
                                                                type="submit"
                                                                className="btn-save"
                                                                disabled
                                                            >
                                                                Pembayaran Sudah Diterima
                                                            </button>
                                                        ) || (
                                                                <button
                                                                    type="submit"
                                                                    className="btn-save"
                                                                >
                                                                    Terima Bukti Pembayaran
                                                                </button>
                                                            )}
                                                    </div>
                                                </div>
                                            </form>
                                        </div>
                                    ) || (
                                            <div>
                                                <br />
                                                <p className="mb-2 text-sm font-semibold text-white">
                                                    Belum Ada Yang Membeli...
                                                </p>
                                            </div>
                                        )}
                                </div>
                            )}
                        </section>

                        {/* Form Upload Bukti Transaksi Pembeli */}
                        <section className="dash-card dash-section dash-section-grow">
                            <h2 className="dash-section-title">Update Gambar Sarana Transaksi</h2>

                            <form className="profile-form" onSubmit={submit}>
                                <div className="grid gap-2">
                                    <Label htmlFor="payment_filepath" className="auth-label">
                                        Pilih Gambar Transfer Baru (JPG / PNG / WebP / PDF, maks 5MB)
                                    </Label>
                                    <Input
                                        id="payment_filepath"
                                        type="file"
                                        required
                                        accept="image/*,.pdf"
                                        onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                                        disabled={processing}
                                        className="glass-input glass-file"
                                    />
                                    <InputError message={errors.payment_filepath} className="auth-error" />
                                </div>

                                {previewUrl && (
                                    <div className="mt-4">
                                        <p className="mb-2 text-sm text-white/80">
                                            Pratinjau gambar yang akan dikirim:
                                        </p>
                                        <img
                                            src={previewUrl}
                                            alt="Pratinjau bukti transaksi"
                                            className="max-h-72 rounded-xl border border-white/25 object-contain"
                                        />
                                    </div>
                                )}

                                <div className="profile-actions">
                                    <button
                                        type="submit"
                                        className="btn-save"
                                        disabled={processing || !data.payment_filepath}
                                    >
                                        Perbarui Data Listing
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