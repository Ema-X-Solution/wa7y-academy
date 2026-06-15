import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getCourses, addCourse, updateCourse, deleteCourse } from '../services';
import type { Course } from '../types';
import { Plus, Edit2, Trash2, GripVertical } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ImageUploader } from '@/shared/components/upload/ImageUploader';

const mockUser = { id: 'admin1', name: 'Admin User' };

const courseSchema = z.object({
  titleAr: z.string().min(1, 'Arabic title is required'),
  titleEn: z.string().min(1, 'English title is required'),
  descriptionAr: z.string().min(1, 'Arabic description is required'),
  descriptionEn: z.string().min(1, 'English description is required'),
  icon: z.string().min(1, 'Image/Icon is required'),
  isFeatured: z.boolean(),
  order: z.number().int(),
});

type CourseFormValues = z.infer<typeof courseSchema>;

export const CoursesCRUD: React.FC = () => {
  const { t } = useTranslation();
  const [courses, setCourses] = useState<Course[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      titleAr: '',
      titleEn: '',
      descriptionAr: '',
      descriptionEn: '',
      icon: '',
      isFeatured: false,
      order: 0,
    }
  });

  const iconValue = watch('icon');

  const loadCourses = async () => {
    setLoading(true);
    const data = await getCourses();
    setCourses(data);
    setLoading(false);
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const onSubmit = async (data: CourseFormValues) => {
    if (editingId) {
      const prevData = courses.find(c => c.id === editingId);
      await updateCourse(editingId, data, mockUser, prevData);
    } else {
      await addCourse(data, mockUser);
    }
    reset();
    setEditingId(null);
    loadCourses();
  };

  const handleEdit = (course: Course) => {
    setEditingId(course.id);
    reset({
      titleAr: course.titleAr,
      titleEn: course.titleEn,
      descriptionAr: course.descriptionAr,
      descriptionEn: course.descriptionEn,
      icon: course.icon,
      isFeatured: course.isFeatured,
      order: course.order,
    });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this course?')) {
      const prevData = courses.find(c => c.id === id);
      await deleteCourse(id, mockUser, prevData);
      loadCourses();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? 'Edit Course' : 'Add New Course'}
        </h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-6 rounded-md">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Course Image / Icon</label>
            <ImageUploader 
              value={iconValue}
              onChange={(url) => setValue('icon', url, { shouldValidate: true })}
              folder="courses"
              className="max-w-xs"
            />
            {errors.icon && <p className="text-red-500 text-xs mt-1">{errors.icon.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Arabic Title</label>
            <input {...register('titleAr')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
            {errors.titleAr && <p className="text-red-500 text-xs mt-1">{errors.titleAr.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">English Title</label>
            <input {...register('titleEn')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
            {errors.titleEn && <p className="text-red-500 text-xs mt-1">{errors.titleEn.message}</p>}
          </div>
          
          <div className="md:col-span-2 grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Arabic Description</label>
              <textarea {...register('descriptionAr')} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
              {errors.descriptionAr && <p className="text-red-500 text-xs mt-1">{errors.descriptionAr.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">English Description</label>
              <textarea {...register('descriptionEn')} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border bg-white" />
              {errors.descriptionEn && <p className="text-red-500 text-xs mt-1">{errors.descriptionEn.message}</p>}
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
              {editingId ? <><Edit2 size={16} /> Update Course</> : <><Plus size={16} /> Add Course</>}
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Featured</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {courses.map((course) => (
                <tr key={course.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center gap-2">
                    <GripVertical size={16} className="text-gray-400 cursor-move" />
                    {course.order}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded object-cover" src={course.icon} alt="" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{course.titleAr}</div>
                        <div className="text-sm text-gray-500">{course.titleEn}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${course.isFeatured ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {course.isFeatured ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleEdit(course)} className="text-indigo-600 hover:text-indigo-900 mr-4">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(course.id)} className="text-red-600 hover:text-red-900">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {courses.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-sm text-gray-500">
                    No courses found. Add your first course above.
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
