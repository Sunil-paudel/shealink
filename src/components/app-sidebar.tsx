"use client";

import { 
  MessageSquare, 
  HelpCircle, 
  User, 
  Users, 
  LogOut, 
  LayoutDashboard,
  GraduationCap
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function AppSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState({ name: '', role: '' });

  useEffect(() => {
    const role = localStorage.getItem('user_role') || 'student';
    const name = localStorage.getItem('user_name') || 'User';
    setUser({ name, role });
  }, []);

  const navItems = [
    { title: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { title: 'Messages', icon: MessageSquare, href: '/dashboard/chat' },
    { title: 'Directory', icon: Users, href: '/dashboard/directory' },
    { title: 'AI FAQ Assistant', icon: HelpCircle, href: '/dashboard/faq' },
    { title: 'Profile', icon: User, href: '/dashboard/profile' },
  ];

  return (
    <Sidebar className="border-r border-sidebar-border shadow-sm">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3 px-2 py-4">
          <div className="bg-primary p-2 rounded-xl">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg text-primary leading-tight">Skyline Link</span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Campus Portal</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent className="px-2 py-4">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton 
                isActive={pathname === item.href}
                onClick={() => router.push(item.href)}
                className="hover:bg-sidebar-accent transition-all rounded-lg"
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="flex items-center gap-3 px-3 py-3 bg-secondary/50 rounded-xl mb-4">
          <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
            <AvatarImage src={`https://picsum.photos/seed/${user.role}/40`} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-semibold truncate">{user.name}</span>
            <span className="text-[10px] uppercase text-muted-foreground tracking-wide">{user.role}</span>
          </div>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              className="text-destructive hover:text-destructive hover:bg-destructive/10 transition-all rounded-lg"
              onClick={() => {
                localStorage.clear();
                router.push('/login');
              }}
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}