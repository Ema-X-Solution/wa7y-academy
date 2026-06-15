import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { HeroForm } from '../hero/HeroForm';

import { AboutForm } from '../about/AboutForm';
import { StatisticsCRUD } from '../statistics/StatisticsCRUD';
import { CTAForm } from '../cta/CTAForm';
import { FooterForm } from '../footer/FooterForm';
import { ContactForm } from '../contact/ContactForm';
import { NavbarForm } from '../navbar/NavbarForm';

type Tab = 'navbar' | 'hero' | 'about' | 'cta' | 'statistics' | 'footer' | 'contactInfo';

export default function WebsiteContentPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<Tab>('hero');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'navbar', label: t('dashboard.content.tabs.navbar', 'Navbar') },
    { id: 'hero', label: t('dashboard.content.tabs.hero', 'Hero Section') },

    { id: 'about', label: t('dashboard.content.tabs.about', 'About Us') },
    { id: 'statistics', label: t('dashboard.content.tabs.statistics', 'Statistics') },
    { id: 'cta', label: t('dashboard.content.tabs.cta', 'Call To Action') },
    { id: 'footer', label: t('dashboard.content.tabs.footer', 'Footer') },
    { id: 'contactInfo', label: t('dashboard.content.tabs.contactInfo', 'Contact Info') },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {t('dashboard.content.title', 'Website Content')}
        </h1>
        <p className="text-gray-500">
          {t('dashboard.content.description', 'Manage the content of your website pages.')}
        </p>
      </div>

      <div className="mb-6 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8 rtl:space-x-reverse overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${
                activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div>
        {activeTab === 'navbar' && <NavbarForm />}
        {activeTab === 'hero' && <HeroForm />}

        {activeTab === 'about' && <AboutForm />}
        {activeTab === 'statistics' && <StatisticsCRUD />}
        {activeTab === 'cta' && <CTAForm />}
        {activeTab === 'footer' && <FooterForm />}
        {activeTab === 'contactInfo' && <ContactForm />}
      </div>
    </div>
  );
}
