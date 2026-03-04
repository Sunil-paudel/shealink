
"use client";

import { useState, useRef, useEffect } from 'react';
import { processQuery, ChatbotResponse, ResponseLayer } from '@/lib/chatbot-service';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Send, User, Bot, Loader2, Info, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  layer?: ResponseLayer;
};

export default function FAQPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "Hello! I'm the SHEA Intelligent Assistant. I use a three-layer cascade architecture (Regex -> Semantic -> LLM) to answer your questions about our AI and Cybersecurity tracks. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async (queryText?: string) => {
    const textToProcess = queryText || input;
    if (!textToProcess.trim() || isLoading) return;

    const userMsg = textToProcess.trim();
    if (!queryText) setInput('');
    
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const result: ChatbotResponse = await processQuery(userMsg);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: result.answer,
        layer: result.layer 
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error in my processing layers. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "How do I get lab access?",
    "When is the next CTF competition?",
    "Tell me about the AI track curriculum.",
    "What is the uniform policy?"
  ];

  const layerLabels: Record<ResponseLayer, { label: string, color: string }> = {
    'LAYER_1_REGEX': { label: 'Deterministic (Layer 1)', color: 'bg-green-500/10 text-green-600 border-green-200' },
    'LAYER_2_SEMANTIC': { label: 'Semantic (Layer 2)', color: 'bg-blue-500/10 text-blue-600 border-blue-200' },
    'LAYER_3_LLM': { label: 'Gemini 2.5 Flash-Lite (Layer 3)', color: 'bg-purple-500/10 text-purple-600 border-purple-200' }
  };

  return (
    <div className="h-full flex flex-col p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-primary flex items-center gap-3">
            <Activity className="w-8 h-8 text-accent" />
            SHEA Intelligent Assistant
          </h1>
          <p className="text-muted-foreground text-lg mt-1">Hybrid AI Automation: Cost-effective, Accurate, Instant.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-1 overflow-hidden">
        {/* Chat Main Area */}
        <Card className="lg:col-span-3 flex flex-col overflow-hidden border-none shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader className="border-b bg-muted/30">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Bot className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">Cascade Core v2.6</CardTitle>
                <CardDescription className="flex items-center gap-1.5 text-xs">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  Active • Regex-Vector-LLM Pipeline
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <ScrollArea className="flex-1 p-6">
            <div className="space-y-6">
              {messages.map((msg, i) => (
                <div key={i} className={cn(
                  "flex gap-4",
                  msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                )}>
                  <div className={cn(
                    "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                    msg.role === 'user' ? "bg-accent text-white" : "bg-primary text-white"
                  )}>
                    {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                  </div>
                  <div className={cn(
                    "flex flex-col space-y-1.5 max-w-[85%]",
                    msg.role === 'user' ? "items-end" : "items-start"
                  )}>
                    <div className={cn(
                      "px-5 py-4 rounded-3xl text-sm leading-relaxed shadow-sm",
                      msg.role === 'user' 
                        ? "bg-accent text-white rounded-tr-none" 
                        : "bg-white text-foreground border rounded-tl-none"
                    )}>
                      {msg.content}
                    </div>
                    {msg.layer && (
                      <Badge variant="outline" className={cn("text-[10px] font-bold uppercase py-0 px-2", layerLabels[msg.layer].color)}>
                        {layerLabels[msg.layer].label}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-white border px-5 py-4 rounded-3xl rounded-tl-none shadow-sm flex items-center gap-2">
                    <Loader2 className="w-4 h-4 text-primary animate-spin" />
                    <span className="text-xs text-muted-foreground animate-pulse">Analyzing cascade layers...</span>
                  </div>
                </div>
              )}
              <div ref={scrollRef} />
            </div>
          </ScrollArea>
          <div className="p-6 border-t bg-white">
            <div className="flex gap-3 items-end max-w-3xl mx-auto">
              <Textarea 
                placeholder="Ask about hours, admissions, labs, or policies..."
                className="flex-1 min-h-[50px] max-h-[150px] rounded-2xl bg-secondary/30 border-none focus-visible:ring-primary py-3 px-5"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />
              <Button 
                onClick={() => handleSend()} 
                disabled={isLoading || !input.trim()}
                className="rounded-2xl h-[50px] px-6 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </Card>

        {/* Sidebar - Architecture Info */}
        <div className="space-y-6">
          <Card className="border-none shadow-lg bg-white">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                Quick Queries
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(s)}
                  className="w-full text-left p-3 rounded-xl border hover:border-primary hover:bg-primary/5 transition-all text-xs font-medium text-muted-foreground hover:text-primary group"
                >
                  {s}
                </button>
              ))}
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-primary text-white p-6">
            <div className="space-y-4">
              <div className="p-3 bg-white/20 rounded-2xl w-fit">
                <Info className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg leading-tight">Human Escalation</h4>
              <p className="text-xs opacity-90">
                If the assistant is unsure, you can escalate to our staff. Reception hours: Mon-Fri, 8:30 AM - 4:00 PM.
              </p>
              <Button variant="secondary" className="w-full font-bold text-primary" onClick={() => router.push('/dashboard/chat')}>
                Message Staff
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
