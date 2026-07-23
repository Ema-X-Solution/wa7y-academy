import { useState } from 'react';
import { Settings, Image as ImageIcon, CheckCircle, FileText, BarChart2, BookOpen } from 'lucide-react';
import { useLanguageStore } from '@/shared/store/language.store';

import HeroCMS from './components/HeroCMS';
import StoryCMS from './components/StoryCMS';
import ValuesCMS from './components/ValuesCMS';
import FeaturesCMS from './components/FeaturesCMS';
import TimelineCMS from './components/TimelineCMS';
import StatisticsCMS from './components/StatisticsCMS';
import MethodologyCMS from './components/MethodologyCMS';
import ManagementCMS from './components/ManagementCMS';
import CTACMS from './components/CTACMS';

const TABS = [
  { id: 'hero', labelAr: 'القسم الرئيسي', labelEn: 'Hero', icon: <ImageIcon size={20} /> },
  { id: 'story', labelAr: 'القصة', labelEn: 'Story', icon: <FileText size={20} /> },
  { id: 'values', labelAr: 'القيم والرؤية', labelEn: 'Values', icon: <CheckCircle size={20} /> },
  { id: 'features', labelAr: 'لماذا نحن', labelEn: 'Features', icon: <Settings size={20} /> },
  { id: 'timeline', labelAr: 'رحلتنا', labelEn: 'Timeline', icon: <FileText size={20} /> },
  { id: 'statistics', labelAr: 'الإحصائيات', labelEn: 'Statistics', icon: <BarChart2 size={20} /> },
  { id: 'methodology', labelAr: 'المنهجية', labelEn: 'Methodology', icon: <BookOpen size={20} /> },
  { id: 'management', labelAr: 'الإدارة', labelEn: 'Management', icon: <FileText size={20} /> },
  { id: 'cta', labelAr: 'الدعوة', labelEn: 'CTA', icon: <ImageIcon size={20} /> },
];

export default function AboutPageCMS() {
  const { language } = useLanguageStore();
  const isAr = language === 'ar';
  const [activeTab, setActiveTab] = useState('hero');

  const renderContent = () => {
    switch (activeTab) {
      case 'hero': return <HeroCMS />;
      case 'story': return <StoryCMS />;
      case 'values': return <ValuesCMS />;
      case 'features': return <FeaturesCMS />;
      case 'timeline': return <TimelineCMS />;
      case 'statistics': return <StatisticsCMS />;
      case 'methodology': return <MethodologyCMS />;
      case 'management': return <ManagementCMS />;
      case 'cta': return <CTACMS />;
      default: return null;
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {isAr ? 'محتوى صفحة من نحن' : 'About Page Content'}
        </h1>
        <p className="text-gray-500">
          {isAr ? 'إدارة محتويات وتفاصيل صفحة من نحن' : 'Manage the content and details of the about page.'}
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden flex flex-col min-h-[600px] w-full max-w-full min-w-0">
        {/* Horizontal Tab Bar */}
        <div className="flex overflow-x-auto border-b border-gray-100 scrollbar-premium bg-[#F8F6F3] w-full max-w-full">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-4 text-sm font-medium whitespace-nowrap flex-shrink-0 border-b-2 transition-all duration-150 ${
                activeTab === tab.id
                  ? 'border-[#0F3D36] text-[#0F3D36] bg-[#0F3D36]/5 font-bold'
                  : 'border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <span className={activeTab === tab.id ? 'text-[#0F3D36]' : 'text-gray-400'}>
                {tab.icon}
              </span>
              {isAr ? tab.labelAr : tab.labelEn}
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-6 lg:p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
