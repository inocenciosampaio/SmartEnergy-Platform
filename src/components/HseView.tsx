/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { HSEIncident, SafetyChecklist, EnvironmentalMetric, User } from '../types';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer, 
  Tooltip 
} from 'recharts';
import { 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Plus, 
  Clock, 
  CheckCircle, 
  Heart, 
  Leaf, 
  Flame, 
  ClipboardCheck, 
  Settings,
  X,
  Gauge
} from 'lucide-react';

interface HseViewProps {
  incidents: HSEIncident[];
  checklists: SafetyChecklist[];
  envMetrics: EnvironmentalMetric[];
  currentUser: User;
  onLogIncident: (newIncident: Omit<HSEIncident, 'id' | 'status'>) => void;
  onUpdateIncidentStatus: (id: string, nextStatus: HSEIncident['status'], actionTaken?: string) => void;
  onSubmitChecklist: (newChecklist: Omit<SafetyChecklist, 'id' | 'date' | 'checkedBy'>) => void;
}

export default function HseView({
  incidents,
  checklists,
  envMetrics,
  currentUser,
  onLogIncident,
  onUpdateIncidentStatus,
  onSubmitChecklist
}: HseViewProps) {
  
  const [isLoggingIncident, setIsLoggingIncident] = useState(false);
  const [isFilingChecklist, setIsFilingChecklist] = useState(false);

  // Categorize incidents into the requested groups: Environmental, Personnel, Structural, Equipment
  const incidentData = useMemo(() => {
    let environmentalCount = 0;
    let personnelCount = 0;
    let structuralCount = 0;
    let equipmentCount = 0;

    incidents.forEach((inc) => {
      if (inc.category === 'Environment') {
        environmentalCount++;
        return;
      }
      if (inc.category === 'Health') {
        personnelCount++;
        return;
      }
      
      const title = inc.title.toLowerCase();
      const desc = inc.description.toLowerCase();
      const loc = inc.location.toLowerCase();

      // Check for human factor, training, PPE, contractor, worker, safety behavior
      if (
        title.includes('arnês') || 
        title.includes('trabalho') || 
        title.includes('subempreiteiro') || 
        title.includes('pessoal') || 
        title.includes('técnico') || 
        title.includes('operador') || 
        title.includes('humano') || 
        title.includes('procedimento') ||
        desc.includes('arnês') ||
        desc.includes('pessoal') ||
        desc.includes('trabalhador')
      ) {
        personnelCount++;
      } else if (
        title.includes('permutador') || 
        title.includes('guindaste') || 
        title.includes('válvula') || 
        title.includes('fuga') || 
        title.includes('sensor') || 
        title.includes('calibração') || 
        title.includes('alarme') || 
        title.includes('bomba') || 
        title.includes('gerador') || 
        title.includes('motor') ||
        desc.includes('fluido') ||
        desc.includes('sensor') ||
        desc.includes('válvula')
      ) {
        equipmentCount++;
      } else if (
        title.includes('estrutura') || 
        title.includes('plataforma') || 
        title.includes('torre') || 
        title.includes('deck') || 
        title.includes('escada') || 
        title.includes('andaime') || 
        title.includes('tubagem') || 
        title.includes('bacia') ||
        loc.includes('plataforma') ||
        loc.includes('unidade')
      ) {
        structuralCount++;
      } else {
        if (inc.category === 'Near Miss') {
          personnelCount++;
        } else {
          equipmentCount++;
        }
      }
    });

    return [
      { subject: 'Ambiental', count: environmentalCount },
      { subject: 'Pessoal', count: personnelCount },
      { subject: 'Estrutural', count: structuralCount },
      { subject: 'Equipamento', count: equipmentCount }
    ];
  }, [incidents]);
  
  // Incident Form state
  const [incTitle, setIncTitle] = useState('');
  const [incCategory, setIncCategory] = useState<HSEIncident['category']>('Safety');
  const [incSeverity, setIncSeverity] = useState<HSEIncident['severity']>('Medium');
  const [incLoc, setIncLoc] = useState('');
  const [incDesc, setIncDesc] = useState('');

  // Checklist Form state
  const [ppe, setPpe] = useState(true);
  const [gas, setGas] = useState(true);
  const [fire, setFire] = useState(true);
  const [exits, setExits] = useState(true);
  const [valves, setValves] = useState(true);
  const [chkNotes, setChkNotes] = useState('');

  // Resolution state
  const [resolvingIncidentId, setResolvingIncidentId] = useState<string | null>(null);
  const [actionTakenText, setActionTakenText] = useState('');

  const isAdmin = currentUser.role === 'Admin';

  const handleIncidentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!incTitle || !incLoc || !incDesc) return;

    onLogIncident({
      title: incTitle,
      category: incCategory,
      severity: incSeverity,
      date: new Date().toISOString().split('T')[0],
      location: incLoc,
      description: incDesc,
      reporter: currentUser.name
    });

    // Reset Form
    setIncTitle('');
    setIncLoc('');
    setIncDesc('');
    setIsLoggingIncident(false);
  };

  const handleChecklistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitChecklist({
      ppeCompliance: ppe,
      gasDetectorCheck: gas,
      fireSuppressionOk: fire,
      emergencyExitsClear: exits,
      valvesInspectOk: valves,
      notes: chkNotes || 'Checklist padrão enviado.'
    });

    setChkNotes('');
    setIsFilingChecklist(false);
  };

  const handleResolveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resolvingIncidentId) return;

    onUpdateIncidentStatus(
      resolvingIncidentId, 
      'Resolved', 
      actionTakenText || 'Ação corretiva padrão implementada pela gerência.'
    );

    setResolvingIncidentId(null);
    setActionTakenText('');
  };

  const getSeverityColor = (sev: HSEIncident['severity']) => {
    switch (sev) {
      case 'Critical': return 'text-rose-400 bg-rose-950/60 border border-rose-900/40';
      case 'High': return 'text-orange-400 bg-orange-950/60 border border-orange-900/40';
      case 'Medium': return 'text-amber-400 bg-amber-950/40 border border-amber-900/30';
      default: return 'text-blue-400 bg-blue-950/40 border border-blue-900/30';
    }
  };

  const getMetricIcon = (name: string) => {
    if (name.includes('CO2')) return <Leaf className="w-5 h-5 text-emerald-400" />;
    if (name.includes('pH')) return <Heart className="w-5 h-5 text-indigo-400 animate-pulse" />;
    if (name.includes('Ar')) return <Leaf className="w-5 h-5 text-sky-400" />;
    return <CheckCircle className="w-5 h-5 text-amber-400" />;
  };

  return (
    <div className="space-y-6 font-sans text-xs">
      
      {/* Module Title */}
      <div>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Conformidade e Prevenção</span>
        <h2 className="text-2xl font-black text-white flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-rose-500" />
          HSE - Segurança, Saúde &amp; Ambiente (Metas de Risco Zero)
        </h2>
        <p className="text-sm text-slate-400">
          Monitoramento ecológico, registo de ocorrências (HSE) e auditorias de conformidade corporativa da SmartEnergy Platform.
        </p>
      </div>

      {/* Environmental Metrics (Eco Indicators) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {envMetrics.map((met) => {
          const isWarning = met.value > met.threshold;
          return (
            <div key={met.name} className="bg-brand-card border border-brand-border p-4.5 rounded-2xl flex items-center justify-between gap-3 hover:border-brand-highlight/30 transition-all">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono block">{met.name}</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-black text-white font-mono">{met.value}</span>
                  <span className="text-slate-500 font-mono text-[10px]">{met.unit}</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono block">Limiar de Risco: {met.threshold} {met.unit}</span>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <div className="p-2.5 bg-brand-bg rounded-xl border border-brand-border">
                  {getMetricIcon(met.name)}
                </div>
                <span className={`text-[8px] font-mono font-bold px-1.5 py-0.2 rounded ${
                  isWarning ? 'bg-rose-950 text-rose-400' : 'bg-emerald-950 text-emerald-400'
                }`}>
                  {isWarning ? 'ALERTA' : 'SEGURO'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Forms trigger grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Safe Checklist Form & History */}
        <div className="lg:col-span-1 space-y-4">
          
          <div className="bg-brand-card border border-brand-border rounded-2xl p-5 shadow-xl space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-brand-border/30">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ClipboardCheck className="w-4.5 h-4.5 text-emerald-400" />
                Auditoria de Segurança Diária
              </h3>
              
              <button
                onClick={() => setIsFilingChecklist(!isFilingChecklist)}
                className="text-xs text-blue-400 hover:text-blue-300 font-bold font-mono underline cursor-pointer"
              >
                {isFilingChecklist ? 'Fechar' : 'Preencher'}
              </button>
            </div>

            {isFilingChecklist ? (
              <form onSubmit={handleChecklistSubmit} className="space-y-4 p-3 bg-brand-bg/60 rounded-xl border border-brand-border animate-fadeIn">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-mono block">Nova Checklist Técnica</span>
                
                {/* Toggles */}
                <div className="space-y-2.5">
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-slate-300 font-medium">Equipamento de Proteção (EPI) em uso?</span>
                    <input 
                      type="checkbox" 
                      checked={ppe} 
                      onChange={(e) => setPpe(e.target.checked)}
                      className="w-4.5 h-4.5 accent-emerald-500 rounded bg-brand-bg border-brand-border"
                    />
                  </label>

                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-slate-300 font-medium">Detetores de Gás Ativos &amp; Calibrados?</span>
                    <input 
                      type="checkbox" 
                      checked={gas} 
                      onChange={(e) => setGas(e.target.checked)}
                      className="w-4.5 h-4.5 accent-emerald-500 rounded bg-brand-bg border-brand-border"
                    />
                  </label>

                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-slate-300 font-medium">Sistemas de Incêndio em Conformidade?</span>
                    <input 
                      type="checkbox" 
                      checked={fire} 
                      onChange={(e) => setFire(e.target.checked)}
                      className="w-4.5 h-4.5 accent-emerald-500 rounded bg-brand-bg border-brand-border"
                    />
                  </label>

                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-slate-300 font-medium">Saídas de Emergência Desobstruídas?</span>
                    <input 
                      type="checkbox" 
                      checked={exits} 
                      onChange={(e) => setExits(e.target.checked)}
                      className="w-4.5 h-4.5 accent-emerald-500 rounded bg-brand-bg border-brand-border"
                    />
                  </label>

                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-slate-300 font-medium">Válvulas de Alívio Inspecionadas?</span>
                    <input 
                      type="checkbox" 
                      checked={valves} 
                      onChange={(e) => setValves(e.target.checked)}
                      className="w-4.5 h-4.5 accent-emerald-500 rounded bg-brand-bg border-brand-border"
                    />
                  </label>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-mono">Notas Técnicas Adicionais</label>
                    <textarea
                      placeholder="Indique desvios ou observações de campo..."
                      value={chkNotes}
                      onChange={(e) => setChkNotes(e.target.value)}
                      className="w-full bg-brand-bg border border-brand-border rounded-lg py-1.5 px-2 text-xs text-white placeholder-slate-600 outline-none h-14 resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 rounded-lg transition-all cursor-pointer"
                >
                  Registrar Auditoria
                </button>
              </form>
            ) : (
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono block">Histórico de Auditorias Recentes</span>
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {checklists.map((chk) => (
                    <div key={chk.id} className="p-3 bg-brand-bg/60 border border-brand-border rounded-xl space-y-1">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="font-bold text-slate-300">{chk.checkedBy}</span>
                        <span className="text-slate-500">{chk.date}</span>
                      </div>
                      <p className="text-slate-400 font-medium text-[11px] line-clamp-2">{chk.notes}</p>
                      
                      {/* Short summary of ticks */}
                      <div className="flex gap-2 text-[9px] font-mono pt-1 text-slate-500">
                        <span className={chk.ppeCompliance ? 'text-emerald-400' : 'text-rose-400'}>EPI: {chk.ppeCompliance ? 'Sim' : 'Não'}</span>
                        <span className={chk.gasDetectorCheck ? 'text-emerald-400' : 'text-rose-400'}>Gás: {chk.gasDetectorCheck ? 'Sim' : 'Não'}</span>
                        <span className={chk.valvesInspectOk ? 'text-emerald-400' : 'text-rose-400'}>Válvulas: {chk.valvesInspectOk ? 'Ok' : 'Falha'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Incidents Board and logging */}
        <div className="lg:col-span-2 space-y-4">
          
          <div className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-xl space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-brand-border/30">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <ShieldAlert className="w-4.5 h-4.5 text-rose-500 animate-pulse" />
                  Registo Geral de Ocorrências &amp; Incidentes HSE
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Regulamento estrito ISO 45001. Relatório obrigatório de falhas e riscos de processo.</p>
              </div>

              <button
                onClick={() => setIsLoggingIncident(!isLoggingIncident)}
                className="flex items-center gap-1.5 bg-brand-bg hover:bg-brand-sidebar border border-brand-border text-xs px-3 py-1.5 rounded-lg text-slate-200 transition-all font-semibold cursor-pointer shrink-0"
              >
                {isLoggingIncident ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4 text-rose-400" />}
                <span>{isLoggingIncident ? 'Ver Ocorrências' : 'Reportar Incidente'}</span>
              </button>
            </div>

            {/* Form for recording incidents */}
            {isLoggingIncident ? (
              <form onSubmit={handleIncidentSubmit} className="space-y-4 p-4 bg-brand-bg border border-brand-border rounded-xl animate-fadeIn">
                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider font-mono block">Ficha de Ocorrência de Campo</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Título do Incidente</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Ex: Fuga hidráulica menor no deck" 
                      value={incTitle} 
                      onChange={(e) => setIncTitle(e.target.value)}
                      className="w-full bg-brand-bg border border-brand-border rounded-lg py-2 px-3 text-xs text-white placeholder-slate-600 outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Categoria</label>
                    <select 
                      value={incCategory} 
                      onChange={(e) => setIncCategory(e.target.value as HSEIncident['category'])}
                      className="w-full bg-brand-bg border border-brand-border rounded-lg py-2 px-3 text-xs text-white outline-none"
                    >
                      <option value="Safety">Segurança Física / Instalações</option>
                      <option value="Environment">Meio Ambiente / Poluição</option>
                      <option value="Health">Saúde Ocupacional</option>
                      <option value="Near Miss">Near Miss (Quase Acidente)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Severidade Inicial</label>
                    <select 
                      value={incSeverity} 
                      onChange={(e) => setIncSeverity(e.target.value as HSEIncident['severity'])}
                      className="w-full bg-brand-bg border border-brand-border rounded-lg py-2 px-3 text-xs text-white outline-none"
                    >
                      <option value="Low">Baixa (Menor)</option>
                      <option value="Medium">Média (Acompanhamento)</option>
                      <option value="High">Alta (Paragem Parcial)</option>
                      <option value="Critical">Crítica (Shutdown)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Localização Específica</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Ex: Refinaria Sines, Setor D" 
                      value={incLoc} 
                      onChange={(e) => setIncLoc(e.target.value)}
                      className="w-full bg-brand-bg border border-brand-border rounded-lg py-2 px-3 text-xs text-white placeholder-slate-600 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Descrição detalhada das circunstâncias</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Especifique o equipamento envolvido, causas aparentes e ações provisórias tomadas..."
                    value={incDesc}
                    onChange={(e) => setIncDesc(e.target.value)}
                    className="w-full bg-brand-bg border border-brand-border rounded-lg py-2 px-3 text-xs text-white placeholder-slate-600 outline-none resize-none"
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <button 
                    type="button" 
                    onClick={() => setIsLoggingIncident(false)}
                    className="px-4 py-2 bg-brand-bg hover:bg-brand-sidebar border border-brand-border rounded-xl font-bold cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold cursor-pointer"
                  >
                    Submeter Ficha HSE
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                
                {/* Resolution Overlay Form if triggered */}
                {resolvingIncidentId && (
                  <form onSubmit={handleResolveSubmit} className="p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-xl space-y-3 animate-fadeIn">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider font-mono block">Fechar Ocorrência (Apenas Administradores)</span>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono">Ações Corretivas Implementadas</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Ex: Válvula substituída e testada sob pressão. Área limpa."
                        value={actionTakenText}
                        onChange={(e) => setActionTakenText(e.target.value)}
                        className="w-full bg-brand-bg border border-brand-border rounded-lg py-2 px-3 text-xs text-white outline-none"
                      />
                    </div>
                    <div className="flex gap-2 justify-end">
                      <button type="button" onClick={() => setResolvingIncidentId(null)} className="px-3 py-1 bg-brand-bg rounded text-slate-400 font-bold border border-brand-border">Cancelar</button>
                      <button type="submit" className="px-3 py-1 bg-emerald-600 text-white font-bold rounded">Confirmar Fecho</button>
                    </div>
                  </form>
                )}

                {/* Dashboard layout for Radar Chart & Incidents List */}
                <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
                  
                  {/* RADAR CHART PANEL */}
                  <div className="xl:col-span-2 bg-[#0E0F11]/60 border border-brand-border/60 rounded-2xl p-4 flex flex-col justify-between space-y-4" id="hse-radar-panel">
                    <div className="space-y-1.5">
                      <h4 className="text-[11px] font-bold text-white uppercase tracking-wider font-mono flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-highlight animate-pulse"></span>
                        Áreas de Foco &amp; Distribuição de Riscos
                      </h4>
                      <p className="text-[10px] text-slate-400 leading-relaxed">
                        Distribuição das ocorrências agregadas para priorização de medidas HSE preventivas de campo.
                      </p>
                    </div>

                    <div className="h-[180px] w-full flex items-center justify-center my-1 select-none">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={incidentData}>
                          <PolarGrid stroke="#2D3139" />
                          <PolarAngleAxis 
                            dataKey="subject" 
                            tick={{ fill: '#94A3B8', fontSize: 9, fontFamily: 'monospace', fontWeight: 'bold' }} 
                          />
                          <PolarRadiusAxis 
                            angle={30} 
                            domain={[0, 'auto']} 
                            tick={{ fill: '#475569', fontSize: 8 }} 
                            axisLine={false}
                          />
                          <Radar 
                            name="Incidentes" 
                            dataKey="count" 
                            stroke="#F59E0B" 
                            fill="#F59E0B" 
                            fillOpacity={0.2} 
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#16191E', 
                              borderColor: '#2D3139', 
                              borderRadius: '8px',
                              fontSize: '10px',
                              fontFamily: 'monospace',
                              color: '#fff'
                            }}
                            itemStyle={{ color: '#F59E0B' }}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="pt-3.5 border-t border-brand-border/40 text-[10px] space-y-2">
                      <span className="text-slate-400 uppercase font-mono block text-[9px] tracking-wider font-semibold">Incidentes por Categoria</span>
                      <div className="grid grid-cols-2 gap-2 font-mono text-[9px]">
                        <div className="bg-brand-bg/50 px-2.5 py-1.5 rounded-lg border border-brand-border/20 flex items-center justify-between">
                          <span className="text-emerald-400 font-bold">Ambiental</span>
                          <span className="text-white font-black">{incidentData[0].count}</span>
                        </div>
                        <div className="bg-brand-bg/50 px-2.5 py-1.5 rounded-lg border border-brand-border/20 flex items-center justify-between">
                          <span className="text-sky-400 font-bold">Pessoal</span>
                          <span className="text-white font-black">{incidentData[1].count}</span>
                        </div>
                        <div className="bg-brand-bg/50 px-2.5 py-1.5 rounded-lg border border-brand-border/20 flex items-center justify-between">
                          <span className="text-indigo-400 font-bold">Estrutural</span>
                          <span className="text-white font-black">{incidentData[2].count}</span>
                        </div>
                        <div className="bg-brand-bg/50 px-2.5 py-1.5 rounded-lg border border-brand-border/20 flex items-center justify-between">
                          <span className="text-amber-400 font-bold">Equipamento</span>
                          <span className="text-white font-black">{incidentData[3].count}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* INCIDENTS LIST PANEL */}
                  <div className="xl:col-span-3 space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {incidents.length === 0 ? (
                      <div className="h-full flex items-center justify-center text-slate-500 font-mono py-8">
                        Nenhum incidente registrado.
                      </div>
                    ) : (
                      incidents.map((inc) => (
                        <div key={inc.id} className="p-4 bg-brand-bg border border-brand-border rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-brand-highlight/20 transition-colors">
                          
                          <div className="space-y-1.5 flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`text-[8px] font-mono font-bold px-1.5 py-0.2 rounded ${getSeverityColor(inc.severity)}`}>
                                {inc.severity}
                              </span>
                              <span className="text-[9px] text-slate-500 font-mono">{inc.category} • ID: #{inc.id}</span>
                            </div>

                            <h4 className="font-bold text-slate-200 text-xs">{inc.title}</h4>
                            <p className="text-slate-400 text-[11px] font-medium leading-relaxed">{inc.description}</p>
                            
                            {inc.actionTaken && (
                              <div className="p-2 bg-emerald-950/20 border-l border-emerald-500 text-emerald-300 text-[11px] font-medium rounded-r">
                                <strong>Ação Resolutiva:</strong> {inc.actionTaken}
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-3 text-[10px] text-slate-500 font-mono pt-1">
                              <span>Local: <strong>{inc.location}</strong></span>
                              <span>Repórter: <strong>{inc.reporter}</strong></span>
                              <span>Data: <strong>{inc.date}</strong></span>
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-2 shrink-0">
                            <span className={`text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded ${
                              inc.status === 'Resolved' 
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/40' 
                                : 'bg-rose-950 text-rose-400 border border-rose-900/40 animate-pulse'
                            }`}>
                              {inc.status === 'Resolved' ? 'Resolvido' : 'Em Investigação'}
                            </span>

                            {inc.status !== 'Resolved' && isAdmin && (
                              <button
                                type="button"
                                onClick={() => setResolvingIncidentId(inc.id)}
                                className="text-[10px] text-emerald-400 font-bold hover:underline font-mono cursor-pointer"
                              >
                                Marcar como Resolvido
                              </button>
                            )}
                          </div>

                        </div>
                      ))
                    )}
                  </div>

                </div>

              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
