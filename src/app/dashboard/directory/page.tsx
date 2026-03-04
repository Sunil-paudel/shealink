"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, MessageSquare, Filter, ChevronRight, UserCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

const DIRECTORY_DATA = [
  { id: '1', name: 'Sarah Miller', role: 'Receptionist', department: 'Administration', email: 'sarah.m@skyline.edu', avatar: 'https://picsum.photos/seed/receptionist/40' },
  { id: '2', name: 'James Wilson', role: 'Student', department: 'Grade 12-A', email: 'james.w@skyline.edu', avatar: 'https://picsum.photos/seed/student1/40' },
  { id: '3', name: 'David Brown', role: 'Parent', department: 'Parent Assoc.', email: 'd.brown@example.com', avatar: 'https://picsum.photos/seed/parent1/40' },
  { id: '4', name: 'Prof. Anderson', role: 'Teacher', department: 'Mathematics', email: 'anderson@skyline.edu', avatar: 'https://picsum.photos/seed/teacher/40' },
  { id: '5', name: 'Emily Chen', role: 'Student', department: 'Grade 11-B', email: 'emily.c@skyline.edu', avatar: 'https://picsum.photos/seed/student2/40' },
  { id: '6', name: 'Mark Thompson', role: 'Staff', department: 'Facilities', email: 'mark.t@skyline.edu', avatar: 'https://picsum.photos/seed/staff1/40' },
];

export default function DirectoryPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = DIRECTORY_DATA.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) || 
                          user.role.toLowerCase().includes(search.toLowerCase()) ||
                          user.department.toLowerCase().includes(search.toLowerCase());
    
    if (filter === 'all') return matchesSearch;
    return matchesSearch && user.role.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-bold text-primary">School Directory</h1>
          <p className="text-muted-foreground mt-1 text-lg">Connect with any member of the Skyline community.</p>
        </div>
      </div>

      <Card className="border-none shadow-xl bg-white/60 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input 
                placeholder="Search by name, role, or department..." 
                className="pl-10 h-12 bg-white border-none shadow-sm text-base"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              {['all', 'teacher', 'student', 'parent', 'receptionist'].map((role) => (
                <Button
                  key={role}
                  variant={filter === role ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter(role)}
                  className="capitalize font-bold rounded-xl"
                >
                  {role}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((user) => (
          <Card key={user.id} className="border-none shadow-lg hover:shadow-xl transition-all group bg-white overflow-hidden">
            <CardContent className="p-0">
              <div className="p-6 flex items-start gap-4">
                <Avatar className="w-16 h-16 border-4 border-secondary shadow-md group-hover:scale-105 transition-transform">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="text-xl font-bold">{user.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold truncate text-primary group-hover:text-accent transition-colors">{user.name}</h3>
                  <p className="text-sm font-bold uppercase tracking-wide text-muted-foreground mb-1">{user.role}</p>
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-secondary/50 rounded-full text-[10px] font-bold text-primary uppercase">
                    <UserCircle className="w-3 h-3" />
                    {user.department}
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3 border-t bg-muted/20">
                <span className="text-xs text-muted-foreground truncate max-w-[150px]">{user.email}</span>
                <Button 
                  size="sm" 
                  className="gap-2 bg-primary hover:bg-primary/90 rounded-xl"
                  onClick={() => router.push('/dashboard/chat')}
                >
                  <MessageSquare className="w-4 h-4" />
                  Message
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 bg-white/30 rounded-3xl border-2 border-dashed">
          <div className="inline-flex p-6 bg-muted rounded-full mb-6">
            <Search className="w-12 h-12 text-muted-foreground opacity-20" />
          </div>
          <h2 className="text-2xl font-bold text-muted-foreground">No matches found</h2>
          <p className="text-muted-foreground max-w-sm mx-auto mt-2">Try adjusting your search or filters to find what you're looking for.</p>
        </div>
      )}
    </div>
  );
}