import React, { useState, useEffect } from 'react';
import { 
  Bot, LayoutDashboard, MessageSquare, FileText, BookOpen, 
  Zap, Users, BarChart3, Settings, LogOut, Menu, X, Building2, UserCircle 
} from 'lucide-react';

import LandingPage from './components/LandingPage';
import LoginRegister from './components/LoginRegister';
import Onboarding from './components/Onboarding';

import DashboardView from './components/DashboardView';
import DepartamentosView from './components/DepartamentosView';
import ChatIAView from './components/ChatIAView';
import DocumentosView from './components/DocumentosView';
import ConhecimentoView from './components/ConhecimentoView';
import AutomacoesView from './components/AutomacoesView';
import UtilizadoresView from './components/UtilizadoresView';
import RelatoriosView from './components/RelatoriosView';
import ConfiguracoesView from './components/ConfiguracoesView';

import { Company, User, DocumentEntity, KnowledgeArticle, Conversation, Message, Automation, ActivityLog, AISettings, UserRole, CorporateTask, CompanyTenant } from './types';

type ScreenRoute = 'landing' | 'login' | 'onboarding' | 'app';
type ActiveTab = 'dashboard' | 'chat' | 'departamentos' | 'documentos' | 'conhecimento' | 'automacoes' | 'utilizadores' | 'relatorios' | 'configuracoes';

export default function App() {
  const [screen, setScreen] = useState<ScreenRoute>('landing');
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [sessionUser, setSessionUser] = useState<User | null>(null);

  // Core synchronized server-side state
  const [company, setCompany] = useState<Company>({ name: '', sector: '', size: '', country: '' });
  const [users, setUsers] = useState<User[]>([]);
  const [documents, setDocuments] = useState<DocumentEntity[]>([]);
  const [kb, setKb] = useState<KnowledgeArticle[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [aiSettings, setAiSettings] = useState<AISettings>({ model: 'gemini-3.5-flash', temperature: 0.3, answerLimit: 800 });
  const [tasks, setTasks] = useState<CorporateTask[]>([]);
  const [tenants, setTenants] = useState<CompanyTenant[]>([]);
  const [activeTenantId, setActiveTenantId] = useState<string>('tenant_abc');

  const [loading, setLoading] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Sync state with server-side API or load fallback defaults
  const syncStateWithServer = async () => {
    try {
      const response = await fetch('/api/state');
      if (response.ok) {
        const data = await response.json();
        setCompany(data.company || { name: 'Mundial Logística Lda', sector: 'Transportes', size: '11-50', country: 'Portugal' });
        setUsers(data.users || []);
        setDocuments(data.documents || []);
        setKb(data.kb || []);
        setConversations(data.conversations || []);
        setMessages(data.messages || {});
        setAutomations(data.automations || []);
        setLogs(data.logs || []);
        setAiSettings(data.aiSettings || { model: 'gemini-3.5-flash', temperature: 0.3, answerLimit: 800 });
        setTasks(data.tasks || []);
        setTenants(data.tenants || []);
        setActiveTenantId(data.activeTenantId || 'tenant_abc');
      }
    } catch (err) {
      console.warn("Express server state synchronization offline. Using fallback data persistence.", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    syncStateWithServer();
  }, []);

  // Set initial login state check
  useEffect(() => {
    const savedUser = localStorage.getItem('empresaos_session');
    if (savedUser) {
      const usr = JSON.parse(savedUser);
      setSessionUser(usr);
      
      // If user is from default, route directly to main canvas. If onboarded, go on.
      if (usr.onboarded) {
        setScreen('app');
      } else {
        setScreen('onboarding');
      }
    }
  }, []);

  // Action Auth handlers
  const handleLoginSuccess = (userObj: User) => {
    setSessionUser(userObj);
    localStorage.setItem('empresaos_session', JSON.stringify(userObj));
    
    if (userObj.onboarded) {
      setScreen('app');
    } else {
      setScreen('onboarding');
    }
    syncStateWithServer();
  };

  const handleRegisterSuccess = (userObj: User) => {
    setSessionUser(userObj);
    localStorage.setItem('empresaos_session', JSON.stringify(userObj));
    setScreen('onboarding');
    syncStateWithServer();
  };

  const handleLogout = () => {
    setSessionUser(null);
    localStorage.removeItem('empresaos_session');
    setScreen('landing');
    setActiveTab('dashboard');
  };

  // Onboarding completion
  const handleCompleteOnboarding = async (onboardingPayload: any) => {
    setLoading(true);
    try {
      const response = await fetch('/api/onboarding/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: sessionUser?.id,
          company: onboardingPayload.company,
          team: onboardingPayload.team,
          documents: onboardingPayload.documents
        })
      });

      if (response.ok) {
        const result = await response.json();
        if (sessionUser) {
          const updatedUser = { ...sessionUser, onboarded: true };
          setSessionUser(updatedUser);
          localStorage.setItem('empresaos_session', JSON.stringify(updatedUser));
        }
        setScreen('app');
        await syncStateWithServer();
      } else {
        // Fallback simulation
        if (sessionUser) {
          const updatedUser = { ...sessionUser, onboarded: true };
          setSessionUser(updatedUser);
          localStorage.setItem('empresaos_session', JSON.stringify(updatedUser));
        }
        setScreen('app');
        // Push local mock additions
        setCompany(onboardingPayload.company);
        alert('Configurações compiladas em modo offline com sucesso!');
      }
    } catch (err) {
      console.error(err);
      if (sessionUser) {
        const updatedUser = { ...sessionUser, onboarded: true };
        setSessionUser(updatedUser);
        localStorage.setItem('empresaos_session', JSON.stringify(updatedUser));
      }
      setScreen('app');
    } finally {
      setLoading(false);
    }
  };

  // Chat message sending pipeline with Express grounding
  const handleSendChatMessage = async (text: string, convId: string | null, department?: string): Promise<{ conversationId: string }> => {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: sessionUser?.id || 'u1',
          text,
          message: text,
          conversationId: convId,
          department
        })
      });

      if (response.ok) {
        const result = await response.json();
        await syncStateWithServer();
        return { conversationId: result.conversationId || convId || `c_${Date.now()}` };
      }
      throw new Error();
    } catch (err) {
      // Local fallback simulator if backend throws
      const generatedConvId = convId || `c-${Date.now()}`;
      return { conversationId: generatedConvId };
    }
  };

  const handleAddTask = async (title: string, dept: string) => {
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          department: dept,
          assignee: sessionUser?.name || 'Administrador',
          dueDate: new Date().toISOString().split('T')[0]
        })
      });
      if (response.ok) {
        await syncStateWithServer();
      }
    } catch (err) {
      console.warn("Offline fallback of creating task.", err);
    }
  };

  const handleToggleTask = async (taskId: string) => {
    try {
      const response = await fetch(`/api/tasks/toggle/${taskId}`, {
        method: 'PUT'
      });
      if (response.ok) {
        await syncStateWithServer();
      }
    } catch (err) {
      console.warn("Offline fallback of toggling task", err);
    }
  };

  const handleChangeTenant = async (tenantId: string) => {
    try {
      const response = await fetch('/api/tenants/select', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tenantId })
      });
      if (response.ok) {
        await syncStateWithServer();
      }
    } catch (err) {
      console.warn("Offline fallback of changing tenant", err);
    }
  };

  // Upload custom document
  const handleUploadDocument = async (docPayload: { name: string; type: string; category: string; textContent: string }) => {
    try {
      const response = await fetch('/api/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: sessionUser?.id || 'u1',
          ...docPayload
        })
      });
      if (!response.ok) throw new Error();
    } catch (err) {
      // Fallback
      console.warn('Backend documents upload error. Simulation applied.');
    } finally {
      await syncStateWithServer();
    }
  };

  // Delete document
  const handleDeleteDocument = async (id: string) => {
    if (!confirm('Deseja realmente eliminar este documento do cérebro da IA?')) return;
    try {
      await fetch(`/api/documents?id=${id}`, { method: 'DELETE' });
    } catch (err) {
      console.warn(err);
    } finally {
      await syncStateWithServer();
    }
  };

  // KB Articles modifiers
  const handleCreateKBArticle = async (articlePayload: { title: string; content: string; category: any; tags: string }) => {
    try {
      const response = await fetch('/api/kb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: sessionUser?.id || 'u1',
          ...articlePayload
        })
      });
      if (!response.ok) throw new Error();
    } catch (err) {
      console.warn(err);
    } finally {
      await syncStateWithServer();
    }
  };

  const handleEditKBArticle = async (id: string, articlePayload: { title: string; content: string; category: any; tags: string }) => {
    try {
      const response = await fetch('/api/kb', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id,
          userId: sessionUser?.id || 'u1',
          ...articlePayload
        })
      });
      if (!response.ok) throw new Error();
    } catch (err) {
      console.warn(err);
    } finally {
      await syncStateWithServer();
    }
  };

  const handleDeleteKBArticle = async (id: string) => {
    if (!confirm('Eliminar permanentemente este artigo da base científica?')) return;
    try {
      await fetch(`/api/kb?id=${id}`, { method: 'DELETE' });
    } catch (err) {
      console.warn(err);
    } finally {
      await syncStateWithServer();
    }
  };

  // Automation toggler
  const handleToggleAutomation = async (id: string) => {
    try {
      await fetch(`/api/automations/toggle/${id}`, { method: 'POST' });
    } catch (err) {
      console.warn(err);
    } finally {
      await syncStateWithServer();
    }
  };

  // Run automation now
  const handleRunAutomation = async (id: string): Promise<{ success: boolean; result: string }> => {
    try {
      const res = await fetch(`/api/automations/run/${id}`, { method: 'POST' });
      if (res.ok) {
        const body = await res.json();
        await syncStateWithServer();
        return { success: true, result: body.result };
      }
    } catch (err) {
      console.warn(err);
    }
    return { success: false, result: 'Falhou o processamento automático.' };
  };

  // Inviting / Creating Users
  const handleInviteUser = async (userPayload: { name: string; email: string; role: UserRole; cargo: string; department: string }) => {
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: sessionUser?.id || 'u1',
          ...userPayload
        })
      });
      if (!response.ok) throw new Error();
    } catch (err) {
      console.warn(err);
    } finally {
      await syncStateWithServer();
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Deseja revogar permanentemente o acesso deste colaborador?')) return;
    try {
      await fetch(`/api/users?id=${id}`, { method: 'DELETE' });
    } catch (err) {
      console.warn(err);
    } finally {
      await syncStateWithServer();
    }
  };

  // Configuration modifications
  const handleSaveCompanyConfig = async (companyPayload: Partial<Company>) => {
    try {
      const response = await fetch('/api/config/company', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(companyPayload)
      });
      if (!response.ok) throw new Error();
    } catch (err) {
      console.warn(err);
    } finally {
      await syncStateWithServer();
    }
  };

  const handleSaveAIConfig = async (aiPayload: Partial<AISettings>) => {
    try {
      const response = await fetch('/api/config/ai', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(aiPayload)
      });
      if (!response.ok) throw new Error();
    } catch (err) {
      console.warn(err);
    } finally {
      await syncStateWithServer();
    }
  };

  const handleResetDatabase = async () => {
    try {
      await fetch('/api/reset', { method: 'POST' });
    } catch (err) {
      console.warn(err);
    }
  };

  // RENDERING SCENE SELECTORS
  if (screen === 'landing') {
    return (
      <LandingPage 
        onStartSignUp={() => setScreen('login')} 
        onStartLogin={() => setScreen('login')} 
      />
    );
  }

  if (screen === 'login') {
    return (
      <LoginRegister 
        initialMode="login"
        onBackToHome={() => setScreen('landing')}
        onSuccess={(usr) => {
          handleLoginSuccess(usr);
        }}
      />
    );
  }

  if (screen === 'onboarding') {
    return (
      <Onboarding 
        companyName={company.name || "Mundial Logística Lda"}
        userEmail={sessionUser?.email || "gestor@mundial.com"}
        onCompleteOnboarding={handleCompleteOnboarding}
      />
    );
  }

  // APP WORKSPACE SCREEN
  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView 
            documents={documents} 
            users={users} 
            logs={logs} 
            automations={automations} 
            tasks={tasks}
            sessionUser={sessionUser}
            onUpdateSessionUser={(usr) => {
              setSessionUser(usr);
              localStorage.setItem('empresaos_session', JSON.stringify(usr));
              syncStateWithServer();
            }}
            onInviteUser={handleInviteUser}
            onNavigate={(tab) => {
              const routeTab = tab as ActiveTab;
              setActiveTab(routeTab);
            }} 
          />
        );
      case 'departamentos':
        return (
          <DepartamentosView 
            documents={documents}
            users={users}
            tasks={tasks}
            articles={kb}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onSendMessage={handleSendChatMessage}
            messages={messages}
            conversations={conversations}
            sessionUser={sessionUser}
          />
        );
      case 'chat':
        return (
          <ChatIAView 
            conversations={conversations} 
            messages={messages} 
            onSendMessage={handleSendChatMessage} 
            loading={loading}
            onRefreshState={syncStateWithServer}
          />
        );
      case 'documentos':
        return (
          <DocumentosView 
            documents={documents} 
            onUploadDocument={handleUploadDocument} 
            onDeleteDocument={handleDeleteDocument} 
          />
        );
      case 'conhecimento':
        return (
          <ConhecimentoView 
            kb={kb} 
            onCreateArticle={handleCreateKBArticle} 
            onEditArticle={handleEditKBArticle} 
            onDeleteArticle={handleDeleteKBArticle} 
          />
        );
      case 'automacoes':
        return (
          <AutomacoesView 
            automations={automations} 
            onToggleAutomation={handleToggleAutomation} 
            onRunAutomation={handleRunAutomation} 
          />
        );
      case 'utilizadores':
        return (
          <UtilizadoresView 
            users={users} 
            onInviteUser={handleInviteUser} 
            onDeleteUser={handleDeleteUser} 
          />
        );
      case 'relatorios':
        return (
          <RelatoriosView 
            documents={documents} 
            users={users} 
            logs={logs} 
          />
        );
      case 'configuracoes':
        return (
          <ConfiguracoesView 
            company={company} 
            aiSettings={aiSettings} 
            onSaveCompany={handleSaveCompanyConfig} 
            onSaveAISettings={handleSaveAIConfig} 
            onResetDatabase={handleResetDatabase} 
          />
        );
      default:
        return <div className="text-white text-center py-24">Brevemente disponível.</div>;
    }
  };

  return (
    <div id="app-workspace-main" className="min-h-screen bg-neutral-900 flex text-neutral-100 font-sans relative">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden lg:flex w-72 bg-neutral-950 border-r border-neutral-800 flex-col justify-between sticky top-0 h-screen shrink-0 text-left">
        <div className="p-6 space-y-5 flex-1 flex flex-col overflow-hidden">
          
          {/* Headline branding logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center">
              <Bot className="w-5.5 h-5.5 text-white animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-teal-400 tracking-wider block leading-none">SOPE AI</span>
              <h1 className="text-sm font-black tracking-tight text-white mt-1 leading-none truncate max-w-[150px]">
                {company.name || "EmpresaOS"}
              </h1>
            </div>
          </div>

          {/* Active Tenant / Company Switcher Dropdown */}
          {tenants.length > 0 && (
            <div className="space-y-1 bg-neutral-900/50 p-2 border border-neutral-850 rounded-xl">
              <span className="text-[8px] font-mono font-bold text-neutral-500 uppercase tracking-widest pl-1 block">Empresa Ativa (Multi-Tenant)</span>
              <select
                id="select-active-tenant"
                value={activeTenantId}
                onChange={(e) => handleChangeTenant(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-850 focus:border-teal-400 text-[11px] text-white font-bold rounded-lg px-2.5 py-2 outline-none cursor-pointer hover:bg-neutral-900 transition-colors"
              >
                {tenants.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
          )}

          {/* User badge */}
          <div className="p-3 bg-neutral-900 border border-neutral-850 rounded-xl flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-teal-500/10 text-teal-400 flex items-center justify-center font-bold text-xs shrink-0 uppercase">
              {sessionUser?.name?.substring(0, 1) || 'A'}
            </div>
            <div className="min-w-0">
              <span className="block truncate font-bold text-xs text-white leading-tight">{sessionUser?.name || "Administrador"}</span>
              <span className="text-[9px] text-neutral-500 block truncate font-mono mt-0.5">{sessionUser?.email || "admin@abc.com"}</span>
            </div>
          </div>

          {/* Navigation link elements */}
          <nav className="space-y-1 overflow-y-auto flex-1 pr-1 font-sans text-xs">
            {[
              { id: 'dashboard', label: 'Painel Geral', icon: LayoutDashboard },
              { id: 'departamentos', label: 'Departamentos (GPT)', icon: Building2 },
              { id: 'chat', label: 'Conversar com Núcleo', icon: MessageSquare },
              { id: 'documentos', label: 'Arquivo Geral RAG', icon: FileText },
              { id: 'conhecimento', label: 'Manual Corporativo', icon: BookOpen },
              { id: 'automacoes', label: 'Fluxos Automáticos', icon: Zap },
              { id: 'utilizadores', label: 'Colaboradores', icon: Users },
              { id: 'relatorios', label: 'Auditoria & Logs', icon: BarChart3 },
              { id: 'configuracoes', label: 'Ajustes Técnicos', icon: Settings },
            ].map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    const newTab = item.id as ActiveTab;
                    setActiveTab(newTab);
                  }}
                  className={`w-full py-3.2 px-4 rounded-xl flex items-center gap-3 font-semibold transition-all relative cursor-pointer ${isActive ? 'bg-gradient-to-r from-teal-500/10 to-indigo-500/0 text-teal-400 border-l-4 border-teal-500 font-bold' : 'hover:bg-neutral-900/40 text-neutral-400 hover:text-white'}`}
                >
                  <IconComp className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'text-teal-400' : 'text-neutral-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

        </div>

        {/* LOGOFF ACTION PANEL */}
        <div className="p-6 border-t border-neutral-900 bg-neutral-950/60 font-sans text-xs">
          <button 
            onClick={handleLogout}
            className="w-full py-3 px-4 rounded-xl border border-neutral-800 hover:bg-red-500/10 hover:border-red-500/20 text-neutral-400 hover:text-red-400 transition-all font-bold flex items-center gap-2.5 justify-center cursor-pointer"
          >
            <LogOut className="w-4.5 h-4.5" />
            <span>Encerrar Sessão</span>
          </button>
        </div>
      </aside>

      {/* MOBILE HEADER BAR & HAMBURGER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-neutral-950 border-b border-neutral-800 z-40 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center">
            <Bot className="w-5 h-5 text-neutral-950" />
          </div>
          <span className="font-bold text-xs font-mono text-white truncate max-w-[160px]">{company.name || "EmpresaOS"}</span>
        </div>
        
        <button 
          onClick={() => setIsMobileSidebarOpen(true)}
          className="p-2 text-neutral-400 hover:text-white"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* MOBILE DRAWER SIDEBAR SHELF OVERLAY */}
      {isMobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm" onClick={() => setIsMobileSidebarOpen(false)} />
          
          <aside className="relative w-80 max-w-xs bg-neutral-950 border-r border-neutral-800 flex flex-col justify-between h-full p-6 text-left animate-slide-in">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-teal-400 uppercase tracking-widest">MENU OPERACIONAL</span>
                <button 
                  onClick={() => setIsMobileSidebarOpen(false)}
                  className="p-1 text-neutral-500 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation link elements */}
              <nav className="space-y-1 font-sans text-xs">
                {[
                  { id: 'dashboard', label: 'Painel Geral', icon: LayoutDashboard },
                  { id: 'departamentos', label: 'Departamentos (GPT)', icon: Building2 },
                  { id: 'chat', label: 'Conversar com Núcleo', icon: MessageSquare },
                  { id: 'documentos', label: 'Arquivo Geral RAG', icon: FileText },
                  { id: 'conhecimento', label: 'Manual Corporativo', icon: BookOpen },
                  { id: 'automacoes', label: 'Fluxos Automáticos', icon: Zap },
                  { id: 'utilizadores', label: 'Colaboradores', icon: Users },
                  { id: 'relatorios', label: 'Auditoria & Logs', icon: BarChart3 },
                  { id: 'configuracoes', label: 'Ajustes Técnicos', icon: Settings },
                ].map((item) => {
                  const IconComp = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        const newTab = item.id as ActiveTab;
                        setActiveTab(newTab);
                        setIsMobileSidebarOpen(false);
                      }}
                      className={`w-full py-3.5 px-4 rounded-xl flex items-center gap-3 font-semibold transition-all cursor-pointer ${isActive ? 'bg-teal-500/10 text-teal-400 border-l-4 border-teal-500' : 'text-neutral-400'}`}
                    >
                      <IconComp className="w-5 h-5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-neutral-900">
              <button 
                onClick={() => { handleLogout(); setIsMobileSidebarOpen(false); }}
                className="w-full py-3 px-4 rounded-xl border border-neutral-800 text-red-400 hover:bg-red-500/10 transition-all font-bold flex items-center gap-2 justify-center"
              >
                <LogOut className="w-5 h-5" />
                <span>Encerrar Sessão</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* CORE WORKSPACE VIEWPORT GRID */}
      <main id="app-workspace-body" className="flex-1 w-full p-4 sm:p-8 lg:p-10 pt-20 lg:pt-10 overflow-x-hidden min-h-screen">
        <div className="max-w-7xl mx-auto">
          {renderActiveTabContent()}
        </div>
      </main>

    </div>
  );
}
