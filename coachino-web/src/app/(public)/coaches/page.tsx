import type { Metadata } from 'next';
import { COACHES_PAGE_CONTENT } from '@/constants';
import { CoachesHero } from './_components/coaches-hero';
import { CoachesDirectory } from './_components/coaches-directory';

export const metadata: Metadata = {
    title: COACHES_PAGE_CONTENT.meta.title,
    description: COACHES_PAGE_CONTENT.meta.description,
};

export default function CoachesPage() {
    return (
        <>
            <CoachesHero />
            <CoachesDirectory />
        </>
    );
}