
"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, X, Send, Mic, Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: 'नमस्ते! मैं आपका भारत विकास सेतु सहायक हूँ। मैं आपकी कैसे सहायता कर सकता हूँ?' }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const { toast } = useToast();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsgs = [...messages, { role: 'user' as const, text: input }];
    setMessages(newMsgs);
    setInput('');
    
    // Simple AI Simulation
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: 'यह एक बहुत अच्छा सवाल है! भारत विकास सेतु एक ऐसा सेतु है जो देश के विशेषज्ञों को राष्ट्र निर्माण से जोड़ता है।' }]);
    }, 1000);
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ variant: "destructive", title: "त्रुटि", description: "आपका ब्राउज़र वॉयस इनपुट सपोर्ट नहीं करता।" });
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'hi-IN';
    recognition.start();
    setIsListening(true);
    recognition.onresult = (event: any) => {
      setInput(event.results[0][0].transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isOpen ? (
        <Card className="w-[350px] sm:w-[400px] h-[500px] flex flex-col glass-card border-primary/20 shadow-2xl rounded-[2rem] overflow-hidden">
          <CardHeader className="bg-primary p-4 flex flex-row items-center justify-between">
            <CardTitle className="text-white flex items-center gap-2 text-lg">
              <Sparkles className="h-5 w-5" /> विकास सहायक AI
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-white hover:bg-white/10 rounded-full">
              <X size={20} />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm font-bold ${m.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-accent/5 text-accent dark:text-white rounded-tl-none border border-accent/10'}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </CardContent>
          <div className="p-4 border-t border-white/10 flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={startListening} className={`rounded-full ${isListening ? 'bg-red-500 text-white animate-pulse' : 'text-primary'}`}>
              <Mic size={20} />
            </Button>
            <input 
              className="flex-1 bg-white/5 border-none rounded-xl px-4 py-2 text-sm text-accent dark:text-white focus:outline-none"
              placeholder="यहाँ लिखें..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <Button onClick={handleSend} size="icon" className="bg-primary hover:bg-primary/90 text-white rounded-full">
              <Send size={18} />
            </Button>
          </div>
        </Card>
      ) : (
        <Button onClick={() => setIsOpen(true)} className="h-16 w-16 rounded-full bg-primary shadow-[0_10px_30px_rgba(255,153,51,0.5)] hover:scale-110 transition-all flex items-center justify-center p-0">
          <MessageSquare className="h-8 w-8 text-white" />
          <span className="absolute -top-1 -right-1 flex h-5 w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-5 w-5 bg-secondary text-[10px] text-white font-black items-center justify-center">1</span>
          </span>
        </Button>
      )}
    </div>
  );
}
