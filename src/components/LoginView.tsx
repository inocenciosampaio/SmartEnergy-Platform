/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { PRESET_USERS } from '../data/mockData';
import { Flame, ShieldAlert, Cpu, Lock, User as UserIcon, CheckCircle2 } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (user: User) => void;
}

export default function LoginView({ onLoginSuccess }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Simulated check
    const matchedUser = PRESET_USERS.find(
      u => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!matchedUser) {
      setError('Credenciais inválidas. Utilize um dos botões de acesso rápido abaixo para testar.');
      return;
    }

    // Accept simple passwords for prototype simulation
    const expectedPass = matchedUser.role === 'Admin' ? 'admin123' : 'tec123';
    if (password !== expectedPass && password !== '123') {
      setError(`Palavra-passe incorreta para ${matchedUser.name}. Dica: use '${expectedPass}' ou clique nos acessos rápidos.`);
      return;
    }

    setSuccess(`Sessão iniciada como ${matchedUser.name}!`);
    setTimeout(() => {
      onLoginSuccess(matchedUser);
    }, 800);
  };

  const handleQuickLogin = (role: UserRole) => {
    const user = PRESET_USERS.find(u => u.role === role);
    if (user) {
      setEmail(user.email);
      setPassword(role === 'Admin' ? 'admin123' : 'tec123');
      setSuccess(`Acesso rápido: Entrando como ${user.name} (${user.role})...`);
      setTimeout(() => {
        onLoginSuccess(user);
      }, 700);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans text-brand-text">
      {/* Decorative gradient glowing spheres */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-950/20 blur-[120px]" />
      <div className="absolute bottom-[-1%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-950/20 blur-[140px]" />
      <div className="absolute top-[30%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-amber-950/20 blur-[100px]" />

      <div className="w-full max-w-md bg-brand-card border border-brand-border rounded-2xl shadow-2xl p-8 z-10 animate-fadeIn">
        
        {/* SmartEnergy-inspired Energetic Ring Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-brand-bg border border-brand-border mb-3 group shadow-inner">
            {/* Spinning colorful ring */}
            <div className="absolute inset-0 rounded-full border-2 border-t-orange-500 border-r-amber-400 border-b-green-500 border-l-blue-500 animate-spin" style={{ animationDuration: '6s' }} />
            <Cpu className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
          </div>
          
          <h1 className="text-2xl font-bold tracking-tight text-white font-sans text-center uppercase">
            SmartEnergy <span className="text-brand-highlight">Platform</span>
          </h1>
          <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase tracking-widest">
            Energy Management System
          </p>
        </div>

        {/* Info card describing the application scope */}
        <div className="mb-6 p-3.5 bg-brand-bg border border-brand-border rounded-xl text-xs text-slate-300">
          <p className="font-semibold text-brand-highlight flex items-center gap-1.5 mb-1">
            <ShieldAlert className="w-3.5 h-3.5 text-brand-highlight" /> Portal de Operações Integradas
          </p>
          Simulador operacional de produção, refinação, logística global, conformidade HSE e tarefas de equipa.
        </div>

        {success ? (
          <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-4 text-center text-sm text-emerald-300 mb-6 flex flex-col items-center gap-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 animate-bounce" />
            <span>{success}</span>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="bg-rose-950/40 border border-rose-500/30 rounded-lg p-3 text-xs text-rose-300 border">
                {error}
              </div>
            )}

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-mono">
                E-mail Corporativo
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500 font-mono">
                  <UserIcon className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  placeholder="exemplo@smartenergy.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-650 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                  Palavra-passe
                </label>
                <span className="text-[9px] text-slate-500 font-mono">Dica: admin123 ou tec123</span>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-650 outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 via-amber-500 to-green-600 hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-xl shadow-lg transition-all cursor-pointer active:scale-95"
            >
              Iniciar Sessão
            </button>
          </form>
        )}

        {/* Quick Access section */}
        <div className="mt-8 pt-6 border-t border-brand-border">
          <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono mb-4">
            Acesso Rápido de Teste
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleQuickLogin('Admin')}
              className="flex flex-col items-center bg-brand-bg hover:bg-brand-sidebar border border-brand-border hover:border-brand-highlight/40 rounded-xl p-3 text-center transition-all cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-brand-card flex items-center justify-center text-brand-highlight group-hover:bg-brand-highlight group-hover:text-white mb-1.5 transition-colors">
                <Flame className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-white block">Inocêncio (Admin)</span>
              <span className="text-[9px] text-slate-500 block">Diretor Operações</span>
            </button>

            <button
              onClick={() => handleQuickLogin('Technician')}
              className="flex flex-col items-center bg-brand-bg hover:bg-brand-sidebar border border-brand-border hover:border-blue-500/40 rounded-xl p-3 text-center transition-all cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-brand-card flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white mb-1.5 transition-colors">
                <Cpu className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-white block">Ana (Técnica)</span>
              <span className="text-[9px] text-slate-500 block">Engª de Manutenção</span>
            </button>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-6 text-center text-[9px] font-mono text-slate-600">
          <p>SmartEnergy Platform Energy Management System &copy; 2026</p>
          <p className="mt-1">Restricted Access - ISO 27001 Certified</p>
        </div>
      </div>
    </div>
  );
}
