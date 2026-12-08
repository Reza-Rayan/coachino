export type CoachSortOption = 'default' | 'price_asc' | 'price_desc' | 'plans_count';

export const COACHES_PAGE_CONTENT = {
    meta: {
        title: 'لیست مربیان تایید شده | کوچینو',
        description:
            'جستجو و مقایسه برترین مربیان بدنسازی، فیتنس و تغذیه در کوچینو؛ بررسی سوابق، پلن‌ها و تعرفه‌ها برای شروع تمرین حرفه‌ای.',
    },
    hero: {
        badge: 'مربیان احراز هویت شده کوچینو',
        titlePrefix: 'مربی متخصص خودت را',
        titleHighlight: 'هوشمندانه انتخاب کن',
        subtitle:
            'پروفایل مربیان تایید شده را بررسی کن، پلن‌های تمرینی و تغذیه را مقایسه کن و متناسب با هدفت بهترین مسیر را شروع کن.',
        stats: {
            verifiedLabel: '۱۰۰٪ مربیان احراز هویت شده',
            plansLabel: 'برنامه اختصاصی تمرین و تغذیه',
            supportLabel: 'پشتیبانی مستمر در طول دوره',
        },
    },
    toolbar: {
        searchPlaceholder: 'جستجو بر اساس نام مربی، تخصص یا آیدی (@slug)...',
        clearSearchLabel: 'پاک کردن جستجو',
        sortLabel: 'مرتب‌سازی:',
        sortOptions: [
            { value: 'default' as CoachSortOption, label: 'پیشنهاد کوچینو' },
            { value: 'price_asc' as CoachSortOption, label: 'ارزان‌ترین تعرفه' },
            { value: 'price_desc' as CoachSortOption, label: 'بیشترین تعرفه' },
            { value: 'plans_count' as CoachSortOption, label: 'تنوع پلن‌ها' },
        ],
        onlyWithPlansLabel: 'فقط دارای پلن فعال',
        totalCountPrefix: 'نمایش',
        totalCountSuffix: 'مربی فعال',
    },
    states: {
        emptySearch: {
            title: 'مربی‌ای با این مشخصات پیدا نشد',
            description:
                'عبارت جستجو را تغییر دهید یا فیلترها را بازنشانی کنید تا تمام مربیان تایید شده نمایش داده شوند.',
            resetButtonLabel: 'نمایش همه مربیان',
        },
        error: {
            title: 'خطا در دریافت لیست مربیان',
            description:
                'ارتباط با سرور برقرار نشد. لطفاً اتصال اینترنت خود را بررسی کرده و دوباره تلاش کنید.',
            retryButtonLabel: 'تلاش مجدد',
        },
    },
    pagination: {
        prevLabel: 'صفحه قبلی',
        nextLabel: 'صفحه بعدی',
        pageIndicatorPrefix: 'صفحه',
        pageIndicatorOf: 'از',
    },
    coachBanner: {
        badge: 'ویژه مربیان ورزشی',
        title: 'مربی حرفه‌ای هستید و می‌خواهید شاگردانتان را هوشمند مدیریت کنید؟',
        description:
            'صفحه اختصاصی خود را در کوچینو بسازید، پلن‌های مربیگری‌تان را منتشر کنید و برنامه‌های تمرینی و تغذیه را در یک پنل یکپارچه ارائه دهید.',
        ctaLabel: 'ثبت‌نام به عنوان مربی',
        ctaHref: '/login?role=coach',
    },
} as const;