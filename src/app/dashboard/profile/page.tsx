"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Mail, Shield, Camera, Save, Phone } from 'lucide-react';

export default function ProfilePage() {
  const [user, setUser] = useState({ name: '', role: '', email: 'student@skyline.edu' });

  useEffect(() => {
    const role = localStorage.getItem('user_role') || 'student';
    const name = localStorage.getItem('user_name') || 'Guest User';
    setUser(prev => ({ ...prev, name, role }));
  }, []);

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-primary">Your Profile</h1>
        <p className="text-muted-foreground mt-1 text-lg">Manage your personal information and account settings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="md:col-span-1 border-none shadow-xl bg-white h-fit">
          <CardContent className="pt-8 flex flex-col items-center text-center space-y-4">
            <div className="relative group">
              <Avatar className="w-32 h-32 border-4 border-white shadow-xl">
                <AvatarImage src={`https://picsum.photos/seed/${user.role}/120`} />
                <AvatarFallback className="text-4xl">{user.name[0]}</AvatarFallback>
              </Avatar>
              <button className="absolute bottom-1 right-1 p-2 bg-primary text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div>
              <h3 className="text-xl font-bold">{user.name}</h3>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">{user.role}</p>
            </div>
            <div className="w-full pt-4 space-y-2 border-t text-left">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                {user.email}
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Shield className="w-4 h-4" />
                Verified Community Member
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 border-none shadow-xl bg-white">
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Update your contact details here.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullname">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="fullname" value={user.name} className="pl-10" readOnly />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <div className="relative">
                  <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="role" value={user.role} className="pl-10 capitalize" readOnly />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="email" defaultValue={user.email} className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="phone" placeholder="+1 (555) 000-0000" className="pl-10" />
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-muted/30 border-t flex justify-end p-6">
            <Button className="bg-primary hover:bg-primary/90 gap-2 shadow-lg shadow-primary/20">
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}