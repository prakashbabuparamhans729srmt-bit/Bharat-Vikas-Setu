
"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, X, Send, Mic, Sparkles, Loader2, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: 'नमस्ते! मैं आपका भारत विकास सेतु एआई सहायक हूँ। मैं राष्ट्र निर्माण और इस मंच का उपयोग करने में आपकी क्या सहायता कर सकता हूँ?' }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const { toast } = useToast();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsgs = [...messages, { role: 'user' as const, text: input }];
    setMessages(newMsgs);
    setInput('');
    setIsTyping(true);
    
    // Advanced AI Simulation
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: 'भारत विकास सेतु एक अत्यंत महत्वाकांक्षी मंच है। आप यहाँ विशेषज्ञों से जुड़ सकते हैं, सरकारी योजनाओं की खोज कर सकते हैं, और अपने जिले की प्रगति का मैप देख सकते हैं। क्या आप किसी विशिष्ट पेज के बारे में जानना चाहते हैं?' 
      }]);
    }, 1500);
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ variant: "destructive", title: "त्रुटि", description: "आपका ब्राउज़र वॉयस इनपुट सपोर्ट नहीं करता। कृपया क्रोम का उपयोग करें।" });
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'hi-IN';
    recognition.start();
    setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
      toast({ title: "पहचाना गया:", description: transcript });
    };
    recognition.onerror = () => {
      setIsListening(false);
      toast({ variant: "destructive", title: "त्रुटि", description: "आवाज़ पहचानने में समस्या हुई।" });
    };
  };

  return (
    <div className="fixed bottom-10 right-10 z-[200]">
      {isOpen ? (
        <Card className="w-[400px] sm:w-[450px] h-[650px] flex flex-col bg-[#161C21]/95 backdrop-blur-3xl border-primary/20 shadow-[0_50px_150px_rgba(0,0,0,0.8)] rounded-[3rem] overflow-hidden animate-in zoom-in-95 duration-300">
          <CardHeader className="bg-primary p-8 flex flex-row items-center justify-between shadow-2xl">
            <CardTitle className="text-black flex items-center gap-4 text-2xl font-black font-headline">
              <Bot className="h-8 w-8 animate-bounce-slow" /> एआई सहायक
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-black hover:bg-black/10 rounded-full h-12 w-12">
              <X size={28} />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide" ref={scrollRef}>
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-5 rounded-[2rem] text-lg font-bold shadow-xl border ${m.role === 'user' ? 'bg-primary text-black rounded-tr-none border-primary/20' : 'bg-white/5 text-white rounded-tl-none border-white/10 italic'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-4 rounded-[1.5rem] border border-white/10 animate-pulse flex gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </CardContent>
          <div className="p-8 border-t border-white/10 flex items-center gap-4 bg-black/20">
            <Button variant="ghost" size="icon" onClick={startListening} className={`rounded-full h-14 w-14 transition-all ${isListening ? 'bg-red-500 text-white animate-pulse shadow-[0_0_30px_rgba(239,68,68,0.5)]' : 'text-primary bg-white/5 border border-white/10'}`}>
              <Mic size={28} className="active-icon" />
            </Button>
            <input 
              className="flex-1 bg-white/5 border-2 border-white/10 rounded-[1.5rem] px-6 py-4 text-lg text-white focus:outline-none focus:border-primary transition-all font-bold placeholder:text-white/10"
              placeholder="बोलें या लिखें..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <Button onClick={handleSend} size="icon" className="bg-primary hover:bg-primary/90 text-black rounded-full h-14 w-14 shadow-2xl active:scale-90 transition-all">
              <Send size={24} />
            </Button>
          </div>
        </Card>
      ) : (
        <Button onClick={() => setIsOpen(true)} className="h-20 w-20 rounded-[2.5rem] bg-primary shadow-[0_20px_60px_rgba(7,241,214,0.5)] hover:scale-110 active:scale-90 transition-all flex items-center justify-center p-0 group">
          <MessageSquare className="h-10 w-10 text-black active-icon group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-2 -right-2 flex h-7 w-7">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-7 w-7 bg-secondary text-[12px] text-white font-black items-center justify-center border-2 border-black">1</span>
          </span>
        </Button>
      )}
    </div>
  );
}
