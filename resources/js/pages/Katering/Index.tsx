import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { MapPin, Phone, Search } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

interface Katering {
    id: number;
    nama: string;
    deskripsi: string | null;
    kota: string;
    alamat: string;
    telepon: string;
}

interface Filters {
    search?: string;
    kota?: string;
    jenis?: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Cari Katering', href: '/katering' },
];

export default function Index({ katerings, filters }: { katerings: Katering[]; filters: Filters }) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [kota, setKota] = useState(filters.kota ?? '');
    const [jenis, setJenis] = useState(filters.jenis ?? '');

    const handleFilter: FormEventHandler = (e) => {
        e.preventDefault();
        router.get('/katering', { search, kota, jenis }, { preserveState: true });
    };

    const handleReset = () => {
        setSearch('');
        setKota('');
        setJenis('');
        router.get('/katering');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Cari Katering" />
            <div className="flex flex-col gap-6 p-6">
                <h1 className="text-2xl font-bold">Cari Katering</h1>

                <form onSubmit={handleFilter} className="grid gap-3 rounded-xl border p-4 md:grid-cols-4">
                    <Input
                        placeholder="Cari nama / deskripsi..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <Input
                        placeholder="Filter kota (misal: Bandung)"
                        value={kota}
                        onChange={(e) => setKota(e.target.value)}
                    />
                    <Input
                        placeholder="Jenis makanan (misal: Nasi Box)"
                        value={jenis}
                        onChange={(e) => setJenis(e.target.value)}
                    />
                    <div className="flex gap-2">
                        <Button type="submit" className="flex-1">
                            <Search className="mr-2 h-4 w-4" />
                            Cari
                        </Button>
                        <Button type="button" variant="outline" onClick={handleReset}>
                            Reset
                        </Button>
                    </div>
                </form>

                {katerings.length === 0 ? (
                    <div className="text-muted-foreground rounded-xl border p-8 text-center">
                        Belum ada katering yang sesuai dengan pencarian.
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-3">
                        {katerings.map((katering) => (
                            <Link
                                key={katering.id}
                                href={`/katering/${katering.id}`}
                                className="flex flex-col justify-between gap-3 rounded-xl border p-5 transition hover:bg-muted/50"
                            >
                                <div>
                                    <h2 className="text-lg font-semibold">{katering.nama}</h2>
                                    <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">
                                        {katering.deskripsi || 'Tidak ada deskripsi.'}
                                    </p>
                                </div>
                                <div className="text-muted-foreground space-y-1 text-xs">
                                    <div className="flex items-center gap-1.5">
                                        <MapPin className="h-3.5 w-3.5" />
                                        <span>{katering.kota}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Phone className="h-3.5 w-3.5" />
                                        <span>{katering.telepon}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
