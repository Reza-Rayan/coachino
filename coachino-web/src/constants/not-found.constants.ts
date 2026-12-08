export const NOT_FOUND_CONTENT = {
    meta: {
        title: 'صفحه مورد نظر پیدا نشد (۴۰۴) | کوچینو',
        description:
            'مسیر وارد شده در پلتفرم کوچینو وجود ندارد یا جابه‌جا شده است.',
    },
    code: '404',
    badge: 'مسیر خارج از برنامه تمرینی!',
    titlePrefix: 'به نظر می‌رسد این صفحه از',
    titleHighlight: 'مسیر تمرین خارج شده است',
    description:
        'صفحه‌ای که به دنبال آن هستید حذف شده، تغییر آدرس داده یا لینک آن اشتباه وارد شده است. نگران نباشید؛ می‌توانید خیلی سریع به مسیر اصلی برگردید.',
    actions: {
        homeLabel: 'بازگشت به صفحه اصلی',
        homeHref: '/',
        coachesLabel: 'مشاهده لیست مربیان',
        coachesHref: '/coaches',
    },
    quickLinksTitle: 'مسیرهای پرکاربرد کوچینو:',
    quickLinks: [
        { label: 'لیست مربیان تایید شده', href: '/coaches' },
        { label: 'امکانات هوشمند پلتفرم', href: '/#features' },
        { label: 'ورود / ثبت‌نام در پنل', href: '/login' },
    ],
} as const;