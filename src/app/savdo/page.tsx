'use client';

import React from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { ShoppingCart } from 'lucide-react';

export default function SavdoPage() {
  return (
    <DashboardLayout>
      <div className="animate-in fade-in duration-500 space-y-8 h-full flex flex-col items-center justify-center">
        <div className="rounded-3xl border border-dashed border-primary/10 h-[400px] w-full flex flex-col items-center justify-center bg-[#061414]/20 backdrop-blur-sm space-y-6">
          <div className="h-20 w-20 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center shadow-[0_0_30px_rgba(0,255,255,0.05)]">
            <ShoppingCart className="h-8 w-8 text-primary opacity-20" />
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-sm font-black text-white uppercase tracking-[0.2em]">SAVDO PANELI</h3>
            <p className="text-[10px] font-black text-[#444f4f] uppercase tracking-[0.5em]">Tez kunda...</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
