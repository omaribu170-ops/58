import React from 'react';
import GlassCard from '../components/GlassCard';
import { CheckSquare, AlertCircle } from 'lucide-react';

const TasksAndCleaning = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">المهام والنظافة</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Cleaning Checklist */}
        <GlassCard>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <CheckSquare className="text-blue-500" /> قائمة النظافة (كل 30 دقيقة)
            </h2>
            <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">الآن: 14:30</span>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <input type="checkbox" className="w-5 h-5" />
              <label>تنظيف الحمامات</label>
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" className="w-5 h-5" />
              <label>تنظيف القاعات والممرات</label>
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" className="w-5 h-5" />
              <label>تفريغ السلات</label>
            </div>
            <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg font-bold">تأكيد إتمام الدورية</button>
          </div>
        </GlassCard>

        {/* Requests & Maintenance */}
        <GlassCard>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <AlertCircle className="text-red-500" /> طلبات المكان / الصيانة
            </h2>
          </div>
          
          <div className="space-y-4">
            <textarea 
              placeholder="اكتب تفاصيل الطلب أو العطل هنا..." 
              className="w-full border p-2 rounded h-24"
            ></textarea>
            <input 
              type="number" 
              placeholder="التكلفة المتوقعة (اختياري)" 
              className="w-full border p-2 rounded"
            />
            <button className="w-full bg-brand-red text-white py-2 rounded-lg font-bold">إرسال الطلب</button>
          </div>
        </GlassCard>
      </div>

      {/* Staff Tasks */}
      <GlassCard>
        <h2 className="text-xl font-bold mb-4">مهام الموظفين</h2>
        <table className="w-full text-right">
          <thead>
            <tr className="border-b text-gray-700">
              <th className="p-2">المهمة</th>
              <th className="p-2">الموظف المسؤول</th>
              <th className="p-2">الموعد النهائي</th>
              <th className="p-2">الحالة</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100/10">
              <td className="p-2">جرد المخزن</td>
              <td className="p-2">محمد علي</td>
              <td className="p-2">اليوم 5:00 م</td>
              <td className="p-2"><span className="text-yellow-600 font-bold">قيد التنفيذ</span></td>
            </tr>
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
};

export default TasksAndCleaning;
