'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Phone, 
  ArrowLeft, 
  HelpCircle,
  RotateCcw,
  Lock,
  Play,
  X,
  ShieldCheck,
  TriangleAlert,
  CheckCircle2,
  Check
} from 'lucide-react';
import { KivoLogo } from '@/components/ui/logo';
import { cn } from '@/lib/utils';

type Step = 'phone' | 'otp' | 'success';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isError, setIsError] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(119); // 01:59
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const CORRECT_CODE = '123456';

  useEffect(() => {
    if (step === 'otp' && timer > 0 && !isVerified && !isError) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [step, timer, isVerified, isError]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return {
      mins: mins.toString().padStart(2, '0'),
      secs: secs.toString().padStart(2, '0')
    };
  };

  const { mins, secs } = formatTime(timer);

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
    setTimer(119);
    setIsError(false);
    setIsVerified(false);
    setOtp(['', '', '', '', '', '']);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (isVerified) return;
    const val = value.slice(-1);
    if (!/^\d*$/.test(val)) return;

    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    
    setIsError(false);

    if (val && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isVerified) return;
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const enteredCode = otp.join('');
    if (enteredCode.length === 6) {
      if (enteredCode === CORRECT_CODE) {
        setIsError(false);
        setIsVerified(true);
      } else {
        setIsError(true);
        setIsVerified(false);
      }
    }
  };

  useEffect(() => {
    const enteredCode = otp.join('');
    if (enteredCode.length === 6) {
      handleVerify();
    }
  }, [otp]);

  if (step === 'success') {
    return (
      <div className="min-h-screen flex flex-col bg-[#050c0c] text-white items-center justify-center p-6 text-center gaming-gradient-bg font-body">
        <div className="space-y-8 animate-in fade-in zoom-in duration-500 max-w-sm">
          <div className="mx-auto h-24 w-24 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-[0_0_50px_rgba(0,255,255,0.15)]">
            <CheckCircle2 className="h-12 w-12 text-primary" />
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-black tracking-tight uppercase tracking-wider">Muvaffaqiyatli!</h1>
            <p className="text-muted-foreground/60 text-sm leading-relaxed">
              Hisobingiz tasdiqlandi. Endi yangi parolni o'rnatish bosqichiga o'tishingiz mumkin.
            </p>
          </div>
          <Button asChild className="h-16 w-full bg-primary text-black font-black rounded-2xl uppercase tracking-[0.2em] hover:bg-primary/90 shadow-[0_10px_30px_rgba(0,255,255,0.2)]">
            <Link href="/login">DAVOM ETISH</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (step === 'otp') {
    return (
      <div className="min-h-screen flex flex-col bg-[#050c0c] text-white selection:bg-primary/30 font-body relative overflow-hidden gaming-gradient-bg">
        {/* Header */}
        <header className="flex items-center justify-between p-6 md:p-10 z-10 border-b border-white/5">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <span className="text-[10px] font-black tracking-[0.3em] text-white/90 uppercase">Tasdiqlash</span>
          </div>
          <button onClick={() => setStep('phone')} className="h-11 w-11 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
            <X className="h-5 w-5 text-white/40" />
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 z-10">
          <div className="w-full max-w-[720px] text-center space-y-12 animate-in fade-in zoom-in-95 duration-500">
            
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight uppercase">
                {isVerified ? "Kod muvaffaqiyatli" : isError ? "Kod noto'g'ri" : "Tasdiqlash kodi"}
              </h1>
              <p className="text-primary text-[10px] md:text-xs font-black tracking-[0.25em] uppercase max-w-[520px] mx-auto leading-relaxed">
                {isVerified 
                  ? "Shaxsingiz muvaffaqiyatli tasdiqlandi. Davom etishingiz mumkin." 
                  : isError
                    ? "Kiritilgan kod xato yoki muddati o'tgan. Qaytadan urinib ko'ring."
                    : `${phoneNumber || '+998 90 123 45 67'} raqamiga yuborilgan 6 xonali kodni kiriting`
                }
              </p>
            </div>

            {/* OTP Underline Inputs Container */}
            <div className={cn(
              "mx-auto flex justify-center gap-4 md:gap-8 p-10 rounded-3xl border w-fit transition-all duration-300",
              isVerified ? "border-primary/20 bg-primary/5 shadow-[0_0_40px_rgba(0,255,255,0.05)]" : "border-white/5"
            )}>
              {otp.map((val, i) => (
                <div key={i} className="relative">
                  <input
                    ref={(el) => { inputRefs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={val}
                    readOnly={isVerified}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    className={cn(
                      "w-12 h-20 md:w-16 md:h-24 flex items-center justify-center bg-transparent border-b-[4px] text-4xl md:text-5xl font-black text-center focus:outline-none transition-all duration-200",
                      isError 
                        ? "border-[#ef4444] text-[#ef4444] drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]" 
                        : isVerified
                          ? "border-primary text-primary drop-shadow-[0_0_12px_rgba(0,255,255,0.6)]"
                          : val 
                            ? "border-primary text-primary drop-shadow-[0_0_8px_rgba(0,255,255,0.4)]" 
                            : "border-white/20 text-white focus:border-primary/80"
                    )}
                  />
                </div>
              ))}
            </div>

            {/* Status Badge */}
            {isVerified && (
              <div className="mx-auto flex items-center justify-center gap-4 h-16 w-full max-w-[480px] rounded-2xl bg-primary/10 border border-primary/20 text-primary animate-in fade-in slide-in-from-top-4 duration-500">
                <Check className="h-6 w-6" />
                <span className="text-xs font-black uppercase tracking-[0.3em]">Kod to'g'ri kiritildi</span>
              </div>
            )}

            {/* Error Message Box */}
            {isError && (
              <div className="mx-auto w-full max-w-[540px] p-8 rounded-3xl border border-[#ef4444]/20 bg-[#ef4444]/5 flex items-center gap-6 text-left animate-in slide-in-from-top-4 duration-500">
                <div className="h-14 w-14 rounded-2xl border border-[#ef4444]/30 flex items-center justify-center shrink-0 bg-[#ef4444]/10">
                   <TriangleAlert className="h-7 w-7 text-[#ef4444]" />
                </div>
                <div className="space-y-1.5">
                   <p className="text-sm text-[#ef4444] font-black leading-tight uppercase tracking-[0.2em]">
                     Xatolik yuz berdi
                   </p>
                   <p className="text-[11px] text-[#ef4444]/50 font-semibold leading-relaxed uppercase tracking-wider">
                     Kiritilgan kod xato. Iltimos, raqamlarni tekshirib qaytadan kiriting.
                   </p>
                </div>
              </div>
            )}

            {/* Timer Display */}
            {!isError && !isVerified && (
              <div className="flex items-center justify-center gap-8 py-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex flex-col items-center gap-4">
                   <div className="h-20 w-20 md:h-24 md:w-24 flex items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-4xl font-black text-primary shadow-[0_0_20px_rgba(0,255,255,0.1)]">
                      {mins}
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/30">Daqiqa</span>
                </div>
                <span className="text-4xl font-black text-white/5 mt-[-2.5rem]">:</span>
                <div className="flex flex-col items-center gap-4">
                   <div className="h-20 w-20 md:h-24 md:w-24 flex items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-4xl font-black text-primary shadow-[0_0_20px_rgba(0,255,255,0.1)]">
                      {secs}
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/30">Soniya</span>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-10 flex flex-col items-center pt-10">
              <Button 
                onClick={() => isVerified ? setStep('success') : handleVerify()}
                className={cn(
                  "h-20 w-full max-w-[480px] font-black text-black transition-all active:scale-[0.98] rounded-2xl text-lg tracking-[0.4em] uppercase",
                  isVerified 
                    ? "bg-primary shadow-[0_0_60px_rgba(0,255,255,0.8)] hover:bg-primary/90" 
                    : "bg-primary/30 hover:bg-primary/40 text-black/40 shadow-none"
                )}
              >
                TASDIQLASH
              </Button>

              <p className="text-[10px] text-muted-foreground/30 font-bold uppercase tracking-[0.3em]">
                Agar kod kelmagan bo'lsa, <button className="text-primary hover:underline font-black" onClick={() => {
                  setTimer(119);
                  setIsError(false);
                  setIsVerified(false);
                  setOtp(['', '', '', '', '', '']);
                }}>qayta yuborish</button>
              </p>
            </div>

            {/* Bottom Branding */}
            <div className="flex items-center justify-center gap-4 pt-32 opacity-20">
              <div className="h-px w-12 bg-primary/40" />
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <span className="text-[11px] font-black tracking-[0.6em] uppercase text-primary">SECURE ACCESS</span>
              </div>
              <div className="h-px w-12 bg-primary/40" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#081414] text-white selection:bg-primary/30 font-body gaming-gradient-bg">
      <header className="flex items-center justify-between p-8 md:px-12">
        <KivoLogo />
        <button className="h-12 w-12 flex items-center justify-center rounded-xl border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors">
          <HelpCircle className="h-6 w-6 text-primary" />
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-[600px] space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
          
          <div className="flex justify-start">
             <div className="relative h-16 w-16 flex items-center justify-center rounded-2xl border border-primary/30 bg-primary/5 shadow-[0_0_20px_rgba(0,255,255,0.15)]">
                <RotateCcw className="h-8 w-8 text-primary" />
                <div className="absolute bottom-4 right-4 bg-[#081414] rounded-full p-1">
                  <Lock className="h-4 w-4 text-primary" />
                </div>
             </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight uppercase">
              Parolni tiklash
            </h1>
            <p className="text-sm md:text-base text-muted-foreground/60 max-w-lg leading-relaxed font-medium">
              Xavotir olmang! Ro'yxatdan o'tgan telefon raqamingizni kiriting va biz sizga tiklash kodini yuboramiz.
            </p>
          </div>

          <form className="space-y-10" onSubmit={handleSendCode}>
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50">
                Telefon raqami
              </label>
              <div className="relative group">
                <Phone className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground/30 group-focus-within:text-primary transition-colors" />
                <input 
                  type="tel" 
                  placeholder="+998 __ ___ __ __" 
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="h-16 w-full border border-white/5 bg-[#0d1a1a]/50 pl-14 pr-6 text-white text-lg font-bold focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/5 transition-all rounded-xl"
                  required
                />
              </div>
            </div>

            <Button type="submit" className="h-16 w-full bg-primary font-black text-black hover:bg-primary/90 shadow-[0_8px_30px_rgba(0,255,255,0.3)] transition-all active:scale-[0.98] rounded-xl text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3">
              KODNI YUBORISH <Play className="h-5 w-5 fill-current" />
            </Button>
          </form>

          <div className="flex justify-center pt-4">
            <Link 
              href="/login" 
              className="flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.2em] text-primary hover:text-primary/80 transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Kirish sahifasiga qaytish
            </Link>
          </div>
        </div>
      </main>

      <footer className="p-12 text-center mt-auto opacity-30">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">
          © 2025 KIVO MANAGEMENT SYSTEM. SECURE ACCESS POINT.
        </p>
      </footer>
    </div>
  );
}
