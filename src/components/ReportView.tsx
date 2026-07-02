/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ProductionAsset, 
  RefiningProcess, 
  Delivery, 
  FuelStock, 
  HSEIncident, 
  SafetyChecklist, 
  User 
} from '../types';
import { jsPDF } from 'jspdf';
import { 
  FileText, 
  Sparkles, 
  Download, 
  Calendar, 
  CheckCircle, 
  User as UserIcon, 
  Layers, 
  AlertCircle,
  Clock
} from 'lucide-react';

interface ReportViewProps {
  productionAssets: ProductionAsset[];
  refiningProcesses: RefiningProcess[];
  deliveries: Delivery[];
  fuelStocks: FuelStock[];
  incidents: HSEIncident[];
  checklists: SafetyChecklist[];
  currentUser: User;
}

type ReportType = 'production' | 'hse' | 'maintenance' | 'logistics';

export default function ReportView({
  productionAssets,
  refiningProcesses,
  deliveries,
  fuelStocks,
  incidents,
  checklists,
  currentUser
}: ReportViewProps) {
  
  const [reportType, setReportType] = useState<ReportType>('production');
  const [authorName, setAuthorName] = useState(currentUser.name);
  const [sector, setSector] = useState('Todas as Instalações (Nacional)');
  const [notes, setNotes] = useState('Relatório gerado automaticamente para fins de verificação de processos e conformidade regulamentar.');
  const [refDate, setRefDate] = useState(new Date().toISOString().split('T')[0]);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useState<Array<{ id: string; type: string; date: string; author: string; file: string }>>([
    { id: 'rep-71', type: 'Relatório de Incidentes HSE', date: '2026-07-01', author: 'Pedro Santos', file: 'SmartEnergy_HSE_2026-07-01.pdf' },
    { id: 'rep-70', type: 'Relatório de Produção Upstream', date: '2026-06-30', author: 'Ana Silva', file: 'SmartEnergy_PROD_2026-06-30.pdf' }
  ]);

  const generatePDF = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      try {
        const doc = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4'
        });

        const margin = 15;
        let y = 20;

        // 1. Corporate Header Design
        doc.setFillColor(15, 23, 42); // slate-900 background for top stripe
        doc.rect(0, 0, 210, 35, 'F');

        doc.setTextColor(255, 255, 255);
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(18);
        doc.text('SmartEnergy Platform Global Operations', margin, 18);
        
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(148, 163, 184); // slate-400
        doc.text('ENERGY MANAGEMENT SYSTEM (EMS) - INTEGRATED PORTAL', margin, 24);
        doc.text(`ID DO DOCUMENTO: #SE-REP-${Math.floor(1000 + Math.random() * 9000)}`, margin, 29);

        // Date & Sector stamp on the top right
        doc.setFontSize(9);
        doc.setTextColor(255, 255, 255);
        doc.text(`DATA: ${refDate}`, 155, 18);
        doc.text(`SECTOR: ${sector.substring(0, 20)}`, 155, 24);

        // Reset text color for body
        doc.setTextColor(15, 23, 42); // slate-900
        y = 48;

        // 2. Title based on report type
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(14);
        
        let title = '';
        if (reportType === 'production') title = 'RELATÓRIO OFICIAL DE PRODUÇÃO & EXTRAÇÃO (UPSTREAM)';
        else if (reportType === 'hse') title = 'RELATÓRIO DE CONFORMIDADE & SEGURANÇA AMBIENTAL (HSE)';
        else if (reportType === 'maintenance') title = 'RELATÓRIO DE MANUTENÇÃO & PROCESSOS INDUSTRIAIS';
        else title = 'RELATÓRIO DE LOGÍSTICA & ESTOQUE DE COMBUSTÍVEL';

        doc.text(title, margin, y);
        y += 6;

        // Thin separator line
        doc.setDrawColor(226, 232, 240); // slate-200
        doc.line(margin, y, 210 - margin, y);
        y += 10;

        // 3. Document Metadata Box
        doc.setFillColor(248, 250, 252); // slate-50 background for metadata
        doc.rect(margin, y, 180, 28, 'F');
        doc.setDrawColor(203, 213, 225); // slate-300
        doc.rect(margin, y, 180, 28, 'S');

        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(9);
        doc.text('METADADOS DE EMISSÃO', margin + 5, y + 6);
        
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(8);
        doc.text(`Autor Responsável: ${authorName}`, margin + 5, y + 12);
        doc.text(`Cargo / Nível: ${currentUser.role === 'Admin' ? 'Administrador de Sistemas' : 'Técnico de Campo'}`, margin + 5, y + 17);
        doc.text(`Instalação de Referência: ${sector}`, margin + 5, y + 22);

        // Right column inside metadata box
        doc.text(`ID do Operador: ${currentUser.id}`, margin + 100, y + 12);
        doc.text(`Status de Emissão: CONFIRMADO & ASSINADO`, margin + 100, y + 17);
        doc.text('Normativa: ISO 9001, ISO 14001, ISO 45001', margin + 100, y + 22);
        
        y += 36;

        // 4. Report Type Specific Content Tables
        if (reportType === 'production') {
          // Introduction
          doc.setFont('Helvetica', 'bold');
          doc.setFontSize(10);
          doc.text('1. Telemetria de Extração Ativa por Instalações', margin, y);
          y += 5;

          doc.setFont('Helvetica', 'normal');
          doc.setFontSize(8);
          doc.text('Os dados abaixo refletem as quotas diárias recolhidas no encerramento de turno das nossas unidades offshore e onshore:', margin, y);
          y += 6;

          // Simple Custom Table Headers
          doc.setFillColor(15, 23, 42);
          doc.rect(margin, y, 180, 7, 'F');
          doc.setTextColor(255, 255, 255);
          doc.setFont('Helvetica', 'bold');
          doc.text('Instalação', margin + 3, y + 5);
          doc.text('Tipo', margin + 65, y + 5);
          doc.text('Produção Diária', margin + 95, y + 5);
          doc.text('Pressão (bar)', margin + 130, y + 5);
          doc.text('Estado', margin + 160, y + 5);

          y += 7;
          doc.setTextColor(15, 23, 42);
          doc.setFont('Helvetica', 'normal');

          productionAssets.forEach((asset, idx) => {
            // Row background for reading ease
            if (idx % 2 === 0) {
              doc.setFillColor(241, 245, 249);
              doc.rect(margin, y, 180, 6.5, 'F');
            }
            doc.text(asset.name.substring(0, 32), margin + 3, y + 4.5);
            doc.text(asset.type, margin + 65, y + 4.5);
            doc.text(`${asset.dailyProduction.toLocaleString()} ${asset.unit}`, margin + 95, y + 4.5);
            doc.text(asset.pressure > 0 ? `${asset.pressure.toFixed(1)} bar` : 'N/D', margin + 130, y + 4.5);
            doc.text(asset.status, margin + 160, y + 4.5);
            y += 6.5;
          });

          y += 10;
          
          // Next section
          doc.setFont('Helvetica', 'bold');
          doc.text('2. Observações de Processo & Notas do Engenheiro', margin, y);
          y += 5;
          doc.setFont('Helvetica', 'normal');
          const splitNotes = doc.splitTextToSize(notes, 175);
          doc.text(splitNotes, margin + 2, y);

        } else if (reportType === 'hse') {
          // HSE incident history
          doc.setFont('Helvetica', 'bold');
          doc.setFontSize(10);
          doc.text('1. Lista de Ocorrências e Incidentes Registados', margin, y);
          y += 5;

          doc.setFont('Helvetica', 'normal');
          doc.setFontSize(8);
          doc.text('Acompanhamento regulamentar de todas as não-conformidades de ambiente ou saúde ocupacional:', margin, y);
          y += 6;

          // Table Headers
          doc.setFillColor(15, 23, 42);
          doc.rect(margin, y, 180, 7, 'F');
          doc.setTextColor(255, 255, 255);
          doc.setFont('Helvetica', 'bold');
          doc.text('Ocorrência', margin + 3, y + 5);
          doc.text('Categoria', margin + 70, y + 5);
          doc.text('Severidade', margin + 105, y + 5);
          doc.text('Data', margin + 135, y + 5);
          doc.text('Estado', margin + 160, y + 5);

          y += 7;
          doc.setTextColor(15, 23, 42);
          doc.setFont('Helvetica', 'normal');

          incidents.forEach((inc, idx) => {
            if (idx % 2 === 0) {
              doc.setFillColor(241, 245, 249);
              doc.rect(margin, y, 180, 8, 'F');
            }
            doc.setFont('Helvetica', 'bold');
            doc.text(inc.title.substring(0, 32), margin + 3, y + 5);
            doc.setFont('Helvetica', 'normal');
            doc.text(inc.category, margin + 70, y + 5);
            doc.text(inc.severity, margin + 105, y + 5);
            doc.text(inc.date, margin + 135, y + 5);
            doc.text(inc.status, margin + 160, y + 5);
            y += 8;
          });

          y += 10;

          // Safety Audit status
          doc.setFont('Helvetica', 'bold');
          doc.text('2. Último Registro de Auditoria e Checklist de Conformidade', margin, y);
          y += 5;
          doc.setFont('Helvetica', 'normal');
          
          if (checklists.length > 0) {
            const chk = checklists[0];
            doc.text(`Data do Checklist: ${chk.date} - Verificado por: ${chk.checkedBy}`, margin + 3, y);
            y += 4.5;
            doc.text(`Uso Obrigatório de EPI: ${chk.ppeCompliance ? 'CONFORME' : 'FALHA'}`, margin + 3, y);
            doc.text(`Detetores de Gás: ${chk.gasDetectorCheck ? 'OPERATIVO' : 'FALHA'}`, margin + 80, y);
            y += 4.5;
            doc.text(`Observações do Auditor: ${chk.notes}`, margin + 3, y);
          } else {
            doc.text('Nenhuma auditoria registada no ciclo atual.', margin + 3, y);
          }

        } else if (reportType === 'maintenance') {
          // Refinery Streams
          doc.setFont('Helvetica', 'bold');
          doc.setFontSize(10);
          doc.text('1. Estado das Unidades de Refinação & Fracionamento', margin, y);
          y += 5;

          doc.setFont('Helvetica', 'normal');
          doc.setFontSize(8);
          doc.text('Regulação de débito, temperatura e controlo de qualidade dos fluxos ativos:', margin, y);
          y += 6;

          // Table Headers
          doc.setFillColor(15, 23, 42);
          doc.rect(margin, y, 180, 7, 'F');
          doc.setTextColor(255, 255, 255);
          doc.setFont('Helvetica', 'bold');
          doc.text('Unidade Industrial', margin + 3, y + 5);
          doc.text('Throughput (T/h)', margin + 70, y + 5);
          doc.text('Pureza (%) / Métrica', margin + 110, y + 5);
          doc.text('Fornalha', margin + 145, y + 5);
          doc.text('Status', margin + 165, y + 5);

          y += 7;
          doc.setTextColor(15, 23, 42);
          doc.setFont('Helvetica', 'normal');

          refiningProcesses.forEach((proc, idx) => {
            if (idx % 2 === 0) {
              doc.setFillColor(241, 245, 249);
              doc.rect(margin, y, 180, 7, 'F');
            }
            doc.text(proc.name.substring(0, 32), margin + 3, y + 4.8);
            doc.text(`${proc.throughput} T/h`, margin + 70, y + 4.8);
            doc.text(`${proc.qualityMetricValue}% (${proc.qualityMetricName.substring(0,10)})`, margin + 110, y + 4.8);
            doc.text(`${proc.temperature} C`, margin + 145, y + 4.8);
            doc.text(proc.status, margin + 165, y + 4.8);
            y += 7;
          });

          y += 10;
          doc.setFont('Helvetica', 'bold');
          doc.text('2. Diagnóstico Técnico de Calibração', margin, y);
          y += 5;
          doc.setFont('Helvetica', 'normal');
          const splitNotes = doc.splitTextToSize(notes, 175);
          doc.text(splitNotes, margin + 2, y);

        } else {
          // Logistics and Fuel Stocks
          doc.setFont('Helvetica', 'bold');
          doc.setFontSize(10);
          doc.text('1. Inventário e Nível de Tanques de Armazenamento', margin, y);
          y += 5;

          doc.setFont('Helvetica', 'normal');
          doc.setFontSize(8);
          doc.text('Reservas estratégicas nos parques de tanques de Sines e Leça da Palmeira:', margin, y);
          y += 6;

          // Table Headers
          doc.setFillColor(15, 23, 42);
          doc.rect(margin, y, 180, 7, 'F');
          doc.setTextColor(255, 255, 255);
          doc.setFont('Helvetica', 'bold');
          doc.text('Tanque / Repositório', margin + 3, y + 5);
          doc.text('Tipo de Combustível', margin + 65, y + 5);
          doc.text('Quantidade Atual', margin + 115, y + 5);
          doc.text('Capacidade Máx', margin + 150, y + 5);

          y += 7;
          doc.setTextColor(15, 23, 42);
          doc.setFont('Helvetica', 'normal');

          fuelStocks.forEach((stock, idx) => {
            if (idx % 2 === 0) {
              doc.setFillColor(241, 245, 249);
              doc.rect(margin, y, 180, 7, 'F');
            }
            doc.text(stock.name, margin + 3, y + 4.8);
            doc.text(stock.type, margin + 65, y + 4.8);
            doc.text(`${stock.currentLevel.toLocaleString()} ${stock.unit}`, margin + 115, y + 4.8);
            doc.text(`${stock.capacity.toLocaleString()} ${stock.unit}`, margin + 150, y + 4.8);
            y += 7;
          });

          y += 10;
          doc.setFont('Helvetica', 'bold');
          doc.text('2. Rotas de Distribuição Ativas', margin, y);
          y += 5;
          doc.setFont('Helvetica', 'normal');
          
          const inTransit = deliveries.filter(d => d.status === 'In Transit');
          if (inTransit.length > 0) {
            inTransit.forEach((del) => {
              doc.text(`- ${del.carrierName} transportando ${del.cargoType} para ${del.destination}. Progresso: ${del.progress}%. ETA: ${del.eta}`, margin + 3, y);
              y += 4.5;
            });
          } else {
            doc.text('Sem navios ou cisternas ativos em trânsito de longa distância no momento.', margin + 3, y);
          }
        }

        // 5. Verification Signatures at footer
        y = Math.max(y + 15, 240);
        
        doc.setDrawColor(203, 213, 225); // slate-300
        doc.line(margin + 10, y, margin + 70, y);
        doc.line(125, y, 185, y);
        
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(8);
        doc.text('Assinatura do Emissor Responsável', margin + 18, y + 4);
        doc.text('Garantia de Qualidade & HSE', 137, y + 4);

        doc.setFont('Helvetica', 'normal');
        doc.setTextColor(148, 163, 184);
        doc.text(`ID: #${currentUser.id}`, margin + 33, y + 8);
        doc.text('SmartEnergy Platform S.A.', 140, y + 8);

        // Save PDF trigger
        const fileName = `SmartEnergy_${reportType.toUpperCase()}_${refDate}.pdf`;
        doc.save(fileName);

        // Add to history list
        setHistory(prev => [
          {
            id: `rep-${Math.floor(100 + Math.random() * 900)}`,
            type: reportType === 'production' ? 'Relatório de Produção Upstream' :
                  reportType === 'hse' ? 'Relatório de Incidentes HSE' :
                  reportType === 'maintenance' ? 'Relatório de Manutenção' : 'Relatório de Estoque & Logística',
            date: refDate,
            author: authorName,
            file: fileName
          },
          ...prev
        ]);

      } catch (err) {
        console.error('Error generating PDF report:', err);
      } finally {
        setIsGenerating(false);
      }
    }, 1200);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Module Title */}
      <div>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Exportação Governamental</span>
        <h2 className="text-2xl font-black text-white flex items-center gap-2">
          <FileText className="w-6 h-6 text-indigo-500" />
          Emissão de Relatórios Oficiais PDF
        </h2>
        <p className="text-sm text-slate-400">
          Gerador integrado de relatórios operacionais com dados de telemetria realistas, adequados para auditoria regulamentar.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left configurations */}
        <div className="lg:col-span-2 bg-brand-card border border-brand-border rounded-2xl p-6 shadow-xl space-y-5">
          <h3 className="text-sm font-bold text-white flex items-center gap-1 pb-2 border-b border-brand-border/30">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
            Configuração do Documento
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Tipo de Relatório Regulamentar</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value as ReportType)}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
              >
                <option value="production">Relatório de Produção (Upstream)</option>
                <option value="hse">Relatório de Incidentes e Segurança (HSE)</option>
                <option value="maintenance">Relatório de Manutenção e Refinação (Downstream)</option>
                <option value="logistics">Relatório de Logística e Armazenamento (Stock)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Autor Responsável</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <UserIcon className="w-4 h-4" />
                </span>
                <input 
                  type="text" 
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 pl-9 pr-3 text-xs text-white outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Setor / Campo Geográfico</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Layers className="w-4 h-4" />
                </span>
                <input 
                  type="text" 
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 pl-9 pr-3 text-xs text-white outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Data de Referência</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Calendar className="w-4 h-4" />
                </span>
                <input 
                  type="date" 
                  value={refDate}
                  onChange={(e) => setRefDate(e.target.value)}
                  className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 pl-9 pr-3 text-xs text-white outline-none font-mono"
                />
              </div>
            </div>

          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Observações Gerais / Cláusula de Isenção</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none resize-none"
            />
          </div>

          <div className="pt-2 border-t border-brand-border/30 flex items-center justify-between gap-4">
            <p className="text-[11px] text-slate-500">
              * O documento PDF gerado adere às diretivas de layout oficiais da SmartEnergy Platform, incluindo numeração do documento e área para assinatura.
            </p>

            <button
              onClick={generatePDF}
              disabled={isGenerating}
              className={`flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 px-5 rounded-xl transition-all cursor-pointer shadow-lg shadow-indigo-950/20 shrink-0 ${
                isGenerating ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'
              }`}
            >
              <Download className="w-4.5 h-4.5" />
              <span>{isGenerating ? 'A Desenhar PDF...' : 'Gerar Relatório PDF Oficial'}</span>
            </button>
          </div>

        </div>

        {/* Right history panel */}
        <div className="bg-brand-card border border-brand-border rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-1 pb-1 border-b border-brand-border/30">
            <Clock className="w-4 h-4 text-slate-400" />
            Histórico de Emissões Recentes
          </h3>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {history.map((rep) => (
              <div key={rep.id} className="p-3 bg-brand-bg border border-brand-border rounded-xl flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="font-bold text-slate-200 block truncate">{rep.type}</span>
                  <span className="text-[9px] text-slate-500 font-mono block">Data: {rep.date} • Autor: {rep.author}</span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="bg-emerald-950 text-emerald-400 text-[8px] font-mono px-1.5 py-0.2 rounded">Assinado</span>
                  <div className="p-1 bg-brand-bg border border-brand-border hover:border-brand-highlight/50 rounded-lg cursor-pointer text-slate-400 hover:text-white transition-all">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-indigo-950/20 border border-indigo-900/30 text-[11px] text-indigo-300 rounded-xl flex items-start gap-1.5">
            <AlertCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <span>Qualquer emissão de relatório fica registada no log de auditoria corporativa com carimbo temporal permanente.</span>
          </div>
        </div>

      </div>

    </div>
  );
}
