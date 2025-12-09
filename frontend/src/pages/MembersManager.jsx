import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GlassCard from '../components/GlassCard';
import { Plus, Trash2 } from 'lucide-react';

const MembersManager = () => {
  const [members, setMembers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', phone: '', email: '', gender: 'ذكر' });

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await axios.get('http://localhost:8000/members/');
      setMembers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddMember = async () => {
    try {
      await axios.post('http://localhost:8000/members/', newMember);
      setShowModal(false);
      fetchMembers();
    } catch (err) {
      alert("Error adding member. Phone might be duplicate.");
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">الأعضاء</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-white text-brand-red px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-100"
        >
          <Plus /> عضو جديد
        </button>
      </div>

      <GlassCard>
        <table className="w-full text-right">
          <thead>
            <tr className="border-b border-gray-200/30 text-gray-700">
              <th className="p-3">الاسم</th>
              <th className="p-3">رقم الهاتف</th>
              <th className="p-3">المحفظة</th>
              <th className="p-3">ساعات العمل</th>
              <th className="p-3">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-b border-gray-100/10 hover:bg-white/10 transition">
                <td className="p-3 font-medium">{member.name}</td>
                <td className="p-3">{member.phone}</td>
                <td className="p-3">{member.wallet_balance} ج.م</td>
                <td className="p-3">{member.total_hours_spent.toFixed(1)}</td>
                <td className="p-3">
                  <button className="text-red-500 hover:text-red-700"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-96">
            <h2 className="text-xl font-bold mb-4">تسجيل عضو جديد</h2>
            <input 
              placeholder="الاسم" 
              className="w-full border p-2 rounded mb-2"
              onChange={(e) => setNewMember({...newMember, name: e.target.value})}
            />
            <input 
              placeholder="رقم الهاتف" 
              className="w-full border p-2 rounded mb-2"
              onChange={(e) => setNewMember({...newMember, phone: e.target.value})}
            />
            <input 
              placeholder="البريد الإلكتروني" 
              className="w-full border p-2 rounded mb-2"
              onChange={(e) => setNewMember({...newMember, email: e.target.value})}
            />
            <select 
              className="w-full border p-2 rounded mb-4"
              onChange={(e) => setNewMember({...newMember, gender: e.target.value})}
            >
              <option value="ذكر">ذكر</option>
              <option value="أنثى">أنثى</option>
            </select>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="text-gray-500">إلغاء</button>
              <button onClick={handleAddMember} className="bg-brand-red text-white px-4 py-2 rounded">حفظ</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MembersManager;
