import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from '../services/gemini';
import { ChatMessage } from '../types';
import { Send, Bot, User, X, Sparkles } from 'lucide-react';

interface AssistantProps {
  onClose: () => void;
}

const Assistant: React.FC<AssistantProps> = ({ onClose }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Hello! I am your AI Guide for Excellent Typing. Ask me about Visa requirements, Emirates ID documents, or Medical tests.'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await getGeminiResponse(input);

    const modelMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText
    };

    setMessages(prev => [...prev, modelMsg]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="glass-card w-full max-w-2xl h-[70vh] rounded-3xl flex flex-col overflow-hidden relative border border-[var(--primary)]/30 shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-[#0f0f15]">
      
      {/* Header */}
      <div className="bg-black/40 p-4 border-b border-white/10 flex justify-between items-center backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[var(--primary)] flex items-center justify-center shadow-lg text-black">
            <Bot size={24} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Smart Assistant</h2>
            <p className="text-[10px] text-[var(--primary)] uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Online
            </p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/20 flex items-center justify-center transition-colors text-white/50 hover:text-white"
        >
          <X size={18} />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-transparent to-black/20 custom-scrollbar">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {/* Avatar */}
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-white/10
              ${msg.role === 'user' ? 'bg-[var(--primary)] text-black' : 'bg-slate-800'}
            `}>
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} className="text-[var(--primary)]" />}
            </div>
            
            {/* Bubble */}
            <div className={`
              max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-lg backdrop-blur-sm
              ${msg.role === 'user' 
                ? 'bg-[var(--primary)]/90 text-black rounded-tr-none border border-[var(--primary)]/50 font-medium' 
                : 'bg-white/10 text-slate-100 rounded-tl-none border border-white/10'}
            `}>
              <div className="whitespace-pre-wrap">{msg.text}</div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-4">
             <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 animate-pulse border border-white/10">
               <Sparkles size={14} className="text-[var(--primary)]" />
             </div>
             <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/10 flex items-center gap-2">
               <span className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full animate-bounce"></span>
               <span className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full animate-bounce delay-100"></span>
               <span className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full animate-bounce delay-200"></span>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-black/40 border-t border-white/10 backdrop-blur-md">
        <div className="flex gap-2 relative group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type your question here..."
            className="w-full bg-white/5 text-white rounded-xl pl-4 pr-12 py-4 border border-white/10 focus:border-[var(--primary)]/50 focus:bg-white/10 focus:outline-none transition-all placeholder-white/20"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-2 bottom-2 aspect-square bg-[var(--primary)] text-black rounded-lg hover:brightness-110 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <Send size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>

    </div>
  );
};

export default Assistant;