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
  AlertCircle,
  TriangleAlert
} from 'lucide-react';
import { KivoLogo } from '@/components/ui/logo';
import { cn } from '@/lib/utils';

type Step = 'phone' | 'otp';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isError, setIsError] = useState(true); // Default true to show the requested error state
  const [otp, setOtp] = useState(['4', '8', '2', '0', '9', '1']);

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleVerify = () => {
    // For demonstration, clicking this will toggle error state
    setIsError(true);
  };

  if (step === 'otp') {
    return (
      <div className="min-h-screen flex flex-col bg-[#051414] text-white selection:bg-primary/30 font-body relative overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between p-6 md:px-12 z-10 border-b border-white/5 bg-[#051414]/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center rounded-lg">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <span className="text-sm font-bold tracking-tight text-white/90">Tasdiqlash</span>
          </div>
          <Link href="/login" className="h-10 w-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
            <X className="h-5 w-5 text-primary" />
          </Link>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 z-10">
          <div className="w-full max-w-[580px] text-center space-y-8 animate-in fade-in zoom-in-95 duration-500">
            
            {/* Error Icon */}
            <div className="flex justify-center">
              <div className="h-12 w-12 rounded-full border-2 border-red-500/50 flex items-center justify-center bg-red-500/10">
                <AlertCircle className="h-6 w-6 text-red-500" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                Kodni kiriting
              </h1>
              <p className="text-muted-foreground/60 text-sm max-w-sm mx-auto leading-relaxed">
                Biz sizning raqamingizga tasdiqlash kodini yubordik. Iltimos, 6 xonali kodni kiriting.
              </p>
            </div>

            {/* OTP Input Slots */}
            <div className="flex justify-center gap-2 md:gap-3">
              {otp.map((val, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "w-12 h-16 md:w-14 md:h-20 flex items-center justify-center rounded-xl border-2 text-2xl font-bold bg-[#0a1f1f] transition-all",
                    isError ? "border-red-500/80 text-white" : "border-primary/30 text-primary"
                  )}
                >
                  {val}
                </div>
              ))}
            </div>

            {/* Error Message Box */}
            {isError && (
              <div className="mx-auto w-full max-w-[480px] p-4 rounded-xl border border-red-500/30 bg-red-500/5 flex items-start gap-3 text-left animate-in slide-in-from-top-2">
                <TriangleAlert className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                <p className="text-sm text-red-400 leading-tight">
                  Kod noto'g'ri yoki muddati o'tgan. Iltimos, qaytadan urinib ko'ring
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-8 flex flex-col items-center">
              <Button 
                onClick={handleVerify}
                className="h-14 w-full max-w-[480px] bg-primary font-black text-black hover:bg-primary/90 shadow-[0_10px_40px_rgba(0,255,255,0.2)] transition-all active:scale-[0.98] rounded-xl text-sm tracking-[0.1em] uppercase"
              >
                Tasdiqlash
              </Button>

              <div className="flex flex-col items-center gap-3">
                <span className="text-xs text-muted-foreground/40 font-medium">Kod kelmadimi?</span>
                <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-bold border-b border-primary/30 pb-0.5">
                  <RefreshCcw className="h-4 w-4" />
                  Kodni qayta yuborish
                </button>
              </div>
            </div>
          </div>
        </main>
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
