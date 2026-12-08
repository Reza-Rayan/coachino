import type { Metadata } from 'next';
import { CoachProfileView } from './_components/coach-profile-view';

interface CoachDetailPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({
                                           params,
                                       }: CoachDetailPageProps): Promise<Metadata> {
    const { slug } = await params;
    const decodedSlug = decodeURIComponent(slug);

    return {
        title: `پروفایل مربی @${decodedSlug} | کوچینو`,
        description:
            'مشاهده سوابق، بیوگرافی و پلن‌های تمرینی و تغذیه اختصاصی مربی در پلتفرم هوشمند کوچینو.',
    };
}

export default async function CoachDetailPage({
                                                  params,
                                              }: CoachDetailPageProps) {
    const { slug } = await params;
    const decodedSlug = decodeURIComponent(slug);

    return <CoachProfileView slug={decodedSlug} />;
}