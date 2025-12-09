import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GlassCard from '../components/GlassCard';
import { Play, StopCircle, Clock, Plus } from 'lucide-react';

const ActiveSessions = () => {
  const [sessions, setSessions] = useState([]);
  const [tables, setTables] = useState([]);
  const [showStartModal, setShowStartModal] = useState(false);
  const [newSession, setNewSession] = useState({ table_id: '', number_of_people: 1 });

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const sessRes = await axios.get('http://localhost:8000/sessions/active');
      const tableRes = await axios.get('http://localhost:8000/tables/');
      setSessions(sessRes.data);
      setTables(tableRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStartSession = async () => {
    try {
      await axios.post('http://localhost:8000/sessions/', newSession);
      setShowStartModal(false);
      fetchData();
    } catch (err) {
      alert("Error starting session");
    }
  };

  const handleEndSession = async (sessionId) => {
    if (!window.confirm("هل أنت متأكد من إنهاء هذه الجلسة؟")) return;
    
    // In a real app, this would open a Payment Modal first
    // For now, we simulate CASH payment directly
    try {
      await axios.post(`http://localhost:8000/sessions/${sessionId}/end`, {
        payment_method: "Cash"
      });
      fetchData();
      alert("تم إنهاء الجلسة بنجاح");
    } catch (err) {
      alert("Error ending session");
    }
  };

  const calculateDuration = (startTime) => {
    const start = new Date(startTime);
    const now = new Date();
    const diffMs = now - start;
    const diffMins = Math.round(diffMs / 60000);
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    return `${hours}س ${mins}د`;
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">الجلسات النشطة (Active Sessions)</h1>
        <button 
          onClick={() => setShowStartModal(true)}
          className="bg-white text-brand-red px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-100"
        >
          <Plus /> جلسة جديدة
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map((session) => (
          <GlassCard key={session.id} className="border-l-4 border-brand-green">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold">ترابيزة #{session.table_id}</h3>
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">نشط</span>
            </div>
            
            <div className="space-y-2 text-gray-700 mb-6">
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>المدة: {calculateDuration(session.start_time)}</span>
              </div>
              <div>عدد الأفراد: {session.number_of_people}</div>
            </div>

            <button 
              onClick={() => handleEndSession(session.id)}
              className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition flex justify-center items-center gap-2"
            >
              <StopCircle size={18} /> إنهاء وحساب
            </button>
          </GlassCard>
        ))}
        
        {sessions.length === 0 && (
          <div className="col-span-3 text-center text-white py-12">
            لا توجد جلسات نشطة حالياً
          </div>
        )}
      </div>

      {showStartModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-96">
            <h2 className="text-xl font-bold mb-4">بدء جلسة جديدة</h2>
            <select 
              className="w-full border p-2 rounded mb-4"
              onChange={(e) => setNewSession({...newSession, table_id: e.target.value})}
            >
              <option value="">اختر الترابيزة</option>
              {tables.map(t => (
                <option key={t.id} value={t.id}>{t.name} (سعة: {t.capacity})</option>
              ))}
            </select>
            <input 
              type="number" 
              placeholder="عدد الأفراد" 
              min="1"
              className="w-full border p-2 rounded mb-4"
              onChange={(e) => setNewSession({...newSession, number_of_people: parseInt(e.target.value)})}
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowStartModal(false)} className="text-gray-500">إلغاء</button>
              <button onClick={handleStartSession} className="bg-brand-red text-white px-4 py-2 rounded">بدء</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveSessions;
