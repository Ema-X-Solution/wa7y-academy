import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getFooter, updateFooter } from '../services';
import type { FooterContent } from '../types';
import { Save } from 'lucide-react';

const mockUser = { id: 'admin1', name: 'Admin User' };



const footerSchema = z.object({
  descriptionAr: z.string().min(1, 'Description (Ar) is required'),
  descriptionEn: z.string().min(1, 'Description (En) is required'),
  copyrightAr: z.string().min(1, 'Copyright (Ar) is required'),
  copyrightEn: z.string().min(1, 'Copyright (En) is required'),
});

type FooterFormValues = z.infer<typeof footerSchema>;

export const FooterForm: React.FC = () => {
  const [footerId, setFooterId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [originalData, setOriginalData] = useState<any>(null);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FooterFormValues>({
    resolver: zodResolver(footerSchema)
  });

  useEffect(() => {
    const loadData = async () => {
      const data = await getFooter();
      if (data) {
        setFooterId(data.id);
        setOriginalData(data);
        reset({
          descriptionAr: data.descriptionAr || '',
          descriptionEn: data.descriptionEn || '',
          copyrightAr: data.copyrightAr || '',
          copyrightEn: data.copyrightEn || '',
        });
      }
      setLoading(false);
    };
    loadData();
  }, [reset]);

  const onSubmit = async (data: FooterFormValues) => {
    await updateFooter(data, mockUser, originalData);
    setOriginalData({ ...originalData, ...data });
    alert('Footer saved successfully!');
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Footer Management</h2>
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
            <label className="block text-sm font-medium text-gray-700">Description (Ar)</label>
            <textarea {...register('descriptionAr')} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
            {errors.descriptionAr && <p className="text-red-500 text-xs mt-1">{errors.descriptionAr.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description (En)</label>
            <textarea {...register('descriptionEn')} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
            {errors.descriptionEn && <p className="text-red-500 text-xs mt-1">{errors.descriptionEn.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Copyright (Ar)</label>
            <input {...register('copyrightAr')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
            {errors.copyrightAr && <p className="text-red-500 text-xs mt-1">{errors.copyrightAr.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Copyright (En)</label>
            <input {...register('copyrightEn')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" />
            {errors.copyrightEn && <p className="text-red-500 text-xs mt-1">{errors.copyrightEn.message}</p>}
          </div>
        </div>

      </form>
    </div>
  );
};
