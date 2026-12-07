import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Cloud,
    BookOpen,
    CloudRain,
    CloudSun,
    Droplets,
    FrownIcon,
    LogOut,
    MapPin,
    Package,
    PlusSquare,
    Search,
    Store,
    Sun,
    User,
    Wallet,
    Waves,
    Wind,
} from 'lucide-react';
import { type SharedData } from '@/types';

type WeatherData = {
    temperature: number | null;
    humidity: number | null;
    location?: string | null;
    wind_speed?: number | null;
    wind_direction?: string | null;
    wave_height?: string | null;
    sea_status?: string | null;
};
function getWeatherIndicator(weather?: WeatherData) {
    if (weather?.temperature == null || weather?.humidity == null) {
        return { label: 'Unavailable', Icon: Cloud };
    }
    if (weather.humidity >= 85) {
        return { label: 'Rainy', Icon: CloudRain };
    }
    if (weather.humidity >= 70) {
        return { label: 'Cloudy', Icon: Cloud };
    }
    if (weather.temperature < 26) {
        return { label: 'Cool', Icon: CloudSun };
    }
    return { label: 'Sunny', Icon: Sun };
}

type TransactionItem = {
    id: number;
    username: string;
    title?: string;
    date: string;
    price: number;
};

const rupiah = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
});

const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

export default function Dashboard({
    weather,
    transactions = [],
}: {
    weather?: WeatherData;
    transactions?: TransactionItem[];
}) {
    const { auth } = usePage<SharedData>().props;
    const weatherIndicator = getWeatherIndicator(weather);
    const WeatherIcon = weatherIndicator.Icon;
    const userBalance = Number((auth?.user as { balance?: number } | undefined)?.balance ?? 0);

    return (
        <>
            <Head title="Dashboard">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="dash-page">
                {/* Top bar bersih seperti Figma: Logo di kiri + Search Pill di kanan */}
                <header className="dash-header">
                    <Link href={route('dashboard')} className="dash-logo-chip">
                        <img src="/images/logo.png" alt="Bahari Nusantara" className="h-12 w-auto p-0 sm:h-14" />
                    </Link>

                    <Link href={route('search')} className="dash-search-pill">
                        <Search className="h-4 w-4 text-[#154c5b]" aria-hidden="true" />
                        <span>Search</span>
                    </Link>
                </header>

                {/* 2 kolom: Sidebar kiri + Area Utama kanan */}
                <div className="dash-layout dash-layout-wide">
                    {/* Side nav */}
                    <aside className="dash-card dash-sidebar">
                        <nav className="flex flex-col gap-2" aria-label="Dashboard">
                            <Link href={route('dashboard')} className="dash-nav-btn dash-nav-btn-active">
                                <Package className="h-4 w-4" aria-hidden="true" />
                                Dashboard
                            </Link>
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

                    {/* Main: Sapaan + Pill Cuaca BMKG, Balance (Nelayan), Past Transactions */}
                    <main className="dash-main">
                        <div className="dash-greeting-row">
                            <div>
                                <h1 className="dash-greeting-title">
                                    Hallo, <span className="dash-greeting-name">{auth?.user?.name ?? 'there'}</span>
                                </h1>
                                <p className="dash-greeting-sub">
                                    Pantau aktivitas dan transaksi Bahari Nusantara kamu di sini.
                                </p>
                            </div>

                            {/* Pill Cuaca BMKG Real-Time */}
                            {/* Pill Cuaca Laut & Gelombang BMKG Real-Time */}
                            <aside className="dash-weather-pill" aria-label="Weather BMKG">
                                <div className="dash-weather-icon-badge">
                                    <WeatherIcon className="h-6 w-6" aria-hidden="true" />
                                </div>
                                <div>
                                    <p className="text-lg font-bold leading-tight text-white">
                                        {weather?.temperature !== null && weather?.temperature !== undefined
                                            ? `${weather.temperature}°C`
                                            : '--°C'}
                                    </p>
                                    <p className="text-xs text-white/80">{weatherIndicator.label}</p>
                                </div>
                                <div className="border-l border-white/25 pl-3">
                                    <p className="flex items-center gap-1 text-xs font-medium text-white">
                                        <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                                        {weather?.humidity !== null && weather?.humidity !== undefined
                                            ? `${weather.humidity}% Lembab`
                                            : '--%'}
                                    </p>
                                    {weather?.location && (
                                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-white/75">
                                            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                                            <span>{weather.location}</span>
                                        </p>
                                    )}
                                </div>
                                <div className="border-l border-white/25 pl-3">
                                    <p className="flex items-center gap-1 text-xs font-semibold text-white">
                                        <Waves className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                                        <span>Gelombang: {weather?.wave_height ?? '--'}</span>
                                    </p>
                                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-white/80">
                                        <Wind className="h-3 w-3 shrink-0" aria-hidden="true" />
                                        <span>
                                            {weather?.wind_speed != null
                                                ? `${weather.wind_speed} km/j${weather.wind_direction ? ` (${weather.wind_direction})` : ''}`
                                                : '-- km/j'}
                                            {weather?.sea_status ? ` • ${weather.sea_status}` : ''}
                                        </span>
                                    </p>
                                </div>
                            </aside>
                        </div>

                        {auth.user.role == 'nelayan' && (
                            <section className="dash-card dash-section" aria-labelledby="balance-heading">
                                <div className="flex items-center gap-2 text-sm font-medium text-white/85">
                                    <Wallet className="h-4 w-4" aria-hidden="true" />
                                    <h2 id="balance-heading">Balance</h2>
                                </div>
                                <p className="dash-balance">{rupiah.format(userBalance)}</p>
                                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-white/75">
                                    <span>Total Amount.</span>
                                    <span>ID : {auth?.user?.id}</span>
                                </div>
                            </section>
                        )}

                        <section className="dash-card dash-section" aria-labelledby="transactions-heading">
                            <h2 id="transactions-heading" className="text-base font-semibold text-white">
                                Past Transactions
                            </h2>

                            {transactions.length === 0 ? (
                                <p className="mt-4 rounded-xl border border-white/20 bg-white/5 px-4 py-6 text-center text-sm text-white/75">
                                    Belum ada transaksi yang selesai (paid).
                                </p>
                            ) : (
                                <div className="dash-tx-list">
                                    {transactions.map((t) => (
                                        <div key={t.id} className="dash-tx-item">
                                            <div className="flex items-center gap-3">
                                                <div className="dash-tx-avatar" aria-hidden="true">
                                                    {t.username.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-white">
                                                        {t.username}
                                                        {t.title && (
                                                            <span className="ml-1.5 text-xs font-normal text-white/75">
                                                                ({t.title})
                                                            </span>
                                                        )}
                                                    </p>
                                                    <time dateTime={t.date} className="text-xs text-white/70">
                                                        {formatDate(t.date)}
                                                    </time>
                                                </div>
                                            </div>
                                            <span className="dash-tx-amount">
                                                {auth.user.role == 'nelayan' ? '+' : ''}
                                                {rupiah.format(t.price)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    </main>
                </div>
            </div>
        </>
    );
}