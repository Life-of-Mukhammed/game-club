'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Phone, 
  ArrowLeft, 
  HelpCircle,
  RotateCcw,
  Lock,
  Play
} from 'lucide-react';
import { KivoLogo } from '@/components/ui/logo';

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#081414] text-white selection:bg-primary/30 font-body">
      {/* Header */}
      <header className="flex items-center justify-between p-6 md:px-12">
        <KivoLogo />
        <button className="h-10 w-10 flex items-center justify-center rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors">
          <HelpCircle className="h-5 w-5 text-primary" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-[540px] space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          
          {/* Icon */}
          <div className="flex justify-start">
             <div className="relative h-14 w-14 flex items-center justify-center rounded-xl border border-primary/30 bg-primary/5 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                <RotateCcw className="h-7 w-7 text-primary" />
                <div className="absolute bottom-3 right-3 bg-[#081414] rounded-full p-0.5">
                  <Lock className="h-3 w-3 text-primary" />
                </div>
             </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
              Parolni unutdingizmi?
            </h1>
            <p className="text-sm md:text-base text-muted-foreground/70 max-w-md leading-relaxed">
              Xavotir olmang! Ro'yxatdan o'tgan telefon raqamingizni kiriting va biz sizga tiklash kodini yuboramiz.
            </p>
          </div>

          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">
                Telefon raqami
              </label>
              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
                <Input 
                  type="tel" 
                  placeholder="+998 __ ___ __ __" 
                  className="h-14 border-white/10 bg-[#0d1a1a]/50 pl-12 text-white focus:border-primary/50 focus:ring-primary/10 transition-all rounded-lg"
                />
              </div>
            </div>

            <Button className="h-14 w-full bg-primary font-black text-black hover:bg-primary/90 shadow-[0_4px_20px_rgba(0,255,255,0.2)] transition-all active:scale-[0.98] rounded-lg text-sm uppercase tracking-[0.1em] flex items-center justify-center gap-2">
              KODNI YUBORISH <Play className="h-4 w-4 fill-current" />
            </Button>
          </form>

          <div className="flex justify-center pt-2">
            <Link 
              href="/login" 
              className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary hover:text-primary/80 transition-colors group"
            >
              <ArrowLeft className="h-3 w-3 group-hover:-translate-x-1 transition-transform" />
              Kirish sahifasiga qaytish
            </Link>
          </div>

          {/* Decorative Bars */}
          <div className="flex gap-4 pt-12 opacity-20">
            <div className="h-0.5 flex-1 bg-primary rounded-full" />
            <div className="h-0.5 flex-1 bg-white/20 rounded-full" />
            <div className="h-0.5 flex-1 bg-white/20 rounded-full" />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-10 text-center mt-auto">
        <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground/40">
          © 2025 KIVO MANAGEMENT SYSTEM. SECURE ACCESS POINT.
        </p>
      </footer>
    </div>
  );
}
