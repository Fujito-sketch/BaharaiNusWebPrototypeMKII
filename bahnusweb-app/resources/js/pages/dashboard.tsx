import { Head, Link, router, usePage } from '@inertiajs/react';
import { Cloud, CloudRain, CloudSun, Droplets, LogOut, MapPin, Package, Search, Store, Sun, Thermometer, User, PlusSquare, FrownIcon } from 'lucide-react';

import { type SharedData } from '@/types';

// ---- Hardcoded placeholder data (replace with props from your controller) ----
const accountBalance = 12500000;

type WeatherData = {
    temperature: number | null;
    humidity: number | null;
    location?: string | null;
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

    return (
        <>
            <Head title="Dashboard">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="dash-page">
                {/* Top segment */}
                <header className="dash-card dash-header">
                    <div className="dash-logo-chip">
                        <img src="/images/logo.png" alt="Bahari Nusantara" className="h-15 p-0 w-auto" />
                    </div>
                    <h1 className="dash-title">Hello, {auth?.user?.name ?? 'there'}!</h1>
                </header>

                {/* Three horizontal segments */}
                <div className="dash-layout">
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
                            <Link href={route('listings')} className="dash-nav-btn">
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
                                </>
                                )
                            }
                            <Link href="#" className="dash-nav-btn dash-nav-btn-active">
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

                    {/* Main: balance + transactions */}
                    <main className="dash-main">
                        {(auth.user.role == "nelayan") && (
                            <section className="dash-card dash-section" aria-labelledby="balance-heading">
                                <h2 id="balance-heading" className="dash-section-title">
                                    Account Balance
                                </h2>
                                <p className="dash-balance">{rupiah.format(auth?.user?.balance ?? 'cash idfk')}</p>
                            </section>
                        )}

                        <section className="dash-card dash-section" aria-labelledby="transactions-heading">
                            <h2 id="transactions-heading" className="dash-section-title">
                                Past Transactions
                            </h2>
                            <div className="mt-4 overflow-x-auto">
                                <table className="dash-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">Username</th>
                                            <th scope="col">Date</th>
                                            <th scope="col">
                                                Price
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {transactions.length === 0 ? (
                                            <tr>
                                                <td colSpan={3} className="text-center text-white/70">
                                                    Belum ada transaksi yang selesai (paid).
                                                </td>
                                            </tr>
                                        ) : (
                                            transactions.map((t) => (
                                                <tr key={t.id}>
                                                    <td>
                                                        {t.username}
                                                        {t.title && (
                                                            <span className="ml-1.5 text-xs text-white/70">
                                                                ({t.title})
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td>
                                                        <time dateTime={t.date}>{formatDate(t.date)}</time>
                                                    </td>
                                                    <td>{rupiah.format(t.price)}</td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </main>

                    {/* Weather */}
                    <aside className="dash-card dash-weather" aria-labelledby="weather-heading">
                        <h2 id="weather-heading" className="dash-section-title">
                            Weather (BMKG)
                        </h2>
                        <div className="dash-weather-condition">
                            <WeatherIcon className="h-10 w-10" aria-hidden="true" />
                            <span>{weatherIndicator.label}</span>
                        </div>
                        {weather?.location && (
                            <p className="mt-2 flex items-center gap-1.5 text-xs text-white/80">
                                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>Lokasi: {weather.location}</span>
                            </p>
                        )}
                        <dl className="dash-weather-stats">
                            <div>
                                <dt>
                                    <Thermometer className="h-4 w-4" aria-hidden="true" />
                                    Temperature
                                </dt>
                                <dd>
                                    {weather?.temperature !== null && weather?.temperature !== undefined
                                        ? `${weather.temperature}°C`
                                        : '--°C'}
                                </dd>
                            </div>
                            <div>
                                <dt>
                                    <Droplets className="h-4 w-4" aria-hidden="true" />
                                    Humidity
                                </dt>
                                <dd>
                                    {weather?.humidity !== null && weather?.humidity !== undefined
                                        ? `${weather.humidity}%`
                                        : '--%'}
                                </dd>
                            </div>
                        </dl>
                    </aside>
                </div>
            </div>
        </>
    );
}