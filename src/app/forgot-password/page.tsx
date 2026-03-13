'use client';

import React, { useState, useRef, useEffect } from 'react';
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
  TriangleAlert
} from 'lucide-react';
import { KivoLogo } from '@/components/ui/logo';
import { cn } from '@/lib/utils';

type Step = 'phone' | 'otp';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isError, setIsError] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // To'g'ri kod (test uchun)
  const CORRECT_CODE = '123456';

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return; // Faqat 1ta belgi
    if (!/^\d*$/.test(value)) return; // Faqat raqamlar

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setIsError(false);

    // Keyingi inputga o'tish
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const enteredCode = otp.join('');
    if (enteredCode.length < 6 || enteredCode !== CORRECT_CODE) {
      setIsError(true);
    } else {
      setIsError(false);
      alert('Muvaffaqiyatli! Parolni yangilash sahifasiga o’ting.');
    }
  };

  if (step === 'otp') {
    return (
      <div className="min-h-screen flex flex-col bg-[#050c0c] text-white selection:bg-primary/30 font-body relative overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between p-6 md:px-12 z-10 border-b border-white/5 bg-[#050c0c]/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center rounded-lg">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <span className="text-sm font-bold tracking-tight text-white/90">Tasdiqlash</span>
          </div>
          <Link href="/login" className="h-10 w-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
            <X className="h-5 w-5 text-white/40" />
          </Link>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 z-10">
          <div className="w-full max-w-[580px] text-center space-y-10 animate-in fade-in zoom-in-95 duration-500">
            
            <div className="space-y-4">
              <p className="text-muted-foreground/40 text-xs tracking-wider">
                Iltimos, 6 xonali kodni kiriting.
              </p>
            </div>

            {/* OTP Input Slots */}
            <div className="flex justify-center gap-2 md:gap-3">
              {otp.map((val, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={val}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className={cn(
                    "w-12 h-20 md:w-16 md:h-24 flex items-center justify-center rounded-2xl border-2 text-3xl font-bold bg-[#0a1f1f] text-center focus:outline-none transition-all",
                    isError 
                      ? "border-[#ef4444] text-white" 
                      : val 
                        ? "border-primary text-primary" 
                        : "border-primary/10 text-white focus:border-primary/40"
                  )}
                />
              ))}
            </div>

            {/* Error Message Box */}
            {isError && (
              <div className="mx-auto w-full max-w-[520px] p-4 rounded-2xl border border-[#ef4444]/20 bg-[#ef4444]/5 flex items-center gap-4 text-left animate-in slide-in-from-top-2">
                <div className="h-6 w-6 rounded-full border border-[#ef4444]/30 flex items-center justify-center shrink-0">
                   <TriangleAlert className="h-3 w-3 text-[#ef4444]" />
                </div>
                <p className="text-[13px] text-[#ef4444] font-medium leading-tight">
                  Kod noto'g'ri yoki muddati o'tgan. Iltimos, qaytadan urinib ko'ring
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-8 flex flex-col items-center pt-4">
              <Button 
                onClick={handleVerify}
                className="h-16 w-full max-w-[520px] bg-primary font-black text-black hover:bg-primary/90 shadow-[0_10px_40px_rgba(0,255,255,0.2)] transition-all active:scale-[0.98] rounded-2xl text-sm tracking-[0.2em] uppercase"
              >
                Tasdiqlash
              </Button>

              <div className="flex flex-col items-center gap-3">
                <span className="text-[10px] text-muted-foreground/40 font-bold uppercase tracking-widest">Kod kelmadimi?</span>
                <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-xs font-bold border-b border-primary/30 pb-0.5 tracking-wide">
                  <RefreshCcw className="h-3.5 w-3.5" />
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
