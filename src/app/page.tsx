
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Monitor, 
  Package, 
  CreditCard, 
  Users, 
  BarChart3, 
  Settings, 
  Search, 
  Bell, 
  HelpCircle,
  LayoutDashboard,
  Plus,
  LogOut,
  Wifi,
  Gamepad2,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Kompyuterlar');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    // Tizimga kirganlikni tekshirish
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      router.push('/login');
    } else {
      setIsCheckingAuth(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    router.push('/login');
  };

  const menuItems = [
    { name: 'Asosiy', icon: LayoutDashboard },
    { name: 'Kompyuterlar', icon: Monitor },
    { name: 'Ombor va Bar', icon: Package },
    { name: 'Tariflar', icon: CreditCard },
    { name: 'Xodimlar', icon: Users },
    { name: 'Analitika', icon: BarChart3 },
  ];

  if (isCheckingAuth) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#051111]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 text-primary animate-spin" />
          <span className="text-primary font-black uppercase tracking-[0.2em] text-xs">Yuklanmoqda...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#051111] text-[#a0a0a0] overflow-hidden font-body selection:bg-primary/30">
      {/* Sidebar */}
      <aside className="w-[280px] bg-[#081414] border-r border-white/5 flex flex-col p-6 z-20">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary/10 border border-primary/20 shadow-[0_0_15px_rgba(0,255,255,0.15)]">
            <Gamepad2 className="h-6 w-6 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-[15px] text-white tracking-tight leading-none mb-1">Kivo Game Club</span>
            <span className="text-[10px] text-primary font-bold uppercase tracking-[0.1em] opacity-70">Futuristic Dashboard</span>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden",
                activeTab === item.name 
                  ? "bg-primary/10 text-primary" 
                  : "text-[#667070] hover:text-primary hover:bg-primary/5"
              )}
            >
              {activeTab === item.name && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
              )}
              <item.icon className={cn("h-5 w-5", activeTab === item.name ? "text-primary" : "group-hover:text-primary")} />
              <span className="text-sm font-bold">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4">
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[#667070] hover:text-primary hover:bg-primary/5 transition-all">
            <Settings className="h-5 w-5" />
            <span className="text-sm font-bold">Sozlamalar</span>
          </button>

          <div className="p-3 bg-[#0a1f1f] border border-white/5 rounded-2xl flex items-center justify-between group transition-all hover:border-primary/20">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border border-primary/20 shadow-[0_0_10px_rgba(0,255,255,0.1)]">
                <AvatarImage src="https://picsum.photos/seed/kivo/100/100" />
                <AvatarFallback className="bg-primary/10 text-primary">AK</AvatarFallback>
              </Avatar>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-black text-white truncate">Admin Kivo</span>
                <span className="text-[10px] text-[#667070] truncate">Super Admin</span>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 text-[#667070] hover:text-primary transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative">
        {/* Topbar */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 bg-[#051111]/80 backdrop-blur-xl z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black text-white uppercase tracking-tight">{activeTab}</h1>
            <div className="h-4 w-px bg-white/10" />
            <span className="text-[11px] font-bold text-[#667070] uppercase tracking-widest">0 dona faol</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#667070] transition-colors group-focus-within:text-primary" />
              <Input 
                placeholder="Qidirish..." 
                className="w-[280px] h-11 pl-11 bg-[#0a1f1f]/50 border-white/5 focus:border-primary/40 focus:ring-1 focus:ring-primary/10 rounded-xl text-sm text-white placeholder:text-[#667070]"
              />
            </div>
            <div className="flex items-center gap-2">
              <button className="h-10 w-10 flex items-center justify-center rounded-xl hover:bg-primary/10 transition-all text-[#667070] hover:text-primary">
                <Bell className="h-5 w-5" />
              </button>
              <button className="h-10 w-10 flex items-center justify-center rounded-xl hover:bg-primary/10 transition-all text-[#667070] hover:text-primary">
                <HelpCircle className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-auto p-10 flex flex-col items-center justify-center">
          {activeTab === 'Kompyuterlar' ? (
            <div className="flex flex-col items-center justify-center text-center space-y-12 max-w-xl animate-in fade-in zoom-in-95 duration-700">
              {/* Central Icon Block */}
              <div className="relative group">
                <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full scale-150 animate-pulse" />
                <div className="relative h-48 w-56 rounded-[40px] bg-[#0a1f1f] border border-primary/20 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(0,255,255,0.05)]">
                  <Monitor className="h-20 w-20 text-primary opacity-60 mb-6" />
                  {/* Progress bar simulation */}
                  <div className="w-12 h-1.5 bg-primary/20 rounded-full overflow-hidden">
                    <div className="h-full w-1/2 bg-primary shadow-[0_0_10px_rgba(0,255,255,1)]" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-black text-white uppercase tracking-tight">Kompyuterlar hali qo'shilmagan</h2>
                <p className="text-sm text-[#667070] leading-relaxed font-medium max-w-md mx-auto">
                  Tizimda boshqariladigan kompyuterlar mavjud emas. Club ishini boshlash uchun birinchi kompyuterni ro'yxatdan o'tkazing.
                </p>
              </div>

              <div className="flex flex-col gap-4 w-full max-w-sm">
                <Button className="h-16 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-2xl shadow-[0_0_40px_rgba(0,255,255,0.3)] hover:bg-primary/90 transition-all active:scale-[0.98] flex items-center justify-center gap-3">
                  <Plus className="h-5 w-5" strokeWidth={3} /> Yangi PC qo'shish
                </Button>
                <Button variant="ghost" className="h-14 border border-primary/10 bg-primary/5 text-primary font-black uppercase tracking-[0.15em] rounded-2xl hover:bg-primary/10 transition-all">
                  Qo'llanmani ko'rish
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <h2 className="text-2xl font-black text-white">{activeTab} bo'limi ustida ish olib borilmoqda</h2>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="h-16 border-t border-white/5 flex items-center justify-between px-8 text-[11px] font-bold text-[#444f4f] bg-[#051111]/50 backdrop-blur-md">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#10b981] shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <span>Server holati: Online</span>
            </div>
            <div className="flex items-center gap-2">
              <Wifi className="h-3.5 w-3.5" />
              <span>Lokal tarmoq: Barqaror</span>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <span className="uppercase tracking-widest">Versiya 2.4.0-futur</span>
            <span className="text-primary/40 uppercase tracking-widest">© 2024 Kivo Game Club</span>
          </div>
        </footer>

        {/* Floating Action Button */}
        <button className="absolute bottom-24 right-10 h-16 w-16 bg-primary text-black flex items-center justify-center rounded-3xl shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:scale-110 active:scale-95 transition-all z-30 group">
          <Plus className="h-8 w-8 group-hover:rotate-90 transition-transform duration-300" strokeWidth={3} />
        </button>
      </main>
    </div>
  );
}
