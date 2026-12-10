import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { SharedData, type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { LayoutGrid, ShoppingBag, Store, UtensilsCrossed } from 'lucide-react';
import AppLogo from './app-logo';

export function AppSidebar() {
    const { auth } = usePage<SharedData>().props;
    const isMerchant = auth.user.role === 'merchant';

    const mainNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            url: '/dashboard',
            icon: LayoutGrid,
        },
        ...(isMerchant
            ? [
                  {
                      title: 'Profil Katering',
                      url: '/merchant/profil',
                      icon: Store,
                  },
                  {
                      title: 'Kelola Menu',
                      url: '/merchant/menus',
                      icon: UtensilsCrossed,
                  },
                  {
                      title: 'Daftar Order',
                      url: '/orders',
                      icon: ShoppingBag,
                  },
              ]
            : [
                  {
                      title: 'Cari Katering',
                      url: '/katering',
                      icon: Store,
                  },
                  {
                      title: 'Cari Menu',
                      url: '/menu',
                      icon: UtensilsCrossed,
                  },
                  {
                      title: 'Riwayat Order',
                      url: '/orders',
                      icon: ShoppingBag,
                  },
              ]),
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
