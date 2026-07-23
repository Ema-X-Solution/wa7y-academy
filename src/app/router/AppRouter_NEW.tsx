import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@/app/layouts/MainLayout';
import DashboardLayout from '@/app/layouts/DashboardLayout';
import ProtectedRoute from '@/core/guards/ProtectedRoute';
import { bootstrapAuth } from '@/firebase/auth.service';
import PlaceholderPage from '@/features/dashboard/components/PlaceholderPage';

// Public pages
const HomePage = lazy(() => import('@/features/home/pages/HomePage'));
const AboutPage = lazy(() => import('@/features/about/pages/AboutPage'));

// Auth pages
const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'));

// Dashboard pages
const OverviewPage = lazy(() => import('@/features/dashboard/overview/OverviewPage'));
const WebsiteContentPage = lazy(() => import('@/features/website-content/pages/WebsiteContentPage'));
const SettingsPage = lazy(() => import('@/features/settings/pages/SettingsPage').then(module => ({ default: module.SettingsPage })));
const CoursesPage = lazy(() => import('@/features/courses/pages/CoursesPage'));
const TeachersPage = lazy(() => import('@/features/teachers/pages/TeachersPage'));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F8F6F3]">
      <div className="w-10 h-10 border-4 border-[#0F3D36] border-t-[#C8A97E] rounded-full animate-spin" />
    </div>
  );
}

export default function AppRouter() {
  // Bootstrap Firebase auth listener once
  useEffect(() => {
    const unsubscribe = bootstrapAuth();
    return () => unsubscribe();
  }, []);

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* â”€â”€â”€ Public Routes â”€â”€â”€ */}
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">About Page â€” Coming Soon</div>} />
          <Route path="/teachers" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Teachers â€” Coming Soon</div>} />
          <Route path="/teachers/:id" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Teacher Detail â€” Coming Soon</div>} />
          <Route path="/programs" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Programs â€” Coming Soon</div>} />
          <Route path="/courses/:id" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Course Detail â€” Coming Soon</div>} />
          <Route path="/contact" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Contact â€” Coming Soon</div>} />
          <Route path="/faq" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">FAQ â€” Coming Soon</div>} />
          <Route path="/search" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Search â€” Coming Soon</div>} />
          <Route path="/privacy" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Privacy Policy â€” Coming Soon</div>} />
          <Route path="/terms" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Terms â€” Coming Soon</div>} />
          <Route path="/success" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Success â€” Coming Soon</div>} />
        </Route>

        {/* â”€â”€â”€ Auth Routes â”€â”€â”€ */}
        <Route path="/auth/login" element={<LoginPage />} />

        {/* â”€â”€â”€ Protected Dashboard Routes â”€â”€â”€ */}
        <Route
          element={
            <ProtectedRoute allowedRoles={['super_admin', 'admin', 'teacher']} />
          }
        >
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<OverviewPage />} />
            <Route
              path="/dashboard/enrollments"
              element={
                <PlaceholderPage
                  titleAr="ط§ظ„طھط³ط¬ظٹظ„ط§طھ" titleEn="Enrollments"
                  descriptionAr="ط¥ط¯ط§ط±ط© طھط³ط¬ظٹظ„ط§طھ ط§ظ„ط·ظ„ط§ط¨ ظپظٹ ط§ظ„ط¨ط±ط§ظ…ط¬ ظˆط§ظ„ط¯ظˆط±ط§طھ"
                  descriptionEn="Manage student enrollments across programs and courses"
                  icon="ًںژ“"
                />
              }
            />
            <Route
              path="/dashboard/teachers"
              element={<TeachersPage />}
            />
            <Route
              path="/dashboard/courses"
              element={<CoursesPage />}
            />
            <Route
              path="/dashboard/users"
              element={
                <PlaceholderPage
                  titleAr="ط§ظ„ظ…ط³طھط®ط¯ظ…ظˆظ†" titleEn="Users"
                  descriptionAr="ط¥ط¯ط§ط±ط© ط­ط³ط§ط¨ط§طھ ط§ظ„ظ…ط³طھط®ط¯ظ…ظٹظ† ظˆط§ظ„ط·ظ„ط§ط¨"
                  descriptionEn="Manage user and student accounts"
                  icon="ًں‘¥"
                />
              }
            />
            <Route
              path="/dashboard/admins"
              element={
                <PlaceholderPage
                  titleAr="ط§ظ„ظ…ط´ط±ظپظˆظ†" titleEn="Admins"
                  descriptionAr="ط¥ط¯ط§ط±ط© ط­ط³ط§ط¨ط§طھ ط§ظ„ظ…ط´ط±ظپظٹظ† ظˆط§ظ„طµظ„ط§ط­ظٹط§طھ"
                  descriptionEn="Manage admin accounts and permissions"
                  icon="ًں›،ï¸ڈ"
                />
              }
            />
            <Route
              path="/dashboard/content"
              element={<WebsiteContentPage />}
            />
            <Route
              path="/dashboard/contact"
              element={
                <PlaceholderPage
                  titleAr="ط±ط³ط§ط¦ظ„ ط§ظ„طھظˆط§طµظ„" titleEn="Contact Messages"
                  descriptionAr="ط¹ط±ط¶ ظˆظ…طھط§ط¨ط¹ط© ط±ط³ط§ط¦ظ„ ط§ظ„ط²ظˆط§ط± ظˆط§ظ„ط·ظ„ط§ط¨"
                  descriptionEn="View and track visitor and student messages"
                  icon="âœ‰ï¸ڈ"
                />
              }
            />
            <Route
              path="/dashboard/testimonials"
              element={
                <PlaceholderPage
                  titleAr="ط¢ط±ط§ط، ط§ظ„ط·ظ„ط§ط¨" titleEn="Testimonials"
                  descriptionAr="ط¥ط¯ط§ط±ط© ط´ظ‡ط§ط¯ط§طھ ظˆط¢ط±ط§ط، ط§ظ„ط·ظ„ط§ط¨"
                  descriptionEn="Manage student testimonials and reviews"
                  icon="â­گ"
                />
              }
            />
            <Route
              path="/dashboard/faq"
              element={
                <PlaceholderPage
                  titleAr="ط§ظ„ط£ط³ط¦ظ„ط© ط§ظ„ط´ط§ط¦ط¹ط©" titleEn="FAQ"
                  descriptionAr="ط¥ط¯ط§ط±ط© ط§ظ„ط£ط³ط¦ظ„ط© ظˆط§ظ„ط£ط¬ظˆط¨ط© ط§ظ„ط´ط§ط¦ط¹ط©"
                  descriptionEn="Manage frequently asked questions and answers"
                  icon="â‌“"
                />
              }
            />
            <Route
              path="/dashboard/media"
              element={
                <PlaceholderPage
                  titleAr="ظ…ظƒطھط¨ط© ط§ظ„ظˆط³ط§ط¦ط·" titleEn="Media Library"
                  descriptionAr="ط¥ط¯ط§ط±ط© ط§ظ„طµظˆط± ظˆط§ظ„ظ…ظ„ظپط§طھ ط§ظ„ظ…ط­ظ…ظ„ط© ط¹ظ„ظ‰ Cloudinary"
                  descriptionEn="Manage images and files uploaded to Cloudinary"
                  icon="ًں–¼ï¸ڈ"
                />
              }
            />
            <Route
              path="/dashboard/logs"
              element={
                <PlaceholderPage
                  titleAr="ط³ط¬ظ„ ط§ظ„ظ†ط´ط§ط·" titleEn="Activity Logs"
                  descriptionAr="ظ…ط±ط§ط¬ط¹ط© ط³ط¬ظ„ط§طھ ط§ظ„ط£ظ†ط´ط·ط© ظˆط§ظ„ط¹ظ…ظ„ظٹط§طھ ظپظٹ ط§ظ„ظ†ط¸ط§ظ…"
                  descriptionEn="Review activity and operation logs in the system"
                  icon="ًں“‹"
                />
              }
            />
            <Route
              path="/dashboard/settings"
              element={<SettingsPage />}
            />
          </Route>
        </Route>

        {/* â”€â”€â”€ 404 â”€â”€â”€ */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
