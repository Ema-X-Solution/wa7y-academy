import { Helmet } from 'react-helmet-async';
import { useLanguageStore } from '@/shared/store/language.store';
import { useEffect, useState } from 'react';
import { getAboutPageSettings } from '@/features/website-content/about.service';
import type { AboutPageDocument } from '@/features/website-content/about.types';

import AboutHero from '../sections/AboutHero';
import AboutStory from '../sections/AboutStory';
import AboutFeatures from '../sections/AboutFeatures';
import AboutTimeline from '../sections/AboutTimeline';
import AboutStatistics from '../sections/AboutStatistics';
import AboutMethodology from '../sections/AboutMethodology';
import AboutManagement from '../sections/AboutManagement';
import AboutCTA from '../sections/AboutCTA';

export default function AboutPage() {
  const { language } = useLanguageStore();
  const isAr = language === 'ar';
  
  const [data, setData] = useState<AboutPageDocument | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const settings = await getAboutPageSettings();
        setData(settings);
      } catch (error) {
        console.error("Failed to load about page settings", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <>
      <Helmet>
        <title>{isAr ? 'من نحن - وحي أكاديمي' : 'About Us - Wahy Academy'}</title>
        <meta
          name="description"
          content={isAr ? 'تعرف على وحي أكاديمي ورسالتنا ورؤيتنا' : 'Learn about Wahy Academy, our mission and vision'}
        />
        <html lang={language} dir={isAr ? 'rtl' : 'ltr'} />
      </Helmet>

      <AboutHero data={data} isLoading={isLoading} />
      <AboutStory data={data} isLoading={isLoading} />
      <AboutFeatures />
      <AboutTimeline />
      <AboutStatistics />
      <AboutMethodology />
      <AboutManagement data={data} isLoading={isLoading} />
      <AboutCTA data={data} isLoading={isLoading} />
    </>
  );
}
