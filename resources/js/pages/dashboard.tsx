import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { LogOut, ShoppingBag, Store, UtensilsCrossed } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard({ menu }: { menu: any[] }) {
    const { auth } = usePage<SharedData>().props;
    const isMerchant = auth.user.role === 'merchant';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-6">
                    <div>
                        <h1 className="text-2xl font-bold">Halo, {auth.user.nama}</h1>
                        <p className="text-muted-foreground text-sm">
                            Login sebagai:{' '}
                            <span className="font-medium capitalize">{auth.user.role}</span>
                        </p>
                    </div>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                    >
                        <LogOut className="h-4 w-4" />
                        Logout
                    </Link>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    {isMerchant ? (
                        <>
                            <Link
                                href={route('merchant.profil.edit')}
                                className="flex items-center gap-4 rounded-xl border p-5 transition hover:bg-muted/50"
                            >
                                <Store className="h-8 w-8 text-primary" />
                                <div>
                                    <h2 className="font-semibold">Profil Katering</h2>
                                    <p className="text-muted-foreground text-sm">
                                        Kelola nama, alamat, dan kontak katering
                                    </p>
                                </div>
                            </Link>

                            <Link
                                href={route('menus.index')}
                                className="flex items-center gap-4 rounded-xl border p-5 transition hover:bg-muted/50"
                            >
                                <UtensilsCrossed className="h-8 w-8 text-primary" />
                                <div>
                                    <h2 className="font-semibold">Kelola Menu</h2>
                                    <p className="text-muted-foreground text-sm">
                                        Tambah, edit, dan hapus menu makanan
                                    </p>
                                </div>
                            </Link>

                            <Link
                                href={route('orders.index')}
                                className="flex items-center gap-4 rounded-xl border p-5 transition hover:bg-muted/50"
                            >
                                <ShoppingBag className="h-8 w-8 text-primary" />
                                <div>
                                    <h2 className="font-semibold">Daftar Order & Invoice</h2>
                                    <p className="text-muted-foreground text-sm">
                                        Lihat pesanan masuk dan kelola status
                                    </p>
                                </div>
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                href={route('menu.index')}
                                className="flex items-center gap-4 rounded-xl border p-5 transition hover:bg-muted/50"

                            >
                                <Store className="h-8 w-8 text-primary" />
                                <div>
                                    <h2 className="font-semibold">Jelajah Menu</h2>
                                    <p className="text-muted-foreground text-sm">
                                        Temukan Menu berdasarkan kota & jenis menu
                                    </p>
                                </div>
                            </Link>

                            <Link
                                href={route('katering.index')}
                                className="flex items-center gap-4 rounded-xl border p-5 transition hover:bg-muted/50"
                            >
                                <Store className="h-8 w-8 text-primary" />
                                <div>
                                    <h2 className="font-semibold">Cari Katering</h2>
                                    <p className="text-muted-foreground text-sm">
                                        Temukan katering berdasarkan kota & jenis menu
                                    </p>
                                </div>
                            </Link>

                            <Link
                                href={route('orders.index')}
                                className="flex items-center gap-4 rounded-xl border p-5 transition hover:bg-muted/50"
                            >
                                <ShoppingBag className="h-8 w-8 text-primary" />
                                <div>
                                    <h2 className="font-semibold">Riwayat Order & Invoice</h2>
                                    <p className="text-muted-foreground text-sm">
                                        Lihat status pesanan dan invoice Anda
                                    </p>
                                </div>
                            </Link>
                        </>
                    )}
                </div>

                <div>
                    
                </div>
            </div>
        </AppLayout>
    );
}
