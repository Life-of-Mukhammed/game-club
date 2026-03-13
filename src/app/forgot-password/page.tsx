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
  Check,
  RefreshCw,
  Info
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
            <h1 className="text-3xl font-black tracking-tight uppercase">Muvaffaqiyatli!</h1>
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
        <header className="flex items-center justify-between p-6 md:p-8 z-10">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 flex items-center justify-center rounded-lg border border-primary/20 bg-primary/5">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <span className="text-sm font-bold tracking-tight text-white/90">Parolni tiklash</span>
          </div>
          <button onClick={() => setStep('phone')} className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-colors">
            <X className="h-5 w-5 text-primary" />
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center px-6 -mt-20">
          <div className="w-full max-w-[800px] text-center space-y-12 animate-in fade-in zoom-in-95 duration-500">
            
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
                Tasdiqlash kodi
              </h1>
              <p className="text-primary/80 text-xs md:text-sm font-medium">
                {phoneNumber || '+998 -- --- -- --'} raqamiga yuborilgan 6 xonali kodni kiriting
              </p>
            </div>

            {/* OTP Underline Inputs */}
            <div className="mx-auto flex justify-center gap-3 md:gap-5">
              {otp.map((val, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={val}
                  readOnly={isVerified}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className={cn(
                    "w-10 h-16 md:w-14 md:h-20 bg-transparent border-b-2 text-3xl font-bold text-center focus:outline-none transition-all duration-200",
                    isError 
                      ? "border-destructive text-destructive" 
                      : isVerified
                        ? "border-primary text-primary"
                        : val 
                          ? "border-primary text-primary" 
                          : "border-white/20 text-white focus:border-primary"
                  )}
                />
              ))}
            </div>

            {/* Timer Blocks */}
            {!isError && !isVerified && (
              <div className="flex items-center justify-center gap-4">
                <div className="space-y-2">
                  <div className="h-14 w-14 md:h-16 md:w-16 flex items-center justify-center rounded-xl bg-[#0a1818] border border-primary/20 text-2xl font-bold text-primary">
                    {mins}
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">Daqiqa</p>
                </div>
                <span className="text-2xl font-bold text-primary mb-6">:</span>
                <div className="space-y-2">
                  <div className="h-14 w-14 md:h-16 md:w-16 flex items-center justify-center rounded-xl bg-[#0a1818] border border-primary/20 text-2xl font-bold text-primary">
                    {secs}
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">Soniya</p>
                </div>
              </div>
            )}

            {/* Error Message */}
            {isError && (
              <div className="mx-auto w-fit px-6 py-3 rounded-full border border-destructive/20 bg-destructive/5 flex items-center gap-3 animate-in slide-in-from-top-4">
                <TriangleAlert className="h-4 w-4 text-destructive" />
                <span className="text-xs font-bold text-destructive uppercase tracking-wider">Kod kelmadimi?</span>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-8 flex flex-col items-center">
              <Button 
                onClick={() => isVerified ? setStep('success') : handleVerify()}
                className={cn(
                  "h-16 w-full max-w-[440px] font-bold text-black rounded-2xl text-base tracking-wider uppercase transition-all",
                  isVerified || (!isError && otp.join('').length === 6)
                    ? "bg-primary shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:bg-primary/90" 
                    : "bg-primary/80 hover:bg-primary text-black shadow-none"
                )}
              >
                Tasdiqlash
              </Button>

              <div className="space-y-4">
                <button className="flex items-center gap-2 text-primary/60 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest mx-auto">
                  <RefreshCw className="h-4 w-4" />
                  Kodni qayta yuborish
                </button>
                <p className="text-[10px] text-muted-foreground/30 font-medium max-w-xs mx-auto leading-relaxed">
                  Agar 2 daqiqa ichida kod kelmasa, "Kodni qayta yuborish" tugmasi faollashadi.
                </p>
              </div>
            </div>
          </div>
        </main>
        
        {/* Bottom Line */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent blur-sm" />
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
