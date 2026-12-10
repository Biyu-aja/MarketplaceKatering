import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { MapPin, Plus, Search, Trash2 } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

interface Katering {
    id: number;
    nama: string;
    kota: string;
    telepon: string;
}

interface Menu {
    id: number;
    nama: string;
    deskripsi: string | null;
    harga: number;
    foto: string | null;
    jenis: string;
    status: string;
    id_katering: number;
    katering?: Katering;
}

interface Filters {
    search?: string;
    kota?: string;
    jenis?: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Kelola Menu', href: '/merchant/menus' },
];

export default function Index({
    katering,
    menus,
    filters,
}: {
    katering?: Katering | null;
    menus: Menu[];
    filters?: Filters;
}) {
    const { auth } = usePage<SharedData>().props;
    const isMerchant = auth.user.role === 'merchant';

    const [search, setSearch] = useState(filters?.search ?? '');
    const [kota, setKota] = useState(filters?.kota ?? '');
    const [jenis, setJenis] = useState(filters?.jenis ?? '');

    const filteredMenus = menus.filter((menu) => {
        const matchSearch =
            !search ||
            menu.nama.toLowerCase().includes(search.toLowerCase()) ||
            (menu.deskripsi ?? '').toLowerCase().includes(search.toLowerCase());
        const matchJenis = !jenis || menu.jenis.toLowerCase().includes(jenis.toLowerCase());
        const menuKota = menu.katering?.kota ?? katering?.kota ?? '';
        const matchKota = !kota || menuKota.toLowerCase().includes(kota.toLowerCase());

        return matchSearch && matchJenis && matchKota;
    });

    const handleFilter: FormEventHandler = (e) => {
        e.preventDefault();
    };

    const handleReset = () => {
        setSearch('');
        setKota('');
        setJenis('');
    };

    const handleDelete = (id: number) => {
        if (confirm('Yakin ingin menghapus menu ini?')) {
            router.delete(`/merchant/menus/${id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kelola Menu" />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">Daftar Menu</h1>
                        {katering && (
                            <p className="text-muted-foreground text-sm">
                                {katering.nama} — {katering.kota}
                            </p>
                        )}
                    </div>
                    {isMerchant && (
                        <Link href="/merchant/menus/create">
                            <Button>
                                <Plus className="mr-2 h-4 w-4" />
                                Tambah Menu
                            </Button>
                        </Link>
                    )}
                </div>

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

                {filteredMenus.length === 0 ? (
                    <div className="text-muted-foreground rounded-xl border p-8 text-center">
                        Belum ada menu yang sesuai dengan pencarian.
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-3">
                        {filteredMenus.map((menu) => (
                            <div
                                key={menu.id}
                                className="flex flex-col justify-between gap-3 rounded-xl border p-5"
                            >
                                <Link
                                    href={isMerchant ? `/merchant/menus/${menu.id}` : `/katering/${menu.id_katering}`}
                                    className="space-y-2"
                                >
                                    {menu.foto && (
                                        <img
                                            src={`/storage/${menu.foto}`}
                                            alt={menu.nama}
                                            className="h-36 w-full rounded-lg object-cover"
                                        />
                                    )}
                                    <div className="flex items-start justify-between gap-2">
                                        <h2 className="text-lg font-semibold">{menu.nama}</h2>
                                        <span className="bg-muted rounded px-2 py-0.5 text-xs">
                                            {menu.jenis}
                                        </span>
                                    </div>
                                    <p className="text-muted-foreground line-clamp-2 text-sm">
                                        {menu.deskripsi || 'Tidak ada deskripsi.'}
                                    </p>
                                    <p className="font-bold">
                                        Rp {menu.harga.toLocaleString('id-ID')}
                                    </p>
                                </Link>

                                <div className="text-muted-foreground flex items-center justify-between border-t pt-3 text-xs">
                                    <div className="flex items-center gap-1.5">
                                        <MapPin className="h-3.5 w-3.5" />
                                        <span>
                                            {menu.katering
                                                ? `${menu.katering.nama} (${menu.katering.kota})`
                                                : katering?.kota ?? '-'}
                                        </span>
                                    </div>
                                    {isMerchant && (
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            size="sm"
                                            onClick={() => handleDelete(menu.id)}
                                        >
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </Button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
