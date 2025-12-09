import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Wallet, Copy, Settings, Bell, ShoppingBag, Calendar, Timer, Bot, FileText, Home } from 'lucide-react';
import GlassCard from '../../components/GlassCard';

const PWAHome = () => {
  const navigate = useNavigate();
  const userPhone = localStorage.getItem('user_phone') || "زائر";

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-brand-red to-brand-orange p-6 pb-12 rounded-b-3xl text-white shadow-xl relative">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3" onClick={() => navigate('/pwa/profile')}>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/50">
              <User size={24} />
            </div>
            <div>
              <p className="text-sm opacity-90">أهلاً يا</p>
              <h2 className="text-xl font-bold">صديقي المبدع</h2>
            </div>
          </div>
          <Bell className="bg-white/20 p-2 rounded-xl w-10 h-10 box-content" />
        </div>

        {/* Wallet Card - Floating */}
        <div className="absolute -bottom-10 left-6 right-6">
          <GlassCard className="!bg-white text-gray-800 shadow-xl flex justify-between items-center py-4">
            <div>
              <p className="text-gray-500 text-sm mb-1">رصيدك الحالي</p>
              <h3 className="text-2xl font-bold text-brand-red">150.00 ج.م</h3>
            </div>
            <button className="bg-brand-orange text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-brand-orange/30">
              شحن الرصيد
            </button>
          </GlassCard>
        </div>
      </div>

      <div className="mt-16 px-6 space-y-8">
        {/* Tools Section */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-800">أدواتنا الذكية</h3>
          <div className="grid grid-cols-3 gap-4">
            <button onClick={() => navigate('/pwa/pomodoro')} className="bg-white p-4 rounded-2xl shadow-sm flex flex-col items-center gap-2 hover:shadow-md transition">
              <div className="p-3 bg-red-100 text-red-600 rounded-xl"><Timer size={24} /></div>
              <span className="text-xs font-bold text-gray-600">Pomodoro</span>
            </button>
            <button onClick={() => navigate('/pwa/samida')} className="bg-white p-4 rounded-2xl shadow-sm flex flex-col items-center gap-2 hover:shadow-md transition">
              <div className="p-3 bg-orange-100 text-orange-600 rounded-xl"><Bot size={24} /></div>
              <span className="text-xs font-bold text-gray-600">صميدة AI</span>
            </button>
            <button className="bg-white p-4 rounded-2xl shadow-sm flex flex-col items-center gap-2 hover:shadow-md transition">
              <div className="p-3 bg-yellow-100 text-yellow-600 rounded-xl"><FileText size={24} /></div>
              <span className="text-xs font-bold text-gray-600">Notes</span>
            </button>
          </div>
        </div>

        {/* Offers Slider (Static for now) */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-800">آخر العروض</h3>
          <div className="flex overflow-x-auto gap-4 pb-4">
             <div className="min-w-[280px] h-40 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl p-6 text-white flex flex-col justify-end shadow-lg">
                <h4 className="text-xl font-bold">خصم 50%</h4>
                <p className="text-sm opacity-90">على أول حجز ليك معانا!</p>
             </div>
             <div className="min-w-[280px] h-40 bg-gradient-to-r from-green-400 to-teal-500 rounded-2xl p-6 text-white flex flex-col justify-end shadow-lg">
                <h4 className="text-xl font-bold">شاي عليك وشاي علينا</h4>
                <p className="text-sm opacity-90">للعاملين Freelancers</p>
             </div>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-4 flex justify-between items-center text-gray-400 z-50 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
         <button className="flex flex-col items-center gap-1 text-brand-red">
            <Home size={24} />
            <span className="text-[10px] font-bold">الرئيسية</span>
         </button>
         <button className="flex flex-col items-center gap-1 hover:text-brand-orange">
            <ShoppingBag size={24} />
            <span className="text-[10px] font-bold">المتجر</span>
         </button>
         
         {/* Booking FAB */}
         <div className="-mt-12">
            <button className="bg-brand-red text-white p-4 rounded-full shadow-lg shadow-brand-red/40 hover:scale-110 transition">
              <Calendar size={28} />
            </button>
         </div>

         <button className="flex flex-col items-center gap-1 hover:text-brand-orange">
            <Settings size={24} />
            <span className="text-[10px] font-bold">الأدوات</span>
         </button>
         <button className="flex flex-col items-center gap-1 hover:text-brand-orange">
            <User size={24} />
            <span className="text-[10px] font-bold">حسابي</span>
         </button>
      </div>
    </div>
  );
};

export default PWAHome;
