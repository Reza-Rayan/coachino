import type {Metadata, Viewport} from 'next';
import type {ReactNode} from 'react';
import {Vazirmatn} from 'next/font/google';
import {AppProviders} from '@/components/providers/app-providers';
import {PwaInstallPrompt} from '@/components/pwa/pwa-install-prompt';
import './globals.css';

const vazirmatn = Vazirmatn({
    subsets: ['arabic'],
    weight: ['300', '400', '500', '600', '700', '800'],
    variable: '--font-vazirmatn',
    display: 'swap',
});

export const viewport: Viewport = {
    themeColor: [
        {media: '(prefers-color-scheme: light)', color: '#f8fafc'},
        {media: '(prefers-color-scheme: dark)', color: '#090d11'},
    ],
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
};

export const metadata: Metadata = {
    title: {
        default: 'کوچینو | پلتفرم هوشمند مدیریت مربیگری و برنامه‌ریزی ورزشی',
        template: '%s | کوچینو',
    },
    description:
        'مدیریت حرفه‌ای شاگردان، طراحی برنامه تمرینی و تغذیه با کمک هوش مصنوعی و پایش پیشرفت ورزشی',
    applicationName: 'کوچینو',
    appleWebApp: {
        capable: true,
        statusBarStyle: 'black-translucent',
        title: 'کوچینو',
    },
    formatDetection: {
        telephone: false,
    },
    icons: {
        icon: [
            {url: '/logos/coachino-icon-dark.svg', type: 'image/svg+xml'},
            {url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png'},
        ],
        shortcut: '/logos/coachino-icon-dark.svg',
        apple: '/icons/icon-192x192.png',
    },
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: ReactNode;
}>) {
    return (
        <html lang="fa" dir="rtl" suppressHydrationWarning>
        <body
            suppressHydrationWarning
            className={`${vazirmatn.variable} font-sans min-h-screen bg-background text-foreground antialiased`}
        >
        <AppProviders>
            {children}
            <PwaInstallPrompt/>
        </AppProviders>
        </body>
        </html>
    );
}