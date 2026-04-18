'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Monitor, 
  CreditCard, 
  Users, 
  BarChart3, 
  Settings, 
  LayoutDashboard,
  Gamepad2,
  Loader2,
  Database,
  Plus,
  PlusCircle,
  Receipt,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Wrench,
  Key,
  Hourglass,
  Zap,
  Clock,
  Calendar as CalendarIcon,
  Wallet,
  Menu,
  PlayCircle,
  StopCircle,
  History,
  Trash2,
  Banknote,
  Coins,
  AlertCircle,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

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
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-primary/20 bg-primary/5 min-w-[110px] justify-center shadow-[0_0_15px_rgba(0,255,255,0.03)]">
      <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#00ffff]" />
      <span className="text-[11px] font-black text-primary uppercase tracking-widest font-mono">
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
  hourlyPrice: number;
  roomNumbers: string[];
  services: string[];
  startTime: string;
  endTime: string;
  actualStartTimestamp?: number;
  status: 'pending' | 'active' | 'finished';
  paymentType?: 'Naqd' | 'Karta';
  isDebt?: boolean;
}

export default function DashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('Asosiy');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [services, setServices] = useState<ServiceRoom[]>([]);
  const [newService, setNewService] = useState({ names: '', roomNumber: '' });

  const [isTariffModalOpen, setIsTariffModalOpen] = useState(false);
  const [tariffs, setTariffs] = useState<Tariff[]>([]);
  const [newTariff, setNewTariff] = useState({
    name: '',
    price: '',
    selectedRoomIds: [] as string[]
  });

  const [selectedSession, setSelectedSession] = useState<Tariff | null>(null);
  const [isSessionDetailOpen, setIsSessionDetailOpen] = useState(false);
  const [editTimes, setEditTimes] = useState({ start: '--:--', end: '--:--' });
  const [paymentType, setPaymentType] = useState<'Naqd' | 'Karta'>('Naqd');

  // Real-time counter logic for active sessions
  const [nowTimestamp, setNowTimestamp] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNowTimestamp(Date.now()), 1000); 
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      router.push('/login');
    } else {
      setIsCheckingAuth(false);
    }
  }, [router]);

  const handleAddService = () => {
    if (!newService.names || !newService.roomNumber) return;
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
    if (!newTariff.name || !newTariff.price || newTariff.selectedRoomIds.length === 0) return;
    const selectedRooms = services.filter(s => newTariff.selectedRoomIds.includes(s.id));
    const roomNums = selectedRooms.map(r => r.roomNumber);
    const allServices = selectedRooms.flatMap(r => r.items);
    const createdTariff: Tariff = {
      id: Math.random().toString(36).substr(2, 9),
      name: newTariff.name,
      hourlyPrice: Number(newTariff.price),
      roomNumbers: Array.from(new Set(roomNums)),
      services: allServices,
      startTime: "--:--",
      endTime: "--:--",
      status: 'pending'
    };
    setTariffs([...tariffs, createdTariff]);
    setNewTariff({ name: '', price: '', selectedRoomIds: [] });
    setIsTariffModalOpen(false);
    toast({ title: "Tarif yaratildi!", description: "Kassa bo'limida yangi seans paydo bo'ldi." });
  };

  const handleStartSession = (sessionId: string) => {
    const now = new Date();
    const startStr = now.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
    setTariffs(prev => prev.map(t => {
      if (t.id === sessionId) {
        const updated = { ...t, startTime: startStr, actualStartTimestamp: Date.now(), status: 'active' as const };
        if (selectedSession?.id === sessionId) setSelectedSession(updated);
        return updated;
      }
      return t;
    }));
    toast({ title: "Vaqt yoqildi!", description: `Seans ${startStr} da boshlandi.` });
  };

  const handleUpdateBookingTimes = () => {
    if (!selectedSession) return;
    setTariffs(prev => prev.map(t => t.id === selectedSession.id ? { ...t, startTime: editTimes.start, endTime: editTimes.end } : t));
    setSelectedSession(prev => prev ? { ...prev, startTime: editTimes.start, endTime: editTimes.end } : null);
    toast({ title: "Vaqtlar yangilandi", description: "Band qilish vaqtlari muvaffaqiyatli saqlandi." });
  };

  const handleStopSession = (sessionId: string) => {
    const finalPrice = selectedSession ? calculateSessionPrice(selectedSession) : 0;
    setTariffs(prev => prev.filter(t => t.id !== sessionId));
    setIsSessionDetailOpen(false);
    toast({ 
      title: "Seans yopildi", 
      description: `To'lov: ${finalPrice.toLocaleString()} UZS (${paymentType}).` 
    });
  };

  const handleCloseWithDebt = (sessionId: string) => {
    const finalPrice = selectedSession ? calculateSessionPrice(selectedSession) : 0;
    setTariffs(prev => prev.filter(t => t.id !== sessionId));
    setIsSessionDetailOpen(false);
    toast({ 
      variant: "destructive",
      title: "Qarzga yopildi", 
      description: `Summa: ${finalPrice.toLocaleString()} UZS qarzlar ro'yxatiga qo'shildi.` 
    });
  };

  const calculateSessionPrice = (tariff: Tariff) => {
    if (tariff.status !== 'active' || !tariff.actualStartTimestamp) return 0;
    const elapsedMs = nowTimestamp - tariff.actualStartTimestamp;
    const elapsedMinutes = Math.floor(elapsedMs / (1000 * 60));
    const pricePerMinute = tariff.hourlyPrice / 60;
    return Math.max(0, Math.floor(elapsedMinutes * pricePerMinute));
  };

  const menuItems = [
    { name: 'Asosiy', icon: LayoutDashboard },
    { name: 'Kassa', icon: Wallet },
    { name: 'Xizmatlar', icon: Wrench },
    { name: 'Tariflar', icon: CreditCard },
    { name: 'Xodimlar', icon: Users },
    { name: 'Analitika', icon: BarChart3 },
  ];

  if (isCheckingAuth) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#051111]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-10 w-10 text-primary animate-spin" />
          <span className="text-primary font-black uppercase tracking-[0.2em] text-[9px]">Yuklanmoqda...</span>
        </div>
      </div>
    );
  }

  const SidebarContent = ({ collapsed = false }) => (
    <div className="flex flex-col h-full">
      <div className={cn("flex flex-col mb-6 transition-all duration-300", collapsed ? "items-center px-0" : "px-1")}>
        <div className={cn("flex items-center w-full", collapsed ? "justify-center" : "justify-between")}>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
              <Gamepad2 className="h-4 w-4 text-primary" />
            </div>
            {!collapsed && (
              <div className="flex flex-col overflow-hidden animate-in fade-in duration-300">
                <span className="font-black text-[13px] text-white leading-tight uppercase tracking-tight whitespace-nowrap">Kivo Game</span>
                <span className="text-[8px] text-primary/70 font-bold uppercase tracking-widest leading-none whitespace-nowrap">Management</span>
              </div>
            )}
          </div>
          {!collapsed && (
            <button 
              onClick={() => setIsCollapsed(true)}
              className="hidden lg:flex h-6 w-6 items-center justify-center rounded-md bg-white/5 border border-white/10 text-[#444f4f] hover:text-primary transition-all"
            >
              <ChevronLeft className="h-3 w-3" />
            </button>
          )}
        </div>
        {collapsed && (
          <button 
            onClick={() => setIsCollapsed(false)}
            className="hidden lg:flex h-7 w-7 mt-3 items-center justify-center rounded-md bg-white/5 border border-white/10 text-[#444f4f] hover:text-primary transition-all"
          >
            <ChevronRightIcon className="h-3 w-3" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => {
              setActiveTab(item.name);
              setIsMobileMenuOpen(false);
            }}
            className={cn(
              "w-full flex items-center rounded-xl transition-all duration-200 group relative overflow-hidden",
              collapsed ? "justify-center p-2.5" : "gap-3 px-3.5 py-2.5",
              activeTab === item.name 
                ? "bg-primary text-black shadow-[0_0_20px_rgba(0,255,255,0.25)]" 
                : "text-[#667070] hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className={cn("h-4.5 w-4.5 shrink-0", activeTab === item.name ? "text-black" : "text-[#667070] group-hover:text-white")} />
            {!collapsed && <span className="text-[13px] font-bold animate-in fade-in duration-300">{item.name}</span>}
          </button>
        ))}
      </nav>

      <div className="mt-auto space-y-3">
        <button className={cn("w-full flex items-center rounded-xl text-[#667070] hover:text-white hover:bg-white/5 transition-all", collapsed ? "justify-center p-2.5" : "gap-3 px-3.5 py-2.5")}>
          <Settings className="h-4.5 w-4.5 shrink-0" />
          {!collapsed && <span className="text-[13px] font-bold animate-in fade-in duration-300">Sozlamalar</span>}
        </button>

        <div className={cn("bg-[#0a1a1a]/50 border border-white/5 rounded-xl flex items-center transition-all duration-300", collapsed ? "p-1 justify-center" : "p-2 justify-between group")}>
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8 border border-primary/20 p-0.5 shrink-0">
              <AvatarImage src="https://picsum.photos/seed/admin/100/100" />
              <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-black">AD</AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex flex-col min-w-0 animate-in fade-in duration-300">
                <span className="text-[11px] font-black text-white truncate">Admin</span>
                <span className="text-[8px] text-primary/60 font-bold uppercase truncate">Online</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#051111] text-white overflow-hidden font-body relative">
      <aside className={cn(
        "hidden lg:flex shrink-0 bg-[#081414] border-r border-white/5 flex-col p-4 z-20 transition-all duration-300",
        isCollapsed ? "w-[78px]" : "w-[220px]"
      )}>
        <SidebarContent collapsed={isCollapsed} />
      </aside>

      <main className="flex-1 flex flex-col relative bg-[#051111] overflow-hidden">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-4 md:px-8 bg-[#051111]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3 flex-1">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden text-primary h-9 w-9">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-[#081414] border-white/5 p-4 w-[240px]">
                <SidebarContent />
              </SheetContent>
            </Sheet>
            <h1 className="text-sm md:text-lg font-black uppercase tracking-tight truncate">{activeTab}</h1>
            <Badge className="bg-primary/5 text-primary border-primary/10 text-[8px] font-black uppercase px-2 py-0.5 flex items-center gap-1.5 whitespace-nowrap">
              <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> LIVE
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <LiveClock />
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8 relative custom-scrollbar">
          {activeTab === 'Kassa' && (
            <div className="animate-in fade-in slide-in-from-bottom-1 duration-500 space-y-6 h-full">
              {tariffs.length === 0 ? (
                <div className="relative rounded-[32px] border border-dashed border-primary/5 min-h-[350px] flex flex-col items-center justify-center text-center bg-[#061414]/20">
                  <div className="space-y-4 flex flex-col items-center">
                    <div className="h-20 w-20 rounded-full border border-primary/5 bg-[#0a1515] flex items-center justify-center shadow-[0_0_30px_rgba(0,255,255,0.02)]">
                         <Receipt className="h-8 w-8 text-primary opacity-30" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-black text-white uppercase tracking-tight">FAOL SEANSLAR YO'Q</h3>
                      <p className="text-[11px] text-[#444f4f] font-medium max-w-[240px] mx-auto leading-relaxed uppercase tracking-tight">
                        Tariflar bo'limidan yangi seans yarating.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
                  {tariffs.map((tariff) => (
                    <div 
                      key={tariff.id} 
                      onClick={() => {
                        setSelectedSession(tariff);
                        setEditTimes({ start: tariff.startTime, end: tariff.endTime });
                        setIsSessionDetailOpen(true);
                      }}
                      className="bg-[#0a1f1f]/60 border border-white/5 rounded-2xl p-5 space-y-4 hover:border-primary/20 transition-all shadow-xl backdrop-blur-sm relative overflow-hidden group cursor-pointer"
                    >
                      <div className="flex items-center justify-between border-b border-white/5 pb-3">
                         <div className="space-y-0.5">
                            <h3 className="text-lg font-black text-white uppercase tracking-tight">XONA {tariff.roomNumbers.join(', ')}</h3>
                            <p className="text-[8px] font-black text-primary/60 uppercase tracking-widest">{tariff.name}</p>
                         </div>
                         <div className={cn(
                           "h-2 w-2 rounded-full transition-all duration-500",
                           tariff.status === 'active' ? "bg-primary animate-pulse shadow-[0_0_10px_#00ffff]" : "bg-white/5"
                         )} />
                      </div>

                      <div className="space-y-4">
                        <div className="p-3 rounded-xl bg-primary/5 border border-primary/10">
                          <p className="text-primary font-black text-base uppercase tracking-tight">
                            {tariff.status === 'active' ? calculateSessionPrice(tariff).toLocaleString() : 0} UZS
                          </p>
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {tariff.services.map((s, i) => (
                              <span key={i} className="text-[7px] font-black text-white/40 uppercase tracking-widest bg-white/5 px-1.5 py-0.5 rounded-sm">{s}</span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2 text-[10px] font-bold text-muted-foreground/60 tracking-tight uppercase">
                           <div className="flex items-center gap-3">
                              <Clock className="h-3.5 w-3.5 text-primary/30" />
                              <span>BOSHLANDI: <span className="text-white/70">{tariff.startTime}</span></span>
                           </div>
                           <div className="flex items-center gap-3">
                              <CalendarIcon className="h-3.5 w-3.5 text-primary/30" />
                              <span>TUGAYDI: <span className="text-white/70">{tariff.endTime}</span></span>
                           </div>
                           <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                              <Hourglass className="h-3.5 w-3.5 text-primary/30" />
                              <span className="text-primary font-black tracking-widest">
                                {tariff.status === 'active' ? "HISOBLANMOQDA..." : "KUTILMOQDA"}
                              </span>
                           </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'Xizmatlar' && (
            <div className="animate-in fade-in slide-in-from-bottom-1 duration-500 space-y-6 min-h-[400px] flex flex-col">
              {services.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-[#061414]/20 border border-dashed border-white/5 rounded-[32px]">
                   <div className="relative mb-6">
                      <div className="h-24 w-24 rounded-full border border-primary/10 bg-primary/5 flex items-center justify-center shadow-[0_0_50px_rgba(0,255,255,0.05)] animate-pulse">
                         <Wrench className="h-10 w-10 text-primary opacity-40" />
                      </div>
                   </div>
                   <h3 className="text-xl font-black text-white uppercase tracking-tight">XIZMATLAR RO'YXATI BO'SH</h3>
                   <p className="text-[11px] text-[#444f4f] font-medium mt-2 max-w-xs leading-relaxed uppercase tracking-tight mb-8">
                     Yangi xona va xizmatlarni qo'shib, boshqaruvni boshlang.
                   </p>
                   <Button 
                    onClick={() => setIsServiceModalOpen(true)}
                    className="h-14 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-2xl shadow-[0_0_30px_rgba(0,255,255,0.3)] hover:bg-primary/90 transition-all flex items-center gap-3 px-10 text-xs"
                  >
                    <Plus className="h-5 w-5" /> XIZMAT QO'SHISH
                  </Button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {services.map((room) => (
                      <div key={room.id} className="bg-[#0a1515] border border-white/5 p-5 rounded-2xl space-y-4 hover:border-primary/20 transition-all shadow-lg group relative overflow-hidden">
                        <div className="flex items-center justify-between border-b border-white/5 pb-3">
                          <div className="flex items-center gap-3">
                             <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-primary/5 border border-primary/20 shadow-[0_0_15px_rgba(0,255,255,0.05)]">
                               <Key className="h-4 w-4 text-primary" />
                             </div>
                             <h4 className="text-lg font-black text-white uppercase tracking-tight">XONA {room.roomNumber}</h4>
                          </div>
                          <button onClick={() => setServices(services.filter(s => s.id !== room.id))} className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-destructive/10 text-destructive/40 hover:text-destructive transition-all">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {room.items.map((item, i) => (
                            <Badge key={i} className="bg-primary/5 text-primary border-primary/20 px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-lg">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setIsServiceModalOpen(true)}
                    className="fixed bottom-10 right-10 h-16 w-16 bg-primary text-black rounded-full shadow-[0_10px_40px_rgba(0,255,255,0.5)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-30 group"
                  >
                    <Plus className="h-8 w-8 transition-transform group-hover:rotate-90" />
                  </button>
                </>
              )}
            </div>
          )}

          {activeTab === 'Tariflar' && (
            <div className="animate-in fade-in slide-in-from-bottom-1 duration-500 space-y-6 min-h-[400px] flex flex-col">
              {tariffs.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-[#061414]/20 border border-dashed border-white/5 rounded-[32px]">
                   <div className="relative mb-6">
                      <div className="h-24 w-24 rounded-full border border-primary/10 bg-primary/5 flex items-center justify-center shadow-[0_0_50px_rgba(0,255,255,0.05)] animate-pulse">
                         <CreditCard className="h-10 w-10 text-primary opacity-40" />
                      </div>
                   </div>
                   <h3 className="text-xl font-black text-white uppercase tracking-tight">TARIFLAR RO'YXATI BO'SH</h3>
                   <p className="text-[11px] text-[#444f4f] font-medium mt-2 max-w-xs leading-relaxed uppercase tracking-tight mb-8">
                     O'yin xonalari uchun maxsus narx paketlarini yarating.
                   </p>
                   <Button 
                    onClick={() => setIsTariffModalOpen(true)}
                    className="h-14 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-2xl shadow-[0_0_30px_rgba(0,255,255,0.3)] hover:bg-primary/90 transition-all flex items-center gap-3 px-10 text-xs"
                  >
                    <PlusCircle className="h-5 w-5" /> YANGI TARIF YARATISH
                  </Button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {tariffs.map((t) => (
                      <div key={t.id} className="bg-[#0a1515] border border-white/5 p-6 rounded-2xl space-y-5 hover:border-primary/20 transition-all shadow-lg group">
                        <div className="space-y-1">
                          <h4 className="text-xl font-black text-white uppercase tracking-tight">{t.name}</h4>
                          <p className="text-primary font-black text-lg tracking-tight">{t.hourlyPrice.toLocaleString()} UZS / SOAT</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-[8px] font-black text-[#444f4f] uppercase tracking-widest">XIZMATLAR:</p>
                          <div className="flex flex-wrap gap-1.5">
                            {t.services.map((svc, i) => (
                              <Badge key={i} variant="outline" className="border-primary/20 text-primary text-[9px] font-black uppercase tracking-tight px-2 py-0.5">
                                {svc}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                          <CalendarIcon className="h-3 w-3 text-primary/40" />
                          <span className="text-[9px] font-black text-white/50 uppercase tracking-widest">XONALAR: {t.roomNumbers.join(', ')}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setIsTariffModalOpen(true)}
                    className="fixed bottom-10 right-10 h-16 w-16 bg-primary text-black rounded-full shadow-[0_10px_40px_rgba(0,255,255,0.5)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-30 group"
                  >
                    <Plus className="h-8 w-8 transition-transform group-hover:rotate-90" />
                  </button>
                </>
              )}
            </div>
          )}

          {activeTab === 'Asosiy' && (
            <div className="animate-in fade-in duration-500 space-y-8">
              <div className="space-y-1">
                <h2 className="text-xl md:text-3xl font-black text-white uppercase tracking-tight">BOSH BASHQARUV</h2>
                <p className="text-[11px] text-[#667070] font-medium uppercase tracking-widest">Tizim holati va umumiy statistika</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  { label: 'Faol seanslar', value: tariffs.filter(t => t.status === 'active').length.toString(), change: 'LIVE TRACKING', icon: Monitor },
                  { label: 'Xonalar soni', value: services.length.toString(), change: 'STABLE CONNECTION', icon: Database },
                  { label: 'Kutilayotgan', value: tariffs.filter(t => t.status === 'pending').length.toString(), change: 'UPCOMING SESSIONS', icon: History },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#0a1a1a] border border-white/5 p-6 rounded-2xl relative overflow-hidden group hover:border-primary/30 transition-all shadow-xl">
                    <div className="flex justify-between items-start mb-6">
                      <div className="space-y-1">
                        <p className="text-[9px] font-black text-[#667070] uppercase tracking-[0.2em]">{card.label}</p>
                        <h3 className="text-3xl md:text-4xl font-black text-white tracking-tighter">{card.value}</h3>
                      </div>
                      <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary/5 border border-primary/20 shadow-[0_0_20px_rgba(0,255,255,0.05)]">
                        <card.icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[9px] font-black text-primary uppercase tracking-[0.2em]">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                      {card.change}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <Dialog open={isSessionDetailOpen} onOpenChange={setIsSessionDetailOpen}>
          <DialogContent className="bg-[#0a1a1a] border-white/10 text-white max-w-2xl rounded-[24px] p-0 shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden">
            <DialogHeader className="p-6 border-b border-white/5 bg-[#0d1f1f]/30">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <DialogTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                    <span className="text-primary">XONA {selectedSession?.roomNumbers.join(', ')}</span>
                    <Badge className={cn(
                      "h-6 px-3 font-black uppercase tracking-widest rounded-lg text-[8px] border-none shadow-none",
                      selectedSession?.status === 'active' ? "bg-primary text-black" : "bg-white/5 text-white/40"
                    )}>
                      {selectedSession?.status === 'active' ? 'FAOL SEANS' : 'KUTILMOQDA'}
                    </Badge>
                  </DialogTitle>
                  <DialogDescription className="text-[10px] text-muted-foreground/50 font-medium uppercase tracking-[0.2em]">
                    Boshqaruv markazi / {selectedSession?.name}
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
            
            <div className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="space-y-4">
                    <p className="text-[9px] font-black text-primary uppercase tracking-[0.3em] flex items-center gap-2">
                       <Zap className="h-3 w-3" /> BIRIKTIRILGAN XIZMATLAR
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedSession?.services.map((svc, i) => (
                        <div key={i} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[10px] font-bold text-white/80 uppercase tracking-tight">
                          {svc}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#0d1f1f]/50 border border-primary/10 space-y-5">
                    <p className="text-[9px] font-black text-primary uppercase tracking-[0.3em]">BAND QILISH VAQTI</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[8px] font-bold text-white/40 uppercase tracking-widest">BOSHLANISH:</Label>
                        <div className="relative group">
                          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-primary/40" />
                          <Input 
                            type="time" 
                            value={editTimes.start}
                            onChange={(e) => setEditTimes({...editTimes, start: e.target.value})}
                            className="h-10 pl-9 bg-[#051111] border-white/5 text-xs font-black text-primary rounded-xl focus:border-primary/50 transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[8px] font-bold text-white/40 uppercase tracking-widest">TUGASH:</Label>
                        <div className="relative group">
                          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-primary/40" />
                          <Input 
                            type="time" 
                            value={editTimes.end}
                            onChange={(e) => setEditTimes({...editTimes, end: e.target.value})}
                            className="h-10 pl-9 bg-[#051111] border-white/5 text-xs font-black text-primary rounded-xl focus:border-primary/50 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    <Button onClick={handleUpdateBookingTimes} className="w-full h-10 text-[9px] bg-primary/10 hover:bg-primary text-primary hover:text-black border border-primary/20 font-black uppercase tracking-[0.2em] rounded-xl transition-all">
                      VAQTNI SAQLASH
                    </Button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-[#051111] border border-white/5 rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-2 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-30 group-hover:opacity-100 transition-opacity" />
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">HISOBLANMOQDA</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-black text-white tracking-tighter">
                        {selectedSession ? (selectedSession.status === 'active' ? calculateSessionPrice(selectedSession) : 0).toLocaleString() : 0}
                      </span>
                      <span className="text-xs font-black text-white/20 uppercase">UZS</span>
                    </div>
                    {selectedSession?.status === 'active' && (
                      <div className="flex items-center gap-2 mt-4 text-[8px] font-black text-primary/60 uppercase tracking-widest bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                        Daqiqabay hisob
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 h-[120px]">
                    <Button 
                      onClick={() => selectedSession && handleStartSession(selectedSession.id)}
                      disabled={selectedSession?.status === 'active'}
                      className={cn(
                        "h-full flex flex-col items-center justify-center gap-3 rounded-2xl font-black uppercase tracking-[0.2em] transition-all",
                        selectedSession?.status === 'active' 
                          ? "bg-white/5 text-white/20 border border-white/5" 
                          : "bg-primary text-black shadow-[0_10px_30px_rgba(0,255,255,0.2)] hover:scale-[1.02] hover:bg-primary/90"
                      )}
                    >
                      <PlayCircle className="h-7 w-7" />
                      <span className="text-[10px]">VAQT YOQISH</span>
                    </Button>
                    <Button 
                      onClick={() => selectedSession && handleStopSession(selectedSession.id)}
                      className="h-full bg-white/5 hover:bg-destructive hover:text-white border border-white/10 text-white/60 font-black uppercase tracking-[0.2em] rounded-2xl transition-all flex flex-col items-center justify-center gap-3"
                    >
                      <StopCircle className="h-7 w-7" />
                      <span className="text-[10px]">YOPISH</span>
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Button 
                      onClick={() => selectedSession && handleCloseWithDebt(selectedSession.id)}
                      variant="outline" 
                      className="h-12 border-white/10 text-[9px] font-black text-white/50 uppercase tracking-widest hover:bg-destructive hover:text-white hover:border-destructive rounded-xl flex items-center gap-2 transition-all"
                    >
                       <Banknote className="h-4 w-4" /> QARZGA YOPISH
                    </Button>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="h-12 border-white/10 text-[9px] font-black text-primary uppercase tracking-widest hover:bg-primary/10 rounded-xl flex items-center gap-2">
                           <Coins className="h-4 w-4" /> {paymentType}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-[#0a1a1a] border-white/10 text-white min-w-[140px]">
                        <DropdownMenuItem onClick={() => setPaymentType('Naqd')} className="flex items-center justify-between font-black uppercase tracking-widest text-[9px] focus:bg-primary/10 focus:text-primary">
                          NAQD {paymentType === 'Naqd' && <Check className="h-3 w-3" />}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setPaymentType('Karta')} className="flex items-center justify-between font-black uppercase tracking-widest text-[9px] focus:bg-primary/10 focus:text-primary">
                          KARTA {paymentType === 'Karta' && <Check className="h-3 w-3" />}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            </div>

            <footer className="p-4 bg-[#051111] border-t border-white/5 flex items-center justify-center gap-4">
               <AlertCircle className="h-3 w-3 text-white/20" />
               <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em]">Kivo Management Secure Protocol v2.4</span>
            </footer>
          </DialogContent>
        </Dialog>

        <Dialog open={isServiceModalOpen} onOpenChange={setIsServiceModalOpen}>
          <DialogContent className="bg-[#0a1f1f] border-white/5 text-white max-w-sm rounded-[28px] p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <DialogHeader className="space-y-2">
              <DialogTitle className="text-xl font-black uppercase tracking-tighter">YANGI XIZMAT</DialogTitle>
              <DialogDescription className="text-[10px] text-muted-foreground/60 font-medium uppercase tracking-widest">Hona va jihozlarni biriktiring.</DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-6">
              <div className="space-y-2">
                <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60">Xizmat Nomlari (mas: PS5, PS4)</Label>
                <Input 
                  placeholder="Kiriting..." 
                  value={newService.names}
                  onChange={(e) => setNewService({...newService, names: e.target.value})}
                  className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60">Hona Raqami</Label>
                <Input 
                  type="number"
                  placeholder="M: 1" 
                  value={newService.roomNumber}
                  onChange={(e) => setNewService({...newService, roomNumber: e.target.value})}
                  className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm"
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddService} className="w-full h-12 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-xl shadow-[0_5px_20px_rgba(0,255,255,0.2)] hover:bg-primary/90 transition-all active:scale-[0.98] text-xs">
                SAQLASH
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={isTariffModalOpen} onOpenChange={setIsTariffModalOpen}>
          <DialogContent className="bg-[#0a1f1f] border-white/5 text-white max-w-lg rounded-[28px] p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <DialogHeader className="space-y-2">
              <DialogTitle className="text-xl font-black uppercase tracking-tighter">YANGI TARIF</DialogTitle>
              <DialogDescription className="text-[10px] text-muted-foreground/60 font-medium uppercase tracking-widest">Narx paketlari asosida yarating.</DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-6">
              <div className="space-y-2">
                <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60">Tarif Nomi</Label>
                <Input 
                  placeholder="M: VIP Seans" 
                  value={newTariff.name}
                  onChange={(e) => setNewTariff({...newTariff, name: e.target.value})}
                  className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60">SOATLIK Narxi (UZS)</Label>
                <Input 
                  type="number"
                  placeholder="M: 50000" 
                  value={newTariff.price}
                  onChange={(e) => setNewTariff({...newTariff, price: e.target.value})}
                  className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60">Xizmatlarni Tanlang (Xona avtomatik aniqlanadi)</Label>
                <div className="grid grid-cols-1 gap-2 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                  {services.length === 0 ? (
                    <div className="py-6 text-center border border-white/5 rounded-xl bg-white/5">
                      <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Xizmatlar yo'q</p>
                    </div>
                  ) : (
                    services.map((room) => (
                      <div 
                        key={room.id} 
                        onClick={() => {
                          const isSelected = newTariff.selectedRoomIds.includes(room.id);
                          setNewTariff({...newTariff, selectedRoomIds: isSelected 
                            ? newTariff.selectedRoomIds.filter(id => id !== room.id)
                            : [...newTariff.selectedRoomIds, room.id]
                          });
                        }}
                        className={cn(
                          "flex items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer group relative overflow-hidden",
                          newTariff.selectedRoomIds.includes(room.id)
                            ? "bg-primary/10 border-primary/50 shadow-[0_0_15px_rgba(0,255,255,0.1)]" 
                            : "bg-[#051111] border-white/5 hover:border-primary/20"
                        )}
                      >
                        <div className="flex items-center gap-3 z-10">
                          <div className={cn(
                            "h-8 w-8 flex items-center justify-center rounded-lg border transition-colors",
                            newTariff.selectedRoomIds.includes(room.id) ? "bg-primary/20 border-primary/30" : "bg-white/5 border-white/10"
                          )}>
                             <Zap className={cn("h-4 w-4", newTariff.selectedRoomIds.includes(room.id) ? "text-primary" : "text-muted-foreground/30")} />
                          </div>
                          <div className="flex flex-col">
                            <span className={cn("text-xs font-black uppercase tracking-tight", newTariff.selectedRoomIds.includes(room.id) ? "text-primary" : "text-white/80")}>
                              {room.items.join(', ')}
                            </span>
                            <span className="text-[8px] font-black text-muted-foreground/30 uppercase tracking-widest">
                              XONA {room.roomNumber}
                            </span>
                          </div>
                        </div>
                        {newTariff.selectedRoomIds.includes(room.id) && (
                          <div className="h-5 w-5 rounded-full bg-primary flex items-center justify-center shadow-[0_0_10px_#00ffff] z-10">
                             <Check className="h-3 w-3 text-black font-black" />
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddTariff} className="w-full h-12 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-xl shadow-[0_5px_20px_rgba(0,255,255,0.2)] hover:bg-primary/90 transition-all active:scale-[0.98] text-xs">
                TASDIQLASH
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <footer className="h-12 border-t border-white/5 flex items-center justify-between px-8 bg-[#051111] z-10 shrink-0">
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_#00ffff]" />
                <span className="text-[8px] font-black text-[#444f4f] uppercase tracking-[0.3em]">SECURE CLOUD ENGINE</span>
             </div>
          </div>
          <div className="text-[8px] font-black text-[#444f4f] uppercase tracking-[0.3em] hover:text-primary cursor-pointer transition-colors">
            © 2024 KIVO HUB v2.4.0
          </div>
        </footer>
      </main>
    </div>
  );
}
