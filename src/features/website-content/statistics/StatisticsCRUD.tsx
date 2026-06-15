import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getStatistics, addStatistic, updateStatistic } from '../services';
import type { StatisticContent } from '../types';
import { Save, Users, BookOpen, Star, GraduationCap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const mockUser = { id: 'admin1', name: 'Admin User' };

// Fixed 4 statistics - only numbers/titles can be changed
const FIXED_STATS = [
  {
    key: 'students',
    icon: 'Users',
    IconComponent: Users,
    defaultLabelAr: 'طالب وطالبة',
    defaultLabelEn: 'Students',
    defaultValue: '500+',
    order: 1,
  },
  {
    key: 'teachers',
    icon: 'Star',
    IconComponent: Star,
    defaultLabelAr: 'معلم متخصص',
    defaultLabelEn: 'Certified Teachers',
    defaultValue: '20+',
    order: 2,
  },
  {
    key: 'courses',
    icon: 'BookOpen',
    IconComponent: BookOpen,
    defaultLabelAr: 'برنامج تعليمي',
    defaultLabelEn: 'Programs',
    defaultValue: '10+',
    order: 3,
  },
  {
    key: 'graduates',
    icon: 'GraduationCap',
    IconComponent: GraduationCap,
    defaultLabelAr: 'خريج متميز',
    defaultLabelEn: 'Graduates',
    defaultValue: '200+',
    order: 4,
  },
];

const statItemSchema = z.object({
  titleAr: z.string().min(1, 'Required'),
  titleEn: z.string().min(1, 'Required'),
  value: z.string().min(1, 'Required'),
});

const statsFormSchema = z.object({
  stats: z.array(statItemSchema),
});

type StatsFormValues = z.infer<typeof statsFormSchema>;

export const StatisticsCRUD: React.FC = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dbStats, setDbStats] = useState<StatisticContent[]>([]);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<StatsFormValues>({
    resolver: zodResolver(statsFormSchema),
    defaultValues: {
      stats: FIXED_STATS.map(s => ({
        titleAr: s.defaultLabelAr,
        titleEn: s.defaultLabelEn,
        value: s.defaultValue,
      })),
    },
  });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await getStatistics();
      setDbStats(data);

      // Pre-fill form with data from db if available
      const formStats = FIXED_STATS.map((fixedStat, idx) => {
        // Try to match by icon name
        const dbStat = data.find(d => d.icon === fixedStat.icon) || data[idx];
        return {
          titleAr: dbStat?.titleAr ?? dbStat?.labelAr ?? fixedStat.defaultLabelAr,
          titleEn: dbStat?.titleEn ?? dbStat?.labelEn ?? fixedStat.defaultLabelEn,
          value: dbStat?.value ?? fixedStat.defaultValue,
        };
      });
      reset({ stats: formStats });
      setLoading(false);
    };
    load();
  }, [reset]);

  const onSubmit = async (formData: StatsFormValues) => {
    setSaving(true);
    try {
      for (let i = 0; i < FIXED_STATS.length; i++) {
        const fixedStat = FIXED_STATS[i];
        const item = formData.stats[i];
        const dbStat = dbStats.find(d => d.icon === fixedStat.icon) || dbStats[i];

        const payload = {
          titleAr: item.titleAr,
          titleEn: item.titleEn,
          labelAr: item.titleAr,  // backward compat
          labelEn: item.titleEn,
          value: item.value,
          icon: fixedStat.icon,
          order: fixedStat.order,
          isActive: true,
        };

        if (dbStat?.id) {
          await updateStatistic(dbStat.id, payload, mockUser, dbStat);
        } else {
          await addStatistic(payload, mockUser);
        }
      }
      alert('Statistics updated successfully!');
      // Reload to refresh db state
      const fresh = await getStatistics();
      setDbStats(fresh);
    } catch (e) {
      console.error(e);
      alert('Failed to save. Please try again.');
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="p-6 bg-white rounded-lg shadow-sm">
        <div className="animate-pulse space-y-4">
          {[1,2,3,4].map(i => (
            <div key={i} className="h-16 bg-gray-100 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Statistics</h2>
          <p className="text-gray-500 text-sm mt-1">Update the numbers and labels shown in the Statistics section.</p>
        </div>
        <button
          onClick={handleSubmit(onSubmit)}
          disabled={saving}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow-sm hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
        >
          <Save size={18} />
          {saving ? 'Saving...' : 'Save All'}
        </button>
      </div>

      <form className="space-y-4">
        {FIXED_STATS.map((fixedStat, idx) => {
          const Icon = fixedStat.IconComponent;
          return (
            <div key={fixedStat.key} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start bg-gray-50 border border-gray-200 p-4 rounded-xl">
              {/* Icon preview */}
              <div className="flex items-center gap-3 md:col-span-1">
                <div className="w-12 h-12 rounded-xl bg-[#0F3D36]/10 text-[#0F3D36] flex items-center justify-center flex-shrink-0">
                  <Icon size={24} />
                </div>
                <span className="text-sm font-medium text-gray-600">#{idx + 1}</span>
              </div>

              {/* Arabic label */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Label (Arabic)</label>
                <input
                  {...register(`stats.${idx}.titleAr`)}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white text-sm"
                  dir="rtl"
                />
                {errors.stats?.[idx]?.titleAr && (
                  <p className="text-red-500 text-xs mt-1">{errors.stats[idx]?.titleAr?.message}</p>
                )}
              </div>

              {/* English label */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Label (English)</label>
                <input
                  {...register(`stats.${idx}.titleEn`)}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white text-sm"
                />
                {errors.stats?.[idx]?.titleEn && (
                  <p className="text-red-500 text-xs mt-1">{errors.stats[idx]?.titleEn?.message}</p>
                )}
              </div>

              {/* Value */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Number / Value</label>
                <input
                  {...register(`stats.${idx}.value`)}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white text-sm font-bold"
                  placeholder="e.g. 500+"
                />
                {errors.stats?.[idx]?.value && (
                  <p className="text-red-500 text-xs mt-1">{errors.stats[idx]?.value?.message}</p>
                )}
              </div>
            </div>
          );
        })}
      </form>
    </div>
  );
};
