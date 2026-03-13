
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
  LogOut,
  Gamepad2,
  Loader2,
  TrendingUp,
  Database,
  Minus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Asosiy');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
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
          <Loader2 className="h-12 w-12 text-[#00f0ff] animate-spin" />
          <span className="text-[#00f0ff] font-bold uppercase tracking-[0.2em] text-[10px]">Yuklanmoqda...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#051111] text-white overflow-hidden font-body">
      {/* Sidebar */}
      <aside className="w-[260px] bg-[#081414] border-r border-white/5 flex flex-col p-5 z-20">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-[#00f0ff]/10 border border-[#00f0ff]/20">
            <Gamepad2 className="h-5 w-5 text-[#00f0ff]" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-[14px] text-white leading-tight uppercase tracking-tight">Kivo Game Club</span>
            <span className="text-[9px] text-[#00f0ff]/70 font-bold uppercase tracking-widest">Management</span>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={cn(
                "w-full flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 group",
                activeTab === item.name 
                  ? "bg-[#00f0ff] text-black shadow-[0_0_20px_rgba(0,240,255,0.3)]" 
                  : "text-[#667070] hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn("h-5 w-5", activeTab === item.name ? "text-black" : "text-[#667070] group-hover:text-white")} />
              <span className="text-sm font-bold">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4">
          <button className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-[#667070] hover:text-white hover:bg-white/5 transition-all">
            <Settings className="h-5 w-5" />
            <span className="text-sm font-bold">Sozlamalar</span>
          </button>

          <div className="p-3 bg-[#0a1a1a] border border-white/5 rounded-2xl flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9 border border-white/10">
                <AvatarImage src="https://picsum.photos/seed/admin/100/100" />
                <AvatarFallback className="bg-[#00f0ff]/10 text-[#00f0ff]">AD</AvatarFallback>
              </Avatar>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-black text-white truncate">Administrator</span>
                <span className="text-[10px] text-[#444f4f] truncate">admin@kivo.uz</span>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="p-1.5 text-[#444f4f] hover:text-[#00f0ff] transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative">
        {/* Topbar */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#051111]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <h1 className="text-[14px] font-black text-white uppercase tracking-tight">Boshqaruv paneli</h1>
            <span className="px-2 py-0.5 rounded bg-[#00f0ff]/10 border border-[#00f0ff]/20 text-[9px] font-black text-[#00f0ff] uppercase tracking-widest">
              Live Status
            </span>
          </div>

          <div className="flex items-center gap-5">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#444f4f]" />
              <Input 
                placeholder="Qidiruv..." 
                className="w-[240px] h-9 pl-9 bg-[#0a1a1a]/50 border-white/5 text-xs text-white placeholder:text-[#444f4f] rounded-lg"
              />
            </div>
            <div className="flex items-center gap-2">
              <button className="h-9 w-9 flex items-center justify-center rounded-lg hover:bg-white/5 text-[#667070]">
                <Bell className="h-4 w-4" />
              </button>
              <button className="h-9 w-9 flex items-center justify-center rounded-lg hover:bg-white/5 text-[#667070]">
                <HelpCircle className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-8 space-y-10">
          {activeTab === 'Asosiy' && (
            <div className="animate-in fade-in duration-500 space-y-8">
              <div className="space-y-1.5">
                <h2 className="text-3xl font-black text-white uppercase tracking-tight">Xush kelibsiz!</h2>
                <p className="text-sm text-[#667070] font-medium">Bugungi holat bilan tanishing va tizimni boshqaring.</p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Faol kompyuterlar', value: '0', change: '~ 0% o\'sish', icon: Monitor },
                  { label: 'Bugungi tushum', value: '0 so\'m', change: '→ Barqaror', icon: Database },
                  { label: 'Yangi mijozlar', value: '0', change: '~ 0% o\'sish', icon: Users },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#0a1a1a] border border-white/5 p-6 rounded-2xl relative overflow-hidden group hover:border-[#00f0ff]/20 transition-all">
                    <div className="flex justify-between items-start mb-6">
                      <div className="space-y-1">
                        <p className="text-[11px] font-bold text-[#667070] uppercase tracking-wider">{card.label}</p>
                        <h3 className="text-4xl font-black text-white">{card.value}</h3>
                      </div>
                      <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-[#00f0ff]/5 border border-[#00f0ff]/10 group-hover:bg-[#00f0ff]/10 transition-colors">
                        <card.icon className="h-5 w-5 text-[#00f0ff]" />
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#444f4f] uppercase tracking-widest">
                      {card.change}
                    </div>
                  </div>
                ))}
              </div>

              {/* Main Empty State Block */}
              <div className="border border-dashed border-white/10 rounded-[32px] h-[400px] flex flex-col items-center justify-center text-center p-10 bg-gradient-to-b from-transparent to-[#0a1a1a]/20">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-[#00f0ff]/20 blur-[60px] rounded-full scale-150" />
                  <div className="relative h-28 w-28 rounded-3xl bg-[#081414] border border-white/5 flex items-center justify-center shadow-2xl">
                    <div className="relative">
                      <Database className="h-12 w-12 text-[#00f0ff]" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 h-[2px] w-14 bg-[#00f0ff]" />
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-10">
                  <h4 className="text-xl font-black text-white uppercase tracking-tight">Hozircha ma'lumotlar yo'q</h4>
                  <p className="text-sm text-[#444f4f] font-medium max-w-md mx-auto leading-relaxed">
                    Dashboardda ko'rsatish uchun hali yetarli ma'lumot yig'ilmadi. Kompyuterlar band bo'lganda bu yerda real vaqt rejimidagi statistika paydo bo'ladi.
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Button className="h-12 px-8 bg-[#00f0ff] text-black font-black uppercase tracking-widest rounded-xl shadow-[0_0_30px_rgba(0,240,255,0.2)] hover:bg-[#00f0ff]/90 transition-all text-[11px]">
                    Tizimni sozlash
                  </Button>
                  <Button variant="outline" className="h-12 px-8 border-white/10 bg-[#1a2626] text-white font-black uppercase tracking-widest rounded-xl hover:bg-white/5 transition-all text-[11px]">
                    Yordam markazi
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'Asosiy' && (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <h2 className="text-2xl font-black text-white uppercase">{activeTab} bo'limi</h2>
              <p className="text-[#667070] mt-2">Bu bo'lim ustida ish olib borilmoqda.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="h-12 border-t border-white/5 flex items-center justify-between px-8 text-[9px] font-bold text-[#444f4f] uppercase tracking-widest bg-[#051111]/50">
          <span>© 2024 Kivo Game Club Management System. Barcha huquqlar himoyalangan.</span>
          <div className="flex items-center gap-6">
            <button className="hover:text-white transition-colors">Maxfiylik siyosati</button>
            <button className="hover:text-white transition-colors">Foydalanish shartlari</button>
          </div>
        </footer>
      </main>
    </div>
  );
}
