import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PWAAuth = () => {
  const [step, setStep] = useState(1); // 1: Phone, 2: OTP
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  const handleSendOTP = () => {
    // Simulate sending OTP
    if (phone.length < 11) {
      alert("الرجاء إدخال رقم هاتف صحيح");
      return;
    }
    setStep(2);
  };

  const handleVerifyOTP = () => {
    // Simulate checking OTP (Any 4 digit works)
    if (otp.length === 4) {
      // Login success
      localStorage.setItem('user_phone', phone);
      navigate('/pwa/home');
    } else {
      alert("كود التحقق غير صحيح");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-white text-center">
      <div className="w-full max-w-sm glass p-8 rounded-3xl">
        <h1 className="text-3xl font-bold mb-8">تسجيل الدخول</h1>
        
        {step === 1 ? (
          <div className="space-y-4">
            <p className="text-gray-100">أدخل رقم هاتفك للدخول</p>
            <input 
              type="tel" 
              placeholder="01xxxxxxxxx" 
              className="w-full p-3 rounded-xl bg-white/20 border border-white/30 placeholder-gray-200 text-white text-center text-xl focus:outline-none focus:bg-white/30"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button 
              onClick={handleSendOTP}
              className="w-full py-3 bg-white text-brand-red font-bold rounded-xl shadow-lg hover:bg-gray-100 transition"
            >
              إرسال كود التحقق
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-gray-100">أدخل الكود المرسل إلى {phone}</p>
            <input 
              type="text" 
              placeholder="----" 
              className="w-full p-3 rounded-xl bg-white/20 border border-white/30 placeholder-gray-200 text-white text-center text-2xl tracking-widest focus:outline-none focus:bg-white/30"
              maxLength={4}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button 
              onClick={handleVerifyOTP}
              className="w-full py-3 bg-white text-brand-red font-bold rounded-xl shadow-lg hover:bg-gray-100 transition"
            >
              تأكيد الدخول
            </button>
            <button 
              onClick={() => setStep(1)}
              className="text-sm text-gray-200 underline"
            >
              تغيير الرقم
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PWAAuth;
