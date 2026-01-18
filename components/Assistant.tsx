
import React, { useState } from 'react';
import { Sparkles, Send, Loader2, X } from 'lucide-react';
import { askAssistant } from '../services/geminiService';
import { MONGOLIAN_TRANSLATIONS } from '../constants';

interface AssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const Assistant: React.FC<AssistantProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: "Сайн байна уу? Би таны M-Uber туслах байна. Танд юугаар туслах вэ? Жишээ нь: 'Ойрхон гоё кофе шоп хаана байна?'" }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    const response = await askAssistant(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl flex flex-col shadow-2xl overflow-hidden h-[80vh] sm:h-[600px] animate-in slide-in-from-bottom duration-300">
        <div className="p-4 bg-black text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-yellow-400" />
            <h3 className="font-bold">{MONGOLIAN_TRANSLATIONS.assistant_title}</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl ${m.role === 'user' ? 'bg-black text-white rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none'}`}>
                {m.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 p-3 rounded-2xl flex items-center gap-2">
                <Loader2 size={16} className="animate-spin" />
                <span className="text-sm">Түр хүлээнэ үү...</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-100 flex gap-2">
          <input 
            type="text" 
            placeholder={MONGOLIAN_TRANSLATIONS.assistant_placeholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-gray-100 p-3 rounded-xl outline-none"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="p-3 bg-black text-white rounded-xl active:scale-95 transition-all disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
