import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { ChevronDown, ExternalLink, LogOut, MapPin, Package, Store, User, Users, PlusSquare, FrownIcon, Search, BookAIcon } from 'lucide-react';

import { type SharedData } from '@/types';
type ClassItem = {
    id: number;
    topic: string;
    presenter: string;
    date: string; // ISO date
    location_name: string;
    location_link: string;
    students: string[];
};

// ---- Dummy data (replace with props from your controller) ----
const initialClasses: ClassItem[] = [
    {
        id: 1,
        topic: 'Safe Navigation and Weather Reading for Small Boats',
        presenter: 'Capt. Hendra Wijaya',
        date: '2026-12-12',
        location_name: 'TPI Pelabuhan Ratu',
        location_link: 'https://maps.google.com/',
        students: ['Andi Nelayan', 'Siti Aminah', 'Budi Laut'],
    },
    {
        id: 2,
        topic: 'Fish Handling and Cold Chain Basics',
        presenter: 'Dr. Ratna Kusumawardhani, M.Si.',
        date: '2026-12-15',
        location_name: 'Balai Latihan Perikanan Bandung',
        location_link: 'https://maps.google.com/',
        students: ['Rina Bahari', 'Joko Bahari'],
    },
    {
        id: 3,
        topic: 'Fuel Efficiency and Engine Maintenance',
        presenter: 'Pak Slamet',
        date: '2026-12-19',
        location_name: 'Dermaga Muara Angke',
        location_link: 'https://maps.google.com/',
        students: [],
    },
];

const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-GB', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });

export default function Classes() {
    const { auth } = usePage<SharedData>().props;
    const userName = auth?.user?.name ?? 'You';

    const [classes, setClasses] = useState<ClassItem[]>(initialClasses);
    const [openId, setOpenId] = useState<number | null>(null);

    const toggle = (id: number) => setOpenId((current) => (current === id ? null : id));

    // ---- Enroll / leave skeleton ----
    // 1. Add routes, e.g. POST classes/{id}/enroll and DELETE classes/{id}/enroll.
    // 2. Uncomment the router call in each handler.
    // 3. Remove the local setClasses update; let the server's response refresh the props instead.
    const handleEnroll = (id: number) => {
        // router.post(route('classes.enroll', id), {}, { preserveScroll: true });
        setClasses((prev) =>
            prev.map((c) => (c.id === id && !c.students.includes(userName) ? { ...c, students: [...c.students, userName] } : c)),
        );
    };

    const handleLeave = (id: number) => {
        // router.delete(route('classes.enroll', id), { preserveScroll: true });
        setClasses((prev) => prev.map((c) => (c.id === id ? { ...c, students: c.students.filter((s) => s !== userName) } : c)));
    };

    return (
        <>
            <Head title="Classes">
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
                            {/* TODO: placeholders, point these at real routes */}
                            <Link href={route('search')} className="dash-nav-btn">
                                <Search className="h-4 w-4" aria-hidden="true" />
                                Search
                            </Link>
                            <Link href={route('lessons')} className="dash-nav-btn">
                                <BookAIcon className="h-4 w-4" aria-hidden="true" />
                                Lessons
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

                    {/* Class list */}
                    <main className="dash-main">
                        <section className="dash-card dash-section" aria-labelledby="classes-heading">
                            <h1 id="classes-heading" className="dash-section-title">
                                Classes
                            </h1>

                            <ul className="class-list">
                                {classes.map((c) => {
                                    const isOpen = openId === c.id;
                                    const isEnrolled = c.students.includes(userName);
                                    const detailsId = `class-details-${c.id}`;

                                    return (
                                        <li key={c.id} className="class-row">
                                            <div className="class-bar">
                                                {/* Clicking this area expands the bar */}
                                                <button
                                                    type="button"
                                                    className="class-toggle"
                                                    aria-expanded={isOpen}
                                                    aria-controls={detailsId}
                                                    onClick={() => toggle(c.id)}
                                                >
                                                    <ChevronDown
                                                        className={`class-chevron ${isOpen ? 'class-chevron-open' : ''}`}
                                                        aria-hidden="true"
                                                    />

                                                    <span className="class-summary">
                                                        <span className="class-top">
                                                            <span className="class-topic" title={c.topic}>
                                                                {c.topic}
                                                            </span>
                                                            <span className="class-presenter" title={c.presenter}>
                                                                {c.presenter}
                                                            </span>
                                                        </span>
                                                        <time className="class-date" dateTime={c.date}>
                                                            {formatDate(c.date)}
                                                        </time>
                                                    </span>

                                                    <span className="class-count">
                                                        <Users className="h-4 w-4" aria-hidden="true" />
                                                        {c.students.length}
                                                        <span className="sr-only"> students</span>
                                                    </span>
                                                </button>

                                                {/* Actions live outside the toggle so they don't expand the bar */}
                                                <div className="class-actions">
                                                    <button
                                                        type="button"
                                                        className="btn-class btn-class-enroll"
                                                        disabled={isEnrolled}
                                                        onClick={() => handleEnroll(c.id)}
                                                        aria-label={`Enroll in ${c.topic}`}
                                                    >
                                                        Enroll
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn-class btn-class-leave"
                                                        disabled={!isEnrolled}
                                                        onClick={() => handleLeave(c.id)}
                                                        aria-label={`Leave ${c.topic}`}
                                                    >
                                                        Leave
                                                    </button>
                                                </div>
                                            </div>

                                            {isOpen && (
                                                <div id={detailsId} className="class-details">
                                                    <div>
                                                        <h3 className="class-details-label">Location</h3>
                                                        <p className="class-details-value">
                                                            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                                                            {c.location_name}
                                                        </p>
                                                        <a
                                                            href={c.location_link}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="class-link"
                                                        >
                                                            Open in maps
                                                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                                        </a>
                                                    </div>

                                                    <div>
                                                        <h3 className="class-details-label">Students ({c.students.length})</h3>
                                                        {c.students.length > 0 ? (
                                                            <ul className="class-students">
                                                                {c.students.map((s) => (
                                                                    <li key={s}>{s}</li>
                                                                ))}
                                                            </ul>
                                                        ) : (
                                                            <p className="class-details-value">No students yet.</p>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    </main>
                </div>
            </div>
        </>
    );
}