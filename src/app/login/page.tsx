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
    <div className="flex min-h-screen items-center justify-center p-4 md:p-8 gaming-gradient-bg">
      <div className="flex w-full max-w-5xl overflow-hidden rounded-xl border border-white/5 bg-[#0d1515] shadow-2xl md:flex-row h-[600px]">
        
        {/* Chap tomon: Brending */}
        <div className="relative hidden w-1/2 flex-col items-center justify-center bg-[#080c0c]/50 p-12 text-center md:flex border-r border-white/5">
          <div className="z-10 space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-primary/5 border border-primary/20 shadow-[0_0_20px_rgba(0,255,255,0.15)]">
              <Gamepad2 className="h-8 w-8 text-primary" />
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl font-black tracking-tight text-white flex items-center justify-center gap-2">
                KIVO <span className="text-primary bg-primary/10 px-2 rounded">HUB</span>
              </h1>
              <p className="mx-auto max-w-[280px] text-sm font-medium leading-relaxed text-muted-foreground/80">
                Zamonaviy o'yin arenalari uchun mukammal boshqaruv markazi.
              </p>
            </div>
          </div>
        </div>

        {/* O'ng tomon: Login Formasi */}
        <div className="flex w-full flex-col justify-center bg-[#111a1a] p-8 md:w-1/2 md:p-12 lg:p-16">
          <div className="max-w-md mx-auto w-full space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-white">Xush Kelibsiz</h2>
              <p className="text-sm text-muted-foreground/60">Klub boshqaruv paneliga kiring</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-5">
                {/* Telefon raqami */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">Telefon</label>
                  <div className="relative group">
                    <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
                    <Input 
                      type="tel" 
                      placeholder="+998 __ ___ __ __" 
                      className="h-12 border-white/5 bg-[#080c0c] pl-10 text-white focus:border-primary/50 focus:ring-primary/10 transition-all rounded-md"
                    />
                  </div>
                </div>

                {/* Parol */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">Parol</label>
                    <Link href="/forgot-password" size="sm" className="text-[10px] text-primary hover:underline font-bold uppercase tracking-tight">
                      Parolni unutdingizmi?
                    </Link>
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      className="h-12 border-white/5 bg-[#080c0c] pl-10 pr-10 text-white focus:border-primary/50 focus:ring-primary/10 transition-all rounded-md"
                    />
                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/40 hover:text-primary transition-colors">
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Tizimda qolish */}
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" className="h-4 w-4 border-white/10 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                <label htmlFor="remember" className="text-xs font-medium text-muted-foreground/60 cursor-pointer">
                  Tizimda qolish
                </label>
              </div>

              {/* Kirish tugmasi */}
              <Button className="h-12 w-full bg-primary font-bold text-black hover:bg-primary/90 shadow-[0_4px_15px_rgba(0,255,255,0.2)] transition-all active:scale-[0.98] rounded-md">
                KIRISH <LogIn className="ml-2 h-4 w-4" />
              </Button>
            </form>

            <div className="text-center text-xs">
              <span className="text-muted-foreground/50 font-medium">Hisobingiz yo'qmi? </span>
              <Link href="/register" className="font-bold text-primary hover:underline">
                Ro'yxatdan o'ting
              </Link>
            </div>

            {/* Pastki ijtimoiy piktogrammalar */}
            <div className="flex items-center justify-center gap-6 pt-4 opacity-30">
              <Instagram className="h-4 w-4 cursor-pointer hover:text-primary transition-colors" />
              <Globe className="h-4 w-4 cursor-pointer hover:text-primary transition-colors" />
              <Facebook className="h-4 w-4 cursor-pointer hover:text-primary transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
