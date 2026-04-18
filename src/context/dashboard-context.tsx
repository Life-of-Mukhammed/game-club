'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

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

interface DashboardContextType {
  services: ServiceRoom[];
  setServices: React.Dispatch<React.SetStateAction<ServiceRoom[]>>;
  tariffs: Tariff[];
  setTariffs: React.Dispatch<React.SetStateAction<Tariff[]>>;
  isCheckingAuth: boolean;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [services, setServices] = useState<ServiceRoom[]>([]);
  const [tariffs, setTariffs] = useState<Tariff[]>([]);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    setIsCheckingAuth(false);
  }, []);

  return (
    <DashboardContext.Provider value={{ services, setServices, tariffs, setTariffs, isCheckingAuth }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}
