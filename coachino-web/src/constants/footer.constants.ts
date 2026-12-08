export interface FooterLinkItem {
    label: string;
    href: string;
}

export interface FooterColumn {
    title: string;
    links: FooterLinkItem[];
}

export const FOOTER_CONTENT = {
    brand: {
        name: 'کوچینو',
        tagline:
            'پلتفرم هوشمند ارتباط مستقیم ورزشکاران با مربیان احراز هویت شده؛ طراحی برنامه تمرینی و تغذیه اختصاصی به همراه پایش مستمر پیشرفت.',
        trustBadge: 'احراز هویت تخصصی تمامی مربیان',
    },

    columns: [
        {
            title: 'دسترسی سریع',
            links: [
                { label: 'صفحه اصلی', href: '/' },
                { label: 'لیست مربیان', href: '/coaches' },
                { label: 'امکانات هوشمند', href: '/#features' },
                { label: 'نحوه دریافت برنامه', href: '/#how-it-works' },
                { label: 'سوالات متداول', href: '/#faq' },
            ],
        },
        {
            title: 'ورزشکاران و مربیان',
            links: [
                { label: 'انتخاب مربی و شروع تمرین', href: '/coaches' },
                { label: 'عضویت به عنوان مربی', href: '/login?role=coach' },
                { label: 'ورود به پنل کاربری', href: '/login' },
                { label: 'تماس با پشتیبانی', href: '/contact' },
            ],
        },
        {
            title: 'قوانین و راهنما',
            links: [
                { label: 'قوانین و مقررات استفاده', href: '/terms' },
                { label: 'حریم خصوصی کاربران', href: '/privacy' },
                { label: 'شرایط احراز هویت مربیان', href: '/coach-guidelines' },
            ],
        },
    ] as FooterColumn[],

    ctaBox: {
        badge: 'آماده شروع هستید؟',
        title: 'مسیر ورزشی خود را حرفه‌ای آغاز کنید',
        description:
            'با انتخاب مربی متخصص در کوچینو، برنامه اختصاصی خود را دریافت کنید.',
        primaryAction: {
            label: 'مشاهده مربیان',
            href: '/coaches',
        },
        secondaryAction: {
            label: 'پنل مربیان',
            href: '/login?role=coach',
        },
    },

    bottomBar: {
        copyright: '© ۱۴۰۵ کوچینو — تمامی حقوق برای پلتفرم هوشمند کوچینو محفوظ است.',
        madeWithLove: 'ساخته‌شده برای جامعه ورزش و مربیگری ایران',
    },
} as const;