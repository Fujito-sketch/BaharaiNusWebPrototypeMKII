import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Fish,
    FrownIcon,
    LogOut,
    Package,
    PlusSquare,
    Search as SearchIcon,
    ShoppingBag,
    ShoppingCart,
    Store,
    User,
    Search,
    BookOpen
} from 'lucide-react';
import { FormEventHandler, useState } from 'react';

import { type SharedData } from '@/types';

type PublicUser = {
    id: number;
    name: string;
    role: 'pembeli' | 'nelayan';
    created_at: string;
    published_listings_count: number;
};

type PublicListing = {
    id: number;
    seller_id: number;
    title: string;
    fish_type: string;
    weight: number;
    price_per_kg: number;
    collection_date: string;
    location_name: string;
    payment_status: string;
    seller?: {
        id: number;
        name: string;
        role: string;
    } | null;
};

type SearchPageProps = {
    query: string;
    filter: 'all' | 'listings' | 'users';
    users: PublicUser[];
    listings: PublicListing[];
};

const rupiah = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
});

const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

export default function SearchPage({ query = '', filter = 'all', users = [], listings = [] }: SearchPageProps) {
    const { auth } = usePage<SharedData>().props;
    const [searchText, setSearchText] = useState(query);
    const [activeFilter, setActiveFilter] = useState<'all' | 'listings' | 'users'>(filter);

    const runSearch = (nextQuery: string, nextFilter: 'all' | 'listings' | 'users') => {
        router.get(
            route('search'),
            { q: nextQuery, type: nextFilter },
            { preserveState: true, replace: true },
        );
    };

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        runSearch(searchText, activeFilter);
    };

    const handleFilterChange = (nextFilter: 'all' | 'listings' | 'users') => {
        setActiveFilter(nextFilter);
        if (searchText.trim() !== '') {
            runSearch(searchText, nextFilter);
        }
    };

    const hasSearched = query.trim() !== '';

    return (
        <>
            <Head title="Search">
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
                            <Link href={route('listings')} className="dash-nav-btn">
                                <Store className="h-4 w-4" aria-hidden="true" />
                                Market
                            </Link>
                            <Link href={route('search')} className="dash-nav-btn dash-nav-btn-active">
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

                    <main className="dash-main">
                        {/* Form Pencarian & Filter */}
                        <section className="dash-card dash-section">
                            <h2 className="dash-section-title">Cari Listing &amp; Pengguna</h2>

                            <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
                                <input
                                    type="search"
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                    placeholder="Cari nama nelayan, pembeli, jenis ikan, judul, atau lokasi..."
                                    className="glass-input flex-1"
                                    autoFocus
                                />
                                <button type="submit" className="btn-save shrink-0">
                                    <SearchIcon className="h-4 w-4" aria-hidden="true" />
                                    Cari
                                </button>
                            </form>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {(
                                    [
                                        { value: 'all', label: 'Semua' },
                                        { value: 'listings', label: 'Listing Ikan' },
                                        { value: 'users', label: 'Pengguna & Nelayan' },
                                    ] as const
                                ).map((tab) => (
                                    <button
                                        key={tab.value}
                                        type="button"
                                        onClick={() => handleFilterChange(tab.value)}
                                        className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${activeFilter === tab.value
                                            ? 'border-white bg-white text-[#0b4a60]'
                                            : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </section>

                        {!hasSearched ? (
                            <section className="dash-card dash-section dash-section-grow">
                                <p className="text-sm text-white/75">
                                    Ketik kata kunci di atas untuk mencari ikan yang dijual, nelayan, atau pembeli.
                                </p>
                            </section>
                        ) : (
                            <>
                                {/* Hasil Pencarian Pengguna (Data Umum Saja) */}
                                {(activeFilter === 'all' || activeFilter === 'users') && (
                                    <section className="dash-card dash-section">
                                        <h2 className="dash-section-title">
                                            Pengguna &amp; Nelayan ({users.length})
                                        </h2>
                                        <div className="mt-4 overflow-x-auto">
                                            <table className="dash-table">
                                                <thead>
                                                    <tr>
                                                        <th scope="col">Nama</th>
                                                        <th scope="col">Peran</th>
                                                        <th scope="col">Total Listing</th>
                                                        <th scope="col">Bergabung</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {users.length === 0 ? (
                                                        <tr>
                                                            <td colSpan={4} className="text-center text-white/70">
                                                                Tidak ada pengguna yang cocok dengan &ldquo;{query}&rdquo;.
                                                            </td>
                                                        </tr>
                                                    ) : (
                                                        users.map((u) => (
                                                            <tr key={u.id}>
                                                                <td className="font-medium">{u.name}</td>
                                                                <td>
                                                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-0.5 text-xs capitalize">
                                                                        {u.role === 'nelayan' ? (
                                                                            <Fish className="h-3.5 w-3.5" aria-hidden="true" />
                                                                        ) : (
                                                                            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                                                                        )}
                                                                        {u.role}
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    {u.role === 'nelayan'
                                                                        ? `${u.published_listings_count} listing`
                                                                        : '-'}
                                                                </td>
                                                                <td>{formatDate(u.created_at)}</td>
                                                            </tr>
                                                        ))
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </section>
                                )}

                                {/* Hasil Pencarian Listing Ikan */}
                                {(activeFilter === 'all' || activeFilter === 'listings') && (
                                    <section className="dash-card dash-section dash-section-grow">
                                        <h2 className="dash-section-title">Listing Tersedia ({listings.length})</h2>
                                        <div className="mt-4 overflow-x-auto">
                                            <table className="dash-table">
                                                <thead>
                                                    <tr>
                                                        <th scope="col">Judul &amp; Ikan</th>
                                                        <th scope="col">Nelayan</th>
                                                        <th scope="col">Lokasi</th>
                                                        <th scope="col" className="text-right">
                                                            Total Harga
                                                        </th>
                                                        <th scope="col" className="text-right">
                                                            <span className="sr-only">Aksi</span>
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {listings.length === 0 ? (
                                                        <tr>
                                                            <td colSpan={5} className="text-center text-white/70">
                                                                Tidak ada listing yang cocok dengan &ldquo;{query}&rdquo;.
                                                            </td>
                                                        </tr>
                                                    ) : (
                                                        listings.map((item) => (
                                                            <tr key={item.id}>
                                                                <td>
                                                                    <div className="font-medium">{item.title}</div>
                                                                    <div className="text-xs text-white/70">
                                                                        {item.fish_type} • {item.weight} kg
                                                                    </div>
                                                                </td>
                                                                <td>{item.seller?.name ?? 'Nelayan'}</td>
                                                                <td>{item.location_name}</td>
                                                                <td className="text-right">
                                                                    {rupiah.format(item.weight * item.price_per_kg)}
                                                                </td>
                                                                <td className="text-right">
                                                                    {auth.user.role !== 'nelayan' && (
                                                                        <Link
                                                                            href={route('buyer.listing.show', item.id)}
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
                                            </table>
                                        </div>
                                    </section>
                                )}
                            </>
                        )}
                    </main>
                </div>
            </div>
        </>
    );
}