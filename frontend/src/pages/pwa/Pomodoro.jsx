import React, { useState, useEffect } from 'react';
import { Play, Pause, RefreshCw, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Pomodoro = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('focus'); // focus, short, long

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      alert("انتهى الوقت!");
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    if (mode === 'focus') setTimeLeft(25 * 60);
    if (mode === 'short') setTimeLeft(5 * 60);
    if (mode === 'long') setTimeLeft(15 * 60);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-white text-center bg-gradient-to-br from-brand-red to-brand-orange">
      <div className="absolute top-6 right-6">
        <button onClick={() => navigate('/pwa/home')} className="p-2 bg-white/20 rounded-full"><ArrowLeft /></button>
      </div>

      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2">Pomodoro Focus</h1>
        <p className="opacity-80">ركز في شغلك وقسم وقتك</p>
      </div>

      <div className="flex gap-4 mb-12">
        <button onClick={() => { setMode('focus'); setTimeLeft(25*60); setIsActive(false); }} className={`px-4 py-2 rounded-full ${mode === 'focus' ? 'bg-white text-brand-red font-bold' : 'bg-white/20'}`}>Focus</button>
        <button onClick={() => { setMode('short'); setTimeLeft(5*60); setIsActive(false); }} className={`px-4 py-2 rounded-full ${mode === 'short' ? 'bg-white text-brand-red font-bold' : 'bg-white/20'}`}>Short Break</button>
        <button onClick={() => { setMode('long'); setTimeLeft(15*60); setIsActive(false); }} className={`px-4 py-2 rounded-full ${mode === 'long' ? 'bg-white text-brand-red font-bold' : 'bg-white/20'}`}>Long Break</button>
      </div>

      <div className="text-9xl font-bold mb-12 font-mono tracking-wider drop-shadow-lg">
        {formatTime(timeLeft)}
      </div>

      <div className="flex gap-6">
        <button onClick={toggleTimer} className="w-20 h-20 bg-white text-brand-red rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition">
          {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
        </button>
        <button onClick={resetTimer} className="w-20 h-20 bg-white/20 text-white rounded-full flex items-center justify-center hover:bg-white/30 transition">
          <RefreshCw size={32} />
        </button>
      </div>
    </div>
  );
};

export default Pomodoro;
