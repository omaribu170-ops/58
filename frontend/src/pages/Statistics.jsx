import React from 'react';
import GlassCard from '../components/GlassCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Statistics = () => {
  // Mock Data for Visualization
  const data = [
    { name: 'يناير', Income: 4000, Sessions: 240 },
    { name: 'فبراير', Income: 3000, Sessions: 139 },
    { name: 'مارس', Income: 2000, Sessions: 980 },
    { name: 'أبريل', Income: 2780, Sessions: 390 },
    { name: 'مايو', Income: 1890, Sessions: 480 },
    { name: 'يونيو', Income: 2390, Sessions: 380 },
    { name: 'يوليو', Income: 3490, Sessions: 430 },
  ];

  const handleExportPDF = () => {
    alert("سيتم تحميل ملف PDF يحتوي على هذه الرسوم البيانية والجداول.");
    // In a real implementation, we use 'jspdf' and 'html2canvas' here.
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">الإحصائيات (Statistics)</h1>
        <button 
          onClick={handleExportPDF}
          className="bg-white text-brand-orange px-4 py-2 rounded-xl font-bold"
        >
          تصدير PDF
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard className="text-center">
          <h3 className="text-gray-600">إجمالي الأرباح</h3>
          <p className="text-3xl font-bold text-brand-red">45,200 ج.م</p>
        </GlassCard>
        <GlassCard className="text-center">
          <h3 className="text-gray-600">عدد الأعضاء</h3>
          <p className="text-3xl font-bold text-brand-orange">124</p>
        </GlassCard>
        <GlassCard className="text-center">
          <h3 className="text-gray-600">جلسات هذا الشهر</h3>
          <p className="text-3xl font-bold text-brand-yellow">89</p>
        </GlassCard>
        <GlassCard className="text-center">
          <h3 className="text-gray-600">أرباح المنتجات</h3>
          <p className="text-3xl font-bold text-green-600">12,500 ج.م</p>
        </GlassCard>
      </div>

      <GlassCard className="h-96">
        <h3 className="text-xl font-bold mb-4">الأرباح الشهرية</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Income" fill="#E63E32" name="الأرباح" />
            <Bar dataKey="Sessions" fill="#F8C033" name="الجلسات" />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>
    </div>
  );
};

export default Statistics;
