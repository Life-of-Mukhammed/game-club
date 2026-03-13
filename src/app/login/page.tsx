
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Lock, 
  Phone, 
  Eye, 
  LogIn, 
  Gamepad2, 
  Facebook, 
  Globe, 
  Instagram 
} from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4 md:p-8">
      <div className="flex w-full max-w-5xl overflow-hidden rounded-2xl border border-white/5 bg-card/50 shadow-2xl backdrop-blur-xl md:flex-row">
        
        {/* Chap tomon: Brending va Shior */}
        <div className="relative hidden w-1/2 flex-col items-center justify-center bg-black/40 p-12 text-center md:flex">
          <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
          </div>
          
          <div className="z-10 space-y-8">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 shadow-[0_0_30px_rgba(0,255,255,0.2)] border border-primary/20">
              <Gamepad2 className="h-10 w-10 text-primary" />
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl font-black tracking-tighter text-white">
                KIVO <span className="text-primary">HUB</span>
              </h1>
              <p className="mx-auto max-w-[280px] text-lg font-medium leading-tight text-muted-foreground">
                Zamonaviy o'yin arenalari uchun mukammal boshqaruv markazi.
              </p>
            </div>
          </div>
          
          {/* Bezak elementlari */}
          <div className="absolute bottom-12 h-1 w-32 rounded-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>

        {/* O'ng tomon: Login Formasi */}
        <div className="flex w-full flex-col justify-between bg-card p-8 md:w-1/2 md:p-12 lg:p-16">
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-white">Xush Kelibsiz</h2>
              <p className="text-muted-foreground">Klub boshqaruv paneliga kiring</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-4">
                {/* Telefon raqami */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Telefon raqami</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input 
                      type="tel" 
                      placeholder="+998 __ ___ __ __" 
                      className="border-white/10 bg-black/20 pl-10 focus:border-primary/50 focus:ring-primary/20"
                    />
                  </div>
                </div>

                {/* Parol */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-muted-foreground">Parol</label>
                    <Link href="#" className="text-xs text-primary hover:underline">
                      Parolni unutdingizmi?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      className="border-white/10 bg-black/20 pl-10 pr-10 focus:border-primary/50 focus:ring-primary/20"
                    />
                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors">
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Tizimda qolish */}
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                <label htmlFor="remember" className="text-sm font-medium leading-none text-muted-foreground cursor-pointer">
                  Tizimda qolish
                </label>
              </div>

              {/* Kirish tugmasi */}
              <Button className="w-full bg-primary py-6 text-base font-bold text-black hover:bg-primary/90 shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all active:scale-[0.98]">
                KIRISH <LogIn className="ml-2 h-5 w-5" />
              </Button>
            </form>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">Hisobingiz yo'qmi? </span>
              <Link href="/register" className="font-bold text-primary hover:underline">
                Ro'yxatdan o'ting
              </Link>
            </div>
          </div>

          {/* Ijtimoiy tarmoqlar */}
          <div className="mt-12 flex items-center justify-center space-x-6">
            <button className="rounded-full bg-white/5 p-2 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all">
              <Instagram className="h-5 w-5" />
            </button>
            <button className="rounded-full bg-white/5 p-2 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all">
              <Globe className="h-5 w-5" />
            </button>
            <button className="rounded-full bg-white/5 p-2 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all">
              <Facebook className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
