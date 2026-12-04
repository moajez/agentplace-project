import React, { useState, useEffect, useRef } from 'react';
import { WeddingAgentEngine } from '../services/agentEngine';
import { ChatMessage } from '../types/agent';
import { formatMessageText } from '../utils/formatText';
import { X, Sparkles, Send, ArrowUp, RotateCcw } from 'lucide-react';

interface ConciergeAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

export const ConciergeAssistantModal: React.FC<ConciergeAssistantModalProps> = ({
  isOpen,
  onClose,
  initialPrompt,
}) => {
  const agentEngineRef = useRef<WeddingAgentEngine>(new WeddingAgentEngine());
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputVal, setInputVal] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialPrompt && initialPrompt.trim()) {
        handleSend(initialPrompt);
      } else if (messages.length === 0) {
        // Welcome message
        const welcomeMsg: ChatMessage = {
          id: `welcome-${Date.now()}`,
          role: 'agent',
          text: "Welcome to Hollis Hall Concierge! How can I assist with your 2027 wedding plans today? Ask about date availability, our 45-minute rain guarantee, catering freedom, or package inclusions.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          cardType: 'chips',
          cardData: [
            { id: 'rain', label: 'What is the rain plan policy?' },
            { id: 'catering', label: 'Can we bring our own caterer & alcohol?' },
            { id: 'hours', label: 'What are the music curfews & hours?' },
          ],
        };
        setMessages([welcomeMsg]);
      }
    }
  }, [isOpen, initialPrompt]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSend = (text: string, chip?: any) => {
    if (!text.trim() && !chip) return;
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: text || chip?.label,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    setTimeout(() => {
      const responses = agentEngineRef.current.processInput(text, chip);
      setMessages((prev) => [...prev, ...responses]);
      setIsTyping(false);
    }, 350);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-forest-900/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#FAF7F0] border border-[#DDD6C7] rounded-3xl p-5 sm:p-6 shadow-2xl text-left flex flex-col h-[650px] max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#DDD6C7]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#1C3024] text-white flex items-center justify-center text-xs">
              ✦
            </div>
            <div>
              <span className="text-[10.5px] uppercase tracking-wider text-[#8A7961] font-semibold block">
                Concierge Assistant
              </span>
              <h3 className="font-serif text-xl font-bold text-[#1B291E]">
                Ask Hollis Hall
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-forest-800 hover:text-forest-950 rounded-full hover:bg-cream-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto space-y-3.5 my-3 pr-1.5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              {msg.role === 'user' ? (
                <div className="max-w-[85%] bg-[#E4ECE6] text-[#1B291E] px-4 py-2 rounded-2xl rounded-tr-xs text-xs sm:text-sm">
                  {msg.text}
                </div>
              ) : (
                <div className="max-w-[95%] bg-white border border-[#DDD6C7] rounded-2xl rounded-tl-xs p-4 text-xs sm:text-sm text-[#1B291E] space-y-2">
                  {msg.sourceTag && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FAF7F0] border border-[#DDD6C7] text-[10px] text-[#8A6F3B] font-medium">
                      ✦ {msg.sourceTag}
                    </span>
                  )}
                  <p className="leading-relaxed whitespace-pre-line">
                    {formatMessageText(msg.text)}
                  </p>
                  {msg.cardType === 'chips' && msg.cardData && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#EFEBE0]">
                      {msg.cardData.map((c: any) => (
                        <button
                          key={c.id}
                          onClick={() => handleSend(c.label, c)}
                          className="px-3 py-1 rounded-full bg-[#FAF7F0] hover:bg-[#1C3024] hover:text-white text-xs border border-[#DDD6C7] transition"
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="text-xs text-[#556358] italic p-2">
              Concierge is checking estate records...
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputVal);
          }}
          className="flex items-center bg-white border border-[#DDD6C7] rounded-full px-4 py-1.5 shadow-xs"
        >
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Ask about dates, catering, guest counts..."
            className="flex-1 bg-transparent text-xs sm:text-sm text-[#1B291E] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!inputVal.trim()}
            className="w-8 h-8 rounded-full bg-[#1C3024] text-white flex items-center justify-center disabled:opacity-30"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
