import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, MapPin, Pencil, Phone, Store } from 'lucide-react';

interface Katering {
    id: number;
    id_merchant: number;
    nama: string;
    kota: string;
    alamat: string;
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
    katering?: Katering;
}

export default function Show({ menu }: { menu: Menu }) {
    const { auth } = usePage<SharedData>().props;
    const isOwner = auth.user.role === 'merchant' && (!menu.katering || menu.katering.id_merchant === auth.user.id);

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Kelola Menu', href: '/merchant/menus' },
        { title: menu.nama, href: `/merchant/menus/${menu.id}` },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={menu.nama} />
            <div className="mx-auto w-full max-w-3xl space-y-6 p-6">
                <div className="flex items-center justify-between gap-4">
                    <Link
                        href="/merchant/menus"
                        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Kembali ke Daftar Menu
                    </Link>

                    {isOwner && (
                        <Link href={`/merchant/menus/${menu.id}/edit`}>
                            <Button size="sm">
                                <Pencil className="mr-2 h-4 w-4" />
                                Edit Menu
                            </Button>
                        </Link>
                    )}
                </div>

                <div className="overflow-hidden rounded-xl border">
                    {menu.foto && (
                        <img
                            src={`/storage/${menu.foto}`}
                            alt={menu.nama}
                            className="h-64 w-full object-cover"
                        />
                    )}
                    <div className="space-y-4 p-6">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                                <h1 className="text-2xl font-bold">{menu.nama}</h1>
                                <p className="mt-1 text-xl font-semibold text-primary">
                                    Rp {menu.harga.toLocaleString('id-ID')}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <span className="bg-muted rounded-md px-2.5 py-1 text-xs font-medium">
                                    {menu.jenis}
                                </span>
                                <span
                                    className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize ${
                                        menu.status === 'tersedia'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-red-100 text-red-700'
                                    }`}
                                >
                                    {menu.status}
                                </span>
                            </div>
                        </div>

                        <p className="text-muted-foreground text-sm">
                            {menu.deskripsi || 'Tidak ada deskripsi.'}
                        </p>

                        {menu.katering && (
                            <div className="border-t pt-4 text-sm">
                                <div className="flex items-center gap-2 font-semibold">
                                    <Store className="h-4 w-4" />
                                    <span>{menu.katering.nama}</span>
                                </div>
                                <div className="text-muted-foreground mt-2 flex flex-wrap gap-4 text-xs">
                                    <span className="flex items-center gap-1.5">
                                        <MapPin className="h-3.5 w-3.5" />
                                        {menu.katering.alamat}, {menu.katering.kota}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <Phone className="h-3.5 w-3.5" />
                                        {menu.katering.telepon}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
