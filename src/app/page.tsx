
'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Monitor, 
  Package, 
  CreditCard, 
  Users, 
  BarChart3, 
  Settings, 
  Bell, 
  LayoutDashboard,
  LogOut,
  Gamepad2,
  Loader2,
  Database,
  Plus,
  Box,
  PlusCircle,
  Receipt,
  ChevronRight,
  UserMinus,
  Download,
  Calendar as CalendarIcon,
  RefreshCcw,
  Wallet,
  Clock,
  Store,
  BarChart,
  Menu,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Layers,
  Wrench,
  Hash,
  MapPin,
  AlertTriangle,
  Trash2,
  Key
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';

// Alohida soat komponenti
const LiveClock = () => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('uz-UZ', { hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-primary/20 bg-primary/5 min-w-[110px] justify-center">
      <div className="h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#00ffff]" />
      <span className="text-[10px] font-black text-primary uppercase tracking-widest font-mono">
        {time || '--:--:--'}
      </span>
    </div>
  );
};

export default function DashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('Asosiy');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // Xizmatlar state
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [services, setServices] = useState<any[]>([]);
  const [newService, setNewService] = useState({ 
    name: '', 
    spotNumber: '' 
  });

  // Tariflar state
  const [isTariffModalOpen, setIsTariffModalOpen] = useState(false);
  const [tariffs, setTariffs] = useState<any[]>([]);
  const [newTariff, setNewTariff] = useState({
    name: '',
    price: '',
    selectedServices: [] as number[]
  });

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
    { name: 'Kassa', icon: Wallet },
    { name: 'Kompyuterlar', icon: Monitor },
    { name: 'Xizmatlar', icon: Wrench },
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

  const SidebarContent = ({ collapsed = false }) => (
    <div className="flex flex-col h-full">
      <div className={cn("flex flex-col mb-10 transition-all duration-300", collapsed ? "items-center px-0" : "px-2")}>
        <div className={cn("flex items-center w-full", collapsed ? "justify-center" : "justify-between")}>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 shrink-0 flex items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
              <Gamepad2 className="h-5 w-5 text-primary" />
            </div>
            {!collapsed && (
              <div className="flex flex-col overflow-hidden animate-in fade-in duration-300">
                <span className="font-black text-[14px] text-white leading-tight uppercase tracking-tight whitespace-nowrap">Kivo Game</span>
                <span className="text-[9px] text-primary/70 font-bold uppercase tracking-widest leading-none whitespace-nowrap">Management</span>
              </div>
            )}
          </div>
          
          {!collapsed && (
            <button 
              onClick={() => setIsCollapsed(true)}
              className="hidden lg:flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#444f4f] hover:text-primary hover:border-primary/30 transition-all animate-in fade-in duration-500"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
        </div>

        {collapsed && (
          <button 
            onClick={() => setIsCollapsed(false)}
            className="hidden lg:flex h-8 w-8 mt-4 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#444f4f] hover:text-primary hover:border-primary/30 transition-all animate-in zoom-in duration-300"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1.5">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => {
              setActiveTab(item.name);
              setIsMobileMenuOpen(false);
            }}
            title={collapsed ? item.name : ""}
            className={cn(
              "w-full flex items-center rounded-xl transition-all duration-200 group relative overflow-hidden",
              collapsed ? "justify-center p-3" : "gap-3.5 px-4 py-3",
              activeTab === item.name 
                ? "bg-primary text-black shadow-[0_0_30px_rgba(0,255,255,0.4)]" 
                : "text-[#667070] hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className={cn("h-5 w-5 shrink-0", activeTab === item.name ? "text-black" : "text-[#667070] group-hover:text-white")} />
            {!collapsed && <span className="text-sm font-bold animate-in fade-in duration-300">{item.name}</span>}
          </button>
        ))}
      </nav>

      <div className="mt-auto space-y-4">
        <button className={cn("w-full flex items-center rounded-xl text-[#667070] hover:text-white hover:bg-white/5 transition-all", collapsed ? "justify-center p-3" : "gap-3.5 px-4 py-3")}>
          <Settings className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="text-sm font-bold animate-in fade-in duration-300">Sozlamalar</span>}
        </button>

        <div className={cn("bg-[#0a1a1a]/50 border border-white/5 rounded-2xl flex items-center transition-all duration-300", collapsed ? "p-1.5 justify-center" : "p-3 justify-between group")}>
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border-2 border-primary/20 p-0.5 shrink-0">
              <AvatarImage src="https://picsum.photos/seed/admin/100/100" className="rounded-full" />
              <AvatarFallback className="bg-primary/10 text-primary font-black">AD</AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex flex-col min-w-0 animate-in fade-in duration-300">
                <span className="text-xs font-black text-white truncate">Administrator</span>
                <span className="text-[10px] text-primary/60 font-bold uppercase truncate">Sessiya: 04:20:12</span>
              </div>
            )}
          </div>
          {!collapsed && (
            <button 
              onClick={handleLogout}
              className="p-1.5 text-[#444f4f] hover:text-primary transition-colors animate-in fade-in duration-300"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#051111] text-white overflow-hidden font-body">
      <aside className={cn(
        "hidden lg:flex shrink-0 bg-[#081414] border-r border-white/5 flex-col p-5 z-20 transition-all duration-300",
        isCollapsed ? "w-[88px]" : "w-[260px]"
      )}>
        <SidebarContent collapsed={isCollapsed} />
      </aside>

      <main className="flex-1 flex flex-col relative bg-[#051111] overflow-hidden">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-4 md:px-8 bg-[#051111]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3 md:gap-4 flex-1">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden text-primary">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-[#081414] border-white/5 p-5 w-[280px]">
                <SidebarContent />
              </SheetContent>
            </Sheet>

            <h1 className="text-sm md:text-xl font-black uppercase tracking-tight truncate">{activeTab}</h1>
            <Badge className="bg-primary/10 text-primary border-primary/20 text-[8px] md:text-[9px] font-black uppercase px-2 py-0.5 flex items-center gap-1.5 whitespace-nowrap">
              <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> LIVE
            </Badge>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <button className="h-9 w-9 md:h-10 md:w-10 flex items-center justify-center rounded-xl bg-[#081414] border border-white/5 text-[#444f4f] hover:text-primary transition-colors">
              <Bell className="h-4 w-4" />
            </button>
            <LiveClock />
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-10 relative">
          
          {activeTab === 'Kassa' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 md:space-y-10 h-full">
              <div className="space-y-1.5">
                <h2 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tight">KASSA</h2>
                <p className="text-xs md:text-sm text-[#444f4f] font-medium">Barcha moliyaviy operatsiyalar nazorati</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[
                  { label: 'NAQD PUL', value: '0.00 UZS', icon: Wallet },
                  { label: 'KARTA ORQALI', value: '0.00 UZS', icon: CreditCard },
                  { label: 'KUNLIK JAMI', value: '0.00 UZS', icon: Receipt },
                  { label: 'XARAJATLAR', value: '0.00 UZS', icon: Store },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#0a1515] border border-white/5 p-8 rounded-[32px] space-y-4 group hover:border-primary/20 transition-all flex flex-col items-center justify-center text-center">
                    <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-primary/5 border border-primary/10">
                      <card.icon className="h-6 w-6 text-primary opacity-60" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-[#444f4f] uppercase tracking-[0.2em]">{card.label}</p>
                      <h4 className="text-2xl font-black text-white">{card.value}</h4>
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative rounded-[40px] border-2 border-dashed border-primary/5 min-h-[400px] flex flex-col items-center justify-center text-center bg-[#061414]/40">
                <div className="space-y-6 flex flex-col items-center">
                  <div className="h-24 w-24 rounded-full border-2 border-primary/10 bg-[#0a1515] flex items-center justify-center">
                       <Receipt className="h-10 w-10 text-primary opacity-40" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight">KASSA TARIXI BO'SH</h3>
                    <p className="text-sm text-[#444f4f] font-medium max-w-[280px] mx-auto">
                      Hozircha hech qanday tranzaksiya amalga oshirilmagan.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Asosiy' && (
            <div className="animate-in fade-in duration-500 space-y-8 md:space-y-10">
              <div className="space-y-1.5">
                <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">Xush kelibsiz!</h2>
                <p className="text-xs md:text-sm text-[#667070] font-medium">Bugungi holat bilan tanishing.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                {[
                  { label: 'Faol kompyuterlar', value: '0', change: '~ 0% o\'sish', icon: Monitor },
                  { label: 'Bugungi tushum', value: '0 so\'m', change: '→ Barqaror', icon: Database },
                  { label: 'Yangi mijozlar', value: '0', change: '~ 0% o\'sish', icon: Users },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#0a1a1a] border border-white/5 p-6 md:p-8 rounded-[24px] md:rounded-[32px] relative overflow-hidden group hover:border-primary/30 transition-all">
                    <div className="flex justify-between items-start mb-6 md:mb-8">
                      <div className="space-y-1 md:space-y-2">
                        <p className="text-[10px] md:text-[11px] font-black text-[#667070] uppercase tracking-widest">{card.label}</p>
                        <h3 className="text-2xl md:text-4xl font-black text-white">{card.value}</h3>
                      </div>
                      <div className="h-10 w-10 md:h-12 md:w-12 flex items-center justify-center rounded-xl md:rounded-2xl bg-primary/5 border border-primary/20">
                        <card.icon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[8px] md:text-[10px] font-black text-[#444f4f] uppercase tracking-widest">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#444f4f]" />
                      {card.change}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border border-dashed border-white/10 rounded-[24px] md:rounded-[40px] min-h-[350px] md:h-[450px] flex flex-col items-center justify-center text-center p-6 md:p-12 bg-gradient-to-b from-transparent to-[#0a1a1a]/40">
                <div className="relative mb-6 md:mb-10 h-24 w-24 md:h-32 md:w-32 rounded-[24px] md:rounded-[32px] bg-[#081414] border border-white/5 flex items-center justify-center shadow-2xl">
                  <Database className="h-10 w-10 md:h-14 md:w-14 text-primary opacity-40" />
                </div>
                <div className="space-y-3 md:space-y-4 mb-8 md:mb-12">
                  <h4 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Hozircha ma'lumotlar yo'q</h4>
                  <p className="text-xs md:text-sm text-[#444f4f] font-medium max-md:mx-auto leading-relaxed">
                    Tizim ishga tushganda bu yerda statistika paydo bo'ladi.
                  </p>
                </div>
                <Button className="h-12 md:h-14 px-8 md:px-10 bg-primary text-black font-black uppercase tracking-widest rounded-xl md:rounded-2xl shadow-[0_0_30px_rgba(0,240,255,0.2)] hover:bg-primary/90 transition-all text-[10px] md:text-xs">
                  Tizimni sozlash
                </Button>
              </div>
            </div>
          )}

          {/* Qolgan tablar (Kompyuterlar, Xizmatlar va h.k.) placeholder sifatida qolishi mumkin */}
          {activeTab !== 'Kassa' && activeTab !== 'Asosiy' && (
            <div className="h-full flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-700 py-10">
               <div className="relative h-48 w-48 md:h-64 md:w-64 rounded-[40px] bg-[#081414] border border-primary/10 flex flex-col items-center justify-center shadow-2xl overflow-hidden mb-8 md:mb-12">
                 <Database className="h-16 w-16 md:h-24 md:w-24 text-primary opacity-20" />
               </div>
               <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">{activeTab} bo'limi bo'sh</h2>
               <p className="text-xs md:text-sm text-[#444f4f] font-medium leading-relaxed mt-2">
                 Ushbu bo'lim hozirda ishlab chiqilmoqda.
               </p>
            </div>
          )}

          {/* Floating Action Button - Rasmdagi kabi */}
          <button className="fixed bottom-6 right-6 md:bottom-12 md:right-12 h-14 w-14 md:h-16 md:w-16 bg-primary rounded-[20px] flex items-center justify-center text-black shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:scale-110 active:scale-95 transition-all z-30">
            <Plus className="h-6 w-6 md:h-8 md:w-8 stroke-[4px]" />
          </button>
        </div>

        <footer className="h-12 md:h-14 border-t border-white/5 flex items-center justify-between px-4 md:px-8 bg-[#051111] z-10 shrink-0">
          <div className="flex items-center gap-4 md:gap-8">
             <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981]" />
                <span className="text-[7px] md:text-[9px] font-black text-[#444f4f] uppercase tracking-widest">Server: Online</span>
             </div>
             <div className="hidden sm:flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981]" />
                <span className="text-[7px] md:text-[9px] font-black text-[#444f4f] uppercase tracking-widest">Lokal: Barqaror</span>
             </div>
          </div>
          <div className="text-[7px] md:text-[9px] font-black text-[#444f4f] uppercase tracking-widest hover:text-primary cursor-pointer transition-colors truncate">
            © 2024 Kivo Game Management
          </div>
        </footer>
      </main>
    </div>
  );
}
