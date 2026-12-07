import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, LoaderCircle, LogOut, Package, Search, Store, Upload, User } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type SharedData } from '@/types';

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

export default function BuyerListingDetails({ listing }: { listing: ListingDetail }) {
    const { auth } = usePage<SharedData>().props;
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const { data, setData, post, processing, errors } = useForm({
        payment_proof: null as File | null,
    });

    const totalPrice = listing.weight * listing.price_per_kg;

    const handleFileChange = (file: File | null) => {
        setData('payment_proof', file);
        if (file && file.type.startsWith('image/')) {
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            setPreviewUrl(null);
        }
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(
            route('buyer.listing.buy', {
                buyer_id: auth.user.id,
                listing_id: listing.id,
                seller_id: listing.seller_id,
            }),
            {
                forceFormData: true,
            },
        );
    };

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
                            <Link href={route('search')} className="dash-nav-btn">
                                <Search className="h-4 w-4" aria-hidden="true" />
                                Search
                            </Link>
                            <Link href={route('profile')} className="dash-nav-btn">
                                <User className="h-4 w-4" aria-hidden="true" />
                                Profile
                            </Link>
                            <Link href={route('listings')} className="dash-nav-btn dash-nav-btn-active">
                                <Store className="h-4 w-4" aria-hidden="true" />
                                Market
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

                    <main className="dash-main">
                        {/* Info Ikan & Info Pembayaran Nelayan */}
                        <section className="dash-card dash-section">
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="dash-section-title">Detail Pembelian: {listing.title}</h2>
                                <Link href={route('listings')} className="btn-buy">
                                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                                    Kembali ke Market
                                </Link>
                            </div>

                            <div className="grid gap-2 text-sm text-white/90">
                                <p>
                                    <strong>Penjual (Nelayan):</strong> {listing.seller?.name ?? '-'}
                                </p>
                                <p>
                                    <strong>No. HP Nelayan:</strong> {listing.seller?.no_telp ?? '-'}
                                </p>
                                <p>
                                    <strong>Jenis Ikan:</strong> {listing.fish_type}
                                </p>
                                <p>
                                    <strong>Berat:</strong> {listing.weight} kg
                                </p>
                                <p>
                                    <strong>Harga per kg:</strong> {rupiah.format(listing.price_per_kg)}
                                </p>
                                <p>
                                    <strong>Total yang Harus Dibayar:</strong> {rupiah.format(totalPrice)}
                                </p>
                                <p>
                                    <strong>Lokasi Pengambilan:</strong> {listing.location_name}
                                </p>
                            </div>

                            {listing.payment_filepath && (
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
                            )}
                        </section>

                        {/* Form Upload Bukti Transaksi Pembeli */}
                        <section className="dash-card dash-section dash-section-grow">
                            <h2 className="dash-section-title">Upload Bukti Transaksi</h2>

                            <form className="profile-form" onSubmit={submit}>
                                <div className="grid gap-2">
                                    <Label htmlFor="payment_proof" className="auth-label">
                                        Pilih Gambar Bukti Transfer (JPG / PNG / WebP / PDF, maks 5MB)
                                    </Label>
                                    <Input
                                        id="payment_proof"
                                        type="file"
                                        required
                                        accept="image/*,.pdf"
                                        onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                                        disabled={processing}
                                        className="glass-input glass-file"
                                    />
                                    <InputError message={errors.payment_proof} className="auth-error" />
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
                                        disabled={processing || !data.payment_proof}
                                    >
                                        {processing ? (
                                            <LoaderCircle className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <Upload className="h-4 w-4" aria-hidden="true" />
                                        )}
                                        Kirim Bukti &amp; Beli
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