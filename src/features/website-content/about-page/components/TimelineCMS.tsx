import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-hot-toast';
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import { useLanguageStore } from '@/shared/store/language.store';
import { useAuthStore } from '@/shared/store/auth.store';
import { aboutTimelineService } from '@/features/website-content/about.service';
import type { AboutTimelineItem } from '@/features/website-content/about.types';

const schema = z.object({
  year: z.string().min(1, 'مطلوب'),
  icon: z.string().min(1, 'مطلوب'),
  titleAr: z.string().min(1, 'مطلوب'),
  titleEn: z.string().min(1, 'Required'),
  descriptionAr: z.string().min(1, 'مطلوب'),
  descriptionEn: z.string().min(1, 'Required'),
});

type FormData = z.infer<typeof schema>;
const inputCls = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F3D36] focus:border-transparent outline-none text-sm';

export default function TimelineCMS() {
  const { language } = useLanguageStore();
  const { user } = useAuthStore();
  const isAr = language === 'ar';
  const [items, setItems] = useState<AboutTimelineItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });
  const fetchItems = async () => { const d = await aboutTimelineService.getAll(); setItems(d); };
  useEffect(() => { fetchItems(); }, []);

  const onSubmit = async (data: FormData) => {
    if (!user) return;
    setIsLoading(true);
    try {
      const payload = { ...data, order: editingId ? (items.find(i => i.id === editingId)?.order ?? items.length) : items.length, isActive: true };
      if (editingId) await aboutTimelineService.update(editingId, payload, { id: user.uid, name: user.displayName ?? user.email ?? user.uid });
      else await aboutTimelineService.add(payload, { id: user.uid, name: user.displayName ?? user.email ?? user.uid });
      toast.success(isAr ? 'تم الحفظ' : 'Saved');
      reset(); setShowForm(false); setEditingId(null); fetchItems();
    } catch { toast.error(isAr ? 'حدث خطأ' : 'Error'); }
    finally { setIsLoading(false); }
  };

  const handleEdit = (item: AboutTimelineItem) => { setEditingId(item.id); setShowForm(true); reset({ year: item.year, icon: item.icon, titleAr: item.titleAr, titleEn: item.titleEn, descriptionAr: item.descriptionAr, descriptionEn: item.descriptionEn }); };
  const handleDelete = async (item: AboutTimelineItem) => { if (!user || !confirm(isAr ? 'هل أنت متأكد؟' : 'Sure?')) return; await aboutTimelineService.remove(item.id, { id: user.uid, name: user.displayName ?? user.email ?? user.uid }, item); toast.success(isAr ? 'تم الحذف' : 'Deleted'); fetchItems(); };
  const handleToggle = async (item: AboutTimelineItem) => { if (!user) return; await aboutTimelineService.update(item.id, { isActive: !item.isActive }, { id: user.uid, name: user.displayName ?? user.email ?? user.uid }, item); fetchItems(); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-[#0F3D36]">{isAr ? 'رحلتنا التاريخية' : 'Our Timeline'}</h2>
        <button onClick={() => { setShowForm(true); setEditingId(null); reset(); }} className="flex items-center gap-2 bg-[#0F3D36] text-white px-4 py-2 rounded-xl hover:bg-[#0F3D36]/90 text-sm">
          <Plus size={16} />{isAr ? 'إضافة محطة' : 'Add Milestone'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-[#F8F6F3] p-6 rounded-2xl border border-[#E5E7EB] space-y-4">
          <h3 className="font-semibold text-[#0F3D36]">{editingId ? (isAr ? 'تعديل' : 'Edit') : (isAr ? 'محطة جديدة' : 'New Milestone')}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{isAr ? 'السنة' : 'Year'}</label>
              <input {...register('year')} placeholder="2020" dir="ltr" className={inputCls} />
              {errors.year && <p className="text-red-500 text-xs mt-1">{errors.year.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{isAr ? 'الأيقونة (Lucide)' : 'Icon (Lucide)'}</label>
              <input {...register('icon')} placeholder="e.g. Rocket, Flag, Star" dir="ltr" className={inputCls} />
              {errors.icon && <p className="text-red-500 text-xs mt-1">{errors.icon.message}</p>}
            </div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">{isAr ? 'العنوان (عربي)' : 'Title (AR)'}</label><input {...register('titleAr')} className={inputCls} />{errors.titleAr && <p className="text-red-500 text-xs mt-1">{errors.titleAr.message}</p>}</div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">{isAr ? 'العنوان (إنجليزي)' : 'Title (EN)'}</label><input {...register('titleEn')} dir="ltr" className={inputCls} />{errors.titleEn && <p className="text-red-500 text-xs mt-1">{errors.titleEn.message}</p>}</div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">{isAr ? 'الوصف (عربي)' : 'Desc (AR)'}</label><textarea {...register('descriptionAr')} className={inputCls + ' min-h-[70px] resize-y'} />{errors.descriptionAr && <p className="text-red-500 text-xs mt-1">{errors.descriptionAr.message}</p>}</div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">{isAr ? 'الوصف (إنجليزي)' : 'Desc (EN)'}</label><textarea {...register('descriptionEn')} dir="ltr" className={inputCls + ' min-h-[70px] resize-y'} />{errors.descriptionEn && <p className="text-red-500 text-xs mt-1">{errors.descriptionEn.message}</p>}</div>
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={isLoading} className="bg-[#0F3D36] text-white px-6 py-2 rounded-xl text-sm disabled:opacity-50">{isLoading ? '...' : isAr ? 'حفظ' : 'Save'}</button>
            <button type="button" onClick={() => { setShowForm(false); setEditingId(null); reset(); }} className="border border-gray-300 px-6 py-2 rounded-xl text-sm text-gray-600">{isAr ? 'إلغاء' : 'Cancel'}</button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {items.length === 0 && <p className="text-center text-gray-400 py-8">{isAr ? 'لا توجد محطات بعد' : 'No milestones yet'}</p>}
        {items.map((item) => (
          <div key={item.id} className={`flex items-center gap-4 bg-white p-4 rounded-xl border ${item.isActive ? 'border-[#E5E7EB]' : 'border-dashed border-gray-300 opacity-60'}`}>
            <div className="w-12 h-12 rounded-lg bg-[#C8A97E]/10 text-[#C8A97E] flex flex-col items-center justify-center flex-shrink-0">
              <span className="font-bold text-xs">{item.year}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-[#1F2937] text-sm">{isAr ? item.titleAr : item.titleEn}</p>
              <p className="text-gray-400 text-xs truncate">{isAr ? item.descriptionAr : item.descriptionEn}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => handleToggle(item)}>{item.isActive ? <ToggleRight size={20} className="text-[#0F3D36]" /> : <ToggleLeft size={20} className="text-gray-400" />}</button>
              <button onClick={() => handleEdit(item)} className="p-1.5 text-gray-400 hover:text-[#0F3D36] hover:bg-gray-50 rounded-lg"><Pencil size={14} /></button>
              <button onClick={() => handleDelete(item)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


