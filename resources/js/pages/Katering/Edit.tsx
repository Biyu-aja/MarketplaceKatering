import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

interface Katering {
    id: number;
    nama: string;
    deskripsi: string | null;
    kota: string;
    alamat: string;
    telepon: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Profil Katering', href: '/merchant/profil' },
];

export default function Edit({ katering }: { katering: Katering | null }) {
    const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
        nama: katering?.nama ?? '',
        deskripsi: katering?.deskripsi ?? '',
        kota: katering?.kota ?? '',
        alamat: katering?.alamat ?? '',
        telepon: katering?.telepon ?? '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/merchant/profil');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Profil Katering" />
            <div className="mx-auto w-full max-w-2xl p-6">
                <h1 className="mb-6 text-2xl font-bold">Profil Katering</h1>

                <form onSubmit={submit} className="space-y-4 rounded-xl border p-6">
                    <div className="grid gap-2">
                        <Label htmlFor="nama">Nama Katering</Label>
                        <Input
                            id="nama"
                            value={data.nama}
                            onChange={(e) => setData('nama', e.target.value)}
                            required
                            placeholder="Contoh: Katering Berkah Jaya"
                        />
                        <InputError message={errors.nama} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="kota">Kota</Label>
                        <Input
                            id="kota"
                            value={data.kota}
                            onChange={(e) => setData('kota', e.target.value)}
                            required
                            placeholder="Contoh: Bandung"
                        />
                        <InputError message={errors.kota} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="telepon">Telepon / WhatsApp</Label>
                        <Input
                            id="telepon"
                            value={data.telepon}
                            onChange={(e) => setData('telepon', e.target.value)}
                            required
                            placeholder="081234567890"
                        />
                        <InputError message={errors.telepon} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="alamat">Alamat Lengkap</Label>
                        <textarea
                            id="alamat"
                            value={data.alamat}
                            onChange={(e) => setData('alamat', e.target.value)}
                            required
                            rows={3}
                            className="border-input bg-background rounded-md border px-3 py-2 text-sm"
                            placeholder="Jl. Merdeka No. 10..."
                        />
                        <InputError message={errors.alamat} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="deskripsi">Deskripsi</Label>
                        <textarea
                            id="deskripsi"
                            value={data.deskripsi}
                            onChange={(e) => setData('deskripsi', e.target.value)}
                            rows={3}
                            className="border-input bg-background rounded-md border px-3 py-2 text-sm"
                            placeholder="Ceritakan tentang layanan katering Anda..."
                        />
                        <InputError message={errors.deskripsi} />
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan...' : 'Simpan Profil'}
                        </Button>
                        {recentlySuccessful && (
                            <span className="text-sm text-green-600">Profil berhasil disimpan.</span>
                        )}
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
