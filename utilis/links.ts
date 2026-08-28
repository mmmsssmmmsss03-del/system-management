import { BarChart, Package, Plus, Settings } from "lucide-react";

type NavigationLink = {
    name: string;
    href: string;
    icon: React.ElementType;
}

export const naviagtionLinks: NavigationLink[] = [
    {name: 'Dashboard', href: '/dashboard', icon: BarChart},
    {name: 'Inventory', href: '/inventory', icon: Package},
    {name: 'Add Product', href: '/add-product', icon: Plus},
    {name: 'settings', href: '/settings', icon: Settings},
]

export const Links = {
    DASHBOARD: {name: 'Dashboard', href: '/dashboard'},
    INVENTORY: {name: 'Inventory', href: '/inventory'},
    ADDPRODUCT:{name: 'Add Product', href: '/add-product'},
    SETTINGS:  {name: 'settings', href: '/settings'},
} as const