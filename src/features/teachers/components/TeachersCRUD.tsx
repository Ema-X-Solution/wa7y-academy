import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getTeachers, addTeacher, updateTeacher, deleteTeacher } from '../services';
import type { Teacher } from '../types';
import { Plus, Edit2, Trash2, GripVertical } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ImageUploader } from '@/shared/components/upload/ImageUploader';

const mockUser = { id: 'admin1', name: 'Admin User' };

const teacherSchema = z.object({
  nameAr: z.string().min(1, 'Arabic name is required'),
  nameEn: z.string().min(1, 'English name is required'),
  titleAr: z.string().min(1, 'Arabic title is required'),
  titleEn: z.string().min(1, 'English title is required'),
  shortBioAr: z.string().min(1, 'Arabic short bio is required'),
  shortBioEn: z.string().min(1, 'English short bio is required'),
  fullBioAr: z.string().optional(),
  fullBioEn: z.string().optional(),
  image: z.string().min(1, 'Image is required'),
  facebook: z.string().optional(),
  twitter: z.string().optional(),
  linkedin: z.string().optional(),
  whatsapp: z.string().optional(),
  isFeatured: z.boolean(),
  order: z.number().int(),
});

type TeacherFormValues = z.infer<typeof teacherSchema>;

export const TeachersCRUD: React.FC = () => {
  const { t } = useTranslation();
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<TeacherFormValues>({
    resolver: zodResolver(teacherSchema),
    defaultValues: {
      nameAr: '',
      nameEn: '',
      titleAr: '',
      titleEn: '',
      shortBioAr: '',
      shortBioEn: '',
      fullBioAr: '',
      fullBioEn: '',
      image: '',
      facebook: '',
      twitter: '',
      linkedin: '',
      whatsapp: '',
      isFeatured: false,
      order: 0,
    }
  });

  const imageValue = watch('image');

  const loadTeachers = async () => {
    setLoading(true);
    const data = await getTeachers();
    setTeachers(data);
    setLoading(false);
  };

  useEffect(() => {
    loadTeachers();
  }, []);

  const onSubmit = async (data: TeacherFormValues) => {
    if (editingId) {
      const prevData = teachers.find(c => c.id === editingId);
      await updateTeacher(editingId, data, mockUser, prevData);
    } else {
      await addTeacher(data, mockUser);
    }
    reset();
    setEditingId(null);
    loadTeachers();
  };

  const handleEdit = (teacher: Teacher) => {
    setEditingId(teacher.id);
    reset({
      nameAr: teacher.nameAr,
      nameEn: teacher.nameEn,
      titleAr: teacher.titleAr,
      titleEn: teacher.titleEn,
      shortBioAr: teacher.shortBioAr,
      shortBioEn: teacher.shortBioEn,
      fullBioAr: teacher.fullBioAr || '',
      fullBioEn: teacher.fullBioEn || '',
      image: teacher.image,
      facebook: teacher.facebook || '',
      twitter: teacher.twitter || '',
      linkedin: teacher.linkedin || '',
      whatsapp: teacher.whatsapp || '',
      isFeatured: teacher.isFeatured,
      order: teacher.order,
    });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this teacher?')) {
      const prevData = teachers.find(c => c.id === id);
      await deleteTeacher(id, mockUser, prevData);
      loadTeachers();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? 'Edit Teacher' : 'Add New Teacher'}
        </h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-6 rounded-md">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Teacher Image</label>
            <ImageUploader 
              value={imageValue}
              onChange={(url) => setValue('image', url, { shouldValidate: true })}
              folder="teachers"
              className="max-w-xs"
            />
            {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Arabic Name</label>
            <input {...register('nameAr')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
            {errors.nameAr && <p className="text-red-500 text-xs mt-1">{errors.nameAr.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">English Name</label>
            <input {...register('nameEn')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
            {errors.nameEn && <p className="text-red-500 text-xs mt-1">{errors.nameEn.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Arabic Title / Job Position</label>
            <input {...register('titleAr')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
            {errors.titleAr && <p className="text-red-500 text-xs mt-1">{errors.titleAr.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">English Title / Job Position</label>
            <input {...register('titleEn')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
            {errors.titleEn && <p className="text-red-500 text-xs mt-1">{errors.titleEn.message}</p>}
          </div>
          
          <div className="md:col-span-2 grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Arabic Short Bio</label>
              <textarea {...register('shortBioAr')} rows={2} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
              {errors.shortBioAr && <p className="text-red-500 text-xs mt-1">{errors.shortBioAr.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">English Short Bio</label>
              <textarea {...register('shortBioEn')} rows={2} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
              {errors.shortBioEn && <p className="text-red-500 text-xs mt-1">{errors.shortBioEn.message}</p>}
            </div>
          </div>

          <div className="md:col-span-2 border-t pt-4">
            <h3 className="font-medium mb-4">Social Media Links</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Facebook</label>
                <input {...register('facebook')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Twitter</label>
                <input {...register('twitter')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">LinkedIn</label>
                <input {...register('linkedin')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">WhatsApp</label>
                <input {...register('whatsapp')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Order</label>
            <input type="number" {...register('order', { valueAsNumber: true })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
            {errors.order && <p className="text-red-500 text-xs mt-1">{errors.order.message}</p>}
          </div>
          
          <div className="flex items-center mt-6">
            <input type="checkbox" {...register('isFeatured')} className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
            <label className="ml-2 block text-sm text-gray-900 font-medium">Show on Home Page (Featured)</label>
          </div>
          
          <div className="md:col-span-2 flex justify-end gap-2 mt-4 pt-4 border-t border-gray-200">
            {editingId && (
              <button 
                type="button" 
                onClick={() => { setEditingId(null); reset(); }}
                className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                Cancel
              </button>
            )}
            <button 
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none flex items-center gap-2"
            >
              {editingId ? <><Edit2 size={16} /> Update Teacher</> : <><Plus size={16} /> Add Teacher</>}
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="text-center py-10">{t('common.loading')}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teacher</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Featured</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {teachers.map((teacher) => (
                <tr key={teacher.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center gap-2">
                    <GripVertical size={16} className="text-gray-400 cursor-move" />
                    {teacher.order}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded-full object-cover" src={teacher.image} alt="" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{teacher.nameAr}</div>
                        <div className="text-sm text-gray-500">{teacher.titleAr}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${teacher.isFeatured ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {teacher.isFeatured ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleEdit(teacher)} className="text-indigo-600 hover:text-indigo-900 mr-4">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(teacher.id)} className="text-red-600 hover:text-red-900">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {teachers.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-sm text-gray-500">
                    No teachers found. Add your first teacher above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
