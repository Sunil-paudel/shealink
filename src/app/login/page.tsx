"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Cpu, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState('receptionist');
  const [email, setEmail] = useState('admin@shea.edu.au');
  const [password, setPassword] = useState('admin');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    localStorage.setItem('user_role', role);
    localStorage.setItem('user_name', role === 'receptionist' ? 'Admin Staff' : role === 'parent' ? 'John Doe' : 'Alex Smith');
    
    setTimeout(() => {
      router.push('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 bg-primary rounded-2xl mb-4">
            <Cpu className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">SHEA Link</h1>
          <p className="text-muted-foreground">Skyline Higher Education Academy: AI & Cyber</p>
        </div>

        <Card className="border-none shadow-xl bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl">Portal Access</CardTitle>
            <CardDescription>Secure login for SHEA community members</CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Identify as...</Label>
                <RadioGroup 
                  defaultValue="receptionist" 
                  className="grid grid-cols-3 gap-4"
                  onValueChange={setRole}
                >
                  <div>
                    <RadioGroupItem value="student" id="student" className="peer sr-only" />
                    <Label
                      htmlFor="student"
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all h-full"
                    >
                      <Cpu className="mb-2 h-6 w-6" />
                      Student
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="parent" id="parent" className="peer sr-only" />
                    <Label
                      htmlFor="parent"
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all h-full"
                    >
                      <ShieldCheck className="mb-2 h-6 w-6" />
                      Parent
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="receptionist" id="receptionist" className="peer sr-only" />
                    <Label
                      htmlFor="receptionist"
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all h-full"
                    >
                      <ShieldCheck className="mb-2 h-6 w-6" />
                      Staff
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Institute Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@shea.edu.au" 
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Security Key</Label>
                <Input 
                  id="password" 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-primary hover:bg-primary/90 transition-colors" disabled={isLoading} type="submit">
                {isLoading ? "Authenticating..." : "Enter Portal"}
              </Button>
            </CardFooter>
          </form>
        </Card>

        <p className="text-center text-sm text-muted-foreground">
          Need help? <a href="#" className="text-primary font-medium hover:underline">Contact Cyber Security Support</a>
        </p>
      </div>
    </div>
  );
}
