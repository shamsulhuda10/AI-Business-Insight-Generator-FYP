import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, X, MessageSquare, Loader2 } from 'lucide-react';
import { generateAIReply } from '../../utils/aiEngine';
import clsx from 'clsx';

function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 px-3.5 py-2">
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.15 }}
          className="w-1.5 h-1.5 rounded-full bg-brand-500"
        />
      ))}
    </div>
  );
}

function MessageContent({ text }) {
  // Simple bold parser
  const parts = text.split(/(\*\*[^*]+\*\*|\n)/g);
  return (
    <span className="text-xs leading-relaxed font-medium">
      {parts.map((part, i) => {
        if (part === '\n') return <br key={i} />;
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i} className="font-bold text-textPrimary">{part.slice(2, -2)}</strong>;
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}

const QUICK_PROMPTS = [
  'What are the main costs?',
  'Who is my target market?',
  'When will I break even?',
  'What are the biggest risks?',
];

export default function AIChatPanel({ plan, updatePlan }) {
  const [messages, setMessages] = useState(plan.chatHistory || []);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg || typing) return;
    setInput('');

    const userMsg = { id: Date.now(), role: 'user', text: msg, time: new Date().toISOString() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setTyping(true);

    if (!import.meta.env.VITE_GEMINI_API_KEY) {
      const delay = 600 + Math.random() * 800;
      await new Promise(r => setTimeout(r, delay));
    }

    const reply = await generateAIReply(msg, plan);
    const aiMsg = { id: Date.now() + 1, role: 'ai', text: reply, time: new Date().toISOString() };
    const finalMessages = [...newMessages, aiMsg];
    setMessages(finalMessages);
    updatePlan(plan.id, { chatHistory: finalMessages });
    setTyping(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0 bg-white">
        {/* Welcome message list */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-6 px-2"
          >
            <div className="w-10 h-10 rounded-lg bg-brand-50 border border-brand-100 flex items-center justify-center mx-auto mb-3">
              <Sparkles size={16} className="text-brand-500" />
            </div>
            <p className="text-xs font-bold text-textPrimary mb-1">Your AI Advisor</p>
            <p className="text-[11px] text-textSecondary leading-relaxed mb-5">
              Ask questions regarding financial targets, task duration adjustments, or SWOT competitors.
            </p>
            <div className="space-y-1.5">
              {QUICK_PROMPTS.map((p, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(p)}
                  className="w-full text-left text-[11px] px-3.5 py-2.5 rounded-lg bg-[#FAF8F5] border border-borderColor/60 text-textSecondary font-semibold hover:bg-brand-50 hover:text-brand-500 hover:border-brand-100 transition-all duration-150"
                >
                  {p}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Render chats */}
        <AnimatePresence initial={false}>
          {messages.map(msg => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={clsx('flex gap-2.5', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}
            >
              <div className={clsx(
                'w-6 h-6 rounded-md flex-shrink-0 flex items-center justify-center mt-0.5 text-[10px] font-bold',
                msg.role === 'user'
                  ? 'bg-brand-500 text-white'
                  : 'bg-[#FAF8F5] border border-borderColor text-brand-500'
              )}>
                {msg.role === 'user' ? 'U' : <Bot size={11} />}
              </div>
              
              <div className={clsx(
                'max-w-[80%] rounded-lg px-3 py-2 border shadow-sm',
                msg.role === 'user'
                  ? 'bg-brand-50 border-brand-100 text-textPrimary rounded-tr-none'
                  : 'bg-[#FAF8F5] border-borderColor/60 text-textPrimary rounded-tl-none'
              )}>
                <MessageContent text={msg.text} />
                <p className="text-[9px] text-textSecondary font-semibold mt-1">
                  {new Date(msg.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing load */}
        {typing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2.5">
            <div className="w-6 h-6 rounded-md bg-[#FAF8F5] border border-borderColor flex items-center justify-center mt-0.5 text-brand-500">
              <Bot size={11} />
            </div>
            <div className="bg-[#FAF8F5] border border-borderColor/60 rounded-lg rounded-tl-none shadow-sm">
              <TypingDots />
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick advice options */}
      {messages.length > 0 && messages.length < 5 && (
        <div className="px-4 pb-2.5 flex gap-1 flex-wrap bg-white">
          {QUICK_PROMPTS.slice(0, 2).map((p, i) => (
            <button
              key={i}
              onClick={() => sendMessage(p)}
              className="text-[10px] px-2.5 py-1 rounded-md bg-brand-50 hover:bg-brand-100 text-brand-600 font-semibold border border-brand-100/60 transition-all"
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Input textbox */}
      <div className="p-3 border-t border-borderColor bg-[#FAF8F5] flex-shrink-0">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            disabled={typing}
            className="flex-1 bg-white border border-borderColor rounded-lg px-3 py-2 text-xs text-textPrimary placeholder-textSecondary focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 transition-all disabled:opacity-50"
          />
          <motion.button
            onClick={() => sendMessage()}
            disabled={!input.trim() || typing}
            whileHover={input.trim() && !typing ? { scale: 1.02 } : {}}
            whileTap={input.trim() && !typing ? { scale: 0.98 } : {}}
            className="w-8 h-8 rounded-lg bg-brand-500 border border-brand-600 flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed shadow-sm transition-all"
          >
            <Send size={13} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
