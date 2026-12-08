import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, CircleUser, DoorOpen, User } from 'lucide-react';

type TeamMember = {
    id: number;
    name: string;
    role_title?: string | null;
    short_info?: string | null;
    bio?: string | null;
    photo_path?: string | null;
};

export default function AboutDetail({ member }: { member: TeamMember }) {
    return (
        <>
            <Head title={`${member.name} - About Us`}>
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

                <main className="mx-auto w-full max-w-4xl px-4 pt-36 pb-16 sm:px-6 md:pt-28">
                    <div className="mb-6">
                        <Link
                            href={route('about')}
                            className="inline-flex items-center gap-2 rounded-full border border-[#17617a] px-4 py-2 text-sm font-semibold text-[#17617a] transition hover:bg-[#e8f3f6]"
                        >
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                            Kembali ke About Us
                        </Link>
                    </div>

                    <section className="grid grid-cols-1 gap-8 rounded-3xl bg-[#124859] p-6 text-white shadow-xl sm:p-8 md:grid-cols-[260px_minmax(0,1fr)] md:items-center">
                        <div className="mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-2xl border-2 border-white/25 bg-[#0b3542]">
                            {member.photo_path ? (
                                <img
                                    src={member.photo_path}
                                    alt={member.name}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center text-white/40">
                                    <User className="h-16 w-16" aria-hidden="true" />
                                </div>
                            )}
                        </div>

                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                                    {member.role_title || 'Tim Pengembang'}
                                </span>
                                {member.short_info && (
                                    <span className="rounded-full border border-white/25 px-3 py-1 text-xs text-white/85">
                                        {member.short_info}
                                    </span>
                                )}
                            </div>

                            <h1 className="text-2xl font-bold text-white sm:text-3xl">{member.name}</h1>

                            <div className="border-t border-white/20 pt-4">
                                <h2 className="text-xs font-semibold tracking-wider text-white/70 uppercase">
                                    Tentang Personal
                                </h2>
                                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-white/90 sm:text-base">
                                    {member.bio || 'Belum ada deskripsi personal.'}
                                </p>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}