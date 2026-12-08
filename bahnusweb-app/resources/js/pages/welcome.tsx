import { Head, Link } from '@inertiajs/react';
import { CircleUser, DoorOpen, Maximize2, X, HandCoins } from 'lucide-react';
import { useRef } from 'react';

// Image files live in public/images/. Change the extension here if yours differ.
const IMAGES = {
    segment1: '/images/Segment1.jpg',
    segment2: '/images/Segment2.jpg',
    segment3: '/images/Segment3.jpg',
    modal: '/images/Modal.png',
};

interface WelcomeProps {
    message: string;
}

export default function Welcome({ message }: WelcomeProps) {
    // Native <dialog>: gives us the dimmed backdrop, Escape-to-close and focus trapping for free.
    const modalRef = useRef<HTMLDialogElement>(null);

    const openModal = () => modalRef.current?.showModal();
    const closeModal = () => modalRef.current?.close();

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

                <div className="landing-sections">
                    <section className="landing-split landing-split-reverse">
                        <div className="landing-split-text">
                            <p>
                                Terletak di pesisir utara Lamongan, Jawa Timur, pantai Kecamatan Paciran memadukan pesona wisata alam—seperti
                                tebing karst dan
                                Pantai Tanjung Kodok—dengan denyut aktivitas maritim jalur Pantura. Garis pantainya membentang dari ka
                                wasan rekreasi modern hingga pangkalan pendaratan ikan tradisional yang menghidupi pesisir.
                            </p></div>
                        <div className="landing-split-media">
                            <img src={IMAGES.segment2} alt="Placeholder description for Segment 2" loading="lazy" />
                        </div>
                    </section>
                    {/* Segment 1: text left, image right */}
                    <section className="landing-split">
                        <div className="landing-split-text">
                            <p>
                                Bagi masyarakat setempat, laut adalah tumpuan ekonomi turun-temurun tempat para nelayan melaut sejak dini hari mencari tongkol, rajungan, dan cumi-cumi.
                                Saat pagi tiba, hasil tangkapan meramaikan Tempat Pelelangan Ikan (TPI) dan diolah warga menjadi produk khas pesisir, membentuk komunitas bahari yang tangguh dan solid.</p>
                        </div>
                        <div className="landing-split-media">
                            <img src={IMAGES.segment1} alt="Placeholder description for Segment 1" loading="lazy" />
                        </div>
                    </section>

                    {/* Segment 2: swapped, image left, text right */}

                    {/* Segment 3: image left, title on top and modal button at the bottom on the right */}
                    <section className="landing-split landing-split-reverse">
                        <div className="landing-split-feature">
                            <h2 className="landing-section-title">{message}</h2>
                            <div>
                                <button type="button" className="btn-landing" onClick={openModal}>
                                    <HandCoins className="h-4 w-4" aria-hidden="true" />
                                    Kirim Donasi
                                </button>
                            </div>
                        </div>
                        <div className="landing-split-media">
                            <img src={IMAGES.segment3} alt="Placeholder description for Segment 3" loading="lazy" />
                        </div>
                    </section>

                    {/* Closing note */}
                    <p className="landing-closing-note">
                        Lestarikan budaya maritim Kecamatan Paciran dengan mengirimkan donasi
                    </p>
                </div>
            </div>

            {/* Image overlay */}
            <dialog
                ref={modalRef}
                className="landing-modal"
                aria-label="Enlarged image"
                onClick={(e) => {
                    // Clicks on the dimmed backdrop land on the <dialog> itself
                    if (e.target === e.currentTarget) closeModal();
                }}
            >
                <button type="button" className="landing-modal-close" onClick={closeModal} aria-label="Close image">
                    <X className="h-5 w-5" aria-hidden="true" />
                </button>
                <img src={IMAGES.modal} alt="Placeholder description for the enlarged image" />
            </dialog>
        </>
    );
}