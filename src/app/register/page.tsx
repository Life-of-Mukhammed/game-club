'use client';

import { RegistrationForm } from '@/components/registration-form';
import { KivoLogo } from '@/components/ui/logo';
import { Gamepad2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#081414] text-white selection:bg-primary/30">
      {/* Header */}
      <header className="flex items-center justify-between p-6 md:px-12">
        <KivoLogo />
        <div className="flex items-center gap-4 text-[10px] md:text-xs font-bold tracking-widest text-muted-foreground/60 uppercase">
          <span>Gaming Management V2.0</span>
          <div className="h-8 w-8 flex items-center justify-center rounded-lg border border-primary/20 bg-primary/5">
            <Gamepad2 className="h-4 w-4 text-primary" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 pb-20">
        <div className="w-full max-w-[480px] space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="space-y-3 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">Ro'yxatdan o'tish</h1>
            <p className="text-sm md:text-base text-muted-foreground/70">
              Kivo Game Club a'zosiga aylaning va imtiyozlarga ega bo'ling
            </p>
          </div>

          <RegistrationForm />

          <div className="flex justify-center">
            <Link 
              href="/login" 
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground/60 hover:text-primary transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Kirish sahifasiga qaytish
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-8 text-center border-t border-white/5">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-muted-foreground/40">
          © 2024 Kivo Game Club. Barcha huquqlar himoyalangan.
        </p>
      </footer>
    </div>
  );
}
