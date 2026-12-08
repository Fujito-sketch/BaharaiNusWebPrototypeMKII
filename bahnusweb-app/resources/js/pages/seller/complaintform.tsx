import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { LogOut, Package, Search, Store, User, PlusSquare, FrownIcon, BookOpen } from 'lucide-react';

import InputError from '@/components/input-error';
import { Label } from '@/components/ui/label';

import { type SharedData } from '@/types';
// Radio values go 0..100 in this step. Set to 1 for every value (101 options per field).
const POINT_STEP = 10;
const POINT_VALUES = Array.from({ length: 100 / POINT_STEP + 1 }, (_, i) => i * POINT_STEP);

type PointField = 'safety_point' | 'health_point' | 'fuel_point' | 'equipment_point';

const pointFields: { name: PointField; label: string }[] = [
    { name: 'safety_point', label: 'Safety' },
    { name: 'health_point', label: 'Health' },
    { name: 'fuel_point', label: 'Fuel' },
    { name: 'equipment_point', label: 'Equipment' },
];

type PointRadioGroupProps = {
    name: PointField;
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
};

function PointRadioGroup({ name, label, value, onChange, error }: PointRadioGroupProps) {

    return (
        <fieldset className="point-group">
            <legend className="auth-label point-legend">
                {label} Point
                <span className="point-current" aria-live="polite">
                    {value === '' ? 'Not set' : `${value} / 100`}
                </span>
            </legend>

            <div className="point-options">
                {POINT_VALUES.map((point, index) => (
                    <label key={point} className="point-option">
                        <input
                            type="radio"
                            name={name}
                            value={point}
                            required={index === 0}
                            checked={value === String(point)}
                            onChange={() => onChange(String(point))}
                        />
                        <span>{point}</span>
                    </label>
                ))}
            </div>

            <InputError message={error} className="auth-error" />
        </fieldset>
    );
}

export default function TripReport() {
    const { data, setData, errors, post, processing, reset, recentlySuccessful } = useForm({
        safety_point: '',
        health_point: '',
        fuel_point: '',
        equipment_point: '',
        comment: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('complaint.store'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };


    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Trip Report">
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
                                    <Link href={route('complaint')} className="dash-nav-btn dash-nav-btn-active">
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

                    {/* Report form */}
                    <main className="dash-main">
                        <section className="dash-card dash-section" aria-labelledby="report-heading">
                            <h1 id="report-heading" className="dash-section-title">
                                Trip Report
                            </h1>
                            <p className="point-hint">Rate each area from 0 (worst) to 100 (best).</p>

                            <form className="profile-form" onSubmit={submit}>
                                <div className="point-fields">
                                    {pointFields.map(({ name, label }) => (
                                        <PointRadioGroup
                                            key={name}
                                            name={name}
                                            label={label}
                                            value={data[name]}
                                            onChange={(value) => setData(name, value)}
                                            error={errors[name]}
                                        />
                                    ))}

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="comment" className="auth-label">
                                            Comment
                                        </Label>
                                        <textarea
                                            id="comment"
                                            required
                                            rows={5}
                                            value={data.comment}
                                            onChange={(e) => setData('comment', e.target.value)}
                                            placeholder="Describe how the trip went..."
                                            className="glass-textarea"
                                        />
                                        <InputError message={errors.comment} className="auth-error" />
                                    </div>
                                </div>

                                <div className="profile-actions">
                                    <button type="submit" className="btn-save" disabled={processing}>
                                        {processing ? 'Mengirim...' : 'Submit Report'}
                                    </button>
                                    {recentlySuccessful && (
                                        <span className="profile-saved">Laporan berhasil dikirim ke Admin!</span>
                                    )}
                                </div>
                            </form>
                        </section>
                    </main>
                </div>
            </div >
        </>
    );
}