/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { User } from '../types';
import { 
  LayoutDashboard, 
  Droplet, 
  Flame, 
  Truck, 
  ShieldAlert, 
  Users, 
  FileText, 
  LogOut, 
  Settings,
  Activity,
  User as UserIcon,
  Bell,
  X
} from 'lucide-react';

interface SidebarProps {
  currentUser: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  openIncidentsCount: number;
  openTasksCount: number;
  unreadAlertsCount: number;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ 
  currentUser, 
  activeTab, 
  setActiveTab, 
  onLogout,
  openIncidentsCount,
  openTasksCount,
  unreadAlertsCount,
  isOpen,
  onClose
}: SidebarProps) {
  
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Geral', icon: LayoutDashboard, badge: null },
    { id: 'production', label: 'Gestão de Produção', icon: Droplet, badge: 'Upstream' },
    { id: 'refining', label: 'Gestão Industrial', icon: Flame, badge: 'Refinar' },
    { id: 'logistics', label: 'Logística & Frota', icon: Truck, badge: null },
    { id: 'hse', label: 'Segurança & HSE', icon: ShieldAlert, badge: openIncidentsCount > 0 ? `${openIncidentsCount} Alertas` : null, badgeColor: 'bg-rose-500 text-white' },
    { id: 'alerts', label: 'Alertas & Gatilhos', icon: Bell, badge: unreadAlertsCount > 0 ? `${unreadAlertsCount} Ativos` : null, badgeColor: 'bg-amber-500 text-brand-bg font-bold animate-pulse' },
    { id: 'people', label: 'Gestão de Equipas', icon: Users, badge: openTasksCount > 0 ? `${openTasksCount} Tarefas` : null, badgeColor: 'bg-blue-500 text-white' },
    { id: 'reports', label: 'Relatórios PDF', icon: FileText, badge: 'PDF' },
  ];

  return (
    <>
      {/* Mobile background overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden animate-fadeIn"
          onClick={onClose}
          id="sidebar-overlay"
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-brand-sidebar border-r border-brand-border flex flex-col h-full overflow-hidden transition-transform duration-300 shrink-0
        md:static md:translate-x-0 md:flex md:z-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `} id="app-sidebar">
        
        {/* Brand Header */}
        <div className="p-5 border-b border-brand-border flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-brand-bg border border-brand-border shadow-inner shrink-0">
              {/* Spinning colorful active indicator matching design gradient */}
              <div className="absolute inset-0 rounded-full border border-t-orange-500 border-r-amber-400 border-b-green-500 border-l-blue-500 animate-spin" style={{ animationDuration: '8s' }} />
              <Activity className="w-4.5 h-4.5 text-brand-highlight" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-white text-sm tracking-tight uppercase truncate">SmartEnergy</span>
                <span className="bg-brand-highlight/10 text-brand-highlight border border-brand-highlight/20 text-[8px] font-bold px-1 py-0.5 rounded uppercase font-mono shrink-0">Platform</span>
              </div>
              <p className="text-[9px] text-slate-500 font-mono tracking-wider uppercase truncate">Integrated Control Unit</p>
            </div>
          </div>

          {/* Mobile close button inside header */}
          <button 
            onClick={onClose}
            className="md:hidden p-1.5 bg-brand-bg hover:bg-[#1E1F24] border border-brand-border rounded-lg text-slate-400 hover:text-white cursor-pointer transition-all"
            title="Fechar menu"
            id="btn-close-sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User Session Profile Card */}
        <div className="p-4 mx-3 my-3 bg-brand-bg rounded-xl border border-brand-border flex flex-col gap-2.5 animate-fadeIn">
          <div className="flex items-center gap-3">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-9 h-9 rounded-full object-cover border border-brand-border bg-brand-sidebar"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/bottts/svg?seed=${currentUser.name}`;
              }}
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-white truncate">{currentUser.name}</h4>
              <p className="text-[10px] text-slate-400 truncate">{currentUser.department}</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-brand-border text-xs">
            <div className="flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full ${currentUser.role === 'Admin' ? 'bg-brand-highlight' : 'bg-blue-400'} animate-pulse`} />
              <span className="font-mono text-[9px] uppercase font-bold text-slate-300">
                {currentUser.role === 'Admin' ? 'Administrador' : 'Técnico Operacional'}
              </span>
            </div>
            <span className="bg-brand-sidebar text-slate-400 text-[8px] px-1.5 py-0.5 rounded font-mono border border-brand-border">
              ID: #{currentUser.id}
            </span>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
          <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-mono mb-2 px-2">
            Módulos Operacionais
          </p>
          
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`menu-item-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose?.();
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group cursor-pointer ${
                  isActive 
                    ? 'bg-brand-card text-white border-r-2 border-brand-highlight rounded-r-none font-semibold' 
                    : 'text-slate-400 hover:text-white hover:bg-brand-card/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <IconComponent className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-brand-highlight' : 'text-slate-500 group-hover:text-slate-300'
                  }`} />
                  <span>{item.label}</span>
                </div>
                
                {item.badge && (
                  <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded uppercase font-mono ${
                    item.badgeColor 
                      ? item.badgeColor 
                      : isActive 
                        ? 'bg-brand-sidebar text-slate-300 border border-brand-border' 
                        : 'bg-brand-bg text-slate-400 border border-brand-border/60'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-brand-border bg-brand-bg flex flex-col gap-2">
          <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono">
            <span>EMS: V2.4.0</span>
            <span className="flex items-center gap-1 font-bold text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> OPERATIVO
            </span>
          </div>
          
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 text-xs text-rose-400 hover:text-rose-300 bg-rose-950/20 hover:bg-rose-950/40 border border-rose-950/30 rounded-lg py-2 transition-all cursor-pointer font-medium mt-1"
            id="btn-logout-sidebar"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sair da Conta</span>
          </button>
        </div>

      </aside>
    </>
  );
}
