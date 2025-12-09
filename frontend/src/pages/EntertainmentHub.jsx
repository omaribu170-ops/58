import React, { useState } from 'react';
import GlassCard from '../components/GlassCard';
import { Trophy, Calendar, UserPlus } from 'lucide-react';

const EntertainmentHub = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingGameNight = {
    title: "بطولة فيفا 24",
    date: "2023-10-25 18:00",
    countdown: "2 يوم : 4 ساعات",
    participants: 12,
    prizes: ["1000 ج.م", "500 ج.م", "200 ج.م"]
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Entertainment Hub</h1>

      {/* Hero Section - Upcoming Event */}
      <GlassCard className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white border-none">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold mb-2">الليلة القادمة: {upcomingGameNight.title}</h2>
            <div className="flex items-center gap-4 text-gray-200">
              <Calendar />
              <span>{upcomingGameNight.date}</span>
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm opacity-80">يبدأ خلال</p>
            <div className="text-4xl font-mono font-bold text-yellow-400">{upcomingGameNight.countdown}</div>
          </div>
        </div>
      </GlassCard>

      {/* Tabs */}
      <div className="flex gap-4">
        <button 
          className={`px-6 py-2 rounded-xl font-bold transition ${activeTab === 'upcoming' ? 'bg-white text-brand-red' : 'bg-white/20 text-white'}`}
          onClick={() => setActiveTab('upcoming')}
        >
          البطولات القادمة
        </button>
        <button 
          className={`px-6 py-2 rounded-xl font-bold transition ${activeTab === 'history' ? 'bg-white text-brand-red' : 'bg-white/20 text-white'}`}
          onClick={() => setActiveTab('history')}
        >
          سجل البطولات
        </button>
      </div>

      {activeTab === 'upcoming' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <UserPlus size={20} /> تسجيل لاعبين
            </h3>
            <div className="space-y-4">
              <input placeholder="اسم اللاعب أو الكود" className="w-full border p-2 rounded" />
              <button className="w-full bg-brand-orange text-white py-2 rounded font-bold">إضافة للبطولة</button>
            </div>
          </GlassCard>
          
          <GlassCard>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Trophy size={20} /> الجوائز
            </h3>
            <ul className="list-disc list-inside space-y-2">
              {upcomingGameNight.prizes.map((prize, idx) => (
                <li key={idx} className="text-lg">المركز {idx + 1}: <span className="font-bold text-brand-red">{prize}</span></li>
              ))}
            </ul>
          </GlassCard>
        </div>
      )}

      {activeTab === 'history' && (
        <GlassCard>
           <table className="w-full text-right">
            <thead>
              <tr className="border-b border-gray-200/30 text-gray-700">
                <th className="p-3">اسم البطولة</th>
                <th className="p-3">التاريخ</th>
                <th className="p-3">عدد المشاركين</th>
                <th className="p-3">الفائز الأول</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100/10">
                <td className="p-3">بطولة شطرنج</td>
                <td className="p-3">2023-09-15</td>
                <td className="p-3">20</td>
                <td className="p-3 font-bold text-yellow-600">أحمد محمد</td>
              </tr>
            </tbody>
          </table>
        </GlassCard>
      )}
    </div>
  );
};

export default EntertainmentHub;
