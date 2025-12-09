import React, { useState } from 'react';
import { Bot, Send, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SamidaAI = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'أهلاً يا بلدينا! أنا صميدة، معاك في أي حاجة محتاجها. قولي كيف أساعدك دلوكيتي؟' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');

    // Simulate Samida response (Mock)
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        text: 'بص يا ريس، أنا لسه تحت الإنشاء، بس لما "المعلم" يوصلني بـ OpenAI هبقى أجيبلك التايهة! بس سؤالك ده عن "' + input + '" وجيه الصراحة.' 
      }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 bg-brand-red text-white flex items-center gap-4 shadow-lg z-10">
        <button onClick={() => navigate('/pwa/home')}><ArrowLeft /></button>
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden border-2 border-brand-yellow">
           {/* Placeholder for Samida Image */}
           <span className="text-2xl">👳🏽‍♂️</span>
        </div>
        <div>
          <h2 className="font-bold">صميدة AI</h2>
          <span className="text-xs text-green-200">متصل الآن</span>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl ${msg.role === 'user' ? 'bg-brand-red text-white rounded-tl-none' : 'bg-gray-200 text-gray-800 rounded-tr-none'}`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t flex gap-2">
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="اكتب رسالتك لصميدة..."
          className="flex-1 p-3 border rounded-xl focus:outline-none focus:border-brand-red"
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button 
          onClick={handleSend}
          className="bg-brand-red text-white p-3 rounded-xl hover:bg-brand-orange transition"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default SamidaAI;
