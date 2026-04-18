'use client';

import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useDashboard } from '@/context/dashboard-context';
import { 
  Receipt, Clock, Calendar as CalendarIcon, Zap, PlayCircle, StopCircle, 
  Banknote, Coins, AlertCircle, Check, X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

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

export default function KassaPage() {
  const { tariffs, setTariffs, isCheckingAuth } = useDashboard();
  const { toast } = useToast();
  const [selectedSession, setSelectedSession] = useState<Tariff | null>(null);
  const [isSessionDetailOpen, setIsSessionDetailOpen] = useState(false);
  const [editTimes, setEditTimes] = useState({ start: '--:--', end: '--:--' });
  const [paymentType, setPaymentType] = useState<'Naqd' | 'Karta'>('Naqd');

  if (isCheckingAuth) return null;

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

  return (
    <DashboardLayout>
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-6">
        <div className="space-y-1.5">
          <h2 className="text-xl font-black text-white uppercase tracking-tight">KASSA</h2>
          <p className="text-[10px] text-[#667070] font-medium uppercase tracking-[0.3em]">Barcha seanslar va to'lovlar nazorati</p>
        </div>

        {tariffs.length === 0 ? (
          <div className="relative rounded-[32px] border border-dashed border-primary/10 min-h-[400px] flex flex-col items-center justify-center text-center bg-[#061414]/20 backdrop-blur-sm">
            <div className="space-y-4 flex flex-col items-center">
              <div className="h-20 w-20 rounded-full border border-primary/10 bg-primary/5 flex items-center justify-center shadow-[0_0_40px_rgba(0,255,255,0.03)]">
                <Receipt className="h-8 w-8 text-primary opacity-20" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-black text-white uppercase tracking-tight">FAOL SEANSLAR YO'Q</h3>
                <p className="text-[10px] text-[#444f4f] font-medium max-w-[200px] mx-auto leading-relaxed uppercase tracking-[0.2em]">
                  Tariflar bo'limidan yangi seans yarating.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {tariffs.map((tariff) => (
              <div 
                key={tariff.id} 
                onClick={() => {
                  setSelectedSession(tariff);
                  setEditTimes({ start: tariff.startTime, end: tariff.endTime });
                  setIsSessionDetailOpen(true);
                }}
                className="bg-[#0a1f1f]/60 border border-white/5 rounded-2xl p-5 space-y-4 hover:border-primary/30 transition-all shadow-2xl backdrop-blur-md relative overflow-hidden group cursor-pointer"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                   <div className="space-y-0.5">
                      <h3 className="text-sm font-black text-white uppercase tracking-tight">XONA {tariff.roomNumbers.join(', ')}</h3>
                      <p className="text-[8px] font-black text-primary/60 uppercase tracking-widest">{tariff.name}</p>
                   </div>
                   <div className={cn(
                     "h-2 w-2 rounded-full transition-all duration-700",
                     tariff.status === 'active' ? "bg-primary animate-pulse shadow-[0_0_12px_#00ffff]" : "bg-white/10"
                   )} />
                </div>

                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-primary/5 border border-primary/10">
                    <p className="text-primary font-black text-lg uppercase tracking-tight">
                      {tariff.status === 'active' ? <SessionPrice tariff={tariff} /> : '0'} UZS
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {tariff.services.map((s, i) => (
                        <span key={i} className="text-[7px] font-black text-white/40 uppercase tracking-widest bg-white/5 px-1.5 py-0.5 rounded-md">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 text-[9px] font-bold text-muted-foreground/60 tracking-[0.1em] uppercase">
                     <div className="flex items-center gap-2.5">
                        <Clock className="h-3.5 w-3.5 text-primary/30" />
                        <span>BOSHLANDI: <span className="text-white/80">{tariff.startTime}</span></span>
                     </div>
                     <div className="flex items-center gap-2.5">
                        <CalendarIcon className="h-3.5 w-3.5 text-primary/30" />
                        <span>TUGAYDI: <span className="text-white/80">{tariff.endTime}</span></span>
                     </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <Dialog open={isSessionDetailOpen} onOpenChange={setIsSessionDetailOpen}>
          <DialogContent className="bg-[#0a1a1a] border-white/10 text-white max-w-lg rounded-3xl p-0 shadow-2xl overflow-hidden backdrop-blur-xl">
            <DialogHeader className="p-6 border-b border-white/5 bg-[#0d1f1f]/40">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <DialogTitle className="text-base font-black uppercase tracking-tight flex items-center gap-3">
                    <span className="text-primary">XONA {selectedSession?.roomNumbers.join(', ')}</span>
                    <Badge className={cn(
                      "h-5.5 px-3 font-black uppercase tracking-widest rounded-lg text-[8px] border-none shadow-none",
                      selectedSession?.status === 'active' ? "bg-primary text-black" : "bg-white/10 text-white/40"
                    )}>
                      {selectedSession?.status === 'active' ? 'FAOL SEANS' : 'KUTILMOQDA'}
                    </Badge>
                  </DialogTitle>
                  <DialogDescription className="text-[9px] text-muted-foreground/40 font-medium uppercase tracking-[0.3em]">
                    System Terminal / {selectedSession?.name}
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
            
            <div className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <p className="text-[9px] font-black text-primary uppercase tracking-[0.3em] flex items-center gap-2">
                       <Zap className="h-3 w-3" /> BIRIKTIRILGAN XIZMATLAR
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedSession?.services.map((svc, i) => (
                        <div key={i} className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[9px] font-bold text-white/80 uppercase tracking-tight">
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
                        <div className="relative">
                          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-primary/40" />
                          <Input 
                            type="time" 
                            value={editTimes.start}
                            onChange={(e) => setEditTimes({...editTimes, start: e.target.value})}
                            className="h-10 pl-10 bg-[#051111] border-white/5 text-[10px] font-black text-primary rounded-xl focus:border-primary/50 transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[8px] font-bold text-white/40 uppercase tracking-widest">TUGASH:</Label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-primary/40" />
                          <Input 
                            type="time" 
                            value={editTimes.end}
                            onChange={(e) => setEditTimes({...editTimes, end: e.target.value})}
                            className="h-10 pl-10 bg-[#051111] border-white/5 text-[10px] font-black text-primary rounded-xl focus:border-primary/50 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    <Button onClick={handleUpdateBookingTimes} className="w-full h-10 text-[9px] bg-primary/10 hover:bg-primary text-primary hover:text-black border border-primary/20 font-black uppercase tracking-[0.3em] rounded-xl transition-all">
                      VAQTNI SAQLASH
                    </Button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-[#051111] border border-white/5 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-2 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-20 group-hover:opacity-100 transition-opacity duration-700" />
                    <p className="text-[9px] font-black text-primary uppercase tracking-[0.4em]">HISOBLANMOQDA</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black text-white tracking-tighter">
                        {selectedSession ? (selectedSession.status === 'active' ? <SessionPrice tariff={selectedSession} /> : '0') : '0'}
                      </span>
                      <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">UZS</span>
                    </div>
                    {selectedSession?.status === 'active' && (
                      <div className="flex items-center gap-2 mt-3 text-[8px] font-black text-primary/60 uppercase tracking-widest bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                        REAL-TIME CALC
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 h-[100px]">
                    <Button 
                      onClick={() => selectedSession && handleStartSession(selectedSession.id)}
                      disabled={selectedSession?.status === 'active'}
                      className={cn(
                        "h-full flex flex-col items-center justify-center gap-3 rounded-2xl font-black uppercase tracking-[0.2em] transition-all",
                        selectedSession?.status === 'active' 
                          ? "bg-white/5 text-white/20 border border-white/5" 
                          : "bg-primary text-black shadow-[0_10px_30px_rgba(0,255,255,0.2)] hover:scale-[1.03] hover:bg-primary/90"
                      )}
                    >
                      <PlayCircle className="h-6 w-6" />
                      <span className="text-[10px]">VAQT YOQISH</span>
                    </Button>
                    <Button 
                      onClick={() => selectedSession && handleStopSession(selectedSession.id)}
                      className="h-full bg-white/5 hover:bg-destructive hover:text-white border border-white/10 text-white/60 font-black uppercase tracking-[0.2em] rounded-2xl transition-all flex flex-col items-center justify-center gap-3"
                    >
                      <StopCircle className="h-6 w-6" />
                      <span className="text-[10px]">YOPISH</span>
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Button 
                      onClick={() => selectedSession && handleCloseWithDebt(selectedSession.id)}
                      variant="outline" 
                      className="h-11 border-white/10 text-[9px] font-black text-white/50 uppercase tracking-widest hover:bg-destructive hover:text-white hover:border-destructive rounded-xl flex items-center gap-2 transition-all"
                    >
                       <Banknote className="h-4 w-4" /> QARZGA YOPISH
                    </Button>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="h-11 border-white/10 text-[9px] font-black text-primary uppercase tracking-widest hover:bg-primary/10 rounded-xl flex items-center gap-2">
                           <Coins className="h-4 w-4" /> {paymentType}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-[#0a1a1a] border-white/10 text-white min-w-[140px] rounded-xl p-1 shadow-2xl">
                        <DropdownMenuItem onClick={() => setPaymentType('Naqd')} className="flex items-center justify-between font-black uppercase tracking-widest text-[9px] focus:bg-primary/10 focus:text-primary rounded-lg py-2.5">
                          NAQD {paymentType === 'Naqd' && <Check className="h-3 w-3" />}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setPaymentType('Karta')} className="flex items-center justify-between font-black uppercase tracking-widest text-[9px] focus:bg-primary/10 focus:text-primary rounded-lg py-2.5">
                          KARTA {paymentType === 'Karta' && <Check className="h-3 w-3" />}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            </div>

            <footer className="p-4 bg-[#051111] border-t border-white/5 flex items-center justify-center gap-4">
               <AlertCircle className="h-3 w-3 text-white/10" />
               <span className="text-[8px] font-black text-white/10 uppercase tracking-[0.5em]">KIVO SECURE TERMINAL v2.5</span>
            </footer>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
