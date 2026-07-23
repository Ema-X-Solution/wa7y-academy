import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-hot-toast';
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import { useLanguageStore } from '@/shared/store/language.store';
import { useAuthStore } from '@/shared/store/auth.store';
import { aboutStatisticsService } from '@/features/website-content/about.service';
import type { AboutStatisticItem } from '@/features/website-content/about.types';

const schema = z.object({
  icon: z.string().min(1, 'مطلوب'),
  number: z.string().min(1, 'مطلوب'),
  suffix: z.string().optional(),
  labelAr: z.string().min(1, 'مطلوب'),
  labelEn: z.string().min(1, 'Required'),
});

type FormData = z.infer<typeof schema>;
const inputCls = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F3D36] focus:border-transparent outline-none text-sm';

export default function StatisticsCMS() {
  const { language } = useLanguageStore();
  const { user } = useAuthStore();
  const isAr = language === 'ar';
  const [items, setItems] = useState<AboutStatisticItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });
  const fetchItems = async () => { const d = await aboutStatisticsService.getAll(); setItems(d); };
  useEffect(() => { fetchItems(); }, []);

  const onSubmit = async (data: FormData) => {
    if (!user) return;
    setIsLoading(true);
    try {
      const payload = { ...data, suffix: data.suffix || '', order: editingId ? (items.find(i => i.id === editingId)?.order ?? items.length) : items.length, isActive: true };
      if (editingId) await aboutStatisticsService.update(editingId, payload, { id: user.uid, name: user.displayName ?? user.email ?? user.uid });
      else await aboutStatisticsService.add(payload, { id: user.uid, name: user.displayName ?? user.email ?? user.uid });
      toast.success(isAr ? 'تم الحفظ' : 'Saved');
      reset(); setShowForm(false); setEditingId(null); fetchItems();
    } catch { toast.error(isAr ? 'حدث خطأ' : 'Error'); }
    finally { setIsLoading(false); }
  };

  const handleEdit = (item: AboutStatisticItem) => { setEditingId(item.id); setShowForm(true); reset({ icon: item.icon, number: item.number, suffix: item.suffix, labelAr: item.labelAr, labelEn: item.labelEn }); };
  const handleDelete = async (item: AboutStatisticItem) => { if (!user || !confirm(isAr ? 'هل أنت متأكد؟' : 'Sure?')) return; await aboutStatisticsService.remove(item.id, { id: user.uid, name: user.displayName ?? user.email ?? user.uid }, item); toast.success(isAr ? 'تم الحذف' : 'Deleted'); fetchItems(); };
  const handleToggle = async (item: AboutStatisticItem) => { if (!user) return; await aboutStatisticsService.update(item.id, { isActive: !item.isActive }, { id: user.uid, name: user.displayName ?? user.email ?? user.uid }, item); fetchItems(); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-[#0F3D36]">{isAr ? 'الإحصائيات' : 'Statistics'}</h2>
        <button onClick={() => { setShowForm(true); setEditingId(null); reset(); }} className="flex items-center gap-2 bg-[#0F3D36] text-white px-4 py-2 rounded-xl hover:bg-[#0F3D36]/90 text-sm">
          <Plus size={16} />{isAr ? 'إضافة إحصاء' : 'Add Stat'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-[#F8F6F3] p-6 rounded-2xl border border-[#E5E7EB] space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{isAr ? 'الرقم' : 'Number'}</label>
              <input {...register('number')} placeholder="500" dir="ltr" className={inputCls} />
              {errors.number && <p className="text-red-500 text-xs mt-1">{errors.number.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{isAr ? 'اللاحقة (اختياري)' : 'Suffix (optional)'}</label>
              <input {...register('suffix')} placeholder="+" dir="ltr" className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{isAr ? 'الأيقونة (Lucide)' : 'Icon (Lucide)'}</label>
              <input {...register('icon')} placeholder="Users, BookOpen" dir="ltr" className={inputCls} />
              {errors.icon && <p className="text-red-500 text-xs mt-1">{errors.icon.message}</p>}
            </div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">{isAr ? 'التسمية (عربي)' : 'Label (AR)'}</label><input {...register('labelAr')} className={inputCls} />{errors.labelAr && <p className="text-red-500 text-xs mt-1">{errors.labelAr.message}</p>}</div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">{isAr ? 'التسمية (إنجليزي)' : 'Label (EN)'}</label><input {...register('labelEn')} dir="ltr" className={inputCls} />{errors.labelEn && <p className="text-red-500 text-xs mt-1">{errors.labelEn.message}</p>}</div>
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={isLoading} className="bg-[#0F3D36] text-white px-6 py-2 rounded-xl text-sm disabled:opacity-50">{isLoading ? '...' : isAr ? 'حفظ' : 'Save'}</button>
            <button type="button" onClick={() => { setShowForm(false); setEditingId(null); reset(); }} className="border border-gray-300 px-6 py-2 rounded-xl text-sm text-gray-600">{isAr ? 'إلغاء' : 'Cancel'}</button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {items.length === 0 && <p className="text-center text-gray-400 py-8">{isAr ? 'لا توجد إحصائيات' : 'No stats yet'}</p>}
        {items.map((item) => (
          <div key={item.id} className={`flex items-center gap-4 bg-white p-4 rounded-xl border ${item.isActive ? 'border-[#E5E7EB]' : 'border-dashed border-gray-300 opacity-60'}`}>
            <div className="w-12 h-12 rounded-lg bg-[#0F3D36]/5 text-[#0F3D36] flex flex-col items-center justify-center flex-shrink-0">
              <span className="font-bold text-sm" dir="ltr">{item.suffix}{item.number}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-[#1F2937] text-sm">{isAr ? item.labelAr : item.labelEn}</p>
              <p className="text-gray-400 text-xs">icon: {item.icon}</p>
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


