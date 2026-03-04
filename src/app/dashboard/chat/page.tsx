
"use client";

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, Send, Phone, Video, Info, MoreVertical, Circle, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

type Message = {
  id: string;
  text: string;
  senderId: string;
  timestamp: string;
};

type User = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: 'online' | 'offline';
};

const MOCK_USERS: User[] = [
  { id: '1', name: 'Sarah Miller', role: 'Receptionist', avatar: 'https://picsum.photos/seed/receptionist/40', status: 'online' },
  { id: '2', name: 'James Wilson', role: 'Student', avatar: 'https://picsum.photos/seed/student1/40', status: 'offline' },
  { id: '3', name: 'David Brown', role: 'Parent', avatar: 'https://picsum.photos/seed/parent1/40', status: 'online' },
  { id: '4', name: 'Prof. Anderson', role: 'Teacher', avatar: 'https://picsum.photos/seed/teacher/40', status: 'online' },
];

export default function ChatPage() {
  const [selectedUser, setSelectedUser] = useState<User | null>(MOCK_USERS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<Record<string, Message[]>>({
    '1': [
      { id: 'm1', text: 'Hello! How can I help you today?', senderId: '1', timestamp: '10:00 AM' },
      { id: 'm2', text: 'Hi, I had a question about the uniform policy.', senderId: 'me', timestamp: '10:05 AM' },
    ],
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, selectedUser]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedUser) return;

    const msg: Message = {
      id: Date.now().toString(),
      text: newMessage,
      senderId: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => ({
      ...prev,
      [selectedUser.id]: [...(prev[selectedUser.id] || []), msg],
    }));
    setNewMessage('');

    // Mock response
    setTimeout(() => {
      const response: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'll check on that for you right away.",
        senderId: selectedUser.id,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => ({
        ...prev,
        [selectedUser.id]: [...(prev[selectedUser.id] || []), response],
      }));
    }, 1500);
  };

  const filteredUsers = MOCK_USERS.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full flex overflow-hidden bg-white/50">
      {/* Sidebar - Contacts */}
      <div className="w-full max-w-sm border-r flex flex-col bg-white">
        <div className="p-6 space-y-4">
          <h2 className="text-2xl font-bold text-primary">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search conversations..." 
              className="pl-10 bg-secondary/30 border-none focus-visible:ring-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="px-2 space-y-1">
            {filteredUsers.map((user) => (
              <button
                key={user.id}
                onClick={() => setSelectedUser(user)}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-2xl transition-all",
                  selectedUser?.id === user.id 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "hover:bg-secondary/50"
                )}
              >
                <div className="relative">
                  <Avatar className="border-2 border-white">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="bg-secondary text-primary font-bold">{user.name[0]}</AvatarFallback>
                  </Avatar>
                  {user.status === 'online' && (
                    <Circle className="absolute -bottom-1 -right-1 w-3.5 h-3.5 fill-accent stroke-white stroke-2" />
                  )}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="font-bold truncate">{user.name}</span>
                    <span className={cn(
                      "text-[10px]",
                      selectedUser?.id === user.id ? "text-white/70" : "text-muted-foreground"
                    )}>10:00 AM</span>
                  </div>
                  <p className={cn(
                    "text-xs truncate",
                    selectedUser?.id === user.id ? "text-white/80" : "text-muted-foreground"
                  )}>
                    {user.role}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative">
        {selectedUser ? (
          <>
            {/* Chat Header */}
            <div className="h-20 border-b flex items-center justify-between px-8 bg-white/80 backdrop-blur-md sticky top-0 z-10">
              <div className="flex items-center gap-4">
                <Avatar className="w-10 h-10 border-2 border-primary/10">
                  <AvatarImage src={selectedUser.avatar} />
                  <AvatarFallback>{selectedUser.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-bold text-lg">{selectedUser.name}</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-xs text-muted-foreground font-medium">{selectedUser.role} • Online</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 rounded-full">
                  <Phone className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 rounded-full">
                  <Video className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 rounded-full">
                  <Info className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 rounded-full">
                  <MoreVertical className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <ScrollArea className="flex-1 p-8">
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex justify-center my-8">
                  <span className="bg-secondary/50 px-4 py-1 rounded-full text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                    Conversation Started Today
                  </span>
                </div>
                
                {(messages[selectedUser.id] || []).map((msg) => {
                  const isMe = msg.senderId === 'me';
                  return (
                    <div key={msg.id} className={cn(
                      "flex items-end gap-3",
                      isMe ? "flex-row-reverse" : "flex-row"
                    )}>
                      {!isMe && (
                        <Avatar className="w-8 h-8 shrink-0">
                          <AvatarImage src={selectedUser.avatar} />
                          <AvatarFallback>{selectedUser.name[0]}</AvatarFallback>
                        </Avatar>
                      )}
                      <div className={cn(
                        "flex flex-col max-w-[70%]",
                        isMe ? "items-end" : "items-start"
                      )}>
                        <div className={cn(
                          "px-5 py-3 rounded-2xl shadow-sm text-sm leading-relaxed",
                          isMe 
                            ? "bg-primary text-white rounded-br-none" 
                            : "bg-white text-foreground border rounded-bl-none"
                        )}>
                          {msg.text}
                        </div>
                        <span className="text-[10px] text-muted-foreground mt-1.5 px-1 font-medium">
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  );
                })}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="p-6 border-t bg-white">
              <div className="max-w-4xl mx-auto flex items-center gap-4">
                <div className="flex-1 relative">
                  <Input 
                    placeholder={`Message ${selectedUser.name.split(' ')[0]}...`}
                    className="pr-12 py-6 rounded-2xl border-none bg-secondary/50 focus-visible:ring-primary shadow-inner"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                     <Button 
                      size="icon" 
                      variant="ghost" 
                      className="text-primary hover:bg-primary/10 rounded-full h-8 w-8"
                      onClick={handleSendMessage}
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-white/30">
            <div className="bg-primary/5 p-8 rounded-full mb-6">
              <MessageSquare className="w-20 h-20 text-primary opacity-20" />
            </div>
            <h2 className="text-3xl font-bold text-primary mb-2">Select a Conversation</h2>
            <p className="text-muted-foreground max-w-sm">Choose someone from the list to start a real-time private discussion.</p>
          </div>
        )}
      </div>
    </div>
  );
}
