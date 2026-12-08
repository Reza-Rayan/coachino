import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'کوچینو | پلتفرم هوشمند مربیگری ورزشی و تغذیه',
        short_name: 'کوچینو',
        description:
            'ارتباط مستقیم ورزشکاران و مربیان حرفه‌ای، طراحی برنامه تمرینی و رژیم تغذیه هوشمند',
        start_url: '/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#090d11',
        theme_color: '#10b981',
        dir: 'rtl',
        lang: 'fa',
        categories: ['fitness', 'health', 'sports', 'lifestyle'],
        icons: [
            {
                src: '/icons/icon-192x192.png',
                sizes: '192x192',
                type: 'image/png',
                purpose: 'any',
            },
            {
                src: '/icons/icon-512x512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'any',
            },
            {
                src: '/icons/icon-maskable-512x512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'maskable',
            },
        ],
        shortcuts: [
            {
                name: 'لیست مربیان',
                short_name: 'مربیان',
                url: '/coaches',
                icons: [{ src: '/icons/icon-192x192.png', sizes: '192x192' }],
            },
            {
                name: 'ورود به پنل',
                short_name: 'پنل کاربری',
                url: '/login',
                icons: [{ src: '/icons/icon-192x192.png', sizes: '192x192' }],
            },
        ],
    };
}