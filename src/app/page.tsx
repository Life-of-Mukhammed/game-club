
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
  LayoutDashboard,
  LogOut,
  Gamepad2,
  Loader2,
  Database,
  Plus,
  Box,
  PlusCircle,
  History,
  TrendingDown,
  Receipt,
  ChevronRight,
  UserMinus,
  MessageSquare,
  UserPlus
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
          <Loader2 className="h-12 w-12 text-primary animate-spin" />
          <span className="text-primary font-black uppercase tracking-[0.2em] text-[10px]">Yuklanmoqda...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#051111] text-white overflow-hidden font-body">
      {/* Sidebar */}
      <aside className="w-[260px] bg-[#081414] border-r border-white/5 flex flex-col p-5 z-20">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
            <Gamepad2 className="h-5 w-5 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-[14px] text-white leading-tight uppercase tracking-tight">Kivo Game</span>
            <span className="text-[9px] text-primary/70 font-bold uppercase tracking-widest leading-none">Management</span>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={cn(
                "w-full flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                activeTab === item.name 
                  ? "bg-primary/20 text-primary border border-primary/30 shadow-[0_0_20px_rgba(0,255,255,0.1)]" 
                  : "text-[#667070] hover:text-white hover:bg-white/5"
              )}
            >
              {activeTab === item.name && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
              )}
              <item.icon className={cn("h-5 w-5", activeTab === item.name ? "text-primary" : "text-[#667070] group-hover:text-white")} />
              <span className="text-sm font-bold">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4">
          <button className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-[#667070] hover:text-white hover:bg-white/5 transition-all">
            <Settings className="h-5 w-5" />
            <span className="text-sm font-bold">Sozlamalar</span>
          </button>

          <div className="p-3 bg-[#0a1a1a]/50 border border-white/5 rounded-2xl flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-primary/20 p-0.5">
                <AvatarImage src="https://picsum.photos/seed/admin/100/100" className="rounded-full" />
                <AvatarFallback className="bg-primary/10 text-primary font-black">AD</AvatarFallback>
              </Avatar>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-black text-white truncate">Admin User</span>
                <span className="text-[10px] text-[#444f4f] font-bold uppercase truncate">Super Admin</span>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="p-1.5 text-[#444f4f] hover:text-primary transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative bg-[#051111]">
        {/* Topbar */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#051111]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative group max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#444f4f] group-focus-within:text-primary transition-colors" />
              <Input 
                placeholder="Qidiruv..." 
                className="w-full h-9 pl-9 bg-transparent border-none text-xs text-white placeholder:text-[#444f4f] focus:ring-0"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="h-9 w-9 flex items-center justify-center rounded-lg hover:bg-white/5 text-[#444f4f] hover:text-white transition-colors">
              <Bell className="h-4 w-4" />
            </button>
            <button className="h-9 w-9 flex items-center justify-center rounded-lg hover:bg-white/5 text-[#444f4f] hover:text-white transition-colors">
              <MessageSquare className="h-4 w-4" />
            </button>
            
            {activeTab === 'Xodimlar' && (
              <Button className="bg-primary text-black font-black uppercase tracking-widest text-[10px] h-9 px-5 rounded-lg shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:bg-primary/90 transition-all flex items-center gap-2">
                <UserPlus className="h-3.5 w-3.5 stroke-[3px]" /> Yangi xodim qo'shish
              </Button>
            )}
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-12 relative">
          
          {activeTab === 'Xodimlar' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-12">
              <div className="space-y-1.5">
                <h2 className="text-4xl font-black text-white uppercase tracking-tight">Xodimlar</h2>
                <p className="text-sm text-[#444f4f] font-medium">Xodimlarni boshqarish va yangi a'zolarni qo'shish</p>
              </div>

              {/* Central Empty State */}
              <div className="flex flex-col items-center justify-center py-10">
                <div className="relative mb-14">
                  {/* Background Rings */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] border border-white/5 rounded-full" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] border border-white/5 rounded-full" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] border border-white/10 rounded-full" />
                  
                  {/* Glowing Dots */}
                  <div className="absolute top-[15%] right-[15%] h-2 w-2 bg-primary rounded-full shadow-[0_0_10px_#00ffff]" />
                  <div className="absolute bottom-[25%] left-[10%] h-1.5 w-1.5 bg-primary/40 rounded-full" />
                  <div className="absolute top-[50%] right-[0%] h-1.5 w-1.5 border border-white/20 rounded-full" />

                  <div className="relative h-44 w-44 rounded-full border border-primary/20 bg-[#081414] flex items-center justify-center shadow-[inset_0_0_40px_rgba(0,255,255,0.05)]">
                    <UserMinus className="h-20 w-20 text-primary opacity-30" />
                  </div>
                </div>

                <div className="text-center space-y-4 max-w-md mb-12">
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight">Xodimlar ro'yxati bo'sh</h3>
                  <p className="text-sm text-[#444f4f] font-medium leading-relaxed">
                    Hozircha tizimda hech qanday xodim mavjud emas. Ishni boshlash uchun birinchi xodimingizni qo'shing va tizimga kirish huquqini bering.
                  </p>
                </div>

                <Button className="h-14 px-10 bg-primary text-black font-black uppercase tracking-[0.15em] rounded-xl shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:bg-primary/90 transition-all flex items-center gap-3 text-xs">
                  <PlusCircle className="h-5 w-5 stroke-[2.5px]" /> Yangi xodim qo'shish
                </Button>
              </div>

              {/* Stats Footer Section */}
              <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#0a1a1a]/40 border border-white/5 p-7 rounded-2xl space-y-3 group hover:border-primary/20 transition-all">
                  <p className="text-[10px] font-black text-[#444f4f] uppercase tracking-[0.2em]">Jami xodimlar</p>
                  <h4 className="text-3xl font-black text-white">0</h4>
                </div>
                <div className="bg-[#0a1a1a]/40 border border-white/5 p-7 rounded-2xl space-y-3 group hover:border-primary/20 transition-all">
                  <p className="text-[10px] font-black text-[#444f4f] uppercase tracking-[0.2em]">Faol sessiyalar</p>
                  <h4 className="text-3xl font-black text-white">0</h4>
                </div>
                <div className="bg-[#0a1a1a]/40 border border-white/5 p-7 rounded-2xl space-y-3 group hover:border-primary/20 transition-all">
                  <p className="text-[10px] font-black text-[#444f4f] uppercase tracking-[0.2em]">Oxirgi faollik</p>
                  <h4 className="text-sm font-black text-[#444f4f]">Hech qanday ma'lumot yo'q</h4>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Tariflar' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-10">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#444f4f]">
                <span>Bosh sahifa</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-primary">Tariflar</span>
              </div>

              <div className="flex flex-col items-center justify-center pt-10">
                <div className="relative mb-12">
                   <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full scale-150" />
                   <div className="relative h-[280px] w-[240px] rounded-[40px] bg-[#081414] border border-white/5 flex flex-col items-center justify-center shadow-2xl group overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                      <div className="relative z-10 flex flex-col items-center gap-6">
                         <Receipt className="h-20 w-20 text-primary opacity-40" />
                         <div className="space-y-1 flex flex-col items-center">
                            <div className="h-1 w-16 bg-primary/10 rounded-full" />
                            <div className="h-1 w-10 bg-primary/10 rounded-full" />
                         </div>
                      </div>
                      <button className="absolute bottom-6 right-6 h-10 w-10 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-primary hover:bg-primary/20 transition-all">
                        <Plus className="h-5 w-5 stroke-[3px]" />
                      </button>
                   </div>
                </div>

                <div className="text-center space-y-4 max-w-sm mb-12">
                  <h2 className="text-2xl font-black text-white uppercase tracking-tight">Tariflar hali belgilanmagan</h2>
                  <p className="text-[13px] text-[#444f4f] font-medium leading-relaxed">
                    Klubingiz uchun yangi narx rejalarini yarating va mijozlarga xizmat ko'rsatishni boshlang.
                  </p>
                </div>

                <Button className="h-16 px-12 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-2xl shadow-[0_0_50px_rgba(0,255,255,0.4)] hover:bg-primary/90 transition-all flex items-center justify-center gap-3 text-xs">
                  <PlusCircle className="h-5 w-5 stroke-[3px]" /> Yangi tarif yaratish
                </Button>
              </div>

              <div className="pt-20 space-y-8">
                <div className="flex items-center gap-4">
                  <h3 className="text-[11px] font-black text-primary uppercase tracking-[0.3em] whitespace-nowrap">Yaqinda o'chirilganlar</h3>
                  <div className="h-px w-full bg-white/5" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { id: '#VIP-01', name: 'Kechki VIP Paket', price: "20,000 so'm / soat", time: '2 kun oldin' },
                    { id: '#STD-04', name: 'Standart (Tungi)', price: "12,000 so'm / soat", time: '5 kun oldin' },
                  ].map((card, idx) => (
                    <div key={idx} className="bg-[#0a1a1a]/40 border border-white/5 p-6 rounded-2xl space-y-4 group hover:border-primary/20 transition-all relative overflow-hidden">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-black text-[#444f4f] uppercase tracking-widest">{card.id}</span>
                        <span className="text-[9px] font-bold text-[#223333] bg-[#112222] px-2 py-1 rounded-md">{card.time}</span>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-black text-white/80 group-hover:text-white transition-colors">{card.name}</h4>
                        <p className="text-[11px] text-[#444f4f] font-medium">{card.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Ombor va Bar' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-10">
              <div className="flex justify-between items-start">
                <div className="space-y-1.5">
                  <h2 className="text-4xl font-black text-white uppercase tracking-tight">Ombor va Bar</h2>
                  <p className="text-sm text-[#444f4f] font-medium">Inventar va bar mahsulotlarini real vaqt rejimida boshqarish</p>
                </div>
                <Button className="bg-primary text-black font-black uppercase tracking-widest text-[10px] h-10 px-6 rounded-lg shadow-[0_0_20px_rgba(0,255,255,0.2)] hover:bg-primary/90 transition-all flex items-center gap-2">
                  <Plus className="h-3.5 w-3.5 stroke-[3px]" /> Yangi mahsulot
                </Button>
              </div>

              <div className="relative rounded-[32px] border-2 border-dashed border-primary/10 h-[480px] flex flex-col items-center justify-center text-center bg-[#061414]/40 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,255,255,0.03),_transparent)]" />
                <div className="relative z-10 space-y-8 flex flex-col items-center">
                  <div className="relative h-32 w-32 rounded-full border-2 border-primary/20 bg-[#081414] flex items-center justify-center shadow-2xl">
                       <Box className="h-14 w-14 text-primary opacity-60" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight">Mahsulotlar ro'yxati bo'sh</h3>
                    <p className="text-sm text-[#444f4f] font-medium max-w-sm mx-auto leading-relaxed">
                      Hozircha hech qanday mahsulot qo'shilmagan.
                    </p>
                  </div>
                  <Button variant="outline" className="border-primary/20 bg-primary/5 text-primary font-black uppercase tracking-widest text-[10px] h-12 px-8 rounded-xl hover:bg-primary/10 transition-all flex items-center gap-2">
                    <PlusCircle className="h-4 w-4" /> Mahsulot qo'shish
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { label: 'Jami turlar', value: '0 ta', color: 'text-white' },
                  { label: 'Kam qolgan', value: '0 ta', color: 'text-[#f87171]' },
                  { label: 'Bugungi sotuv', value: "0 so'm", color: 'text-white' },
                  { label: 'Oxirgi harakat', value: "Ma'lumot yo'q", color: 'text-[#444f4f]' },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#0a1a1a]/40 border border-white/5 p-6 rounded-2xl space-y-2 group hover:border-primary/20 transition-all">
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{card.label}</p>
                    <h4 className={cn("text-2xl font-black", card.color)}>{card.value}</h4>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Asosiy' && (
            <div className="animate-in fade-in duration-500 space-y-10">
              <div className="space-y-1.5">
                <h2 className="text-4xl font-black text-white uppercase tracking-tight">Xush kelibsiz!</h2>
                <p className="text-sm text-[#667070] font-medium">Bugungi holat bilan tanishing va tizimni boshqaring.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { label: 'Faol kompyuterlar', value: '0', change: '~ 0% o\'sish', icon: Monitor },
                  { label: 'Bugungi tushum', value: '0 so\'m', change: '→ Barqaror', icon: Database },
                  { label: 'Yangi mijozlar', value: '0', change: '~ 0% o\'sish', icon: Users },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#0a1a1a] border border-white/5 p-8 rounded-[32px] relative overflow-hidden group hover:border-primary/30 transition-all">
                    <div className="flex justify-between items-start mb-8">
                      <div className="space-y-2">
                        <p className="text-[11px] font-black text-[#667070] uppercase tracking-widest">{card.label}</p>
                        <h3 className="text-4xl font-black text-white">{card.value}</h3>
                      </div>
                      <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-primary/5 border border-primary/20 group-hover:bg-primary/10 transition-colors">
                        <card.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-black text-[#444f4f] uppercase tracking-widest">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#444f4f]" />
                      {card.change}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border border-dashed border-white/10 rounded-[40px] h-[450px] flex flex-col items-center justify-center text-center p-12 bg-gradient-to-b from-transparent to-[#0a1a1a]/40">
                <div className="relative mb-10 h-32 w-32 rounded-[32px] bg-[#081414] border border-white/5 flex items-center justify-center shadow-2xl">
                  <Database className="h-14 w-14 text-primary opacity-40" />
                </div>
                <div className="space-y-4 mb-12">
                  <h4 className="text-2xl font-black text-white uppercase tracking-tight">Hozircha ma'lumotlar yo'q</h4>
                  <p className="text-sm text-[#444f4f] font-medium max-w-md mx-auto leading-relaxed">
                    Kompyuterlar band bo'lganda bu yerda real vaqt rejimidagi statistika paydo bo'ladi.
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  <Button className="h-14 px-10 bg-primary text-black font-black uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(0,240,255,0.2)] hover:bg-primary/90 transition-all text-xs">
                    Tizimni sozlash
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Kompyuterlar' && (
            <div className="h-full flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-700">
              <div className="relative h-64 w-64 rounded-[40px] bg-[#081414] border border-primary/20 flex flex-col items-center justify-center shadow-2xl overflow-hidden mb-12">
                <Monitor className="h-24 w-24 text-primary opacity-80" />
              </div>
              <div className="text-center space-y-4 max-w-lg">
                <h2 className="text-2xl font-black text-white uppercase tracking-tight">Kompyuterlar hali qo'shilmagan</h2>
                <p className="text-sm text-[#444f4f] font-medium leading-relaxed">
                  Club ishini boshlash uchun birinchi kompyuterni ro'yxatdan o'tkazing.
                </p>
              </div>
              <div className="mt-12 space-y-4 w-full max-w-[440px]">
                <Button className="w-full h-16 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-2xl shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:bg-primary/90 transition-all flex items-center justify-center gap-3 text-sm">
                  <Plus className="h-5 w-5 stroke-[3px]" /> Yangi PC qo'shish
                </Button>
              </div>
            </div>
          )}

          {activeTab === 'Analitika' && (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <h2 className="text-2xl font-black text-white uppercase">{activeTab} bo'limi</h2>
              <p className="text-[#667070] mt-2 font-medium">Bu bo'lim ustida ish olib borilmoqda.</p>
            </div>
          )}

          {/* Floating Action Button (FAB) */}
          <button className="fixed bottom-12 right-12 h-16 w-16 bg-primary rounded-2xl flex items-center justify-center text-black shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:scale-110 active:scale-95 transition-all z-30">
            <Plus className="h-8 w-8 stroke-[3px]" />
          </button>
        </div>

        {/* Footer */}
        <footer className="h-14 border-t border-white/5 flex items-center justify-between px-8 bg-[#051111] z-10">
          <div className="flex items-center gap-8">
             <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981]" />
                <span className="text-[9px] font-black text-[#444f4f] uppercase tracking-widest">Server holati: Online</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981]" />
                <span className="text-[9px] font-black text-[#444f4f] uppercase tracking-widest">Lokal tarmoq: Barqaror</span>
             </div>
          </div>
          <div className="text-[9px] font-black text-[#444f4f] uppercase tracking-widest hover:text-primary cursor-pointer transition-colors">
            © 2024 Kivo Game Management
          </div>
        </footer>
      </main>
    </div>
  );
}
