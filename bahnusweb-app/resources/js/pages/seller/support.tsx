import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    BookOpen,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    FrownIcon,
    GraduationCap,
    LogOut,
    MapPin,
    Package,
    PlusSquare,
    Search,
    Store,
    User,
    Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';

import { type SharedData } from '@/types';

type MaterialItem = {
    id: number;
    topic: string;
    infotexts: string;
    extra_links: string;
};

type TrainingItem = {
    id: number;
    presenter_name: string;
    topic: string;
    class_date: string;
    student_amount: number;
    location_name: string;
    location_link: string;
};

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const DAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const toYMD = (year: number, monthIndex: number, day: number) =>
    `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });

export default function SupportPage({
    materials = [],
    trainings = [],
    enrolledIds = [],
}: {
    materials?: MaterialItem[];
    trainings?: TrainingItem[];
    enrolledIds?: number[];
}) {
    const { auth } = usePage<SharedData>().props;
    const [bookingId, setBookingId] = useState<number | null>(null);

    // Default kalender dibuka di bulan pelatihan terdekat agar tanggal aktif langsung terlihat
    const initialDate = useMemo(() => {
        if (trainings.length > 0 && trainings[0].class_date) {
            const parsed = new Date(trainings[0].class_date);
            if (!Number.isNaN(parsed.getTime())) return parsed;
        }
        return new Date();
    }, [trainings]);

    const [viewYear, setViewYear] = useState(initialDate.getFullYear());
    const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    const trainingDateSet = useMemo(() => {
        return new Set(trainings.map((t) => String(t.class_date).slice(0, 10)));
    }, [trainings]);

    const calendarCells = useMemo(() => {
        const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

        const cells: { day: number; ymd: string; inMonth: boolean }[] = [];

        for (let i = firstDayOfWeek - 1; i >= 0; i--) {
            const d = daysInPrevMonth - i;
            const prevDate = new Date(viewYear, viewMonth - 1, d);
            cells.push({
                day: d,
                ymd: toYMD(prevDate.getFullYear(), prevDate.getMonth(), d),
                inMonth: false,
            });
        }

        for (let d = 1; d <= daysInMonth; d++) {
            cells.push({
                day: d,
                ymd: toYMD(viewYear, viewMonth, d),
                inMonth: true,
            });
        }

        const totalCells = cells.length <= 35 ? 35 : 42;
        const remaining = totalCells - cells.length;
        for (let d = 1; d <= remaining; d++) {
            const nextDate = new Date(viewYear, viewMonth + 1, d);
            cells.push({
                day: d,
                ymd: toYMD(nextDate.getFullYear(), nextDate.getMonth(), d),
                inMonth: false,
            });
        }

        return cells;
    }, [viewYear, viewMonth]);

    const yearOptions = useMemo(() => {
        const base = new Date().getFullYear();
        return [base - 1, base, base + 1, base + 2];
    }, []);

    const filteredTrainings = useMemo(() => {
        if (!selectedDate) return trainings;
        return trainings.filter((t) => String(t.class_date).slice(0, 10) === selectedDate);
    }, [trainings, selectedDate]);

    const prevMonth = () => {
        if (viewMonth === 0) {
            setViewMonth(11);
            setViewYear((y) => y - 1);
        } else {
            setViewMonth((m) => m - 1);
        }
    };

    const nextMonth = () => {
        if (viewMonth === 11) {
            setViewMonth(0);
            setViewYear((y) => y + 1);
        } else {
            setViewMonth((m) => m + 1);
        }
    };

    const handleBook = (trainingId: number) => {
        setBookingId(trainingId);
        router.post(
            route('support.book', trainingId),
            {},
            {
                preserveScroll: true,
                onFinish: () => setBookingId(null),
            },
        );
    };

    const scrollToMaterials = () => {
        document.getElementById('bantuan-materi')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <Head title="Jadwal Pelatihan & Bantuan Nelayan">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="dash-page">
                <header className="dash-header">
                    <Link href={route('dashboard')} className="dash-logo-chip">
                        <img src="/images/logo.png" alt="Bahari Nusantara" className="h-12 w-auto p-0 sm:h-14" />
                    </Link>

                    <Link href={route('search')} className="dash-search-pill">
                        <Search className="h-4 w-4 text-[#154c5b]" aria-hidden="true" />
                        <span>Search</span>
                    </Link>
                </header>

                <div className="dash-layout dash-layout-wide">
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
                                    <Link href={route('support')} className="dash-nav-btn dash-nav-btn-active">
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
                        {/* Baris judul persis seperti Figma: Jadwal Pelatihan + tombol kembali bulat */}
                        <div className="dash-greeting-row">
                            <div>
                                <h1 className="dash-greeting-title">Jadwal Pelatihan</h1>
                                <p className="dash-greeting-sub">
                                    Halo {auth?.user?.name}, pilih tanggal di kalender atau langsung daftar pelatihan
                                    pengolahan hasil laut.
                                </p>
                            </div>
                            <Link
                                href={route('dashboard')}
                                aria-label="Kembali ke Dashboard"
                                className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#154c5b] text-[#154c5b] transition hover:bg-[#154c5b] hover:text-white"
                            >
                                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                            </Link>
                        </div>

                        {/* Bagian 1: Kartu Besar Jadwal Pelatihan (Kalender Putih Kiri + Kartu Pelatihan Kanan) */}
                        <section className="dash-card p-5 sm:p-7" aria-label="Jadwal Pelatihan">
                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[330px_minmax(0,1fr)] lg:items-start">
                                {/* Kalender Putih Interaktif */}
                                <div className="rounded-3xl bg-white p-5 text-slate-800 shadow-lg">
                                    <div className="mb-4 flex items-center justify-between gap-2">
                                        <button
                                            type="button"
                                            onClick={prevMonth}
                                            aria-label="Bulan sebelumnya"
                                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100"
                                        >
                                            <ChevronLeft className="h-4 w-4" />
                                        </button>

                                        <div className="flex items-center gap-2">
                                            <select
                                                aria-label="Pilih bulan"
                                                value={viewMonth}
                                                onChange={(e) => setViewMonth(Number(e.target.value))}
                                                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-sm font-medium text-slate-800 focus:border-[#154c5b] focus:outline-none"
                                            >
                                                {MONTH_NAMES.map((m, idx) => (
                                                    <option key={m} value={idx}>
                                                        {m}
                                                    </option>
                                                ))}
                                            </select>

                                            <select
                                                aria-label="Pilih tahun"
                                                value={viewYear}
                                                onChange={(e) => setViewYear(Number(e.target.value))}
                                                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-sm font-medium text-slate-800 focus:border-[#154c5b] focus:outline-none"
                                            >
                                                {yearOptions.map((yr) => (
                                                    <option key={yr} value={yr}>
                                                        {yr}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={nextMonth}
                                            aria-label="Bulan berikutnya"
                                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100"
                                        >
                                            <ChevronRight className="h-4 w-4" />
                                        </button>
                                    </div>

                                    <div className="mb-2 grid grid-cols-7 text-center text-xs font-medium text-slate-400">
                                        {DAY_LABELS.map((d) => (
                                            <span key={d} className="py-1">
                                                {d}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="grid grid-cols-7 gap-1 text-center text-sm">
                                        {calendarCells.map((cell) => {
                                            const hasTraining = trainingDateSet.has(cell.ymd);
                                            const isSelected = selectedDate === cell.ymd;

                                            return (
                                                <button
                                                    key={cell.ymd}
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedDate((prev) =>
                                                            prev === cell.ymd ? null : cell.ymd,
                                                        )
                                                    }
                                                    className={`flex h-9 w-full items-center justify-center rounded-xl text-sm font-medium transition ${isSelected
                                                        ? 'bg-[#154c5b] font-bold text-white ring-2 ring-[#154c5b]/40'
                                                        : hasTraining
                                                            ? 'bg-slate-800 font-bold text-white hover:bg-[#154c5b]'
                                                            : cell.inMonth
                                                                ? 'text-slate-700 hover:bg-slate-100'
                                                                : 'text-slate-300 hover:bg-slate-50'
                                                        }`}
                                                >
                                                    {cell.day}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                                        <span className="inline-flex items-center gap-1.5">
                                            <span className="inline-block h-3 w-3 rounded bg-slate-800" />
                                            Ada jadwal pelatihan
                                        </span>
                                        {selectedDate && (
                                            <button
                                                type="button"
                                                onClick={() => setSelectedDate(null)}
                                                className="font-semibold text-[#154c5b] underline"
                                            >
                                                Tampilkan Semua
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Daftar Kartu Pelatihan di Sebelah Kanan */}
                                <div className="flex flex-col gap-4">
                                    {filteredTrainings.length === 0 ? (
                                        <div className="rounded-2xl border border-white/35 bg-white/5 p-6 text-center text-sm text-white/80">
                                            {selectedDate
                                                ? 'Tidak ada jadwal pelatihan di tanggal ini. Klik "Tampilkan Semua" di kalender.'
                                                : 'Belum ada jadwal pelatihan yang dibuka saat ini.'}
                                        </div>
                                    ) : (
                                        filteredTrainings.map((t) => {
                                            const isEnrolled = enrolledIds.includes(t.id);
                                            return (
                                                <article
                                                    key={t.id}
                                                    className="flex min-h-[12.5rem] flex-col justify-between gap-5 rounded-3xl border border-white/65 bg-[#093b4b] p-6 shadow-[0_8px_18px_rgba(0,0,0,0.24)] transition hover:border-white/95 sm:p-7"
                                                >
                                                    <div>
                                                        <h2 className="text-lg font-bold leading-snug text-white sm:text-xl">
                                                            {t.topic}
                                                        </h2>
                                                        <p className="mt-3 text-xs text-white/85 sm:text-sm">
                                                            {formatDate(t.class_date)} • Pemateri: {t.presenter_name}
                                                        </p>
                                                        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/75">
                                                            <a
                                                                href={t.location_link}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-flex items-center gap-1 text-cyan-200 underline underline-offset-2 hover:text-white"
                                                            >
                                                                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                                                                {t.location_name}
                                                            </a>
                                                            <span className="inline-flex items-center gap-1">
                                                                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                                                                {t.student_amount} peserta
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                                                        <button
                                                            type="button"
                                                            onClick={scrollToMaterials}
                                                            className="inline-flex min-w-[8.5rem] items-center justify-center rounded-full border border-white/80 bg-[#3b7a8c] px-6 py-1.5 text-xs font-medium text-white transition hover:bg-white hover:text-[#093b4b]"
                                                        >
                                                            Materi
                                                        </button>

                                                        {isEnrolled ? (
                                                            <span className="inline-flex min-w-[8.5rem] items-center justify-center gap-1 rounded-full border border-emerald-300/80 bg-emerald-500/25 px-6 py-1.5 text-xs font-semibold text-emerald-100">
                                                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                                                Terdaftar
                                                            </span>
                                                        ) : (
                                                            <button
                                                                type="button"
                                                                disabled={bookingId === t.id}
                                                                onClick={() => handleBook(t.id)}
                                                                className="inline-flex min-w-[8.5rem] items-center justify-center rounded-full border border-white/80 bg-[#3b7a8c] px-6 py-1.5 text-xs font-medium text-white transition hover:bg-white hover:text-[#093b4b] disabled:opacity-60"
                                                            >
                                                                {bookingId === t.id ? 'Proses...' : 'Booking'}
                                                            </button>
                                                        )}
                                                    </div>
                                                </article>
                                            );
                                        })
                                    )}
                                </div>
                            </div>
                        </section>

                        {/* Bagian 2: Informasi Bantuan Nelayan & Materi (Mengikuti Gaya Kartu yang Sama) */}
                        <section id="bantuan-materi" className="dash-card p-5 sm:p-7" aria-labelledby="bantuan-heading">
                            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                    <GraduationCap className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                                    <h2 id="bantuan-heading" className="text-lg font-bold text-white">
                                        Informasi Bantuan Nelayan & Materi
                                    </h2>
                                </div>
                                <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
                                    BBM Subsidi • Asuransi • Pengolahan
                                </span>
                            </div>

                            {materials.length === 0 ? (
                                <p className="rounded-2xl border border-white/30 bg-white/5 p-6 text-center text-sm text-white/80">
                                    Belum ada informasi bantuan nelayan saat ini.
                                </p>
                            ) : (
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                    {materials.map((item) => (
                                        <article
                                            key={item.id}
                                            className="flex flex-col justify-between gap-4 rounded-3xl border border-white/60 bg-[#093b4b] p-6 shadow-[0_8px_18px_rgba(0,0,0,0.22)] transition hover:border-white/90"
                                        >
                                            <div>
                                                <h3 className="text-base font-bold leading-snug text-white sm:text-lg">
                                                    {item.topic}
                                                </h3>
                                                <p className="mt-2.5 whitespace-pre-line text-xs leading-relaxed text-white/85 sm:text-sm">
                                                    {item.infotexts}
                                                </p>
                                            </div>
                                            {item.extra_links && (
                                                <div className="flex justify-end pt-2">
                                                    <a
                                                        href={item.extra_links}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex min-w-[8rem] items-center justify-center gap-1.5 rounded-full border border-white/75 bg-[#3b7a8c] px-5 py-1.5 text-xs font-semibold text-white transition hover:bg-white hover:text-[#093b4b]"
                                                    >
                                                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                                        Info Resmi
                                                    </a>
                                                </div>
                                            )}
                                        </article>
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