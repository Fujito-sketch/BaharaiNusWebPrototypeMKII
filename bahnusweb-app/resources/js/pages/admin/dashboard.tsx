import { Head, router, usePage } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowLeft,
    BookOpen,
    Eye,
    FileWarning,
    GraduationCap,
    LoaderCircle,
    LogOut,
    Package,
    Plus,
    Save,
    Shield,
    Trash2,
    UserCheck,
    Users,
} from 'lucide-react';
import { FormEventHandler, useState } from 'react';

import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type ModelKey = 'users' | 'listings' | 'complaints' | 'trainings' | 'readingmats' | 'team_members';
type RecordRow = Record<string, string | number | null | undefined>;

type FieldConfig = {
    name: string;
    label: string;
    type: 'text' | 'email' | 'number' | 'date' | 'password' | 'select' | 'textarea' | 'file';
    required?: boolean;
    nullable?: boolean;
    options?: string[];
    placeholder?: string;
    editHint?: string;
};

type ModelConfig = {
    key: ModelKey;
    label: string;
    Icon: typeof Users;
    summaryColumns: { key: string; label: string }[];
    fields: FieldConfig[];
};

const MODEL_CONFIGS: ModelConfig[] = [
    {
        key: 'users',
        label: 'Users',
        Icon: Users,
        summaryColumns: [
            { key: 'id', label: 'ID' },
            { key: 'name', label: 'Nama' },
            { key: 'email', label: 'Email' },
            { key: 'role', label: 'Role' },
        ],
        fields: [
            { name: 'name', label: 'Nama Lengkap', type: 'text', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'no_telp', label: 'Nomor Telepon', type: 'text', required: true },
            { name: 'balance', label: 'Saldo (Balance)', type: 'number', required: true },
            { name: 'role', label: 'Role', type: 'select', required: true, options: ['pembeli', 'nelayan', 'admin'] },
            {
                name: 'password',
                label: 'Password',
                type: 'password',
                placeholder: 'Minimal 6 karakter',
                editHint: 'Kosongkan jika tidak ingin mengubah password',
            },
        ],
    },
    {
        key: 'listings',
        label: 'Listings',
        Icon: Package,
        summaryColumns: [
            { key: 'id', label: 'ID' },
            { key: 'title', label: 'Judul' },
            { key: 'fish_type', label: 'Jenis Ikan' },
            { key: 'payment_status', label: 'Status' },
        ],
        fields: [
            { name: 'title', label: 'Judul Listing', type: 'text', required: true },
            { name: 'seller_id', label: 'Seller ID (User ID)', type: 'number', required: true },
            { name: 'buyer_id', label: 'Buyer ID (Opsional)', type: 'number', nullable: true },
            { name: 'fish_type', label: 'Jenis Ikan', type: 'text', required: true },
            { name: 'weight', label: 'Berat (kg)', type: 'number', required: true },
            { name: 'price_per_kg', label: 'Harga per kg (Rp)', type: 'number', required: true },
            { name: 'collection_date', label: 'Tanggal Pengambilan', type: 'date', required: true },
            { name: 'payment_filepath', label: 'Payment Filepath', type: 'text', required: true },
            { name: 'payment_filename', label: 'Payment Filename', type: 'text', required: true },
            { name: 'proof_filepath', label: 'Proof Filepath (Opsional)', type: 'text', nullable: true },
            { name: 'proof_filename', label: 'Proof Filename (Opsional)', type: 'text', nullable: true },
            { name: 'location_name', label: 'Nama Lokasi', type: 'text', required: true },
            { name: 'location_link', label: 'Link Lokasi', type: 'text', required: true },
            {
                name: 'payment_status',
                label: 'Status Pembayaran',
                type: 'select',
                required: true,
                options: ['unpaid', 'paid', 'cancelled'],
            },
        ],
    },
    {
        key: 'complaints',
        label: 'Complaints',
        Icon: FileWarning,
        summaryColumns: [
            { key: 'id', label: 'ID' },
            { key: 'user_id', label: 'User ID' },
            { key: 'safety_point', label: 'Safety' },
            { key: 'comment', label: 'Komentar' },
        ],
        fields: [
            { name: 'user_id', label: 'User ID', type: 'number', required: true },
            { name: 'safety_point', label: 'Safety Point (0-100)', type: 'number', required: true },
            { name: 'health_point', label: 'Health Point (0-100)', type: 'number', required: true },
            { name: 'fuel_point', label: 'Fuel Point (0-100)', type: 'number', required: true },
            { name: 'equipment_point', label: 'Equipment Point (0-100)', type: 'number', required: true },
            { name: 'comment', label: 'Komentar', type: 'textarea', required: true },
        ],
    },
    {
        key: 'trainings',
        label: 'Trainings',
        Icon: GraduationCap,
        summaryColumns: [
            { key: 'id', label: 'ID' },
            { key: 'topic', label: 'Topik' },
            { key: 'presenter_name', label: 'Pemateri' },
            { key: 'class_date', label: 'Tanggal' },
        ],
        fields: [
            { name: 'presenter_name', label: 'Nama Pemateri', type: 'text', required: true },
            { name: 'topic', label: 'Topik Pelatihan', type: 'text', required: true },
            { name: 'class_date', label: 'Tanggal Kelas', type: 'date', required: true },
            { name: 'student_amount', label: 'Jumlah Peserta', type: 'number', required: true },
            { name: 'student_id', label: 'Student ID (User ID)', type: 'number', required: true },
            { name: 'location_name', label: 'Nama Lokasi', type: 'text', required: true },
            { name: 'location_link', label: 'Link Lokasi', type: 'text', required: true },
        ],
    },
    {
        key: 'readingmats',
        label: 'Reading Materials',
        Icon: BookOpen,
        summaryColumns: [
            { key: 'id', label: 'ID' },
            { key: 'topic', label: 'Topik' },
            { key: 'extra_links', label: 'Link Tambahan' },
        ],
        fields: [
            { name: 'topic', label: 'Topik Materi', type: 'text', required: true },
            { name: 'infotexts', label: 'Isi Materi', type: 'textarea', required: true },
            { name: 'extra_links', label: 'Link Tambahan', type: 'textarea', required: true },
        ],
    },
    {
        key: 'team_members',
        label: 'Team (About Us)',
        Icon: UserCheck,
        summaryColumns: [
            { key: 'id', label: 'ID' },
            { key: 'name', label: 'Nama' },
            { key: 'role_title', label: 'Peran' },
            { key: 'short_info', label: 'Info Singkat' },
        ],
        fields: [
            { name: 'name', label: 'Nama Lengkap', type: 'text', required: true },
            {
                name: 'role_title',
                label: 'Peran / Jabatan',
                type: 'text',
                nullable: true,
                placeholder: 'Contoh: Frontend Developer',
            },
            {
                name: 'short_info',
                label: 'Info Singkat (Di Bawah Foto)',
                type: 'text',
                nullable: true,
                placeholder: 'Contoh: NIM / Kelas / Divisi',
            },
            {
                name: 'photo',
                label: 'Foto Anggota (JPG/PNG/WebP)',
                type: 'file',
                nullable: true,
                editHint: 'Biarkan kosong jika tidak ingin mengganti foto',
            },
            {
                name: 'bio',
                label: 'Deskripsi Personal (Halaman Detail)',
                type: 'textarea',
                nullable: true,
                placeholder: 'Tulis deskripsi singkat tentang anggota tim ini...',
            },
        ],
    },
];

type AdminDashboardProps = {
    adminUsername: string;
    datasets: Record<ModelKey, RecordRow[]>;
};

function buildInitialValues(config: ModelConfig, record?: RecordRow): Record<string, string> {
    const values: Record<string, string> = {};
    for (const field of config.fields) {
        if (field.type === 'password' || field.type === 'file') {
            values[field.name] = '';
        } else if (record && record[field.name] !== null && record[field.name] !== undefined) {
            values[field.name] = String(record[field.name]);
        } else if (field.type === 'select' && field.options?.length) {
            values[field.name] = field.options[0];
        } else {
            values[field.name] = '';
        }
    }
    return values;
}

export default function AdminDashboard({ adminUsername, datasets }: AdminDashboardProps) {
    const pageErrors = (usePage<{ errors?: Record<string, string> }>().props.errors ?? {}) as Record<string, string>;
    const [activeModel, setActiveModel] = useState<ModelKey>('users');
    const [mode, setMode] = useState<'table' | 'create' | 'edit'>('table');
    const [editingId, setEditingId] = useState<number | string | null>(null);
    const [formValues, setFormValues] = useState<Record<string, string>>({});
    const [fileValues, setFileValues] = useState<Record<string, File | null>>({});
    const [currentPhotoPreview, setCurrentPhotoPreview] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const currentConfig = MODEL_CONFIGS.find((m) => m.key === activeModel) ?? MODEL_CONFIGS[0];
    const currentRows = datasets[activeModel] ?? [];
    const errorList = Object.values(pageErrors).filter(Boolean);

    const switchModel = (key: ModelKey) => {
        setActiveModel(key);
        setMode('table');
        setEditingId(null);
        setFormValues({});
        setFileValues({});
        setCurrentPhotoPreview(null);
    };

    const openCreateForm = () => {
        setEditingId(null);
        setFormValues(buildInitialValues(currentConfig));
        setFileValues({});
        setCurrentPhotoPreview(null);
        setMode('create');
    };

    const openEditForm = (row: RecordRow) => {
        setEditingId(row.id ?? null);
        setFormValues(buildInitialValues(currentConfig, row));
        setFileValues({});
        setCurrentPhotoPreview(typeof row.photo_path === 'string' ? row.photo_path : null);
        setMode('edit');
    };

    const backToTable = () => {
        setMode('table');
        setEditingId(null);
        setFileValues({});
        setCurrentPhotoPreview(null);
    };

    const handleDelete = (row: RecordRow) => {
        if (!row.id) return;
        if (!window.confirm(`Yakin ingin menghapus data ${currentConfig.label} #${row.id}?`)) {
            return;
        }
        router.delete(route('admin.destroy', { model: activeModel, id: row.id }), {
            preserveScroll: true,
        });
    };

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        setSubmitting(true);

        const hasFileField = currentConfig.fields.some((f) => f.type === 'file');

        const options = {
            preserveScroll: true,
            onSuccess: () => {
                setMode('table');
                setEditingId(null);
                setFileValues({});
                setCurrentPhotoPreview(null);
            },
            onFinish: () => setSubmitting(false),
        };

        if (hasFileField) {
            const formPayload: Record<string, string | File | null> = {};
            for (const field of currentConfig.fields) {
                if (field.type === 'file') {
                    const selectedFile = fileValues[field.name];
                    if (selectedFile) {
                        formPayload[field.name] = selectedFile;
                    }
                } else {
                    const raw = formValues[field.name] ?? '';
                    formPayload[field.name] = field.nullable && raw.trim() === '' ? '' : raw;
                }
            }

            if (mode === 'create') {
                router.post(route('admin.store', { model: activeModel }), formPayload, {
                    ...options,
                    forceFormData: true,
                });
            } else if (mode === 'edit' && editingId !== null) {
                router.post(
                    route('admin.update', { model: activeModel, id: editingId }),
                    { ...formPayload, _method: 'put' },
                    { ...options, forceFormData: true },
                );
            } else {
                setSubmitting(false);
            }
            return;
        }

        const payload: Record<string, string | null> = {};
        for (const field of currentConfig.fields) {
            const raw = formValues[field.name] ?? '';
            if (field.nullable && raw.trim() === '') {
                payload[field.name] = null;
            } else {
                payload[field.name] = raw;
            }
        }

        if (mode === 'create') {
            router.post(route('admin.store', { model: activeModel }), payload, options);
        } else if (mode === 'edit' && editingId !== null) {
            router.put(route('admin.update', { model: activeModel, id: editingId }), payload, options);
        } else {
            setSubmitting(false);
        }
    };



    const formatCell = (val: string | number | null | undefined) => {
        if (val === null || val === undefined || val === '') return '-';
        const text = String(val);
        return text.length > 40 ? `${text.slice(0, 40)}...` : text;
    };

    return (
        <>
            <Head title={`Admin - ${currentConfig.label}`}>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="dash-page">
                <header className="dash-header">
                    <div className="dash-logo-chip">
                        <img src="/images/logo.png" alt="Bahari Nusantara" className="h-12 w-auto p-0 sm:h-14" />
                    </div>
                    <div className="dash-search-pill pointer-events-none justify-center font-semibold text-[#154c5b]">
                        <Shield className="h-4 w-4 text-[#154c5b]" aria-hidden="true" />
                        <span>Admin Panel</span>
                    </div>
                </header>

                <div className="dash-layout dash-layout-wide">
                    {/* Sidebar 5 Model */}
                    <aside className="dash-card dash-sidebar">
                        <nav className="flex flex-col gap-2" aria-label="Admin Models">
                            {MODEL_CONFIGS.map(({ key, label, Icon }) => (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => switchModel(key)}
                                    className={`dash-nav-btn justify-between ${activeModel === key ? 'dash-nav-btn-active' : ''}`}
                                >
                                    <span className="flex items-center gap-2.5">
                                        <Icon className="h-4 w-4" aria-hidden="true" />
                                        {label}
                                    </span>
                                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs">
                                        {(datasets[key] ?? []).length}
                                    </span>
                                </button>
                            ))}
                        </nav>

                        <button
                            type="button"
                            className="dash-nav-btn dash-nav-btn-logout"
                            onClick={() => router.post(route('admin.logout'))}
                        >
                            <LogOut className="h-4 w-4" aria-hidden="true" />
                            Keluar Admin
                        </button>
                    </aside>

                    {/* Main Area: Tabel Ringkas ATAU Form Pre-Filled Detail/Edit & Create */}
                    <main className="dash-main">
                        <div className="dash-greeting-row">
                            <div>
                                <h1 className="dash-greeting-title">
                                    Hallo, <span className="dash-greeting-name">{adminUsername}</span>
                                </h1>
                                <p className="dash-greeting-sub">
                                    Kelola seluruh data Bahari Nusantara dari panel Admin di sini.
                                </p>
                            </div>
                        </div>
                        <section className="dash-card dash-section dash-section-grow">
                            {mode === 'table' ? (
                                <>
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <h2 className="dash-section-title">
                                                Tabel {currentConfig.label} ({currentRows.length} data)
                                            </h2>
                                            <p className="mt-1 text-xs text-white/70">
                                                Klik tombol Detail / Edit untuk melihat semua field dan memperbarui data.
                                            </p>
                                        </div>
                                        <button type="button" onClick={openCreateForm} className="btn-save">
                                            <Plus className="h-4 w-4" aria-hidden="true" />
                                            Tambah {currentConfig.label}
                                        </button>
                                    </div>

                                    <div className="mt-5 overflow-x-auto">
                                        <table className="dash-table">
                                            <thead>
                                                <tr>
                                                    {currentConfig.summaryColumns.map((col) => (
                                                        <th key={col.key} scope="col">
                                                            {col.label}
                                                        </th>
                                                    ))}
                                                    <th scope="col" className="text-right">
                                                        Aksi
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {currentRows.length === 0 ? (
                                                    <tr>
                                                        <td
                                                            colSpan={currentConfig.summaryColumns.length + 1}
                                                            className="text-center text-white/70"
                                                        >
                                                            Belum ada data di tabel {currentConfig.label}.
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    currentRows.map((row) => (
                                                        <tr key={String(row.id)}>
                                                            {currentConfig.summaryColumns.map((col) => (
                                                                <td key={col.key}>{formatCell(row[col.key])}</td>
                                                            ))}
                                                            <td className="text-right">
                                                                <div className="inline-flex items-center gap-2">
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => openEditForm(row)}
                                                                        className="btn-buy"
                                                                    >
                                                                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                                                        Detail / Edit
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => handleDelete(row)}
                                                                        className="inline-flex items-center gap-1 rounded-full border border-red-300/60 bg-red-500/20 px-3 py-1.5 text-xs font-semibold text-red-100 transition hover:bg-red-500/35"
                                                                    >
                                                                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                                                        Hapus
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <h2 className="dash-section-title">
                                                {mode === 'create'
                                                    ? `Tambah Data Baru — ${currentConfig.label}`
                                                    : `Detail & Edit ${currentConfig.label} #${editingId}`}
                                            </h2>
                                            <p className="mt-1 text-xs text-white/70">
                                                {mode === 'create'
                                                    ? 'Isi semua field yang dibutuhkan lalu klik Simpan.'
                                                    : 'Semua field di bawah sudah terisi otomatis sesuai data terpilih.'}
                                            </p>
                                        </div>
                                        <button type="button" onClick={backToTable} className="btn-buy">
                                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                                            Kembali ke Tabel
                                        </button>
                                    </div>

                                    {errorList.length > 0 && (
                                        <div
                                            role="alert"
                                            className="mt-4 flex items-start gap-3 rounded-xl border border-red-300/60 bg-red-500/20 px-4 py-3 text-sm text-red-100"
                                        >
                                            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-200" aria-hidden="true" />
                                            <div>
                                                <p className="font-semibold text-white">Gagal Menyimpan Data</p>
                                                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                                                    {errorList.map((msg, idx) => (
                                                        <li key={idx}>{msg}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    )}

                                    <form className="profile-form" onSubmit={handleSubmit}>
                                        <div className="profile-grid">
                                            {currentConfig.fields.map((field) => {
                                                const isRequired =
                                                    field.type === 'password' ? mode === 'create' : Boolean(field.required);

                                                return (
                                                    <div
                                                        key={field.name}
                                                        className={`grid gap-1.5 ${field.type === 'textarea' ? 'md:col-span-2' : ''}`}
                                                    >
                                                        <Label htmlFor={field.name} className="auth-label">
                                                            {field.label}
                                                        </Label>

                                                        {field.type === 'select' ? (
                                                            <select
                                                                id={field.name}
                                                                required={isRequired}
                                                                value={formValues[field.name] ?? ''}
                                                                onChange={(e) =>
                                                                    setFormValues((prev) => ({
                                                                        ...prev,
                                                                        [field.name]: e.target.value,
                                                                    }))
                                                                }
                                                                disabled={submitting}
                                                                className="glass-input"
                                                            >
                                                                {field.options?.map((opt) => (
                                                                    <option key={opt} value={opt} className="bg-[#083e52] text-white">
                                                                        {opt}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        ) : field.type === 'textarea' ? (
                                                            <textarea
                                                                id={field.name}
                                                                required={isRequired}
                                                                rows={4}
                                                                value={formValues[field.name] ?? ''}
                                                                onChange={(e) =>
                                                                    setFormValues((prev) => ({
                                                                        ...prev,
                                                                        [field.name]: e.target.value,
                                                                    }))
                                                                }
                                                                disabled={submitting}
                                                                className="glass-textarea"
                                                            />
                                                        ) : field.type === 'file' ? (
                                                            <div className="space-y-2">
                                                                {mode === 'edit' && currentPhotoPreview && (
                                                                    <div className="flex items-center gap-3">
                                                                        <img
                                                                            src={currentPhotoPreview}
                                                                            alt="Foto saat ini"
                                                                            className="h-16 w-16 rounded-xl border border-white/30 object-cover"
                                                                        />
                                                                        <span className="text-xs text-white/75">
                                                                            Foto saat ini. {field.editHint}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                                <input
                                                                    id={field.name}
                                                                    type="file"
                                                                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                                                                    disabled={submitting}
                                                                    onChange={(e) =>
                                                                        setFileValues((prev) => ({
                                                                            ...prev,
                                                                            [field.name]: e.target.files?.[0] ?? null,
                                                                        }))
                                                                    }
                                                                    className="glass-input glass-file w-full"
                                                                />
                                                            </div>
                                                        ) : (
                                                            <Input
                                                                id={field.name}
                                                                type={field.type}
                                                                required={isRequired}
                                                                value={formValues[field.name] ?? ''}
                                                                onChange={(e) =>
                                                                    setFormValues((prev) => ({
                                                                        ...prev,
                                                                        [field.name]: e.target.value,
                                                                    }))
                                                                }
                                                                disabled={submitting}
                                                                placeholder={
                                                                    mode === 'edit' && field.editHint
                                                                        ? field.editHint
                                                                        : field.placeholder
                                                                }
                                                                className="glass-input"
                                                            />
                                                        )}

                                                        <InputError message={pageErrors[field.name]} className="auth-error" />
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        <div className="profile-actions">
                                            <button type="submit" className="btn-save" disabled={submitting}>
                                                {submitting ? (
                                                    <LoaderCircle className="h-4 w-4 animate-spin" />
                                                ) : (
                                                    <Save className="h-4 w-4" aria-hidden="true" />
                                                )}
                                                {mode === 'create' ? 'Simpan Data Baru' : 'Simpan Perubahan'}
                                            </button>
                                            <button type="button" onClick={backToTable} className="btn-buy">
                                                Batal
                                            </button>
                                        </div>
                                    </form>
                                </>
                            )}
                        </section>
                    </main>
                </div>
            </div>
        </>
    );
}