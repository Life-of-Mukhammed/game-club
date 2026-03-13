'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Phone, 
  ArrowLeft, 
  HelpCircle,
  RotateCcw,
  Lock,
  Play,
  X,
  ShieldCheck,
  RefreshCcw,
  AlertCircle
} from 'lucide-react';
import { KivoLogo } from '@/components/ui/logo';
import { cn } from '@/lib/utils';

type Step = 'phone' | 'otp';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [timeLeft, setTimeLeft] = useState(119); // 01:59 = 119 seconds

  useEffect(() => {
    if (step === 'otp' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [step, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return {
      mins: mins.toString().padStart(2, '0'),
      secs: secs.toString().padStart(2, '0')
    };
  };

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const time = formatTime(timeLeft);

  if (step === 'otp') {
    return (
      <div className="min-h-screen flex flex-col bg-[#041a1a] text-white selection:bg-primary/30 font-body relative overflow-hidden">
        {/* Background Decorative Circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        {/* Header */}
        <header className="flex items-center justify-between p-6 md:px-12 z-10">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 flex items-center justify-center rounded-lg border border-primary/40 bg-primary/10">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <span className="text-sm font-bold uppercase tracking-widest text-white/90">Parolni tiklash</span>
          </div>
          <Link href="/login" className="h-10 w-10 flex items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
            <X className="h-5 w-5 text-primary" />
          </Link>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 z-10">
          <div className="w-full max-w-[640px] text-center space-y-12 animate-in fade-in zoom-in-95 duration-500">
            
            <div className="space-y-4">
              <h1 className="text-5xl font-serif font-medium tracking-tight text-white">
                Tasdiqlash kodi
              </h1>
              <p className="text-primary/70 text-sm font-medium tracking-wide">
                {phoneNumber || "+998 -- --- -- --"} raqamiga yuborilgan 6 xonali kodni kiriting
              </p>
            </div>

            {/* OTP Input Slots */}
            <div className="flex justify-center gap-3 md:gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="w-12 h-0.5 bg-primary/40 rounded-full mt-12" />
              ))}
              {/* Note: This is a visual representation of the slots in the image */}
            </div>

            {/* Timer Section */}
            <div className="flex flex-col items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 flex items-center justify-center rounded-xl border border-primary/20 bg-[#062626] text-primary text-2xl font-black shadow-[0_0_20px_rgba(0,255,255,0.1)]">
                    {time.mins}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/40">Daqiqa</span>
                </div>
                <div className="text-primary font-black text-2xl mb-6">:</div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 flex items-center justify-center rounded-xl border border-primary/20 bg-[#062626] text-primary text-2xl font-black shadow-[0_0_20px_rgba(0,255,255,0.1)]">
                    {time.secs}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/40">Soniya</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-8 flex flex-col items-center">
              <Button className="h-16 w-full max-w-[480px] bg-primary font-black text-black hover:bg-primary/90 shadow-[0_10px_40px_rgba(0,255,255,0.3)] transition-all active:scale-[0.98] rounded-xl text-lg tracking-wide">
                Tasdiqlash
              </Button>

              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-2 px-6 py-3 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-red-500/20 transition-all">
                  <AlertCircle className="h-4 w-4" />
                  Kod kelmadimi?
                </div>

                <button className="flex items-center gap-2 text-primary/60 hover:text-primary transition-colors text-sm font-bold">
                  <RefreshCcw className="h-4 w-4" />
                  Kodni qayta yuborish
                </button>
              </div>

              <p className="text-[10px] text-white/20 max-w-[400px] leading-relaxed uppercase tracking-widest font-medium">
                Agar 2 daqiqa ichida kod kelmasa, "Kodni qayta yuborish" tugmasi faollashadi.
              </p>
            </div>
          </div>
        </main>

        <div className="h-1 w-40 bg-primary/40 mx-auto rounded-full mb-8" />
      </div>
    );
  }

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

          <form className="space-y-8" onSubmit={handleSendCode}>
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">
                Telefon raqami
              </label>
              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
                <Input 
                  type="tel" 
                  placeholder="+998 __ ___ __ __" 
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="h-14 border-white/10 bg-[#0d1a1a]/50 pl-12 text-white focus:border-primary/50 focus:ring-primary/10 transition-all rounded-lg"
                  required
                />
              </div>
            </div>

            <Button type="submit" className="h-14 w-full bg-primary font-black text-black hover:bg-primary/90 shadow-[0_4px_20px_rgba(0,255,255,0.2)] transition-all active:scale-[0.98] rounded-lg text-sm uppercase tracking-[0.1em] flex items-center justify-center gap-2">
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
