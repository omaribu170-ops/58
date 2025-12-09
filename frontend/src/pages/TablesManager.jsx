import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GlassCard from '../components/GlassCard';
import { Plus } from 'lucide-react';

const TablesManager = () => {
  const [tables, setTables] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newTable, setNewTable] = useState({ name: '', capacity: 1, price_per_hour: 0 });

  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    try {
      const res = await axios.get('http://localhost:8000/tables/');
      setTables(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddTable = async () => {
    try {
      await axios.post('http://localhost:8000/tables/', newTable);
      setShowModal(false);
      fetchTables();
    } catch (err) {
      alert("Error adding table");
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">إدارة الترابيزات</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-white text-brand-red px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-100"
        >
          <Plus /> إضافة ترابيزة
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tables.map((table) => (
          <GlassCard key={table.id} className="relative overflow-hidden group">
            <h2 className="text-xl font-bold mb-2">{table.name}</h2>
            <div className="text-gray-700">
              <p>السعة: {table.capacity} أفراد</p>
              <p>السعر/ساعة: {table.price_per_hour} ج.م</p>
            </div>
          </GlassCard>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-96">
            <h2 className="text-xl font-bold mb-4">إضافة ترابيزة جديدة</h2>
            <input 
              placeholder="اسم الترابيزة" 
              className="w-full border p-2 rounded mb-2"
              onChange={(e) => setNewTable({...newTable, name: e.target.value})}
            />
            <input 
              type="number" 
              placeholder="السعة" 
              className="w-full border p-2 rounded mb-2"
              onChange={(e) => setNewTable({...newTable, capacity: parseInt(e.target.value)})}
            />
            <input 
              type="number" 
              placeholder="السعر للساعة" 
              className="w-full border p-2 rounded mb-4"
              onChange={(e) => setNewTable({...newTable, price_per_hour: parseFloat(e.target.value)})}
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="text-gray-500">إلغاء</button>
              <button onClick={handleAddTable} className="bg-brand-red text-white px-4 py-2 rounded">حفظ</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TablesManager;
