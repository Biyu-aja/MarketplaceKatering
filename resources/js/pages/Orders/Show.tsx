import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, Printer } from 'lucide-react';

interface DetailOrder {
    id: number;
    harga_satuan: number;
    jumlah: number;
    subtotal: number;
    catatan: string | null;
    menu?: {
        id: number;
        nama: string;
        jenis: string;
    };
}

interface Order {
    id: number;
    no_invoice: string;
    total_harga: number;
    status: 'pending' | 'diproses' | 'selesai' | 'batal';
    tanggal_pengiriman: string;
    alamat_pengiriman: string;
    created_at: string;
    client?: { id: number; nama: string; email: string };
    katering?: { id: number; nama: string; kota: string; alamat: string; telepon: string };
    detail_orders: DetailOrder[];
}

const statusColors: Record<Order['status'], string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    diproses: 'bg-blue-100 text-blue-800',
    selesai: 'bg-green-100 text-green-800',
    batal: 'bg-red-100 text-red-800',
};

export default function Show({ order }: { order: Order }) {
    const { auth } = usePage<SharedData>().props;
    const isMerchant = auth.user.role === 'merchant';

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Daftar Order', href: '/orders' },
        { title: order.no_invoice, href: `/orders/${order.id}` },
    ];

    const handleStatusChange = (newStatus: string) => {
        router.patch(`/orders/${order.id}`, { status: newStatus }, { preserveScroll: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Invoice ${order.no_invoice}`} />
            <div className="mx-auto w-full max-w-3xl space-y-6 p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
                    <Link
                        href="/orders"
                        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Kembali ke Daftar Order
                    </Link>

                    <div className="flex items-center gap-2">
                        {isMerchant && (
                            <select
                                value={order.status}
                                onChange={(e) => handleStatusChange(e.target.value)}
                                className="border-input bg-background h-9 rounded-md border px-3 text-sm capitalize"
                            >
                                <option value="pending">Pending</option>
                                <option value="diproses">Diproses</option>
                                <option value="selesai">Selesai</option>
                                <option value="batal">Batal</option>
                            </select>
                        )}
                        <Button variant="outline" size="sm" onClick={() => window.print()}>
                            <Printer className="mr-2 h-4 w-4" />
                            Cetak Invoice
                        </Button>
                    </div>
                </div>

                <div className="space-y-6 rounded-xl border p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-4">
                        <div>
                            <p className="text-muted-foreground text-xs uppercase">Invoice</p>
                            <h1 className="text-2xl font-bold">{order.no_invoice}</h1>
                            <p className="text-muted-foreground mt-1 text-xs">
                                Tanggal Pengiriman: <span className="font-medium">{order.tanggal_pengiriman}</span>
                            </p>
                        </div>
                        <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusColors[order.status]}`}
                        >
                            {order.status}
                        </span>
                    </div>

                    <div className="grid gap-4 text-sm sm:grid-cols-2">
                        <div>
                            <p className="text-muted-foreground text-xs font-semibold uppercase">
                                Penyedia Katering (Merchant)
                            </p>
                            <p className="mt-1 font-semibold">{order.katering?.nama ?? '-'}</p>
                            <p className="text-muted-foreground text-xs">
                                {order.katering?.alamat}, {order.katering?.kota}
                            </p>
                            <p className="text-muted-foreground text-xs">{order.katering?.telepon}</p>
                        </div>
                        <div>
                            <p className="text-muted-foreground text-xs font-semibold uppercase">
                                Pemesan (Kantor / Customer)
                            </p>
                            <p className="mt-1 font-semibold">{order.client?.nama ?? '-'}</p>
                            <p className="text-muted-foreground text-xs">{order.client?.email}</p>
                            <p className="text-muted-foreground mt-1 text-xs">
                                Alamat Kirim: {order.alamat_pengiriman}
                            </p>
                        </div>
                    </div>

                    <div className="overflow-x-auto rounded-lg border">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50 border-b text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-2.5">Menu</th>
                                    <th className="px-4 py-2.5 text-right">Harga</th>
                                    <th className="px-4 py-2.5 text-center">Porsi</th>
                                    <th className="px-4 py-2.5 text-right">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {(order.detail_orders ?? []).map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-4 py-2.5">
                                            <p className="font-medium">{item.menu?.nama ?? 'Menu'}</p>
                                            {item.catatan && (
                                                <p className="text-muted-foreground text-xs">
                                                    Catatan: {item.catatan}
                                                </p>
                                            )}
                                        </td>
                                        <td className="px-4 py-2.5 text-right">
                                            Rp {item.harga_satuan.toLocaleString('id-ID')}
                                        </td>
                                        <td className="px-4 py-2.5 text-center">{item.jumlah}</td>
                                        <td className="px-4 py-2.5 text-right font-medium">
                                            Rp {item.subtotal.toLocaleString('id-ID')}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-muted/30 border-t font-bold">
                                <tr>
                                    <td colSpan={3} className="px-4 py-3 text-right">
                                        Total Pembayaran
                                    </td>
                                    <td className="px-4 py-3 text-right text-base">
                                        Rp {order.total_harga.toLocaleString('id-ID')}
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
