import { Helmet } from 'react-helmet-async';
import { useLanguageStore } from '@/shared/store/language.store';
import HeroSection from '../sections/HeroSection';
import FeaturesSection from '../sections/FeaturesSection';
import AboutSection from '../sections/AboutSection';
import StatisticsSection from '../sections/StatisticsSection';
import ProgramsSection from '../sections/ProgramsSection';
import TeachersSection from '../sections/TeachersSection';
import CTASection from '../sections/CTASection';

export default function HomePage() {
  const { language } = useLanguageStore();
  const isAr = language === 'ar';

  return (
    <>
      <Helmet>
        <title>{isAr ? 'وحي أكاديمي - لتحفيظ القرآن الكريم' : 'Wahy Academy - Quran Learning'}</title>
        <meta
          name="description"
          content={
            isAr
              ? 'وحي أكاديمي منصة متكاملة لتحفيظ القرآن الكريم، نجمع بين القيم الأصيلة والطرق الحديثة في التعليم.'
              : 'Wahy Academy is an integrated platform for Quran memorization, combining authentic values with modern teaching methods.'
          }
        />
        <meta property="og:title" content={isAr ? 'وحي أكاديمي' : 'Wahy Academy'} />
        <meta property="og:type" content="website" />
        <html lang={language} dir={isAr ? 'rtl' : 'ltr'} />
      </Helmet>

      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <StatisticsSection />
      <ProgramsSection />
      <TeachersSection />
      <CTASection />
    </>
  );
}
