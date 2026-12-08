import dynamic from 'next/dynamic';
import {HeroSection} from './_components/hero-section';
import {FeaturedCoachesSection} from './_components/featured-coaches-section';
import {
    FaqSectionSkeleton,
    PlatformOverviewSkeleton,
    ScrollJourneySkeleton,
} from './_components/home-section-skeletons';

const ScrollJourneySection = dynamic(
    () =>
        import('./_components/scroll-journey-section').then(
            (mod) => mod.ScrollJourneySection,
        ),
    {
        loading: () => <ScrollJourneySkeleton/>,
    },
);

const PlatformOverviewSection = dynamic(
    () =>
        import('./_components/platform-overview-section').then(
            (mod) => mod.PlatformOverviewSection,
        ),
    {
        loading: () => <PlatformOverviewSkeleton/>,
    },
);

const FaqSection = dynamic(
    () => import('./_components/faq-section').then((mod) => mod.FaqSection),
    {
        loading: () => <FaqSectionSkeleton/>,
    },
);

export default function HomePage() {
    return (
        <>
            <HeroSection/>
            <FeaturedCoachesSection/>
            <ScrollJourneySection/>
            <PlatformOverviewSection/>
            <FaqSection/>
        </>
    );
}