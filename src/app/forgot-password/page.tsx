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
  RefreshCcw,
  TriangleAlert,
  CheckCircle2,
  Info,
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

  // To'g'ri kod (test uchun)
  const CORRECT_CODE = '123456';

  // Taymer mantiqi
  useEffect(() => {
    if (step === 'otp' && timer > 0 && !isVerified) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [step, timer, isVerified]);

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

  // Muvaffaqiyatli yakuniy sahifa (Tasdiqlash tugmasi bosilgandan keyin)
  if (step === 'success') {
    return (
      <div className="min-h-screen flex flex-col bg-[#050c0c] text-white items-center justify-center p-6 text-center gaming-gradient-bg">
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

  // OTP bosqichi (Rasmga 100% mos)
  if (step === 'otp') {
    return (
      <div className="min-h-screen flex flex-col bg-[#050c0c] text-white selection:bg-primary/30 font-body relative overflow-hidden gaming-gradient-bg">
        {/* Header */}
        <header className="flex items-center justify-between p-6 md:p-8 z-10">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center h-6 w-6 rounded-md bg-primary/5 border border-primary/40">
              <ShieldCheck className="h-4 w-4 text-primary" />
            </div>
            <span className="text-[10px] font-black tracking-widest text-white/90 uppercase">Tasdiqlash</span>
          </div>
          <button onClick={() => setStep('phone')} className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
            <X className="h-5 w-5 text-white/40" />
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 z-10">
          <div className="w-full max-w-[640px] text-center space-y-12 animate-in fade-in zoom-in-95 duration-500">
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight">
                {isVerified ? "Kod muvaffaqiyatli kiritildi" : "Tasdiqlash kodi"}
              </h1>
              <p className="text-primary text-xs font-bold tracking-widest uppercase max-w-[420px] mx-auto leading-relaxed">
                {isVerified 
                  ? "Shaxsingiz muvaffaqiyatli tasdiqlandi. Davom etishingiz mumkin." 
                  : `${phoneNumber || '3456765432'} raqamiga yuborilgan 6 xonali kodni kiriting`
                }
              </p>
            </div>

            {/* OTP Underline Inputs Container */}
            <div className={cn(
              "mx-auto flex justify-center gap-4 md:gap-6 p-10 rounded-[40px] border w-fit",
              isVerified ? "border-primary/20 bg-primary/5" : "border-transparent"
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
                      "w-10 h-16 md:w-16 md:h-20 flex items-center justify-center bg-transparent border-b-[3px] text-4xl font-black text-center focus:outline-none transition-all",
                      isError 
                        ? "border-[#ef4444] text-[#ef4444]" 
                        : isVerified
                          ? "border-primary text-primary"
                          : val 
                            ? "border-primary text-primary" 
                            : "border-white/10 text-white focus:border-primary/40"
                    )}
                  />
                </div>
              ))}
            </div>

            {/* Success Status Badge */}
            {isVerified && (
              <div className="mx-auto flex items-center justify-center gap-2 h-14 w-full max-w-[420px] rounded-2xl bg-primary/10 border border-primary/20 text-primary animate-in fade-in slide-in-from-top-2">
                <Check className="h-5 w-5" />
                <span className="text-xs font-black uppercase tracking-widest">Kod to'g'ri kiritildi</span>
              </div>
            )}

            {/* Error Message Box */}
            {isError && (
              <div className="mx-auto w-full max-w-[480px] p-6 rounded-3xl border border-[#ef4444]/20 bg-[#ef4444]/5 flex items-center gap-5 text-left animate-in slide-in-from-top-2">
                <div className="h-10 w-10 rounded-xl border border-[#ef4444]/30 flex items-center justify-center shrink-0 bg-[#ef4444]/10">
                   <TriangleAlert className="h-5 w-5 text-[#ef4444]" />
                </div>
                <div className="space-y-1">
                   <p className="text-sm text-[#ef4444] font-black leading-tight uppercase tracking-widest">
                     Kod noto'g'ri
                   </p>
                   <p className="text-[11px] text-[#ef4444]/50 font-medium leading-relaxed">
                     Kiritilgan kod xato yoki muddati o'tgan. Iltimos, qaytadan urinib ko'ring.
                   </p>
                </div>
              </div>
            )}

            {/* Timer Display - HATO BO'LGANDA YOKI TASDIQLANGANDA YASHIRILADI */}
            {!isError && !isVerified && (
              <div className="flex items-center justify-center gap-6 py-4 animate-in fade-in slide-in-from-bottom-2">
                <div className="flex flex-col items-center gap-3">
                   <div className="h-16 w-16 md:h-20 md:w-20 flex items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-3xl font-black text-primary">
                      {mins}
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">Daqiqa</span>
                </div>
                <span className="text-3xl font-black text-white/10 mt-[-2rem]">:</span>
                <div className="flex flex-col items-center gap-3">
                   <div className="h-16 w-16 md:h-20 md:w-20 flex items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-3xl font-black text-primary">
                      {secs}
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">Soniya</span>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-10 flex flex-col items-center pt-8">
              <Button 
                onClick={() => isVerified ? setStep('success') : handleVerify()}
                className={cn(
                  "h-20 w-full max-w-[420px] font-black text-black transition-all active:scale-[0.98] rounded-3xl text-sm tracking-[0.3em] uppercase",
                  isVerified 
                    ? "bg-primary shadow-[0_0_60px_rgba(0,255,255,0.6)] hover:bg-primary/90" 
                    : "bg-primary/40 hover:bg-primary/50 text-black/60 shadow-none"
                )}
              >
                TASDIQLASH
              </Button>

              <div className="flex flex-col items-center gap-6">
                {!isVerified && (
                  <button className="h-10 px-6 rounded-full bg-[#1c0808] border border-[#ef4444]/30 flex items-center gap-2 text-[#ef4444] text-[10px] font-black uppercase tracking-widest hover:bg-[#2a0c0c] transition-colors">
                     <Info className="h-3.5 w-3.5" />
                     Kod kelmadimi?
                  </button>
                )}
                
                <p className="text-[10px] text-muted-foreground/30 font-medium max-w-[320px] leading-relaxed">
                  Agar kod kelmagan bo'lsa, <button className="text-primary hover:underline" onClick={() => {
                    setTimer(119);
                    setIsError(false);
                    setIsVerified(false);
                    setOtp(['', '', '', '', '', '']);
                  }}>qayta yuborish</button>
                </p>
              </div>
            </div>

            {/* Bottom Branding */}
            <div className="flex items-center justify-center gap-2 pt-20 opacity-20">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="text-[10px] font-black tracking-[0.4em] uppercase">SECURE ACCESS</span>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Dastlabki telefon raqami kiritish bosqichi
  return (
    <div className="min-h-screen flex flex-col bg-[#081414] text-white selection:bg-primary/30 font-body gaming-gradient-bg">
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
          
          <div className="flex justify-start">
             <div className="relative h-14 w-14 flex items-center justify-center rounded-xl border border-primary/30 bg-primary/5 shadow-[0_0_15px_rgba(0,255,255,0.15)]">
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
                <input 
                  type="tel" 
                  placeholder="+998 __ ___ __ __" 
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="h-14 w-full border border-white/10 bg-[#0d1a1a]/50 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/10 transition-all rounded-lg"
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
        </div>
      </main>

      <footer className="p-10 text-center mt-auto">
        <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground/40">
          © 2025 KIVO MANAGEMENT SYSTEM. SECURE ACCESS POINT.
        </p>
      </footer>
    </div>
  );
}
