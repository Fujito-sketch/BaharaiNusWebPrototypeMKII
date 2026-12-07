import { Head, Link } from '@inertiajs/react';
import { ArrowRight, CircleUser, DoorOpen, User } from 'lucide-react';

type TeamMember = {
    id: number;
    name: string;
    role_title?: string | null;
    short_info?: string | null;
    bio?: string | null;
    photo_path?: string | null;
};

export default function About({ members = [] }: { members?: TeamMember[] }) {
    return (
        <>
            <Head title="About Us - Bahari Nusantara">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="landing-page min-h-screen bg-white">
                <header className="landing-nav">
                    <Link href={route('home')} className="shrink-0">
                        <img src="/images/logo.png" alt="Bahari Nusantara" className="landing-nav-logo" />
                    </Link>

                    <nav className="landing-nav-links" aria-label="Main">
                        <Link href={route('home')} className="landing-nav-link">
                            Home Page
                        </Link>
                        <Link href={route('about')} className="landing-nav-link font-bold underline underline-offset-4">
                            About Us
                        </Link>
                    </nav>

                    <div className="landing-nav-actions">
                        <Link href={route('login')} className="btn-nav-outline">
                            <CircleUser className="h-4 w-4" aria-hidden="true" />
                            Log In
                        </Link>
                        <Link href={route('register')} className="btn-nav-solid">
                            <DoorOpen className="h-4 w-4" aria-hidden="true" />
                            Sign Up
                        </Link>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-7xl px-4 pt-36 pb-16 sm:px-6 md:pt-28">
                    <div className="mb-10 text-center">
                        <h1 className="text-3xl font-bold text-[#0f4c5c] sm:text-4xl">Tim Bahari Nusantara</h1>
                        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                            Izin serius dikit
                        </p>
                    </div>

                    {members.length === 0 ? (
                        <div className="rounded-3xl bg-[#124859] p-10 text-center text-white/85 shadow-lg">
                            Belum ada data anggota tim. Tambahkan anggota tim melalui halaman Admin.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                            {members.map((member) => (
                                <article
                                    key={member.id}
                                    className="flex flex-col rounded-3xl bg-[#124859] p-4 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl border-2 border-white/25 bg-[#0b3542]">
                                        {member.photo_path ? (
                                            <img
                                                src={member.photo_path}
                                                alt={member.name}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center text-white/40">
                                                <User className="h-14 w-14" aria-hidden="true" />
                                            </div>
                                        )}
                                    </div>

                                    <h2 className="mt-4 text-center text-lg font-bold tracking-wide text-white">
                                        {member.name}
                                    </h2>

                                    <div className="mt-3 space-y-1 border-t border-white/15 pt-3 text-xs text-white/85">
                                        <div className="flex items-start justify-between gap-2">
                                            <span className="text-white/65">Peran</span>
                                            <span className="text-right font-medium text-white">
                                                {member.role_title || 'Tim Pengembang'}
                                            </span>
                                        </div>
                                        <div className="flex items-start justify-between gap-2">
                                            <span className="text-white/65">Info</span>
                                            <span className="text-right font-medium text-white">
                                                {member.short_info || 'Bahari Nusantara'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-auto pt-4">
                                        <Link
                                            href={route('about.show', member.id)}
                                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/50 bg-[#2a6b7e] px-4 py-2 text-xs font-semibold text-white transition hover:bg-white hover:text-[#124859]"
                                        >
                                            Cek Lebih Lanjut
                                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}