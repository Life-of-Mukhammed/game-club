'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface ServiceRoom {
  id: string;
  roomNumber: string;
  items: string[];
}

export interface Tariff {
  id: string;
  name: string;
  hourlyPrice: number;
  roomNumbers: string[];
  services: string[];
  startTime: string;
  endTime: string;
  actualStartTimestamp?: number;
  status: 'pending' | 'active' | 'finished';
}

export interface SaleRecord {
  id: string;
  room: string;
  basePrice: number;
  start: string;
  end: string;
  serviceCost: number;
  products: number;
  total: number;
  cash: number;
  terminal: number;
  click: number;
  payme: number;
  debt: number;
  paid: number;
  timestamp: number;
}

interface DashboardContextType {
  services: ServiceRoom[];
  setServices: React.Dispatch<React.SetStateAction<ServiceRoom[]>>;
  tariffs: Tariff[];
  setTariffs: React.Dispatch<React.SetStateAction<Tariff[]>>;
  sales: SaleRecord[];
  addSale: (sale: SaleRecord) => void;
  isCheckingAuth: boolean;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [services, setServices] = useState<ServiceRoom[]>([]);
  const [tariffs, setTariffs] = useState<Tariff[]>([]);
  const [sales, setSales] = useState<SaleRecord[]>([]);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Load initial data from localStorage
  useEffect(() => {
    const savedServices = localStorage.getItem('kivo_services');
    const savedTariffs = localStorage.getItem('kivo_tariffs');
    const savedSales = localStorage.getItem('kivo_sales');

    if (savedServices) setServices(JSON.parse(savedServices));
    if (savedTariffs) setTariffs(JSON.parse(savedTariffs));
    if (savedSales) setSales(JSON.parse(savedSales));
    
    setIsCheckingAuth(false);
  }, []);

  // Persist data whenever it changes
  useEffect(() => {
    if (!isCheckingAuth) {
      localStorage.setItem('kivo_services', JSON.stringify(services));
      localStorage.setItem('kivo_tariffs', JSON.stringify(tariffs));
      localStorage.setItem('kivo_sales', JSON.stringify(sales));
    }
  }, [services, tariffs, sales, isCheckingAuth]);

  const addSale = (sale: SaleRecord) => {
    setSales(prev => [sale, ...prev]);
  };

  return (
    <DashboardContext.Provider value={{ services, setServices, tariffs, setTariffs, sales, addSale, isCheckingAuth }}>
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
