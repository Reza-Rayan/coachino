import type {Metadata} from 'next';
import {AboutCtaBanner} from './_components/about-cta-banner';
import {AboutHero} from './_components/about-hero';
import {AboutStorySection} from './_components/about-story-section';
import {AboutValuesGrid} from './_components/about-values-grid';

export const metadata: Metadata = {
    title: 'درباره ما | کوچینو',
    description:
        'آشنایی با داستان، مأموریت و ارزش‌های پلتفرم هوشمند مربیگری ورزشی و تغذیه کوچینو.',
};

export default function AboutPage() {
    return (
        <div className="min-h-dvh">
            <AboutHero/>
            <AboutStorySection/>
            <AboutValuesGrid/>
            <AboutCtaBanner/>
        </div>
    );
}