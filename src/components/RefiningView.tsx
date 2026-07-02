/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { RefiningProcess, User } from '../types';
import { 
  Flame, 
  Wrench, 
  Cpu, 
  CheckCircle, 
  AlertTriangle, 
  Activity, 
  Gauge, 
  Thermometer, 
  Sparkles,
  Search,
  CheckSquare
} from 'lucide-react';

interface RefiningViewProps {
  processes: RefiningProcess[];
  currentUser: User;
  onUpdateProcess: (updated: RefiningProcess) => void;
}

export default function RefiningView({
  processes,
  currentUser,
  onUpdateProcess
}: RefiningViewProps) {
  
  const [selectedProc, setSelectedProc] = useState<RefiningProcess | null>(processes[0] || null);
  const [isSimulatingTest, setIsSimulatingTest] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [testProgress, setTestProgress] = useState(0);

  const handleThroughputChange = (proc: RefiningProcess, value: number) => {
    const updated = {
      ...proc,
      throughput: value,
      qualityStatus: value > proc.capacity * 0.95 ? 'Requires Calibration' : proc.qualityStatus
    };
    onUpdateProcess(updated);
    if (selectedProc && selectedProc.id === proc.id) {
      setSelectedProc(updated);
    }
  };

  const handleTemperatureChange = (proc: RefiningProcess, value: number) => {
    const updated = {
      ...proc,
      temperature: value
    };
    onUpdateProcess(updated);
    if (selectedProc && selectedProc.id === proc.id) {
      setSelectedProc(updated);
    }
  };

  const handleToggleState = (proc: RefiningProcess, nextState: RefiningProcess['status']) => {
    const updated = {
      ...proc,
      status: nextState,
      throughput: nextState === 'Shutdown' || nextState === 'Maintenance' ? 0 : proc.throughput
    };
    onUpdateProcess(updated);
    if (selectedProc && selectedProc.id === proc.id) {
      setSelectedProc(updated);
    }
  };

  const runQualityTestSimulation = () => {
    if (!selectedProc) return;
    setIsSimulatingTest(true);
    setTestResult(null);
    setTestProgress(0);

    const interval = setInterval(() => {
      setTestProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsSimulatingTest(false);
            const isHighThroughput = selectedProc.throughput > selectedProc.capacity * 0.9;
            if (isHighThroughput) {
              setTestResult(`Análise Concluída: ${selectedProc.qualityMetricName} está em ${selectedProc.qualityMetricValue}% - Aviso: Débito elevado pode diminuir a pureza em breve.`);
            } else {
              setTestResult(`Análise Concluída: ${selectedProc.qualityMetricName} está perfeitamente estável em ${selectedProc.qualityMetricValue}% - Amostra aprovada para distribuição.`);
            }
          }, 300);
          return 100;
        }
        return prev + 20;
      });
    }, 150);
  };

  const getQualityBadgeColor = (status: RefiningProcess['qualityStatus']) => {
    switch (status) {
      case 'Excellent': return 'bg-emerald-950 text-emerald-400 border border-emerald-900/40';
      case 'Within Limits': return 'bg-blue-950 text-blue-400 border border-blue-900/40';
      case 'Requires Calibration': return 'bg-amber-950 text-amber-400 border border-amber-900/40';
      default: return 'bg-rose-950 text-rose-400 border border-rose-900/40';
    }
  };

  const getQualityTextTranslation = (status: RefiningProcess['qualityStatus']) => {
    switch (status) {
      case 'Excellent': return 'Qualidade Excelente';
      case 'Within Limits': return 'Dentro dos Limites';
      case 'Requires Calibration': return 'Requer Calibração';
      default: return 'Alarme de Qualidade';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Module Title */}
      <div>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Processamento Industrial</span>
        <h2 className="text-2xl font-black text-white flex items-center gap-2">
          <Flame className="w-6 h-6 text-orange-500 animate-pulse" />
          Refinação &amp; Gestão Industrial (Downstream)
        </h2>
        <p className="text-sm text-slate-400">
          Supervisão de fornos de destilação, reformadores catalíticos, pureza química de hidrocarbonetos e purificação de gasolinas/diesels.
        </p>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Stream processes list */}
        <div className="lg:col-span-1 bg-brand-card border border-brand-border rounded-2xl p-4 flex flex-col gap-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono px-2">
            Fluxos &amp; Torres de Fracionamento
          </p>
          
          <div className="space-y-2 overflow-y-auto max-h-[500px] pr-1">
            {processes.map((proc) => {
              const isSelected = selectedProc?.id === proc.id;
              const efficiency = Math.round((proc.throughput / proc.capacity) * 100);
              return (
                <button
                  key={proc.id}
                  onClick={() => setSelectedProc(proc)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col gap-2.5 ${
                    isSelected 
                      ? 'bg-brand-bg border-brand-highlight/60 shadow-lg' 
                      : 'bg-brand-bg/40 border-brand-border/80 hover:bg-brand-bg/80 hover:border-brand-border'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-xs font-bold text-slate-200 block truncate">{proc.name}</span>
                      <span className="text-[9px] text-slate-500 block font-mono">{proc.streamType}</span>
                    </div>
                    <span className={`text-[9px] font-mono uppercase font-bold px-1.5 py-0.2 rounded shrink-0 ${
                      proc.status === 'Operational' ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/30' :
                      proc.status === 'Maintenance' ? 'bg-amber-950 text-amber-400 border border-amber-900/30' :
                      'bg-rose-950 text-rose-400 border border-rose-900/30'
                    }`}>
                      {proc.status === 'Operational' ? 'Operativo' : proc.status === 'Maintenance' ? 'Manut' : 'Fechado'}
                    </span>
                  </div>

                  {/* Micro progress line */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Carga: {proc.throughput} T/h</span>
                      <span>{efficiency}%</span>
                    </div>
                    <div className="w-full bg-brand-bg h-1 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${efficiency > 90 ? 'bg-orange-500' : 'bg-emerald-500'}`} 
                        style={{ width: `${efficiency}%` }} 
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected refinery stream details & live testing */}
        <div className="lg:col-span-2 space-y-4">
          {selectedProc ? (
            <div className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-xl space-y-6">
              
              {/* Process Stream Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-border/60 pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center shrink-0">
                    <Cpu className="w-6 h-6 text-orange-400 animate-spin" style={{ animationDuration: '12s' }} />
                  </div>
                  <div>
                    <h3 className="text-md font-bold text-white">{selectedProc.name}</h3>
                    <p className="text-xs text-slate-400 font-mono">{selectedProc.streamType}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${getQualityBadgeColor(selectedProc.qualityStatus)}`}>
                    {getQualityTextTranslation(selectedProc.qualityStatus)}
                  </span>
                </div>
              </div>

              {/* Grid of indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* 1: Throughput */}
                <div className="bg-brand-bg p-4 rounded-xl border border-brand-border">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono block">Carga / Débito Ativo</span>
                  <div className="my-3 flex items-baseline gap-1 justify-center">
                    <span className="text-2xl font-black text-white font-mono">{selectedProc.throughput}</span>
                    <span className="text-xs text-slate-400 font-mono">Ton/hora</span>
                  </div>
                  <div className="w-full bg-brand-bg h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-orange-500 h-full rounded-full" 
                      style={{ width: `${(selectedProc.throughput / selectedProc.capacity) * 100}%` }} 
                    />
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-1">
                    <span>Mín: 0</span>
                    <span>Cap: {selectedProc.capacity} T/h</span>
                  </div>
                </div>

                {/* 2: Quality metric */}
                <div className="bg-brand-bg p-4 rounded-xl border border-brand-border text-center flex flex-col justify-between">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono block">Métrica de Pureza</span>
                  <div className="my-2">
                    <p className="text-[10px] text-slate-400 font-semibold truncate">{selectedProc.qualityMetricName}</p>
                    <span className="text-2xl font-black text-white font-mono">{selectedProc.qualityMetricValue}</span>
                    <span className="text-xs text-slate-400 ml-0.5">%</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold font-mono">Fração Aprovada</span>
                </div>

                {/* 3: Heat Core Temp */}
                <div className="bg-brand-bg p-4 rounded-xl border border-brand-border text-center flex flex-col justify-between">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono block flex items-center justify-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-orange-400" /> Temperatura Fornalha
                  </span>
                  <div className="my-3">
                    <span className="text-2xl font-black text-white font-mono">{selectedProc.temperature}</span>
                    <span className="text-xs text-slate-400 font-mono ml-1">°C</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">Nominal: {selectedProc.temperature} °C</span>
                </div>

              </div>

              {/* Product Chemical Lab Analysis Simulator */}
              <div className="p-5 bg-brand-bg border border-brand-border rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-1">
                      <Search className="w-4 h-4 text-orange-400" /> Laboratório Químico de Controlo de Qualidade
                    </h4>
                    <p className="text-[11px] text-slate-400">Verifique a qualidade e pureza do produto refinado no fluxo ativo.</p>
                  </div>

                  <button
                    onClick={runQualityTestSimulation}
                    disabled={isSimulatingTest || selectedProc.status === 'Shutdown'}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                      isSimulatingTest 
                        ? 'bg-brand-bg text-slate-500 cursor-not-allowed'
                        : selectedProc.status === 'Shutdown'
                          ? 'bg-rose-950/20 text-rose-400 border border-rose-900/30 cursor-not-allowed'
                          : 'bg-orange-600 hover:bg-orange-500 text-white shadow-lg'
                    }`}
                  >
                    {isSimulatingTest ? 'A analisar...' : 'Executar Teste'}
                  </button>
                </div>

                {/* Progress bar simulation */}
                {isSimulatingTest && (
                  <div className="space-y-2 animate-pulse">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Cromatografia em fase gasosa em progresso...</span>
                      <span>{testProgress}%</span>
                    </div>
                    <div className="w-full bg-brand-bg h-2 rounded-full overflow-hidden border border-brand-border">
                      <div className="bg-orange-500 h-full rounded-full transition-all" style={{ width: `${testProgress}%` }} />
                    </div>
                  </div>
                )}

                {testResult && (
                  <div className="p-3 bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 text-[11px] rounded-lg flex items-start gap-2 animate-fadeIn">
                    <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 animate-pulse" />
                    <span>{testResult}</span>
                  </div>
                )}
              </div>

              {/* Controls Form for Technicians/Admins */}
              <div className="p-5 bg-brand-bg/40 border border-brand-border rounded-xl space-y-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono block">Comandos Industriais</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Calibrate flow slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-[11px] font-mono text-slate-400">
                      <span>Ajustar Throughput Ativo</span>
                      <span className="font-bold text-slate-200">{selectedProc.throughput} T/h</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max={selectedProc.capacity}
                      disabled={selectedProc.status === 'Shutdown'}
                      value={selectedProc.throughput}
                      onChange={(e) => handleThroughputChange(selectedProc, Number(e.target.value))}
                      className="w-full accent-orange-500 bg-brand-bg rounded-lg cursor-pointer disabled:opacity-40"
                    />
                    <span className="text-[9px] text-slate-500 block">Capacidade máxima nominal de {selectedProc.capacity} T/hora.</span>
                  </div>

                  {/* Temperature slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-[11px] font-mono text-slate-400">
                      <span>Controlo de Temperatura do Forno</span>
                      <span className="font-bold text-slate-200">{selectedProc.temperature} °C</span>
                    </div>
                    <input 
                      type="range"
                      min="50"
                      max="700"
                      disabled={selectedProc.status === 'Shutdown'}
                      value={selectedProc.temperature}
                      onChange={(e) => handleTemperatureChange(selectedProc, Number(e.target.value))}
                      className="w-full accent-red-500 bg-brand-bg rounded-lg cursor-pointer disabled:opacity-40"
                    />
                    <span className="text-[9px] text-slate-500 block">Intervalos de temperatura críticos podem disparar purgas HSE.</span>
                  </div>

                </div>

                {/* State Toggles */}
                <div className="pt-2 border-t border-brand-border/20 flex justify-between items-center flex-wrap gap-2 text-xs">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Alterar Modo de Funcionamento</span>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleState(selectedProc, 'Operational')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all border cursor-pointer ${
                        selectedProc.status === 'Operational'
                          ? 'bg-emerald-950 text-emerald-400 border-emerald-500/40'
                          : 'bg-brand-bg text-slate-400 border-brand-border hover:text-slate-300'
                      }`}
                    >
                      Operação Nominal
                    </button>

                    <button
                      onClick={() => handleToggleState(selectedProc, 'Reduced Capacity')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all border cursor-pointer ${
                        selectedProc.status === 'Reduced Capacity'
                          ? 'bg-amber-950 text-amber-400 border-amber-500/40'
                          : 'bg-brand-bg text-slate-400 border-brand-border hover:text-slate-300'
                      }`}
                    >
                      Capacidade Reduzida
                    </button>

                    <button
                      onClick={() => handleToggleState(selectedProc, 'Maintenance')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all border cursor-pointer ${
                        selectedProc.status === 'Maintenance'
                          ? 'bg-blue-950 text-blue-400 border-blue-500/40'
                          : 'bg-brand-bg text-slate-400 border-brand-border hover:text-slate-300'
                      }`}
                    >
                      Manutenção
                    </button>

                    <button
                      onClick={() => handleToggleState(selectedProc, 'Shutdown')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all border cursor-pointer ${
                        selectedProc.status === 'Shutdown'
                          ? 'bg-rose-950 text-rose-400 border-rose-500/40'
                          : 'bg-brand-bg text-slate-400 border-brand-border hover:text-rose-400'
                      }`}
                    >
                      Shutdown de Emergência
                    </button>
                  </div>
                </div>

              </div>

            </div>
          ) : (
            <div className="bg-brand-card border border-brand-border rounded-2xl p-10 text-center text-slate-500">
              Selecione uma torre de refinação ou fluxo industrial à esquerda para regular a operação.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
