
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
  Key,
  Hourglass,
  CheckCircle2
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

// Alohida soat komponenti (Sahifa yangilanishini kamaytirish uchun)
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

interface ServiceRoom {
  id: string;
  roomNumber: string;
  items: string[];
}

interface Tariff {
  id: string;
  name: string;
  price: string;
  roomNumbers: string[];
  startTime: string;
  endTime: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('Asosiy');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // Xizmatlar state
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [services, setServices] = useState<ServiceRoom[]>([]);
  const [newService, setNewService] = useState({ 
    names: '', 
    roomNumber: '' 
  });

  // Tariflar state
  const [isTariffModalOpen, setIsTariffModalOpen] = useState(false);
  const [tariffs, setTariffs] = useState<Tariff[]>([]);
  const [newTariff, setNewTariff] = useState({
    name: '',
    price: '',
    selectedRooms: [] as string[]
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

  const handleAddService = () => {
    if (!newService.names || !newService.roomNumber) return;
    
    // Vergul bilan ajratilgan nomlarni tozalash
    const itemsList = newService.names.split(',').map(s => s.trim()).filter(Boolean);
    
    const newRoom: ServiceRoom = {
      id: Math.random().toString(36).substr(2, 9),
      roomNumber: newService.roomNumber,
      items: itemsList
    };

    setServices([...services, newRoom]);
    setNewService({ names: '', roomNumber: '' });
    setIsServiceModalOpen(false);
    toast({ title: "Muvaffaqiyatli!", description: `${newService.roomNumber}-hona xizmatlari qo'shildi.` });
  };

  const handleAddTariff = () => {
    if (!newTariff.name || !newTariff.price || newTariff.selectedRooms.length === 0) return;

    const createdTariff: Tariff = {
      id: Math.random().toString(36).substr(2, 9),
      name: newTariff.name,
      price: newTariff.price,
      roomNumbers: newTariff.selectedRooms,
      startTime: '--/--/---- --:--',
      endTime: '--/--/---- --:--'
    };

    setTariffs([...tariffs, createdTariff]);
    setNewTariff({ name: '', price: '', selectedRooms: [] });
    setIsTariffModalOpen(false);
    toast({ title: "Tarif yaratildi!", description: "Kassa bo'limida ko'rishingiz mumkin." });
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
              className="hidden lg:flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#444f4f] hover:text-primary hover:border-primary/30 transition-all"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
        </div>
        {collapsed && (
          <button 
            onClick={() => setIsCollapsed(false)}
            className="hidden lg:flex h-8 w-8 mt-4 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#444f4f] hover:text-primary hover:border-primary/30 transition-all"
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
              <AvatarImage src="https://picsum.photos/seed/admin/100/100" />
              <AvatarFallback className="bg-primary/10 text-primary font-black">AD</AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex flex-col min-w-0 animate-in fade-in duration-300">
                <span className="text-xs font-black text-white truncate">Admin</span>
                <span className="text-[10px] text-primary/60 font-bold uppercase truncate">Online</span>
              </div>
            )}
          </div>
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
            <LiveClock />
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-10 relative">
          
          {activeTab === 'Kassa' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 h-full">
              <div className="space-y-1.5">
                <h2 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tight">KASSA</h2>
                <p className="text-xs md:text-sm text-[#444f4f] font-medium">Faol seanslar va tariflar nazorati</p>
              </div>

              {tariffs.length === 0 ? (
                <div className="relative rounded-[40px] border-2 border-dashed border-primary/5 min-h-[400px] flex flex-col items-center justify-center text-center bg-[#061414]/40">
                  <div className="space-y-6 flex flex-col items-center">
                    <div className="h-24 w-24 rounded-full border-2 border-primary/10 bg-[#0a1515] flex items-center justify-center">
                         <Receipt className="h-10 w-10 text-primary opacity-40" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black text-white uppercase tracking-tight">KASSA BO'SH</h3>
                      <p className="text-sm text-[#444f4f] font-medium max-w-[280px] mx-auto leading-relaxed">
                        Hozircha hech qanday tarif seansi faollashtirilmagan. Tariflar bo'limidan seans yarating.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {tariffs.map((tariff) => (
                    <div key={tariff.id} className="bg-[#0a1f1f]/80 border border-white/5 rounded-3xl p-7 space-y-6 hover:border-primary/30 transition-all shadow-2xl backdrop-blur-sm relative overflow-hidden group">
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                         <h3 className="text-2xl font-black text-white uppercase tracking-tight">Xona {tariff.roomNumbers[0] || '1'}</h3>
                         <div className="h-3 w-3 rounded-full bg-primary animate-pulse shadow-[0_0_15px_#00ffff]" />
                      </div>

                      <div className="space-y-5">
                        <div className="p-3 rounded-2xl bg-primary/5 border border-primary/10">
                          <p className="text-primary font-black text-base uppercase tracking-tight">
                            {tariff.name} ( {tariff.price.toLocaleString()} )
                          </p>
                        </div>

                        <div className="space-y-3.5 text-[12px] font-bold text-muted-foreground/70 tracking-tight uppercase">
                           <div className="flex items-center gap-3">
                              <Clock className="h-4 w-4 text-primary/40" />
                              <span>Boshlanish vaqti: {tariff.startTime}</span>
                           </div>
                           <div className="flex items-center gap-3">
                              <CalendarIcon className="h-4 w-4 text-primary/40" />
                              <span>Tugash vaqti: {tariff.endTime}</span>
                           </div>
                           <div className="flex items-center gap-3">
                              <Hourglass className="h-4 w-4 text-primary/40" />
                              <span>Tugashiga --:--:-- qoldi</span>
                           </div>
                           <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                              <RefreshCcw className="h-4 w-4 text-primary/40" />
                              <span>Keyingi bron vaqti: --/--/---- --:--</span>
                           </div>
                        </div>
                      </div>

                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mt-4">
                         <div className="h-full bg-primary w-1/4 shadow-[0_0_15px_#00ffff]" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'Xizmatlar' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1.5">
                  <h2 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tight">XIZMATLAR</h2>
                  <p className="text-xs md:text-sm text-[#444f4f] font-medium">Xonalarni boshqarish va xizmatlarni biriktirish</p>
                </div>
                <Button 
                  onClick={() => setIsServiceModalOpen(true)}
                  className="h-14 bg-primary text-black font-black uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:bg-primary/90 transition-all flex items-center gap-3 px-8"
                >
                  <Plus className="h-5 w-5" /> XIZMAT QO'SHISH
                </Button>
              </div>

              {services.length === 0 ? (
                <div className="border border-dashed border-white/10 rounded-[40px] min-h-[400px] flex flex-col items-center justify-center text-center p-12">
                   <Wrench className="h-16 w-16 text-primary opacity-20 mb-6" />
                   <h3 className="text-xl font-black text-white uppercase">Hozircha xizmatlar yo'q</h3>
                   <p className="text-sm text-[#444f4f] font-medium mt-2 max-w-sm">Yangi xona va xizmatlarni qo'shish uchun yuqoridagi tugmani bosing.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {services.map((room) => (
                    <div key={room.id} className="bg-[#0a1515] border border-white/5 p-8 rounded-[32px] space-y-5 hover:border-primary/20 transition-all shadow-xl group">
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <div className="flex items-center gap-3">
                           <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary/5 border border-primary/20">
                             <Key className="h-5 w-5 text-primary" />
                           </div>
                           <h4 className="text-xl font-black text-white">XONA {room.roomNumber}</h4>
                        </div>
                        <button onClick={() => setServices(services.filter(s => s.id !== room.id))} className="text-destructive/40 hover:text-destructive transition-colors">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {room.items.map((item, i) => (
                          <Badge key={i} className="bg-primary/5 text-primary border-primary/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'Tariflar' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1.5">
                  <h2 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tight">TARIFLAR</h2>
                  <p className="text-xs md:text-sm text-[#444f4f] font-medium">Xizmatlar uchun narxlarni belgilash</p>
                </div>
                <Button 
                  onClick={() => setIsTariffModalOpen(true)}
                  className="h-14 bg-primary text-black font-black uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:bg-primary/90 transition-all flex items-center gap-3 px-8"
                >
                  <PlusCircle className="h-5 w-5" /> YANGI TARIF
                </Button>
              </div>

              {tariffs.length === 0 ? (
                <div className="border border-dashed border-white/10 rounded-[40px] min-h-[400px] flex flex-col items-center justify-center text-center p-12">
                   <CreditCard className="h-16 w-16 text-primary opacity-20 mb-6" />
                   <h3 className="text-xl font-black text-white uppercase">Tariflar bo'sh</h3>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tariffs.map((t) => (
                    <div key={t.id} className="bg-[#0a1515] border border-white/5 p-8 rounded-[32px] space-y-6 hover:border-primary/20 transition-all shadow-xl group">
                      <div className="space-y-1">
                        <h4 className="text-2xl font-black text-white uppercase tracking-tight">{t.name}</h4>
                        <p className="text-primary font-black text-xl">{t.price.toLocaleString()} UZS</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-[10px] font-black text-[#444f4f] uppercase tracking-widest">BIRIKTIRILGAN HONALAR:</p>
                        <div className="flex flex-wrap gap-2">
                          {t.roomNumbers.map((num, i) => (
                            <Badge key={i} variant="outline" className="border-primary/30 text-primary text-[10px] font-bold">
                              XONA {num}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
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
                  { label: 'Faol seanslar', value: tariffs.length.toString(), change: 'LIVE', icon: Monitor },
                  { label: 'Xizmatlar (Xonalar)', value: services.length.toString(), change: 'Barqaror', icon: Database },
                  { label: 'Tariflar soni', value: tariffs.length.toString(), change: 'Yangilandi', icon: CreditCard },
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
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {card.change}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fallback for other tabs */}
          {activeTab !== 'Kassa' && activeTab !== 'Asosiy' && activeTab !== 'Xizmatlar' && activeTab !== 'Tariflar' && (
            <div className="h-full flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-700 py-10">
               <div className="relative h-48 w-48 rounded-[40px] bg-[#081414] border border-primary/10 flex flex-col items-center justify-center shadow-2xl overflow-hidden mb-8">
                 <Database className="h-16 w-16 text-primary opacity-20" />
               </div>
               <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">{activeTab} bo'limi bo'sh</h2>
               <p className="text-xs md:text-sm text-[#444f4f] font-medium leading-relaxed mt-2">
                 Ushbu bo'lim hozirda ishlab chiqilmoqda.
               </p>
            </div>
          )}
        </div>

        {/* MODALLAR */}
        <Dialog open={isServiceModalOpen} onOpenChange={setIsServiceModalOpen}>
          <DialogContent className="bg-[#0a1f1f] border-white/5 text-white max-w-md rounded-[32px] p-8 shadow-2xl">
            <DialogHeader className="space-y-3">
              <DialogTitle className="text-2xl font-black uppercase tracking-tight">Yangi Xizmat</DialogTitle>
              <p className="text-xs text-muted-foreground/60 font-medium">Bitta hona uchun bir nechta xizmatlarni kiritishingiz mumkin.</p>
            </DialogHeader>
            <div className="space-y-6 py-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Xizmat Nomlari (vergul bilan)</Label>
                <Input 
                  placeholder="PS5, Biliard, Tenis" 
                  value={newService.names}
                  onChange={(e) => setNewService({...newService, names: e.target.value})}
                  className="h-14 bg-[#051111] border-white/5 rounded-2xl focus:border-primary/40 focus:ring-1 focus:ring-primary/20 font-bold"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Hona Raqami</Label>
                <Input 
                  type="number"
                  placeholder="1" 
                  value={newService.roomNumber}
                  onChange={(e) => setNewService({...newService, roomNumber: e.target.value})}
                  className="h-14 bg-[#051111] border-white/5 rounded-2xl focus:border-primary/40 focus:ring-1 focus:ring-primary/20 font-bold"
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddService} className="w-full h-14 bg-primary text-black font-black uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:bg-primary/90">
                QO'SHISH
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={isTariffModalOpen} onOpenChange={setIsTariffModalOpen}>
          <DialogContent className="bg-[#0a1f1f] border-white/5 text-white max-w-lg rounded-[32px] p-8 shadow-2xl">
            <DialogHeader className="space-y-3">
              <DialogTitle className="text-2xl font-black uppercase tracking-tight">Yangi Tarif</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 py-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Tarif Nomi</Label>
                <Input 
                  placeholder="VIP Seans" 
                  value={newTariff.name}
                  onChange={(e) => setNewTariff({...newTariff, name: e.target.value})}
                  className="h-14 bg-[#051111] border-white/5 rounded-2xl font-bold"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Narxi (UZS)</Label>
                <Input 
                  type="number"
                  placeholder="50000" 
                  value={newTariff.price}
                  onChange={(e) => setNewTariff({...newTariff, price: e.target.value})}
                  className="h-14 bg-[#051111] border-white/5 rounded-2xl font-bold"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Honalar Tanlash</Label>
                <div className="grid grid-cols-2 gap-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                  {services.map((room) => (
                    <div key={room.id} className="flex items-center space-x-3 bg-[#051111] p-4 rounded-2xl border border-white/5 hover:border-primary/20 transition-all cursor-pointer">
                      <Checkbox 
                        id={room.id} 
                        checked={newTariff.selectedRooms.includes(room.roomNumber)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setNewTariff({...newTariff, selectedRooms: [...newTariff.selectedRooms, room.roomNumber]});
                          } else {
                            setNewTariff({...newTariff, selectedRooms: newTariff.selectedRooms.filter(r => r !== room.roomNumber)});
                          }
                        }}
                        className="border-primary/40 data-[state=checked]:bg-primary"
                      />
                      <Label htmlFor={room.id} className="text-xs font-black uppercase tracking-tight cursor-pointer">Xona {room.roomNumber}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddTariff} className="w-full h-14 bg-primary text-black font-black uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:bg-primary/90">
                TARIFNI YARATISH
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <footer className="h-12 md:h-14 border-t border-white/5 flex items-center justify-between px-4 md:px-8 bg-[#051111] z-10 shrink-0">
          <div className="flex items-center gap-4 md:gap-8">
             <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_#00ffff]" />
                <span className="text-[7px] md:text-[9px] font-black text-[#444f4f] uppercase tracking-widest">Kivo Hub Cloud</span>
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
