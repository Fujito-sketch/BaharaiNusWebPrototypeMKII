import { Head, Link } from '@inertiajs/react';
import { CircleUser, DoorOpen } from 'lucide-react';

export default function Welcome() {
    return (
        <>
            <Head title="Bahari Nusantara">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="landing-page">
                <header className="landing-nav">
                    <Link href="/" className="shrink-0">
                        <img src="/images/logo.png" alt="Bahari Nusantara" className="landing-nav-logo" />
                    </Link>

                    <nav className="landing-nav-links" aria-label="Main">
                        <Link href="/" className="landing-nav-link">
                            Home Page
                        </Link>
                        <Link href={route('about')} className="landing-nav-link">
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

                <main className="landing-hero">
                    <div className="landing-hero-content">
                        <h1 className="landing-hero-title">
                            From ocean, we
                            <br />
                            make stories
                        </h1>
                        <p className="landing-hero-subtitle">Connecting the ocean, people, and endless opportunities</p>
                    </div>
                </main>
            </div>
        </>
    );
}