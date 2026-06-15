import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getHero, updateHero } from '../services';
import type { HeroContent } from '../types';
import { Save } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ImageUploader } from '@/shared/components/upload/ImageUploader';

const mockUser = { id: 'admin1', name: 'Admin User' };

const heroSchema = z.object({
  titleAr: z.string().min(1, 'Required'),
  titleEn: z.string().min(1, 'Required'),
  subtitleAr: z.string().optional(),
  subtitleEn: z.string().optional(),
  descriptionAr: z.string().min(1, 'Required'),
  descriptionEn: z.string().min(1, 'Required'),
  logo: z.string().optional(),
  heroImage: z.string().optional(),
  primaryButtonTextAr: z.string().optional(),
  primaryButtonTextEn: z.string().optional(),
  primaryButtonLink: z.string().optional(),
  secondaryButtonTextAr: z.string().optional(),
  secondaryButtonTextEn: z.string().optional(),
  secondaryButtonLink: z.string().optional(),
  isActive: z.boolean(),
});

type HeroFormValues = z.infer<typeof heroSchema>;

export const HeroForm: React.FC = () => {
  const { t } = useTranslation();
  const [heroId, setHeroId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [originalData, setOriginalData] = useState<any>(null);

  const { register, handleSubmit, reset, setValue, watch, formState: { errors, isSubmitting } } = useForm<HeroFormValues>({
    resolver: zodResolver(heroSchema),
  });

  const logoValue = watch('logo');
  const heroImageValue = watch('heroImage');

  useEffect(() => {
    const loadData = async () => {
      const data = await getHero();
      if (data) {
        setHeroId(data.id);
        setOriginalData(data);
        reset(data);
      }
      setLoading(false);
    };
    loadData();
  }, [reset]);

  const onSubmit = async (data: HeroFormValues) => {
    await updateHero(data, mockUser, originalData);
    setOriginalData({ ...originalData, ...data });
    alert('Hero section saved successfully!');
  };

  if (loading) return <div>{t('common.loading')}</div>;

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">{t('dashboard.content.tabs.hero', 'Hero Section')}</h2>
        <button 
          onClick={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow-sm hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
        >
          <Save size={18} /> {isSubmitting ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <form className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Title (Ar)</label>
            <input {...register('titleAr')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
            {errors.titleAr && <p className="text-red-500 text-xs mt-1">{errors.titleAr.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Title (En)</label>
            <input {...register('titleEn')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
            {errors.titleEn && <p className="text-red-500 text-xs mt-1">{errors.titleEn.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Subtitle (Ar)</label>
            <input {...register('subtitleAr')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Subtitle (En)</label>
            <input {...register('subtitleEn')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
          </div>

          <div className="col-span-2 grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Description (Ar)</label>
              <textarea {...register('descriptionAr')} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description (En)</label>
              <textarea {...register('descriptionEn')} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Logo Image</label>
            <ImageUploader 
              value={logoValue}
              onChange={(url) => setValue('logo', url, { shouldValidate: true })}
              folder="website/hero"
              className="max-w-xs"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Hero Background Image</label>
            <ImageUploader 
              value={heroImageValue}
              onChange={(url) => setValue('heroImage', url, { shouldValidate: true })}
              folder="website/hero"
              className="max-w-xs"
            />
          </div>

          <div className="col-span-2 border-t pt-4 mt-4">
            <h3 className="font-medium mb-4">Primary Button</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Text (Ar)</label>
                <input {...register('primaryButtonTextAr')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Text (En)</label>
                <input {...register('primaryButtonTextEn')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Link</label>
                <input {...register('primaryButtonLink')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
              </div>
            </div>
          </div>

          <div className="col-span-2 border-t pt-4 mt-4">
            <h3 className="font-medium mb-4">Secondary Button</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Text (Ar)</label>
                <input {...register('secondaryButtonTextAr')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Text (En)</label>
                <input {...register('secondaryButtonTextEn')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Link</label>
                <input {...register('secondaryButtonLink')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
              </div>
            </div>
          </div>
          
          <div className="col-span-2 flex items-center mt-4">
            <input type="checkbox" {...register('isActive')} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
            <label className="ml-2 block text-sm text-gray-900">Active</label>
          </div>
        </div>
      </form>
    </div>
  );
};
