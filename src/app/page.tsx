'use client';

import React, { useEffect, useState, useMemo } from 'react';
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
    <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-primary/20 bg-primary/5 min-w-[90px] justify-center shadow-[0_0_10px_rgba(0,255,255,0.03)]">
      <div className="h-1 w-1 rounded-full bg-primary animate-pulse shadow-[0_0_5px_#00ffff]" />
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

const SessionPrice = ({ tariff }: { tariff: Tariff }) => {
  const [price, setPrice] = useState(0);

  useEffect(() => {
    if (tariff.status !== 'active' || !tariff.actualStartTimestamp) {
      setPrice(0);
      return;
    }

    const updatePrice = () => {
      const elapsedMs = Date.now() - (tariff.actualStartTimestamp || 0);
      const elapsedMinutes = Math.floor(elapsedMs / (1000 * 60));
      const pricePerMinute = tariff.hourlyPrice / 60;
      setPrice(Math.max(0, Math.floor(elapsedMinutes * pricePerMinute)));
    };

    updatePrice();
    const interval = setInterval(updatePrice, 1000);
    return () => clearInterval(interval);
  }, [tariff]);

  return <span>{price.toLocaleString()}</span>;
};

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
    const startTimeStamp = Date.now();
    
    setTariffs(prev => prev.map(t => {
      if (t.id === sessionId) {
        const updated = { ...t, startTime: startStr, actualStartTimestamp: startTimeStamp, status: 'active' as const };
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

  const calculateFinalPrice = (tariff: Tariff) => {
    if (tariff.status !== 'active' || !tariff.actualStartTimestamp) return 0;
    const elapsedMs = Date.now() - tariff.actualStartTimestamp;
    const elapsedMinutes = Math.floor(elapsedMs / (1000 * 60));
    const pricePerMinute = tariff.hourlyPrice / 60;
    return Math.max(0, Math.floor(elapsedMinutes * pricePerMinute));
  };

  const handleStopSession = (sessionId: string) => {
    const sessionToStop = tariffs.find(t => t.id === sessionId);
    const finalPrice = sessionToStop ? calculateFinalPrice(sessionToStop) : 0;
    
    setTariffs(prev => prev.filter(t => t.id !== sessionId));
    setIsSessionDetailOpen(false);
    toast({ 
      title: "Seans yopildi", 
      description: `To'lov: ${finalPrice.toLocaleString()} UZS (${paymentType}).` 
    });
  };

  const handleCloseWithDebt = (sessionId: string) => {
    const sessionToStop = tariffs.find(t => t.id === sessionId);
    const finalPrice = sessionToStop ? calculateFinalPrice(sessionToStop) : 0;
    
    setTariffs(prev => prev.filter(t => t.id !== sessionId));
    setIsSessionDetailOpen(false);
    toast({ 
      variant: "destructive",
      title: "Qarzga yopildi", 
      description: `Summa: ${finalPrice.toLocaleString()} UZS qarzlar ro'yxatiga qo'shildi.` 
    });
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
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <span className="text-primary font-black uppercase tracking-[0.2em] text-[8px]">Yuklanmoqda...</span>
        </div>
      </div>
    );
  }

  const SidebarContent = ({ collapsed = false }) => (
    <div className="flex flex-col h-full">
      <div className={cn("flex flex-col mb-4 transition-all duration-300", collapsed ? "items-center px-0" : "px-1")}>
        <div className={cn("flex items-center w-full", collapsed ? "justify-center" : "justify-between")}>
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 shrink-0 flex items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
              <Gamepad2 className="h-3.5 w-3.5 text-primary" />
            </div>
            {!collapsed && (
              <div className="flex flex-col overflow-hidden animate-in fade-in duration-300">
                <span className="font-black text-[12px] text-white leading-tight uppercase tracking-tight whitespace-nowrap">Kivo Game</span>
                <span className="text-[7px] text-primary/70 font-bold uppercase tracking-widest leading-none whitespace-nowrap">Management</span>
              </div>
            )}
          </div>
        </div>
        {!collapsed && (
          <button 
            onClick={() => setIsCollapsed(true)}
            className="hidden lg:flex mt-4 h-6 w-full items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#444f4f] hover:text-primary transition-all text-[8px] font-black uppercase tracking-widest"
          >
            YOPISH
          </button>
        )}
        {collapsed && (
          <button 
            onClick={() => setIsCollapsed(false)}
            className="hidden lg:flex h-7 w-7 mt-3 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#444f4f] hover:text-primary transition-all"
          >
            <ChevronRightIcon className="h-3.5 w-3.5" />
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
              collapsed ? "justify-center p-2" : "gap-3 px-3 py-2",
              activeTab === item.name 
                ? "bg-primary text-black shadow-[0_0_15px_rgba(0,255,255,0.2)]" 
                : "text-[#667070] hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className={cn("h-4 w-4 shrink-0", activeTab === item.name ? "text-black" : "text-[#667070] group-hover:text-white")} />
            {!collapsed && <span className="text-[12px] font-bold animate-in fade-in duration-300">{item.name}</span>}
          </button>
        ))}
      </nav>

      <div className="mt-auto space-y-2">
        <button className={cn("w-full flex items-center rounded-xl text-[#667070] hover:text-white hover:bg-white/5 transition-all", collapsed ? "justify-center p-2" : "gap-3 px-3 py-2")}>
          <Settings className="h-4 w-4 shrink-0" />
          {!collapsed && <span className="text-[12px] font-bold animate-in fade-in duration-300">Sozlamalar</span>}
        </button>

        <div className={cn("bg-[#0a1a1a]/50 border border-white/5 rounded-xl flex items-center transition-all duration-300", collapsed ? "p-1 justify-center" : "p-2 justify-between group")}>
          <div className="flex items-center gap-2 min-w-0">
            <Avatar className="h-6 w-6 border border-primary/20 p-0.5 shrink-0">
              <AvatarImage src="https://picsum.photos/seed/admin/100/100" />
              <AvatarFallback className="bg-primary/10 text-primary text-[8px] font-black">AD</AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex flex-col min-w-0 animate-in fade-in duration-300">
                <span className="text-[10px] font-black text-white truncate">Admin</span>
                <span className="text-[7px] text-primary/60 font-bold uppercase truncate">Online</span>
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
        "hidden lg:flex shrink-0 bg-[#081414] border-r border-white/5 flex-col p-3 z-20 transition-all duration-300",
        isCollapsed ? "w-[64px]" : "w-[180px]"
      )}>
        <SidebarContent collapsed={isCollapsed} />
      </aside>

      <main className="flex-1 flex flex-col relative bg-[#051111] overflow-hidden">
        <header className="h-12 border-b border-white/5 flex items-center justify-between px-4 md:px-6 bg-[#051111]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-2 flex-1">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden text-primary h-8 w-8">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-[#081414] border-white/5 p-3 w-[200px]">
                <SidebarContent />
              </SheetContent>
            </Sheet>
            <h1 className="text-xs md:text-sm font-black uppercase tracking-tight truncate">{activeTab}</h1>
            <Badge className="bg-primary/5 text-primary border-primary/10 text-[7px] font-black uppercase px-1.5 py-0 flex items-center gap-1 whitespace-nowrap">
              <div className="h-1 w-1 rounded-full bg-primary animate-pulse" /> LIVE
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <LiveClock />
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-6 relative custom-scrollbar">
          {activeTab === 'Kassa' && (
            <div className="animate-in fade-in slide-in-from-bottom-1 duration-500 space-y-4 h-full">
              {tariffs.length === 0 ? (
                <div className="relative rounded-[24px] border border-dashed border-primary/5 min-h-[300px] flex flex-col items-center justify-center text-center bg-[#061414]/20">
                  <div className="space-y-3 flex flex-col items-center">
                    <div className="h-16 w-16 rounded-full border border-primary/5 bg-[#0a1515] flex items-center justify-center">
                         <Receipt className="h-6 w-6 text-primary opacity-30" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-black text-white uppercase tracking-tight">FAOL SEANSLAR YO'Q</h3>
                      <p className="text-[9px] text-[#444f4f] font-medium max-w-[180px] mx-auto leading-relaxed uppercase tracking-tight">
                        Tariflar bo'limidan yangi seans yarating.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
                  {tariffs.map((tariff) => (
                    <div 
                      key={tariff.id} 
                      onClick={() => {
                        setSelectedSession(tariff);
                        setEditTimes({ start: tariff.startTime, end: tariff.endTime });
                        setIsSessionDetailOpen(true);
                      }}
                      className="bg-[#0a1f1f]/60 border border-white/5 rounded-xl p-4 space-y-3 hover:border-primary/20 transition-all shadow-lg backdrop-blur-sm relative overflow-hidden group cursor-pointer"
                    >
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                         <div className="space-y-0.5">
                            <h3 className="text-sm font-black text-white uppercase tracking-tight">XONA {tariff.roomNumbers.join(', ')}</h3>
                            <p className="text-[7px] font-black text-primary/60 uppercase tracking-widest">{tariff.name}</p>
                         </div>
                         <div className={cn(
                           "h-1.5 w-1.5 rounded-full transition-all duration-500",
                           tariff.status === 'active' ? "bg-primary animate-pulse shadow-[0_0_8px_#00ffff]" : "bg-white/5"
                         )} />
                      </div>

                      <div className="space-y-3">
                        <div className="p-2 rounded-lg bg-primary/5 border border-primary/10">
                          <p className="text-primary font-black text-sm uppercase tracking-tight">
                            {tariff.status === 'active' ? <SessionPrice tariff={tariff} /> : '0'} UZS
                          </p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {tariff.services.map((s, i) => (
                              <span key={i} className="text-[6px] font-black text-white/40 uppercase tracking-widest bg-white/5 px-1 py-0.5 rounded-sm">{s}</span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1.5 text-[8px] font-bold text-muted-foreground/60 tracking-tight uppercase">
                           <div className="flex items-center gap-2">
                              <Clock className="h-3 w-3 text-primary/30" />
                              <span>BOSHLANDI: <span className="text-white/70">{tariff.startTime}</span></span>
                           </div>
                           <div className="flex items-center gap-2">
                              <CalendarIcon className="h-3 w-3 text-primary/30" />
                              <span>TUGAYDI: <span className="text-white/70">{tariff.endTime}</span></span>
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
            <div className="animate-in fade-in slide-in-from-bottom-1 duration-500 space-y-4 min-h-[300px] flex flex-col">
              {services.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-[#061414]/20 border border-dashed border-white/5 rounded-[24px]">
                   <div className="relative mb-4">
                      <div className="h-16 w-16 rounded-full border border-primary/10 bg-primary/5 flex items-center justify-center shadow-[0_0_30px_rgba(0,255,255,0.05)]">
                         <Wrench className="h-7 w-7 text-primary opacity-40" />
                      </div>
                   </div>
                   <h3 className="text-sm font-black text-white uppercase tracking-tight">XIZMATLAR RO'YXATI BO'SH</h3>
                   <p className="text-[9px] text-[#444f4f] font-medium mt-1 max-w-[160px] leading-relaxed uppercase tracking-tight mb-6">
                     Yangi xona va xizmatlarni qo'shib, boshqaruvni boshlang.
                   </p>
                   <Button 
                    onClick={() => setIsServiceModalOpen(true)}
                    className="h-10 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-xl shadow-[0_0_20px_rgba(0,255,255,0.2)] hover:bg-primary/90 transition-all flex items-center gap-2 px-6 text-[9px]"
                  >
                    <Plus className="h-3.5 w-3.5" /> XIZMAT QO'SHISH
                  </Button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {services.map((room) => (
                      <div key={room.id} className="bg-[#0a1515] border border-white/5 p-4 rounded-xl space-y-3 hover:border-primary/20 transition-all shadow-md group relative overflow-hidden">
                        <div className="flex items-center justify-between border-b border-white/5 pb-2">
                          <div className="flex items-center gap-2">
                             <div className="h-7 w-7 flex items-center justify-center rounded-lg bg-primary/5 border border-primary/20 shadow-[0_0_10px_rgba(0,255,255,0.05)]">
                               <Key className="h-3 w-3 text-primary" />
                             </div>
                             <h4 className="text-sm font-black text-white uppercase tracking-tight">XONA {room.roomNumber}</h4>
                          </div>
                          <button onClick={() => setServices(services.filter(s => s.id !== room.id))} className="h-6 w-6 flex items-center justify-center rounded-lg hover:bg-destructive/10 text-destructive/40 hover:text-destructive transition-all">
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {room.items.map((item, i) => (
                            <Badge key={i} className="bg-primary/5 text-primary border-primary/20 px-2 py-0.5 text-[8px] font-black uppercase tracking-widest rounded-md">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setIsServiceModalOpen(true)}
                    className="fixed bottom-6 right-6 h-12 w-12 bg-primary text-black rounded-full shadow-[0_5px_20px_rgba(0,255,255,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-30 group"
                  >
                    <Plus className="h-6 w-6 transition-transform group-hover:rotate-90" />
                  </button>
                </>
              )}
            </div>
          )}

          {activeTab === 'Tariflar' && (
            <div className="animate-in fade-in slide-in-from-bottom-1 duration-500 space-y-4 min-h-[300px] flex flex-col">
              {tariffs.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-[#061414]/20 border border-dashed border-white/5 rounded-[24px]">
                   <div className="relative mb-4">
                      <div className="h-16 w-16 rounded-full border border-primary/10 bg-primary/5 flex items-center justify-center shadow-[0_0_30px_rgba(0,255,255,0.05)]">
                         <CreditCard className="h-7 w-7 text-primary opacity-40" />
                      </div>
                   </div>
                   <h3 className="text-sm font-black text-white uppercase tracking-tight">TARIFLAR RO'YXATI BO'SH</h3>
                   <p className="text-[9px] text-[#444f4f] font-medium mt-1 max-w-[160px] leading-relaxed uppercase tracking-tight mb-6">
                     O'yin xonalari uchun maxsus narx paketlarini yarating.
                   </p>
                   <Button 
                    onClick={() => setIsTariffModalOpen(true)}
                    className="h-10 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-xl shadow-[0_0_20px_rgba(0,255,255,0.2)] hover:bg-primary/90 transition-all flex items-center gap-2 px-6 text-[9px]"
                  >
                    <PlusCircle className="h-3.5 w-3.5" /> YANGI TARIF YARATISH
                  </Button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {tariffs.map((t) => (
                      <div key={t.id} className="bg-[#0a1515] border border-white/5 p-4 rounded-xl space-y-3 hover:border-primary/20 transition-all shadow-md group">
                        <div className="space-y-0.5">
                          <h4 className="text-sm font-black text-white uppercase tracking-tight">{t.name}</h4>
                          <p className="text-primary font-black text-xs tracking-tight">{t.hourlyPrice.toLocaleString()} UZS / SOAT</p>
                        </div>
                        <div className="space-y-1.5">
                          <p className="text-[7px] font-black text-[#444f4f] uppercase tracking-widest">XIZMATLAR:</p>
                          <div className="flex flex-wrap gap-1">
                            {t.services.map((svc, i) => (
                              <Badge key={i} variant="outline" className="border-primary/20 text-primary text-[7px] font-black uppercase tracking-tight px-1.5 py-0">
                                {svc}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 pt-2 border-t border-white/5">
                          <CalendarIcon className="h-2.5 w-2.5 text-primary/40" />
                          <span className="text-[8px] font-black text-white/50 uppercase tracking-widest">XONALAR: {t.roomNumbers.join(', ')}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setIsTariffModalOpen(true)}
                    className="fixed bottom-6 right-6 h-12 w-12 bg-primary text-black rounded-full shadow-[0_5px_20px_rgba(0,255,255,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-30 group"
                  >
                    <Plus className="h-6 w-6 transition-transform group-hover:rotate-90" />
                  </button>
                </>
              )}
            </div>
          )}

          {activeTab === 'Asosiy' && (
            <div className="animate-in fade-in duration-500 space-y-6">
              <div className="space-y-0.5">
                <h2 className="text-sm md:text-lg font-black text-white uppercase tracking-tight">BOSH BASHQARUV</h2>
                <p className="text-[9px] text-[#667070] font-medium uppercase tracking-widest">Tizim holati va umumiy statistika</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Faol seanslar', value: tariffs.filter(t => t.status === 'active').length.toString(), change: 'LIVE TRACKING', icon: Monitor },
                  { label: 'Xonalar soni', value: services.length.toString(), change: 'STABLE CONNECTION', icon: Database },
                  { label: 'Kutilayotgan', value: tariffs.filter(t => t.status === 'pending').length.toString(), change: 'UPCOMING SESSIONS', icon: History },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#0a1a1a] border border-white/5 p-4 rounded-xl relative overflow-hidden group hover:border-primary/30 transition-all shadow-md">
                    <div className="flex justify-between items-start mb-4">
                      <div className="space-y-0.5">
                        <p className="text-[8px] font-black text-[#667070] uppercase tracking-[0.2em]">{card.label}</p>
                        <h3 className="text-xl md:text-2xl font-black text-white tracking-tighter">{card.value}</h3>
                      </div>
                      <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-primary/5 border border-primary/20 shadow-[0_0_10px_rgba(0,255,255,0.05)]">
                        <card.icon className="h-4 w-4 text-primary" />
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[8px] font-black text-primary uppercase tracking-[0.2em]">
                      <div className="h-1 w-1 rounded-full bg-primary animate-pulse" />
                      {card.change}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <Dialog open={isSessionDetailOpen} onOpenChange={setIsSessionDetailOpen}>
          <DialogContent className="bg-[#0a1a1a] border-white/10 text-white max-w-lg rounded-[20px] p-0 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden">
            <DialogHeader className="p-4 border-b border-white/5 bg-[#0d1f1f]/30">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <DialogTitle className="text-sm font-black uppercase tracking-tight flex items-center gap-2">
                    <span className="text-primary">XONA {selectedSession?.roomNumbers.join(', ')}</span>
                    <Badge className={cn(
                      "h-5 px-2 font-black uppercase tracking-widest rounded-md text-[7px] border-none shadow-none",
                      selectedSession?.status === 'active' ? "bg-primary text-black" : "bg-white/5 text-white/40"
                    )}>
                      {selectedSession?.status === 'active' ? 'FAOL SEANS' : 'KUTILMOQDA'}
                    </Badge>
                  </DialogTitle>
                  <DialogDescription className="text-[8px] text-muted-foreground/50 font-medium uppercase tracking-[0.2em]">
                    Boshqaruv markazi / {selectedSession?.name}
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-[8px] font-black text-primary uppercase tracking-[0.3em] flex items-center gap-1.5">
                       <Zap className="h-2.5 w-2.5" /> BIRIKTIRILGAN XIZMATLAR
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedSession?.services.map((svc, i) => (
                        <div key={i} className="px-2 py-1 rounded-md bg-white/5 border border-white/5 text-[8px] font-bold text-white/80 uppercase tracking-tight">
                          {svc}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0d1f1f]/50 border border-primary/10 space-y-4">
                    <p className="text-[8px] font-black text-primary uppercase tracking-[0.3em]">BAND QILISH VAQTI</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label className="text-[7px] font-bold text-white/40 uppercase tracking-widest">BOSHLANISH:</Label>
                        <div className="relative group">
                          <Clock className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-primary/40" />
                          <Input 
                            type="time" 
                            value={editTimes.start}
                            onChange={(e) => setEditTimes({...editTimes, start: e.target.value})}
                            className="h-8 pl-8 bg-[#051111] border-white/5 text-[9px] font-black text-primary rounded-lg focus:border-primary/50 transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-[7px] font-bold text-white/40 uppercase tracking-widest">TUGASH:</Label>
                        <div className="relative group">
                          <Clock className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-primary/40" />
                          <Input 
                            type="time" 
                            value={editTimes.end}
                            onChange={(e) => setEditTimes({...editTimes, end: e.target.value})}
                            className="h-8 pl-8 bg-[#051111] border-white/5 text-[9px] font-black text-primary rounded-lg focus:border-primary/50 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    <Button onClick={handleUpdateBookingTimes} className="w-full h-8 text-[8px] bg-primary/10 hover:bg-primary text-primary hover:text-black border border-primary/20 font-black uppercase tracking-[0.2em] rounded-lg transition-all">
                      VAQTNI SAQLASH
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-[#051111] border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-1 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-30 group-hover:opacity-100 transition-opacity" />
                    <p className="text-[8px] font-black text-primary uppercase tracking-[0.4em]">HISOBLANMOQDA</p>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-black text-white tracking-tighter">
                        {selectedSession ? (selectedSession.status === 'active' ? <SessionPrice tariff={selectedSession} /> : '0') : '0'}
                      </span>
                      <span className="text-[9px] font-black text-white/20 uppercase">UZS</span>
                    </div>
                    {selectedSession?.status === 'active' && (
                      <div className="flex items-center gap-1.5 mt-2 text-[7px] font-black text-primary/60 uppercase tracking-widest bg-primary/5 px-2 py-0.5 rounded-full border border-primary/10">
                        <div className="h-1 w-1 rounded-full bg-primary animate-pulse" />
                        Daqiqabay hisob
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3 h-[90px]">
                    <Button 
                      onClick={() => selectedSession && handleStartSession(selectedSession.id)}
                      disabled={selectedSession?.status === 'active'}
                      className={cn(
                        "h-full flex flex-col items-center justify-center gap-2 rounded-xl font-black uppercase tracking-[0.2em] transition-all",
                        selectedSession?.status === 'active' 
                          ? "bg-white/5 text-white/20 border border-white/5" 
                          : "bg-primary text-black shadow-[0_5px_20px_rgba(0,255,255,0.2)] hover:scale-[1.02] hover:bg-primary/90"
                      )}
                    >
                      <PlayCircle className="h-5 w-5" />
                      <span className="text-[9px]">VAQT YOQISH</span>
                    </Button>
                    <Button 
                      onClick={() => selectedSession && handleStopSession(selectedSession.id)}
                      className="h-full bg-white/5 hover:bg-destructive hover:text-white border border-white/10 text-white/60 font-black uppercase tracking-[0.2em] rounded-xl transition-all flex flex-col items-center justify-center gap-2"
                    >
                      <StopCircle className="h-5 w-5" />
                      <span className="text-[9px]">YOPISH</span>
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      onClick={() => selectedSession && handleCloseWithDebt(selectedSession.id)}
                      variant="outline" 
                      className="h-9 border-white/10 text-[8px] font-black text-white/50 uppercase tracking-widest hover:bg-destructive hover:text-white hover:border-destructive rounded-lg flex items-center gap-1.5 transition-all"
                    >
                       <Banknote className="h-3.5 w-3.5" /> QARZGA YOPISH
                    </Button>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="h-9 border-white/10 text-[8px] font-black text-primary uppercase tracking-widest hover:bg-primary/10 rounded-lg flex items-center gap-1.5">
                           <Coins className="h-3.5 w-3.5" /> {paymentType}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-[#0a1a1a] border-white/10 text-white min-w-[120px]">
                        <DropdownMenuItem onClick={() => setPaymentType('Naqd')} className="flex items-center justify-between font-black uppercase tracking-widest text-[8px] focus:bg-primary/10 focus:text-primary">
                          NAQD {paymentType === 'Naqd' && <Check className="h-2.5 w-2.5" />}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setPaymentType('Karta')} className="flex items-center justify-between font-black uppercase tracking-widest text-[8px] focus:bg-primary/10 focus:text-primary">
                          KARTA {paymentType === 'Karta' && <Check className="h-2.5 w-2.5" />}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            </div>

            <footer className="p-3 bg-[#051111] border-t border-white/5 flex items-center justify-center gap-3">
               <AlertCircle className="h-2.5 w-2.5 text-white/20" />
               <span className="text-[7px] font-black text-white/20 uppercase tracking-[0.4em]">Kivo Management Secure Protocol v2.4</span>
            </footer>
          </DialogContent>
        </Dialog>

        <Dialog open={isServiceModalOpen} onOpenChange={setIsServiceModalOpen}>
          <DialogContent className="bg-[#0a1f1f] border-white/5 text-white max-w-sm rounded-[24px] p-6 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <DialogHeader className="space-y-1">
              <DialogTitle className="text-sm font-black uppercase tracking-tighter">YANGI XIZMAT</DialogTitle>
              <DialogDescription className="text-[8px] text-muted-foreground/60 font-medium uppercase tracking-widest">Hona va jihozlarni biriktiring.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-1.5">
                <Label className="text-[8px] font-black uppercase tracking-[0.2em] text-primary/60">Xizmat Nomlari (mas: PS5, PS4)</Label>
                <Input 
                  placeholder="Kiriting..." 
                  value={newService.names}
                  onChange={(e) => setNewService({...newService, names: e.target.value})}
                  className="h-10 bg-[#051111] border-white/5 rounded-lg font-bold px-3 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[8px] font-black uppercase tracking-[0.2em] text-primary/60">Hona Raqami</Label>
                <Input 
                  type="number"
                  placeholder="M: 1" 
                  value={newService.roomNumber}
                  onChange={(e) => setNewService({...newService, roomNumber: e.target.value})}
                  className="h-10 bg-[#051111] border-white/5 rounded-lg font-bold px-3 text-xs"
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddService} className="w-full h-10 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-lg shadow-[0_5px_20px_rgba(0,255,255,0.2)] hover:bg-primary/90 transition-all active:scale-[0.98] text-[9px]">
                SAQLASH
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={isTariffModalOpen} onOpenChange={setIsTariffModalOpen}>
          <DialogContent className="bg-[#0a1f1f] border-white/5 text-white max-w-sm rounded-[24px] p-6 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <DialogHeader className="space-y-1">
              <DialogTitle className="text-sm font-black uppercase tracking-tighter">YANGI TARIF</DialogTitle>
              <DialogDescription className="text-[8px] text-muted-foreground/60 font-medium uppercase tracking-widest">Narx paketlari asosida yarating.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-1.5">
                <Label className="text-[8px] font-black uppercase tracking-[0.2em] text-primary/60">Tarif Nomi</Label>
                <Input 
                  placeholder="M: VIP Seans" 
                  value={newTariff.name}
                  onChange={(e) => setNewTariff({...newTariff, name: e.target.value})}
                  className="h-10 bg-[#051111] border-white/5 rounded-lg font-bold px-3 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[8px] font-black uppercase tracking-[0.2em] text-primary/60">SOATLIK Narxi (UZS)</Label>
                <Input 
                  type="number"
                  placeholder="M: 50000" 
                  value={newTariff.price}
                  onChange={(e) => setNewTariff({...newTariff, price: e.target.value})}
                  className="h-10 bg-[#051111] border-white/5 rounded-lg font-bold px-3 text-xs"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[8px] font-black uppercase tracking-[0.2em] text-primary/60">Xizmatlarni Tanlang</Label>
                <div className="grid grid-cols-1 gap-1.5 max-h-[150px] overflow-y-auto pr-1 custom-scrollbar">
                  {services.length === 0 ? (
                    <div className="py-4 text-center border border-white/5 rounded-lg bg-white/5">
                      <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Xizmatlar yo'q</p>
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
                          "flex items-center justify-between p-2 rounded-lg border transition-all cursor-pointer group relative overflow-hidden",
                          newTariff.selectedRoomIds.includes(room.id)
                            ? "bg-primary/10 border-primary/50" 
                            : "bg-[#051111] border-white/5 hover:border-primary/20"
                        )}
                      >
                        <div className="flex items-center gap-2 z-10">
                          <div className={cn(
                            "h-6 w-6 flex items-center justify-center rounded-md border transition-colors",
                            newTariff.selectedRoomIds.includes(room.id) ? "bg-primary/20 border-primary/30" : "bg-white/5 border-white/10"
                          )}>
                             <Zap className={cn("h-3 w-3", newTariff.selectedRoomIds.includes(room.id) ? "text-primary" : "text-muted-foreground/30")} />
                          </div>
                          <div className="flex flex-col">
                            <span className={cn("text-[9px] font-black uppercase tracking-tight", newTariff.selectedRoomIds.includes(room.id) ? "text-primary" : "text-white/80")}>
                              {room.items.join(', ')}
                            </span>
                            <span className="text-[7px] font-black text-muted-foreground/30 uppercase tracking-widest">
                              XONA {room.roomNumber}
                            </span>
                          </div>
                        </div>
                        {newTariff.selectedRoomIds.includes(room.id) && (
                          <div className="h-4 w-4 rounded-full bg-primary flex items-center justify-center shadow-[0_0_8px_#00ffff] z-10">
                             <Check className="h-2.5 w-2.5 text-black font-black" />
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddTariff} className="w-full h-10 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-lg shadow-[0_5px_20px_rgba(0,255,255,0.2)] hover:bg-primary/90 transition-all active:scale-[0.98] text-[9px]">
                TASDIQLASH
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <footer className="h-10 border-t border-white/5 flex items-center justify-between px-6 bg-[#051111] z-10 shrink-0">
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-1.5">
                <div className="h-1 w-1 rounded-full bg-primary shadow-[0_0_5px_#00ffff]" />
                <span className="text-[7px] font-black text-[#444f4f] uppercase tracking-[0.3em]">SECURE CLOUD ENGINE</span>
             </div>
          </div>
          <div className="text-[7px] font-black text-[#444f4f] uppercase tracking-[0.3em] hover:text-primary cursor-pointer transition-colors">
            © 2024 KIVO HUB v2.4.0
          </div>
        </footer>
      </main>
    </div>
  );
}