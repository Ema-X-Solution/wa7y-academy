import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FacebookIcon, WhatsAppIcon } from '@/shared/components/ui/SocialIcons';
import { useFeaturedTeachers } from '@/features/website-content/hooks';
import { useLanguageStore } from '@/shared/store/language.store';

function TeacherSkeleton() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden animate-pulse">
      <div className="w-full aspect-square bg-gray-200" />
      <div className="p-5 space-y-3">
        <div className="h-5 w-3/4 bg-gray-200 rounded-lg" />
        <div className="h-4 w-1/2 bg-gray-100 rounded-lg" />
        <div className="flex gap-2">
          <div className="h-8 w-8 rounded-full bg-gray-200" />
          <div className="h-8 w-8 rounded-full bg-gray-200" />
        </div>
      </div>
    </div>
  );
}

export default function TeachersSection() {
  const { data: teachers, isLoading, isError } = useFeaturedTeachers();
  const { language } = useLanguageStore();
  const isAr = language === 'ar';

  const [currentSlide, setCurrentSlide] = useState(0);
  const slideRef = useRef<HTMLDivElement>(null);

  const handlePrev = () => setCurrentSlide((p) => Math.max(p - 1, 0));
  const handleNext = () => setCurrentSlide((p) => Math.min(p + 1, (teachers?.length ?? 1) - 1));

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-20 bg-[#F8F6F3]">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-[#C8A97E] font-semibold text-sm tracking-widest uppercase mb-3">
            {isAr ? 'فريقنا' : 'Our Team'}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F3D36] mb-4">
            {isAr ? 'كادرنا التعليمي' : 'Our Teaching Staff'}
          </h2>
          <p className="text-[#6B7280] max-w-xl mx-auto text-base">
            {isAr
              ? 'نخبة من المعلمين المتخصصين في تعليم القرآن الكريم'
              : 'Expert teachers specialized in Quran education'}
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5].map((i) => <TeacherSkeleton key={i} />)}
          </div>
        ) : isError ? (
          <div className="text-center py-10 text-[#6B7280]">
            {isAr ? 'حدث خطأ أثناء تحميل المعلمين' : 'Error loading teachers'}
          </div>
        ) : !teachers || teachers.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-[#6B7280] text-lg">{isAr ? 'لا يوجد معلمون متاحون حالياً' : 'No teachers available yet'}</p>
          </div>
        ) : (
          <>
            {/* Desktop & Tablet: Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
            >
              {teachers.map((teacher) => (
                <motion.div
                  key={teacher.id}
                  variants={itemVariants}
                  className="group bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.10)] transition-all duration-300"
                >
                  {/* Photo */}
                  <div className="relative overflow-hidden aspect-square bg-gray-100">
                    {teacher.image ? (
                      <img
                        src={teacher.image}
                        alt={isAr ? teacher.nameAr : teacher.nameEn}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#0F3D36]/20 to-[#0F3D36]/40 flex items-center justify-center">
                        <span className="text-5xl">👤</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D36]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="font-bold text-[#1F2937] text-sm mb-0.5 line-clamp-1">
                      {isAr ? teacher.nameAr : teacher.nameEn}
                    </h3>
                    <p className="text-[#C8A97E] text-xs font-medium mb-3 line-clamp-1">
                      {isAr ? teacher.titleAr : teacher.titleEn}
                    </p>
                    {/* Social */}
                    <div className="flex items-center gap-2">
                      {teacher.facebook && (
                        <a
                          href={teacher.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-7 h-7 rounded-full bg-[#0F3D36]/10 text-[#0F3D36] flex items-center justify-center hover:bg-[#0F3D36] hover:text-white transition-colors"
                        >
                          <FacebookIcon size={13} />
                        </a>
                      )}
                      {teacher.whatsapp && (
                        <a
                          href={`https://wa.me/${teacher.whatsapp.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-7 h-7 rounded-full bg-[#0F3D36]/10 text-[#0F3D36] flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors"
                        >
                          <WhatsAppIcon size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Mobile: Carousel */}
            <div className="sm:hidden relative">
              <div className="overflow-hidden" ref={slideRef}>
                <motion.div
                  className="flex"
                  animate={{ x: `${-currentSlide * 100}%` }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                  {teachers.map((teacher) => (
                    <div key={teacher.id} className="min-w-full px-4">
                      <div className="bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] max-w-xs mx-auto">
                        <div className="aspect-square bg-gray-100">
                          {teacher.image && (
                            <img
                              src={teacher.image}
                              alt={isAr ? teacher.nameAr : teacher.nameEn}
                              className="w-full h-full object-cover object-top"
                            />
                          )}
                        </div>
                        <div className="p-4 text-center">
                          <h3 className="font-bold text-[#1F2937] text-base mb-1">
                            {isAr ? teacher.nameAr : teacher.nameEn}
                          </h3>
                          <p className="text-[#C8A97E] text-sm font-medium mb-3">
                            {isAr ? teacher.titleAr : teacher.titleEn}
                          </p>
                          <div className="flex items-center justify-center gap-2">
                            {teacher.facebook && (
                              <a href={teacher.facebook} target="_blank" rel="noopener noreferrer"
                                className="w-8 h-8 rounded-full bg-[#0F3D36]/10 text-[#0F3D36] flex items-center justify-center">
                                <FacebookIcon size={14} />
                              </a>
                            )}
                            {teacher.whatsapp && (
                              <a href={`https://wa.me/${teacher.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"
                                className="w-8 h-8 rounded-full bg-[#0F3D36]/10 text-[#0F3D36] flex items-center justify-center">
                                <WhatsAppIcon size={14} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center justify-center gap-4 mt-6">
                <button
                  onClick={handlePrev}
                  disabled={currentSlide === 0}
                  className="w-10 h-10 rounded-full bg-white border border-[#E5E7EB] text-[#0F3D36] flex items-center justify-center disabled:opacity-40 hover:bg-[#0F3D36] hover:text-white transition-colors shadow-sm"
                >
                  <ChevronRight size={18} />
                </button>
                <div className="flex gap-1.5">
                  {teachers.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentSlide(i)}
                      className={`rounded-full transition-all ${
                        i === currentSlide ? 'w-6 h-2 bg-[#0F3D36]' : 'w-2 h-2 bg-[#E5E7EB]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={handleNext}
                  disabled={currentSlide === teachers.length - 1}
                  className="w-10 h-10 rounded-full bg-white border border-[#E5E7EB] text-[#0F3D36] flex items-center justify-center disabled:opacity-40 hover:bg-[#0F3D36] hover:text-white transition-colors shadow-sm"
                >
                  <ChevronLeft size={18} />
                </button>
              </div>
            </div>
          </>
        )}

        {/* View All */}
        {teachers && teachers.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link
              to="/teachers"
              className="inline-flex items-center gap-2 border border-[#0F3D36] text-[#0F3D36] hover:bg-[#0F3D36] hover:text-white font-semibold px-8 py-3 rounded-[12px] transition-all duration-200 text-sm"
            >
              {isAr ? 'عرض جميع المعلمين' : 'View All Teachers'}
              <ChevronLeft size={16} className={isAr ? '' : 'rotate-180'} />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
