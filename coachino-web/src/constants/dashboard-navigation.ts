import {
    CalendarCheck,
    CreditCard, Crown,
    Dumbbell, FolderKanban,
    LayoutDashboard, LineChart,
    type LucideIcon,
    Sparkles,
    UserCog,
    Users,
    Utensils,
} from 'lucide-react';

export interface DashboardNavItem {
    label: string;
    description?: string;
    href: string;
    icon: LucideIcon;
}

export const COACH_NAV_LINKS: DashboardNavItem[] = [
    {
        label: 'پیشخوان مربی',
        description: 'نمای کلی وضعیت شاگردان و اشتراک',
        href: '/coach/dashboard',
        icon: LayoutDashboard,
    },
    {
        label: 'پروفایل و پلن‌های من',
        description: 'تنظیمات ویترین، تعرفه‌ها و حساب بانکی',
        href: '/coach/profile',
        icon: UserCog,
    },
    {
        label: 'سفارش‌ها و واریزی‌ها',
        description: 'بررسی و تایید فیش‌های پرداخت شاگردان',
        href: '/coach/orders',
        icon: CreditCard,
    },
    {
        label: 'شاگردان من',
        description: 'مدیریت ورزشکاران فعال و پیگیری روند پیشرفت',
        href: '/coach/athletes',
        icon: Users,
    },
    {
        label: 'برنامه‌های تمرینی',
        description: 'طراحی برنامه تمرینی و قالب‌های آماده',
        href: '/coach/workouts',
        icon: Dumbbell,
    },
    {
        label: 'برنامه‌های تغذیه',
        description: 'تنظیم رژیم غذایی و محاسبه ماکروها',
        href: '/coach/diets',
        icon: Utensils,
    },
    {
        label: 'اشتراک و ارتقای پنل',
        href: '/coach/subscription',
        icon: Crown,
    }
];

export const CLIENT_NAV_LINKS = [
    {
        label: 'پیشخوان من',
        href: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        label: 'همه برنامه‌های من',
        href: '/dashboard/programs',
        icon: FolderKanban,
    },
    {
        label: 'برنامه تمرینی من',
        href: '/dashboard/workouts',
        icon: Dumbbell,
    },
    {
        label: 'برنامه تغذیه و ماکرو',
        href: '/dashboard/diets',
        icon: Utensils,
    },
    {
        label: 'گزارش پیشرفت و وزن',
        href: '/dashboard/progress',
        icon: LineChart,
    },
    {
        label: 'مربی و اشتراک من',
        href: '/dashboard/subscriptions',
        icon: CalendarCheck,
    },
    {
        label: 'انتخاب مربی جدید',
        href: '/coaches',
        icon: Sparkles,
    },
    {
        label: 'پروفایل و مشخصات بدنی',
        href: '/dashboard/profile',
        icon: UserCog,
    },
];

export const DASHBOARD_NAVIGATION = {
    COACH: COACH_NAV_LINKS,
    CLIENT: CLIENT_NAV_LINKS,
} as const;