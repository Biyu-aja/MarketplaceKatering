import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Eye, Search } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

interface Order {
    id: number;
    no_invoice: string;
    total_harga: number;
    status: 'pending' | 'diproses' | 'selesai' | 'batal';
    tanggal_pengiriman: string;
    alamat_pengiriman: string;
    created_at: string;
    client?: { id: number; nama: string; email: string };
    katering?: { id: number; nama: string; kota: string };
}

const statusColors: Record<Order['status'], string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    diproses: 'bg-blue-100 text-blue-800',
    selesai: 'bg-green-100 text-green-800',
    batal: 'bg-red-100 text-red-800',
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Daftar Order & Invoice', href: '/orders' },
];

export default function Index({ orders }: { orders: Order[] }) {
    const { auth } = usePage<SharedData>().props;
    const isMerchant = auth.user.role === 'merchant';

    const [noInvoice, setNoInvoice] = useState('');
    const [status, setStatus] = useState('');

    const handleFilter: FormEventHandler = (e) => {
        e.preventDefault();
        router.get('/orders', { no_invoice: noInvoice, status }, { preserveState: true });
    };

    const handleReset = () => {
        setNoInvoice('');
        setStatus('');
        router.get('/orders');
    };

    const handleStatusChange = (orderId: number, newStatus: string) => {
        router.patch(`/orders/${orderId}`, { status: newStatus }, { preserveScroll: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Daftar Order & Invoice" />
            <div className="flex flex-col gap-6 p-6">
                <h1 className="text-2xl font-bold">
                    {isMerchant ? 'Daftar Order Masuk' : 'Riwayat Order & Invoice'}
                </h1>

                <form onSubmit={handleFilter} className="grid gap-3 rounded-xl border p-4 md:grid-cols-3">
                    <Input
                        placeholder="Cari No. Invoice (misal: INV-...)"
                        value={noInvoice}
                        onChange={(e) => setNoInvoice(e.target.value)}
                    />
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="border-input bg-background h-9 rounded-md border px-3 text-sm"
                    >
                        <option value="">Semua Status</option>
                        <option value="pending">Pending</option>
                        <option value="diproses">Diproses</option>
                        <option value="selesai">Selesai</option>
                        <option value="batal">Batal</option>
                    </select>
                    <div className="flex gap-2">
                        <Button type="submit" className="flex-1">
                            <Search className="mr-2 h-4 w-4" />
                            Filter
                        </Button>
                        <Button type="button" variant="outline" onClick={handleReset}>
                            Reset
                        </Button>
                    </div>
                </form>

                {orders.length === 0 ? (
                    <div className="text-muted-foreground rounded-xl border p-8 text-center">
                        Belum ada pesanan.
                    </div>
                ) : (
                    <div className="overflow-x-auto rounded-xl border">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50 border-b text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3">No. Invoice</th>
                                    <th className="px-4 py-3">
                                        {isMerchant ? 'Customer (Kantor)' : 'Katering'}
                                    </th>
                                    <th className="px-4 py-3">Tgl Pengiriman</th>
                                    <th className="px-4 py-3">Total</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {orders.map((order) => (
                                    <tr key={order.id} className="hover:bg-muted/30">
                                        <td className="px-4 py-3 font-medium">{order.no_invoice}</td>
                                        <td className="px-4 py-3">
                                            {isMerchant
                                                ? order.client?.nama ?? '-'
                                                : order.katering?.nama ?? '-'}
                                        </td>
                                        <td className="px-4 py-3">{order.tanggal_pengiriman}</td>
                                        <td className="px-4 py-3 font-semibold">
                                            Rp {order.total_harga.toLocaleString('id-ID')}
                                        </td>
                                        <td className="px-4 py-3">
                                            {isMerchant ? (
                                                <select
                                                    value={order.status}
                                                    onChange={(e) =>
                                                        handleStatusChange(order.id, e.target.value)
                                                    }
                                                    className="border-input bg-background rounded border px-2 py-1 text-xs capitalize"
                                                >
                                                    <option value="pending">Pending</option>
                                                    <option value="diproses">Diproses</option>
                                                    <option value="selesai">Selesai</option>
                                                    <option value="batal">Batal</option>
                                                </select>
                                            ) : (
                                                <span
                                                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusColors[order.status]}`}
                                                >
                                                    {order.status}
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <Link href={`/orders/${order.id}`}>
                                                <Button size="sm" variant="outline">
                                                    <Eye className="mr-1.5 h-3.5 w-3.5" />
                                                    Invoice
                                                </Button>
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
