import {HelpCircle, Home, type LucideIcon, Sparkles, Users} from 'lucide-react';

export interface PublicNavItem {
    label: string;
    description?: string;
    href: string;
    icon: LucideIcon;
}

export const PUBLIC_NAV_LINKS: PublicNavItem[] = [
    {
        label: 'صفحه اصلی',
        description: 'معرفی و شروع مسیر ورزشی',
        href: '/',
        icon: Home,
    },
    {
        label: 'مربیان برتر',
        description: 'مشاهده پروفایل و پلن‌های مربیان',
        href: '/coaches',
        icon: Users,
    },
    {
        label: 'پلن‌ها و تعرفه‌ها',
        description: 'تعرفه های مخصوص مربیان',
        href: '/plans',
        icon: Sparkles,
    },
    {
        label: 'درباره ما',
        description: '',
        href: '/about',
        icon: HelpCircle,
    },
];