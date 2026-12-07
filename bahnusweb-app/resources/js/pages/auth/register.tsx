import { Head, useForm } from '@inertiajs/react';
import { AlertCircle, Fish, LoaderCircle, ShoppingBag } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface RegisterForm {
    name: string;
    email: string;
    phonenumber: string;
    role: string;
    password: string;
    password_confirmation: string;
}

const roles = [
    { value: 'nelayan', label: 'Nelayan', Icon: Fish },
    { value: 'pembeli', label: 'Pembeli', Icon: ShoppingBag },
];

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm<RegisterForm>({
        name: '',
        email: '',
        phonenumber: '',
        role: '',
        password: '',
        password_confirmation: '',
    });
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const errorMessages = Object.values(errors).filter(Boolean);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Register">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&family=Poppins:wght@600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="auth-bg">
                <img src="/images/logo.png" alt="Bahari Nusantara" className="auth-logo" />
                <div className="auth-glass-card">
                    <div className="text-center">
                        <h1 className="auth-title">Create Your Account</h1>
                        <p className="auth-subtitle">Masuk dan lanjutkan perjalananmu bersama komunitas bahari.</p>
                    </div>
                    {errorMessages.length > 0 && (
                        <div
                            role="alert"
                            className="mt-5 flex items-start gap-3 rounded-xl border border-red-300/60 bg-red-500/20 px-4 py-3 text-sm text-red-100"
                        >
                            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-200" aria-hidden="true" />
                            <div>
                                <p className="font-semibold text-white">Pendaftaran Gagal</p>
                                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                                    {errorMessages.map((msg, idx) => (
                                        <li key={idx}>{msg}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}

                    <form className="mt-8 flex flex-col gap-4" onSubmit={submit}>
                        <div className="grid gap-1.5">
                            <Label htmlFor="name" className="auth-label">
                                Full Name
                            </Label>
                            <Input
                                id="name"
                                type="text"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                disabled={processing}
                                placeholder="Full name"
                                className="glass-input"
                            />
                            <InputError message={errors.name} className="auth-error" />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="email" className="auth-label">
                                Email Address
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                required
                                tabIndex={2}
                                autoComplete="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                disabled={processing}
                                placeholder="email@example.com"
                                className="glass-input"
                            />
                            <InputError message={errors.email} className="auth-error" />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="phonenumber" className="auth-label">
                                Phone Number
                            </Label>
                            <Input
                                id="phonenumber"
                                type="tel"
                                required
                                tabIndex={3}
                                autoComplete="tel"
                                value={data.phonenumber}
                                onChange={(e) => setData('phonenumber', e.target.value)}
                                disabled={processing}
                                placeholder="+6287786445492"
                                className="glass-input"
                            />
                            <InputError message={errors.phonenumber} className="auth-error" />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="password" className="auth-label">
                                Password
                            </Label>
                            <Input
                                id="password"
                                type="password"
                                required
                                tabIndex={4}
                                autoComplete="new-password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                disabled={processing}
                                placeholder="Password"
                                className="glass-input"
                            />
                            <InputError message={errors.password} className="auth-error" />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="password_confirmation" className="auth-label">
                                Confirm Password
                            </Label>
                            <Input
                                id="password_confirmation"
                                type="password"
                                required
                                tabIndex={5}
                                autoComplete="new-password"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                disabled={processing}
                                placeholder="Confirm password"
                                className="glass-input"
                            />
                            <InputError message={errors.password_confirmation} className="auth-error" />
                        </div>

                        {/* Role picker: two toggle buttons instead of a dropdown */}
                        <div className="grid gap-1.5">
                            <div role="radiogroup" aria-label="Role" className="mt-1 grid grid-cols-2 gap-4">
                                {roles.map(({ value, label, Icon }) => (
                                    <button
                                        key={value}
                                        type="button"
                                        role="radio"
                                        aria-checked={data.role === value}
                                        tabIndex={6}
                                        disabled={processing}
                                        onClick={() => setData('role', value)}
                                        className={cn('role-option', data.role === value && 'role-option-active')}
                                    >
                                        <Icon className="h-4 w-4" aria-hidden="true" />
                                        {label}
                                    </button>
                                ))}
                            </div>
                            <InputError message={errors.role} className="auth-error text-center" />
                        </div>

                        <label className="auth-terms">
                            <input
                                type="checkbox"
                                checked={acceptedTerms}
                                onChange={(e) => setAcceptedTerms(e.target.checked)}
                                tabIndex={7}
                            />
                            <span>Accept our Terms &amp; Conditions</span>
                        </label>

                        <button
                            type="submit"
                            className="btn-journey"
                            tabIndex={8}
                            disabled={processing || !acceptedTerms || !data.role}
                        >
                            {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                            Begin Your Journey!
                        </button>

                        <p className="auth-footer-text">
                            Already have an account?{' '}
                            <TextLink href={route('login')} tabIndex={9} className="auth-link">
                                Log in
                            </TextLink>
                        </p>
                    </form>
                </div>
            </div >
        </>
    );
}