import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, User, Sparkles } from 'lucide-react';
import { useUIStore } from '../../../store';

type Message = {
  id: string;
  sender: 'ai' | 'user';
  text: string;
};

const MOCK_RESPONSES = [
  "I'm an AI assistant trained on enterprise data. How can I help you streamline your operations today?",
  "That's a great question! Based on industry benchmarks, implementing AI can increase operational efficiency by up to 40%.",
  "I can certainly help you generate a proposal for that project, or point you towards our relevant case studies.",
  "Let me analyze that request... I recommend scheduling a consultation with one of our AI experts to dive deeper into your specific architecture."
];

export function AIChatbotModal() {
  const { isChatbotOpen, setChatbotOpen } = useUIStore();
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'ai', text: 'Hello! I am the Antitude AI Assistant. How can I help you today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    const newUserMsg: Message = { id: Date.now().toString(), sender: 'user', text: inputValue };
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const randomResponse = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
      const newAiMsg: Message = { id: (Date.now() + 1).toString(), sender: 'ai', text: randomResponse };
      setMessages(prev => [...prev, newAiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  if (!isChatbotOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-secondary-900/40 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white dark:bg-secondary-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[600px] max-h-[90vh] border border-secondary-200 dark:border-secondary-800"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-secondary-100 dark:border-secondary-800 bg-gradient-to-r from-primary-50 to-white dark:from-secondary-800 dark:to-secondary-900">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-md">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-secondary-900 dark:text-white flex items-center gap-2">
                  Antitude AI <Sparkles className="h-3 w-3 text-primary-500" />
                </h3>
                <p className="text-xs text-secondary-500 dark:text-secondary-400">Always online</p>
              </div>
            </div>
            <button 
              onClick={() => setChatbotOpen(false)}
              className="p-2 rounded-full hover:bg-secondary-100 dark:hover:bg-secondary-800 text-secondary-500 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-secondary-950/50">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mt-1">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                )}
                <div 
                  className={`px-4 py-3 rounded-2xl max-w-[80%] text-sm shadow-sm ${
                    msg.sender === 'user' 
                      ? 'bg-primary-600 text-white rounded-tr-sm' 
                      : 'bg-white dark:bg-secondary-800 text-secondary-800 dark:text-secondary-200 border border-secondary-100 dark:border-secondary-700 rounded-tl-sm'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.sender === 'user' && (
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-secondary-200 dark:bg-secondary-700 flex items-center justify-center mt-1">
                    <User className="h-4 w-4 text-secondary-600 dark:text-secondary-300" />
                  </div>
                )}
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3 justify-start"
              >
                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mt-1">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <div className="px-4 py-4 rounded-2xl bg-white dark:bg-secondary-800 border border-secondary-100 dark:border-secondary-700 rounded-tl-sm flex gap-1 items-center">
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 rounded-full bg-secondary-400" />
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 rounded-full bg-secondary-400" />
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 rounded-full bg-secondary-400" />
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white dark:bg-secondary-900 border-t border-secondary-100 dark:border-secondary-800">
            <div className="flex items-center gap-2 relative">
              <input 
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 bg-secondary-50 dark:bg-secondary-800 text-secondary-900 dark:text-white rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              />
              <button 
                onClick={handleSend}
                disabled={!inputValue.trim() || isTyping}
                className="flex items-center justify-center h-11 w-11 rounded-full bg-primary-600 text-white hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0 shadow-md"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
