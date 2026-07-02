/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Task, User, TeamMessage } from '../types';
import { 
  Users, 
  Plus, 
  Send, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  MessageSquare, 
  Briefcase, 
  ShieldCheck, 
  Activity,
  CheckSquare,
  Trash
} from 'lucide-react';

interface UsersViewProps {
  users: User[];
  tasks: Task[];
  messages: TeamMessage[];
  currentUser: User;
  onAddTask: (newTask: Omit<Task, 'id' | 'createdBy'>) => void;
  onUpdateTaskStatus: (id: string, nextStatus: Task['status']) => void;
  onPostMessage: (messageText: string, isNotice: boolean) => void;
  onToggleUserActive: (id: string) => void;
}

export default function UsersView({
  users,
  tasks,
  messages,
  currentUser,
  onAddTask,
  onUpdateTaskStatus,
  onPostMessage,
  onToggleUserActive
}: UsersViewProps) {
  
  const [activeSubTab, setActiveSubTab] = useState<'tasks' | 'team' | 'chat'>('tasks');
  const [isAddingTask, setIsAddingTask] = useState(false);
  
  // Task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskAssigned, setTaskAssigned] = useState('');
  const [taskPriority, setTaskPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [taskDueDate, setTaskDueDate] = useState('');

  // Chat form state
  const [chatInput, setChatInput] = useState('');
  const [isNoticeInput, setIsNoticeInput] = useState(false);

  const isAdmin = currentUser.role === 'Admin';

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle || !taskAssigned) return;

    onAddTask({
      title: taskTitle,
      description: taskDesc || 'Instruções operacionais de rotina.',
      assignedTo: taskAssigned,
      priority: taskPriority,
      status: 'To Do',
      dueDate: taskDueDate || new Date().toISOString().split('T')[0]
    });

    setTaskTitle('');
    setTaskDesc('');
    setTaskAssigned('');
    setIsAddingTask(false);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    onPostMessage(chatInput.trim(), isNoticeInput);
    setChatInput('');
    setIsNoticeInput(false);
  };

  const getPriorityBadge = (prio: Task['priority']) => {
    switch (prio) {
      case 'High': return 'text-rose-400 bg-rose-950/60 border border-rose-900/30';
      case 'Medium': return 'text-amber-400 bg-amber-950/40 border border-amber-900/30';
      default: return 'text-slate-400 bg-slate-800 border border-slate-700';
    }
  };

  return (
    <div className="space-y-6 font-sans text-xs">
      
      {/* Module Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Trabalho em Equipa</span>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-500" />
            Gestão de Equipas, Tarefas &amp; Handover Notices
          </h2>
          <p className="text-sm text-slate-400">
            Atribuição de ordens de manutenção, cadastro de pessoal técnico e quadro de comunicados internos.
          </p>
        </div>

        {/* Sub-tabs selectors */}
        <div className="bg-brand-card border border-brand-border rounded-xl p-1 flex gap-1 font-mono">
          <button
            onClick={() => setActiveSubTab('tasks')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeSubTab === 'tasks' ? 'bg-brand-bg text-white border border-brand-border' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Tarefas Ativas
          </button>
          
          <button
            onClick={() => setActiveSubTab('team')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeSubTab === 'team' ? 'bg-brand-bg text-white border border-brand-border' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Quadro de Pessoal
          </button>

          <button
            onClick={() => setActiveSubTab('chat')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeSubTab === 'chat' ? 'bg-brand-bg text-white border border-brand-border' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Mural de Handover
          </button>
        </div>
      </div>

      {/* Main split display */}
      <div className="grid grid-cols-1 gap-6">
        
        {/* TAB 1: Task Manager */}
        {activeSubTab === 'tasks' && (
          <div className="space-y-4">
            
            <div className="flex justify-between items-center bg-brand-card border border-brand-border p-4 rounded-2xl">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <CheckSquare className="w-4.5 h-4.5 text-blue-400" />
                  Painel de Ordens de Trabalho e Tarefas Técnicas
                </h3>
                <p className="text-slate-400 text-xs mt-0.5">Gestão direta de ordens de manutenção preventiva e verificações HSE.</p>
              </div>

              {isAdmin && (
                <button
                  onClick={() => setIsAddingTask(!isAddingTask)}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-1.5 px-3 rounded-xl flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Atribuir Nova Ordem</span>
                </button>
              )}
            </div>

            {isAddingTask && isAdmin && (
              <form onSubmit={handleTaskSubmit} className="p-6 bg-brand-card border border-brand-border rounded-2xl shadow-xl space-y-4 animate-fadeIn">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider font-mono block">Formulário de Atribuição de Ordem</span>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Título da Tarefa / Ordem</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Ex: Purga de segurança T-302" 
                      value={taskTitle} 
                      onChange={(e) => setTaskTitle(e.target.value)}
                      className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Responsável Técnico</label>
                    <select 
                      value={taskAssigned} 
                      onChange={(e) => setTaskAssigned(e.target.value)}
                      required
                      className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
                    >
                      <option value="">Selecione um técnico...</option>
                      {users.map(u => (
                        <option key={u.id} value={u.name}>{u.name} ({u.department})</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Prioridade</label>
                    <select 
                      value={taskPriority} 
                      onChange={(e) => setTaskPriority(e.target.value as Task['priority'])}
                      className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
                    >
                      <option value="Low">Baixa</option>
                      <option value="Medium">Média</option>
                      <option value="High">Alta</option>
                    </select>
                  </div>

                  <div className="space-y-1 md:col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Instruções Técnicas de Execução</label>
                    <input 
                      type="text" 
                      placeholder="Indique os procedimentos específicos e equipamentos de bloqueio LOTO exigidos..." 
                      value={taskDesc} 
                      onChange={(e) => setTaskDesc(e.target.value)}
                      className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Prazo Final (Due Date)</label>
                    <input 
                      type="date" 
                      value={taskDueDate} 
                      onChange={(e) => setTaskDueDate(e.target.value)}
                      className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button 
                    type="button" 
                    onClick={() => setIsAddingTask(false)}
                    className="px-4 py-2 bg-brand-bg hover:bg-brand-sidebar border border-brand-border rounded-xl text-xs font-semibold text-slate-400 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow-lg cursor-pointer"
                  >
                    Salvar e Publicar Ordem
                  </button>
                </div>
              </form>
            )}

            {/* Tasks grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tasks.map((task) => (
                <div key={task.id} className="bg-brand-card border border-brand-border rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-brand-highlight/30 transition-all">
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <span className={`text-[8px] font-mono font-bold px-1.5 py-0.2 rounded uppercase tracking-wider ${getPriorityBadge(task.priority)}`}>
                        {task.priority === 'High' ? 'Crítica' : task.priority === 'Medium' ? 'Média' : 'Baixa'}
                      </span>
                      <span className="text-[9px] text-slate-500 font-mono">Prazo: {task.dueDate}</span>
                    </div>

                    <h4 className="font-bold text-slate-200 text-xs">{task.title}</h4>
                    <p className="text-slate-400 text-[11px] leading-relaxed font-medium">{task.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-950/80 flex justify-between items-center text-[10px] font-mono">
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500">Atribuído a:</span>
                      <span className="font-bold text-slate-300">{task.assignedTo}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase ${
                        task.status === 'Completed' ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/30' :
                        task.status === 'In Progress' ? 'bg-blue-950 text-blue-400 border border-blue-900/30' :
                        'bg-slate-950 text-slate-400 border border-slate-800'
                      }`}>
                        {task.status === 'Completed' ? 'Resolvida' : task.status === 'In Progress' ? 'Trabalho' : 'Pendente'}
                      </span>

                      {/* Status toggle action */}
                      {task.status !== 'Completed' && (
                        <button
                          onClick={() => onUpdateTaskStatus(
                            task.id, 
                            task.status === 'To Do' ? 'In Progress' : 'Completed'
                          )}
                          className="text-blue-400 hover:text-blue-300 font-black cursor-pointer underline font-mono text-[9px]"
                        >
                          {task.status === 'To Do' ? 'Iniciar' : 'Concluir'}
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 2: User directory & permissions */}
        {activeSubTab === 'team' && (
          <div className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-xl space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Users className="w-4.5 h-4.5 text-blue-400" />
                Quadro Geral de Pessoal de Engenharia e Operações
              </h3>
              <p className="text-slate-400 text-xs mt-0.5">Gestão de credenciais, permissões de escrita corporativa e status de login.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {users.map((user) => (
                <div key={user.id} className="bg-brand-bg/60 border border-brand-border rounded-2xl p-4 text-center flex flex-col justify-between gap-4">
                  <div className="flex flex-col items-center">
                    <img 
                      src={user.avatar} 
                      alt={user.name} 
                      className="w-12 h-12 rounded-full object-cover border border-slate-700/60 bg-slate-800 mb-2" 
                    />
                    <span className="font-bold text-slate-200 text-xs block">{user.name}</span>
                    <span className="text-[10px] text-slate-500 block font-mono truncate max-w-full">{user.email}</span>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-900/80 text-[10px] font-mono">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Depto:</span>
                      <span className="text-slate-300 font-bold truncate max-w-[120px]">{user.department}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-slate-500">Acesso:</span>
                      <span className={`font-bold ${user.role === 'Admin' ? 'text-amber-400' : 'text-blue-400'}`}>
                        {user.role}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Estado:</span>
                      <span className={`inline-block w-2 h-2 rounded-full ${user.active ? 'bg-emerald-500' : 'bg-slate-600'}`} />
                    </div>
                  </div>

                  {isAdmin && user.id !== currentUser.id && (
                    <button
                      type="button"
                      onClick={() => onToggleUserActive(user.id)}
                      className={`w-full py-1.5 rounded-lg font-mono text-[9px] font-bold border transition-all cursor-pointer ${
                        user.active 
                          ? 'border-rose-950 bg-rose-950/10 text-rose-400 hover:bg-rose-950/30' 
                          : 'border-emerald-950 bg-emerald-950/10 text-emerald-400 hover:bg-emerald-950/30'
                      }`}
                    >
                      {user.active ? 'Desativar Conta' : 'Ativar Conta'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Noticeboard / Handover messages */}
        {activeSubTab === 'chat' && (
          <div className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-xl space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <MessageSquare className="w-4.5 h-4.5 text-blue-400" />
                Mural de Comunicados de Turno (Handover Noticeboard)
              </h3>
              <p className="text-slate-400 text-xs mt-0.5">Registo obrigatório de observações operacionais e avisos cruciais na mudança de turno.</p>
            </div>

            {/* Chat list */}
            <div className="bg-brand-bg/60 border border-brand-border rounded-2xl p-4 h-80 overflow-y-auto space-y-3">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`p-3 rounded-xl max-w-xl text-xs space-y-1 ${
                    msg.isNotice 
                      ? 'bg-amber-950/20 border border-amber-500/20 mr-auto' 
                      : msg.senderId === currentUser.id 
                        ? 'bg-brand-card border border-brand-border ml-auto' 
                        : 'bg-brand-bg border border-brand-border mr-auto'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 text-[10px] font-mono border-b border-slate-900 pb-1 mb-1">
                    <span className="font-bold text-slate-300 flex items-center gap-1">
                      {msg.senderName} 
                      <span className={`text-[8px] px-1 rounded ${
                        msg.senderRole === 'Admin' ? 'bg-amber-950 text-amber-400' : 'bg-blue-950 text-blue-400'
                      }`}>
                        {msg.senderRole}
                      </span>
                    </span>
                    <span className="text-slate-500">{msg.timestamp}</span>
                  </div>

                  <p className="text-slate-300 font-medium whitespace-pre-line leading-relaxed">{msg.message}</p>
                </div>
              ))}
            </div>

            {/* Chat composer input */}
            <form onSubmit={handleSendMessage} className="p-3.5 bg-brand-bg border border-brand-border rounded-2xl flex flex-col sm:flex-row gap-3 items-center">
              <div className="flex-1 w-full relative">
                <input
                  type="text"
                  required
                  placeholder="Escreva uma nota de turno ou handover bulletin importante para a equipa..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="w-full bg-brand-card border border-brand-border rounded-xl py-2 px-4 text-xs text-white placeholder-slate-600 outline-none"
                />
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <label className="flex items-center gap-1.5 text-slate-400 font-mono font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isNoticeInput}
                    onChange={(e) => setIsNoticeInput(e.target.checked)}
                    className="w-4 h-4 accent-amber-500"
                  />
                  <span>Importante/Aviso</span>
                </label>

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-xl flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>Enviar</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

          </div>
        )}

      </div>

    </div>
  );
}
