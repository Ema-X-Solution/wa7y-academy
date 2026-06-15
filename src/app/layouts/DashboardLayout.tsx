import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import DashboardSidebar from '@/features/dashboard/components/DashboardSidebar';
import DashboardHeader from '@/features/dashboard/components/DashboardHeader';
import { useSidebarStore } from '@/shared/store/sidebar.store';
import { useLanguageStore } from '@/shared/store/language.store';

export default function DashboardLayout() {
  const { isCollapsed } = useSidebarStore();
  const { language } = useLanguageStore();
  const isRtl = language === 'ar';

  return (
    <div
      className="min-h-screen bg-[#F8F6F3] flex"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main content shifts with sidebar width */}
      <motion.div
        animate={{ marginInlineStart: isCollapsed ? 72 : 280 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="flex-1 flex flex-col min-h-screen min-w-0"
      >
        {/* Header */}
        <DashboardHeader />

        {/* Page Content */}
        <main className="flex-1 p-8 overflow-auto">
          <Outlet />
        </main>
      </motion.div>
    </div>
  );
}
