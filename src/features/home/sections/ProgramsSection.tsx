import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, ChevronLeft } from 'lucide-react';
import { useFeaturedCourses } from '@/features/website-content/hooks';
import { useLanguageStore } from '@/shared/store/language.store';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function CourseSkeleton() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-[#E5E7EB] animate-pulse">
      <div className="w-full h-48 bg-gray-200" />
      <div className="p-5 space-y-3">
        <div className="h-5 w-3/4 bg-gray-200 rounded-lg" />
        <div className="h-3 w-full bg-gray-100 rounded-full" />
        <div className="h-3 w-5/6 bg-gray-100 rounded-full" />
        <div className="h-8 w-20 bg-gray-200 rounded-lg" />
      </div>
    </div>
  );
}

export default function ProgramsSection() {
  const { data: courses, isLoading, isError } = useFeaturedCourses();
  const { language } = useLanguageStore();
  const isAr = language === 'ar';

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-[#C8A97E] font-semibold text-sm tracking-widest uppercase mb-3">
            {isAr ? 'تعلّم معنا' : 'Learn With Us'}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F3D36] mb-4">
            {isAr ? 'برامجنا التعليمية' : 'Our Educational Programs'}
          </h2>
          <p className="text-[#6B7280] max-w-xl mx-auto text-base">
            {isAr
              ? 'برامج متكاملة لإتقان كتاب الله والمستويات'
              : 'Integrated programs for mastering the Holy Quran at all levels'}
          </p>
        </motion.div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => <CourseSkeleton key={i} />)}
          </div>
        ) : isError ? (
          <div className="text-center py-10 text-[#6B7280]">
            {isAr ? 'حدث خطأ أثناء تحميل البرامج' : 'Error loading programs'}
          </div>
        ) : !courses || courses.length === 0 ? (
          <div className="text-center py-10 text-[#6B7280]">
            {isAr ? 'لا توجد برامج متاحة حالياً' : 'No programs available yet'}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {courses.map((course) => (
              <motion.div
                key={course.id}
                variants={itemVariants}
                className="group bg-white rounded-3xl overflow-hidden border border-[#E5E7EB] hover:border-[#C8A97E]/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.10)] transition-all duration-300"
              >
                {/* Course Image - Full width, prominent */}
                <div className="relative overflow-hidden h-52 bg-gradient-to-br from-[#0F3D36]/10 to-[#C8A97E]/10">
                  {course.icon ? (
                    <img
                      src={course.icon}
                      alt={isAr ? course.titleAr : course.titleEn}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <BookOpen size={64} className="text-[#0F3D36]/30" />
                    </div>
                  )}
                  {/* Overlay gradient at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-bold text-[#1F2937] text-lg mb-2 leading-snug">
                    {isAr ? course.titleAr : course.titleEn}
                  </h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed mb-5 line-clamp-3">
                    {isAr ? course.descriptionAr : course.descriptionEn}
                  </p>

                  <Link
                    to={`/courses/${course.id}`}
                    className="inline-flex items-center gap-1.5 text-[#0F3D36] font-semibold text-sm hover:text-[#C8A97E] transition-colors group/btn"
                  >
                    {isAr ? 'المزيد' : 'Details'}
                    <ChevronLeft
                      size={16}
                      className={`transition-transform group-hover/btn:translate-x-[-3px] ${isAr ? '' : 'rotate-180'}`}
                    />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* View All */}
        {courses && courses.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 border border-[#0F3D36] text-[#0F3D36] hover:bg-[#0F3D36] hover:text-white font-semibold px-8 py-3 rounded-[12px] transition-all duration-200 text-sm"
            >
              {isAr ? 'عرض جميع البرامج' : 'View All Programs'}
              <ChevronLeft size={16} className={isAr ? '' : 'rotate-180'} />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
