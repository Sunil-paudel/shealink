"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageSquare, HelpCircle, Users, Bell, Terminal, Calendar, ShieldCheck, Activity } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export default function DashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    setUserName(localStorage.getItem('user_name') || 'Guest');
  }, []);

  const handleStatusCheck = () => {
    toast({
      title: "Security Status: Secure",
      description: "All neural firewalls and encryption protocols are operating within normal parameters.",
    });
  };

  const quickActions = [
    { title: 'Open Chat', desc: 'Message faculty or mentors', icon: MessageSquare, href: '/dashboard/chat', color: 'bg-blue-500' },
    { title: 'AI Research Assistant', desc: 'Ask about curriculum & labs', icon: HelpCircle, href: '/dashboard/faq', color: 'bg-teal-500' },
    { title: 'Network Directory', desc: 'Connect with peers & staff', icon: Users, href: '/dashboard/directory', color: 'bg-purple-500' },
  ];

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-primary">Welcome to SHEA, {userName}!</h1>
          <p className="text-muted-foreground mt-1 text-lg">System status: All services operational.</p>
        </div>
        <Button 
          onClick={handleStatusCheck}
          className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg border-none"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>System Status: Secure</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {quickActions.map((action) => (
          <Card key={action.title} className="hover:shadow-xl transition-all cursor-pointer group border-none bg-white/60 backdrop-blur-sm" onClick={() => router.push(action.href)}>
            <CardHeader className="flex flex-row items-center gap-4 space-y-0">
              <div className={`${action.color} p-3 rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform`}>
                <action.icon className="w-6 h-6" />
              </div>
              <div>
                <CardTitle className="text-lg">{action.title}</CardTitle>
                <CardDescription>{action.desc}</CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 overflow-hidden border-none shadow-lg">
          <CardHeader className="border-b bg-muted/30">
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-primary" />
                Latest Institute Announcements
              </CardTitle>
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">View All</Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {[
                { title: 'Cybersecurity CTF 2024', date: 'Oct 26', tag: 'Competition', content: 'Registrations are now open for the annual Capture The Flag event.' },
                { title: 'New AI Model Training Lab', date: 'Oct 15', tag: 'Resource', content: 'Our GPU cluster has been upgraded. Please see the new queue management rules.' },
                { title: 'Quantum Computing Series', date: 'Dec 05', tag: 'Lecture', content: 'Dr. Sarah Vance will speak on post-quantum cryptography.' },
              ].map((item, i) => (
                <div key={i} className="p-6 hover:bg-secondary/20 transition-colors flex gap-4">
                  <div className="flex flex-col items-center justify-center w-16 h-16 bg-primary/5 rounded-2xl shrink-0">
                    <span className="text-sm font-bold text-primary">{item.date.split(' ')[1]}</span>
                    <span className="text-[10px] uppercase text-muted-foreground font-semibold">{item.date.split(' ')[0]}</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded-full">{item.tag}</span>
                      <h4 className="font-bold text-lg">{item.title}</h4>
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-1">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-lg bg-primary text-primary-foreground overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Calendar className="w-32 h-32" />
            </div>
            <CardHeader>
              <CardTitle>Specialized Event</CardTitle>
              <CardDescription className="text-primary-foreground/70">AI Innovation Showcase</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-3xl font-bold">November 15</div>
              <p className="text-sm opacity-90">Demonstrate your neural network architectures to industry leaders.</p>
              <Button variant="secondary" className="w-full text-primary font-bold">Register Project</Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg overflow-hidden">
            <div className="relative h-40">
              <Image 
                src="https://picsum.photos/seed/cyber/400/200" 
                alt="AI Laboratory" 
                fill 
                className="object-cover"
                data-ai-hint="ai laboratory"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                <span className="text-white font-bold">Inside the Neural Lab</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
