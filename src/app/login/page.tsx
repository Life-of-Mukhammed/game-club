import Link from 'next/link';
import { KivoLogo } from '@/components/ui/logo';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Lock, User, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 py-12">
      <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="flex justify-center">
          <KivoLogo className="h-10 w-auto" />
        </div>
        
        <Card className="shadow-2xl shadow-secondary/10 border-secondary/20 backdrop-blur-sm bg-card/90">
          <CardHeader className="space-y-2 text-center pb-2">
            <h1 className="text-3xl font-headline font-black tracking-tight uppercase">Login Portal</h1>
            <p className="text-sm text-muted-foreground">Welcome back, operative. Authenticate to proceed.</p>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Username</label>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input placeholder="Enter username" className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-sm font-medium">Password</label>
                  <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input type="password" placeholder="Enter password" className="pl-10" />
                </div>
              </div>
            </div>

            <Button className="w-full h-12 font-bold group mt-4">
              Enter Hub
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>

            <p className="text-center text-sm text-muted-foreground pt-4">
              Don't have an account?{' '}
              <Link href="/register" className="text-secondary font-semibold hover:underline">
                Register operative
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}