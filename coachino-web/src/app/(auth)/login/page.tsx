import {Suspense} from 'react';
import type {Metadata} from 'next';
import {AUTH_PAGE_CONTENT} from '@/constants';
import {LoginExperience} from './_components/login-experience';

export const metadata: Metadata = {
    title: AUTH_PAGE_CONTENT.meta.title,
    description: AUTH_PAGE_CONTENT.meta.description,
};

function LoginExperienceFallback() {
    return (
        <div
            className="mx-auto flex w-full max-w-6xl items-center justify-center px-4 py-10 sm:px-6 lg:justify-between lg:gap-12">
            <div
                className="h-[30rem] w-full max-w-md animate-pulse rounded-[2.25rem] border border-border/75 bg-card/80"/>
            <div
                className="hidden h-[30rem] w-[54%] animate-pulse rounded-[2.25rem] border border-border/75 bg-card/70 lg:block"/>
        </div>
    );
}

export default function LoginPage() {
    return (
        <main className="w-full">
            <Suspense fallback={<LoginExperienceFallback/>}>
                <LoginExperience/>
            </Suspense>
        </main>
    );
}