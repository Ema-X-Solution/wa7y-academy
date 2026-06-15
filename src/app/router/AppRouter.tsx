import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@/app/layouts/MainLayout';
import DashboardLayout from '@/app/layouts/DashboardLayout';
import ProtectedRoute from '@/core/guards/ProtectedRoute';
import { bootstrapAuth } from '@/firebase/auth.service';
import PlaceholderPage from '@/features/dashboard/components/PlaceholderPage';

// Public pages
const HomePage = lazy(() => import('@/features/home/pages/HomePage'));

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
        {/* ─── Public Routes ─── */}
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">About Page — Coming Soon</div>} />
          <Route path="/teachers" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Teachers — Coming Soon</div>} />
          <Route path="/teachers/:id" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Teacher Detail — Coming Soon</div>} />
          <Route path="/programs" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Programs — Coming Soon</div>} />
          <Route path="/courses/:id" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Course Detail — Coming Soon</div>} />
          <Route path="/contact" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Contact — Coming Soon</div>} />
          <Route path="/faq" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">FAQ — Coming Soon</div>} />
          <Route path="/search" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Search — Coming Soon</div>} />
          <Route path="/privacy" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Privacy Policy — Coming Soon</div>} />
          <Route path="/terms" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Terms — Coming Soon</div>} />
          <Route path="/success" element={<div className="pt-24 text-center text-2xl text-[#0F3D36]">Success — Coming Soon</div>} />
        </Route>

        {/* ─── Auth Routes ─── */}
        <Route path="/auth/login" element={<LoginPage />} />

        {/* ─── Protected Dashboard Routes ─── */}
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
                  titleAr="التسجيلات" titleEn="Enrollments"
                  descriptionAr="إدارة تسجيلات الطلاب في البرامج والدورات"
                  descriptionEn="Manage student enrollments across programs and courses"
                  icon="🎓"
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
                  titleAr="المستخدمون" titleEn="Users"
                  descriptionAr="إدارة حسابات المستخدمين والطلاب"
                  descriptionEn="Manage user and student accounts"
                  icon="👥"
                />
              }
            />
            <Route
              path="/dashboard/admins"
              element={
                <PlaceholderPage
                  titleAr="المشرفون" titleEn="Admins"
                  descriptionAr="إدارة حسابات المشرفين والصلاحيات"
                  descriptionEn="Manage admin accounts and permissions"
                  icon="🛡️"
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
                  titleAr="رسائل التواصل" titleEn="Contact Messages"
                  descriptionAr="عرض ومتابعة رسائل الزوار والطلاب"
                  descriptionEn="View and track visitor and student messages"
                  icon="✉️"
                />
              }
            />
            <Route
              path="/dashboard/testimonials"
              element={
                <PlaceholderPage
                  titleAr="آراء الطلاب" titleEn="Testimonials"
                  descriptionAr="إدارة شهادات وآراء الطلاب"
                  descriptionEn="Manage student testimonials and reviews"
                  icon="⭐"
                />
              }
            />
            <Route
              path="/dashboard/faq"
              element={
                <PlaceholderPage
                  titleAr="الأسئلة الشائعة" titleEn="FAQ"
                  descriptionAr="إدارة الأسئلة والأجوبة الشائعة"
                  descriptionEn="Manage frequently asked questions and answers"
                  icon="❓"
                />
              }
            />
            <Route
              path="/dashboard/media"
              element={
                <PlaceholderPage
                  titleAr="مكتبة الوسائط" titleEn="Media Library"
                  descriptionAr="إدارة الصور والملفات المحملة على Cloudinary"
                  descriptionEn="Manage images and files uploaded to Cloudinary"
                  icon="🖼️"
                />
              }
            />
            <Route
              path="/dashboard/logs"
              element={
                <PlaceholderPage
                  titleAr="سجل النشاط" titleEn="Activity Logs"
                  descriptionAr="مراجعة سجلات الأنشطة والعمليات في النظام"
                  descriptionEn="Review activity and operation logs in the system"
                  icon="📋"
                />
              }
            />
            <Route
              path="/dashboard/settings"
              element={<SettingsPage />}
            />
          </Route>
        </Route>

        {/* ─── 404 ─── */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
