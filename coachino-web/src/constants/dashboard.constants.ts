import type { UserRole } from '@/types/user.types';

export interface DashboardNavItem {
    label: string;
    href: string;
    iconName:
        | 'LayoutDashboard'
        | 'Users'
        | 'Dumbbell'
        | 'Utensils'
        | 'CreditCard'
        | 'UserCog'
        | 'CalendarCheck'
        | 'Sparkles'
        | 'LineChart'
        | 'FolderKanban';
    badge?: string;
}

export const DASHBOARD_NAVIGATION: Record<
    Extract<UserRole, 'CLIENT' | 'COACH'>,
    DashboardNavItem[]
> = {
    COACH: [
        {
            label: 'نمای کلی پنل',
            href: '/coach/dashboard',
            iconName: 'LayoutDashboard',
        },
        {
            label: 'پروفایل و پلن‌های من',
            href: '/coach/profile',
            iconName: 'UserCog',
        },
        {
            label: 'شاگردان من',
            href: '/coach/athletes',
            iconName: 'Users',
        },
        {
            label: 'برنامه‌های تمرینی',
            href: '/coach/workouts',
            iconName: 'Dumbbell',
        },
        {
            label: 'برنامه‌های تغذیه',
            href: '/coach/diets',
            iconName: 'Utensils',
        },
        {
            label: 'سفارش‌ها و واریزی‌ها',
            href: '/coach/orders',
            iconName: 'CreditCard',
        },
    ],
    CLIENT: [
        {
            label: 'پیشخوان من',
            href: '/dashboard',
            iconName: 'LayoutDashboard',
        },
        {
            label: 'همه برنامه‌های من',
            href: '/dashboard/programs',
            iconName: 'FolderKanban',
        },
        {
            label: 'برنامه تمرینی من',
            href: '/dashboard/workouts',
            iconName: 'Dumbbell',
        },
        {
            label: 'برنامه تغذیه و ماکرو',
            href: '/dashboard/diets',
            iconName: 'Utensils',
        },
        {
            label: 'گزارش پیشرفت و وزن',
            href: '/dashboard/progress',
            iconName: 'LineChart',
        },
        {
            label: 'مربی و اشتراک من',
            href: '/dashboard/subscriptions',
            iconName: 'CalendarCheck',
        },
        {
            label: 'پروفایل و اطلاعات حساب',
            href: '/dashboard/profile',
            iconName: 'UserCog',
        },
    ],
};

export const DASHBOARD_LAYOUT_CONTENT = {
    roles: {
        COACH: {
            badge: 'پنل تخصصی مربیان',
            defaultName: 'مربی کوچینو',
        },
        CLIENT: {
            badge: 'پنل ورزشکاران',
            defaultName: 'ورزشکار کوچینو',
        },
        ADMIN: {
            badge: 'پنل مدیریت',
            defaultName: 'مدیر سیستم',
        },
    },
    topbar: {
        viewSiteLabel: 'مشاهده سایت',
        viewPublicProfileLabel: 'پروفایل عمومی من',
        logoutLabel: 'خروج از حساب',
        logoutSuccessToast: 'با موفقیت از حساب کاربری خارج شدید',
        menuAriaLabel: 'باز کردن منوی پنل',
    },
    guard: {
        loadingText: 'در حال بررسی سطح دسترسی...',
    },
} as const;