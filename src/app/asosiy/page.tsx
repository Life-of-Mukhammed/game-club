'use client';

import React from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useDashboard } from '@/context/dashboard-context';
import { Monitor, Database, History } from 'lucide-react';

export default function AsosiyPage() {
  const { services, tariffs, isCheckingAuth } = useDashboard();

  if (isCheckingAuth) return null;

  const stats = [
    { label: 'Faol seanslar', value: tariffs.filter(t => t.status === 'active').length.toString(), change: 'LIVE TRACKING', icon: Monitor },
    { label: 'Xonalar soni', value: services.length.toString(), change: 'STABLE CONNECTION', icon: Database },
    { label: 'Kutilayotgan', value: tariffs.filter(t => t.status === 'pending').length.toString(), change: 'UPCOMING SESSIONS', icon: History },
  ];

  return (
    <DashboardLayout>
      <div className="animate-in fade-in duration-500 space-y-8">
        <div className="space-y-1.5">
          <h2 className="text-xl font-black text-white uppercase tracking-tight">BOSH BASHQARUV</h2>
          <p className="text-[10px] text-[#667070] font-medium uppercase tracking-[0.3em]">Tizim holati va umumiy statistika</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((card, idx) => (
            <div key={idx} className="bg-[#0a1a1a] border border-white/5 p-6 rounded-2xl relative overflow-hidden group hover:border-primary/30 transition-all shadow-xl">
              <div className="flex justify-between items-start mb-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-[#667070] uppercase tracking-[0.2em]">{card.label}</p>
                  <h3 className="text-3xl font-black text-white tracking-tighter">{card.value}</h3>
                </div>
                <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary/5 border border-primary/20 shadow-[0_0_15px_rgba(0,255,255,0.05)]">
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
    </DashboardLayout>
  );
}
