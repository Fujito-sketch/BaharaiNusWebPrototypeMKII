import { Head, Link, router, usePage } from '@inertiajs/react';
import { BookOpen, LogOut, Package, Search, ShoppingCart, Store, User, Eye, PlusSquare, FrownIcon } from 'lucide-react';

import { type SharedData } from '@/types';

// ---- Hardcoded placeholder data (replace with props from your controller) ----
const accountBalance = 12500000;

type Listing = {
    id: number;
    title: string;
    fish_type?: string;
    weight: number;
    price_per_kg: number;
    collection_date: string;
    location_name?: string;
    seller?: {
        name: string;
    } | null;
};
const rupiah = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
});

const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

export default function Market({ listings = [] }: { listings?: Listing[] }) {
    const { auth } = usePage<SharedData>().props;

    // Placeholder: replace with the real purchase logic (e.g. router.post(route('...'), { listing: listing.id }))
    const handleBuy = (listing: Listing) => {
        console.info('Buy clicked (placeholder):', listing.id);
    };

    return (
        <>
            <Head title="Market">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="dash-page">
                {/* Top segment */}
                <header className="dash-header">
                    <Link href={route('dashboard')} className="dash-logo-chip">
                        <img src="/images/logo.png" alt="Bahari Nusantara" className="h-12 w-auto p-0 sm:h-14" />
                    </Link>

                    <Link href={route('search')} className="dash-search-pill">
                        <Search className="h-4 w-4 text-[#154c5b]" aria-hidden="true" />
                        <span>Search</span>
                    </Link>
                </header>
                {/* Two horizontal segments: side nav + main */}
                <div className="dash-layout dash-layout-wide">
                    {/* Side nav */}
                    <aside className="dash-card dash-sidebar">
                        <nav className="flex flex-col gap-2" aria-label="Dashboard">
                            {/* TODO: placeholders, point these at real routes */}
                            <Link href={route('search')} className="dash-nav-btn">
                                <Search className="h-4 w-4" aria-hidden="true" />
                                Search
                            </Link>
                            <Link href={route('profile')} className="dash-nav-btn">
                                <User className="h-4 w-4" aria-hidden="true" />
                                Profile
                            </Link>
                            <Link href="#" className="dash-nav-btn dash-nav-btn-active" aria-current="page">
                                <Store className="h-4 w-4" aria-hidden="true" />
                                Market
                            </Link>
                            {(auth.user.role == 'nelayan') &&
                                (<>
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
                                )
                            }
                            <Link href={route('dashboard')} className="dash-nav-btn">
                                <Package className="h-4 w-4" aria-hidden="true" />
                                Dashboard
                            </Link>
                        </nav>

                        {/* Same logout behaviour as the starter kit's user menu */}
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

                    {/* Main: balance + listings (now spans the old weather column too) */}
                    <main className="dash-main">
                        <div className="dash-greeting-row">
                            <div>
                                <h1 className="dash-greeting-title">
                                    Hallo, <span className="dash-greeting-name">{auth?.user?.name ?? 'there'}</span>
                                </h1>
                                <p className="dash-greeting-sub">
                                    Jelajahi hasil tangkapan segar dari nelayan Bahari Nusantara.
                                </p>
                            </div>
                        </div>
                        <section className="dash-card dash-section" aria-labelledby="balance-heading">
                            <h2 id="balance-heading" className="dash-section-title">
                                Account Balance
                            </h2>
                            <p className="dash-balance">{rupiah.format(auth?.user?.balance ?? 'cash idfk')}</p>
                        </section>

                        <section className="dash-card dash-section dash-section-grow" aria-labelledby="listings-heading">
                            <h2 id="listings-heading" className="dash-section-title">
                                Available Listings
                            </h2>
                            <div className="mt-4 overflow-x-auto">
                                <table className="dash-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">Hasil Tangkapan</th>
                                            <th scope="col">Berat & Harga/kg</th>
                                            <th scope="col">TPI & Tanggal</th>
                                            <th scope="col" className="text-right">
                                                Total Harga
                                            </th>
                                            <th scope="col" className="text-right">
                                                <span className="sr-only">Action</span>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {listings.length === 0 ? (
                                            <tr>
                                                <td colSpan={5} className="text-center text-white/70">
                                                    Belum ada ikan yang dijual saat ini.
                                                </td>
                                            </tr>
                                        ) : (
                                            listings.map((listing) => (
                                                <tr key={listing.id}>
                                                    <td>
                                                        <p className="font-semibold text-white">
                                                            {listing?.title ?? 'Nelayan'}
                                                        </p>
                                                        <p className="text-xs text-white/75">
                                                            {listing?.fish_type ?? 'Ikan'} • Nelayan:{' '}
                                                            {listing?.seller?.name ?? '-'}
                                                        </p>
                                                    </td>
                                                    <td>
                                                        <p className="font-medium text-white">{listing.weight} kg</p>
                                                        <p className="text-xs text-white/75">
                                                            {rupiah.format(listing.price_per_kg)}/kg
                                                        </p>
                                                    </td>
                                                    <td>
                                                        <p className="text-white">
                                                            {listing?.location_name ?? 'TPI'}
                                                        </p>
                                                        <time
                                                            dateTime={listing.collection_date}
                                                            className="text-xs text-white/75"
                                                        >
                                                            {formatDate(listing.collection_date)}
                                                        </time>
                                                    </td>
                                                    <td className="text-right font-semibold">
                                                        {rupiah.format(listing.weight * listing.price_per_kg)}
                                                    </td>
                                                    <td className="text-right">
                                                        {auth.user.role == 'nelayan' ? (
                                                            <button
                                                                type="button"
                                                                className="btn-buy"
                                                                onClick={() => handleBuy(listing)}
                                                            >
                                                                <Eye className="h-4 w-4" aria-hidden="true" />
                                                                Inspect
                                                            </button>
                                                        ) : (
                                                            <Link
                                                                href={route('buyer.listing.show', listing.id)}
                                                                className="btn-buy"
                                                            >
                                                                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                                                                Buy
                                                            </Link>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table></div>
                        </section>
                    </main>
                </div>
            </div>
        </>
    );
}