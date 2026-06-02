import React, { useState } from 'react';
import { 
  FileText, 
  MessageSquare, 
  Users, 
  Zap, 
  Clock, 
  ShieldAlert, 
  ArrowUpRight, 
  Sparkles, 
  CheckSquare, 
  FolderDot,
  Briefcase,
  TrendingUp,
  Database,
  Building,
  Network,
  Bot,
  Workflow,
  Copy,
  ExternalLink,
  UserCheck,
  Check,
  ChevronRight,
  Key
} from 'lucide-react';
import { DocumentEntity, User, ActivityLog, Automation, CorporateTask } from '../types';

interface DashboardViewProps {
  documents: DocumentEntity[];
  users: User[];
  logs: ActivityLog[];
  automations: Automation[];
  tasks: CorporateTask[];
  onNavigate: (tab: string) => void;
  sessionUser?: User | null;
  onUpdateSessionUser?: (user: User) => void;
  onInviteUser?: (userData: { name: string; email: string; role: any; cargo: string; department: string }) => Promise<void>;
}

export default function DashboardView({ 
  documents, 
  users, 
  logs, 
  automations, 
  tasks, 
  onNavigate,
  sessionUser,
  onUpdateSessionUser,
  onInviteUser
}: DashboardViewProps) {
  
  // Metrics
  const totalCollaborators = users.length;
  const totalDocuments = documents.length;
  const totalTasks = tasks.length;
  const totalDepartments = 6; // Direção, RH, Financeiro, Comercial, Operações, Marketing
  
  // Latest logs
  const recentLogs = logs.slice(0, 4);

  // States for Network Connect
  const [activeNetworkTab, setActiveNetworkTab] = useState<'grid' | 'network'>('network');
  const [selectedDeptId, setSelectedDeptId] = useState<string>('rh');
  const [dashboardQuery, setDashboardQuery] = useState<string>('Quais foram os focos de SST e faturamento cadastrados?');
  const [diagOutput, setDiagOutput] = useState<string>('');
  const [diagLoading, setDiagLoading] = useState<boolean>(false);

  // States for dynamic Invite Flow Simulation
  const [copiedDeptId, setCopiedDeptId] = useState<string | null>(null);
  const [showInviteModal, setShowInviteModal] = useState<boolean>(false);
  const [inviteDeptId, setInviteDeptId] = useState<string>('rh');
  
  // Forms state for the invite simulation page
  const [inviteName, setInviteName] = useState<string>('');
  const [inviteEmail, setInviteEmail] = useState<string>('');
  const [invitePassword, setInvitePassword] = useState<string>('sope123pass');
  const [inviteCargo, setInviteCargo] = useState<string>('');
  const [isSubmittingInvite, setIsSubmittingInvite] = useState<boolean>(false);
  const [inviteSuccess, setInviteSuccess] = useState<boolean>(false);
  const [registeredUserObj, setRegisteredUserObj] = useState<User | null>(null);

  // Metadata of departments mapping target roles
  const DEPARTMENTS_METADATA = [
    { id: 'rh', name: 'Recursos Humanos', dbDepartment: 'Recursos Humanos', agentName: 'RH GPT', desc: 'Contratos, SST, férias e admissões', icon: Users, color: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/5', inviteCode: 'ABX123' },
    { id: 'financeiro', name: 'Financeiro', dbDepartment: 'Financeiro', agentName: 'Finance GPT', desc: 'Faturamento, recibos e orçamentos', icon: Briefcase, color: 'text-teal-400 border-teal-500/20 bg-teal-500/5', inviteCode: 'KLZ789' },
    { id: 'comercial', name: 'Comercial', dbDepartment: 'Comercial', agentName: 'Sales GPT', desc: 'Propostas de clientes e pipeline comercial', icon: TrendingUp, color: 'text-amber-400 border-amber-500/20 bg-amber-500/5', inviteCode: 'PQR456' },
    { id: 'operacoes', name: 'Operações', dbDepartment: 'Operações', agentName: 'Operations GPT', desc: 'Planos de segurança de obra e logística', icon: FolderDot, color: 'text-purple-400 border-purple-500/20 bg-purple-500/5', inviteCode: 'MNO123' },
    { id: 'marketing', name: 'Marketing', dbDepartment: 'Marketing', agentName: 'Creative GPT', desc: 'Criação de artigos para LinkedIn e social', icon: Zap, color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5', inviteCode: 'MKT789' }
  ];

  // Lookup active manager representing the department in DB
  const getDepartmentManager = (departmentName: string) => {
    return users.find(u => u.department === departmentName || (departmentName === 'Recursos Humanos' && u.department === 'RH'));
  };

  const handleDashboardQuery = () => {
    if (!dashboardQuery.trim()) return;
    setDiagLoading(true);
    setDiagOutput('');
    setTimeout(() => {
      let out = `[NÚCLEO CENTRAL INTEGRADO SOPE] RAG de Resposta Bilateral ➔ Departamento: ${selectedDeptId.toUpperCase()}\n`;
      out += `Status de Sincronização: ✔ 100% Integrado à Base\n\n`;
      
      if (selectedDeptId === 'direcao') {
        out += `Relatório da Direção Executiva: Com base nas metas de consolidação estratégica e faturamento global, o foco do trimestre é reduzir custos operacionais e expandir automações de faturamento sem silos departamentais.`;
      } else if (selectedDeptId === 'rh') {
        out += `Relatório de Recursos Humanos: Mapeamento de colaboradores ativo. Consultando o regulamento de SST, os exames periódicos médicos obrigatórios e conformidade de admissão estão catalogados com o núcleo de IA.`;
      } else if (selectedDeptId === 'financeiro') {
        out += `Relatório Financeiro: Sincronia de faturas e auditorias de fluxo de caixa realizada. Custos logísticos caíram após unificação de diretrizes e relatórios integrados.`;
      } else if (selectedDeptId === 'comercial') {
        out += `Relatório Comercial: Funil de vendas e novas negociações atualizados no pipeline estratégico. Próximas chamadas agendadas de forma automática pelo assistente.`;
      } else {
        out += `Consulta respondida com sucesso! O departamento de ${selectedDeptId} comunicou-se com o cérebro central em perfeita sintonia. O prompt operacional para "${dashboardQuery}" foi validado e arquivado para consulta geral.`;
      }
      setDiagOutput(out);
      setDiagLoading(false);
    }, 1000);
  };

  // Switch session profiles for the playground simulation (Step 7)
  const handleAssumeIdentity = (userObj: User) => {
    if (onUpdateSessionUser) {
      onUpdateSessionUser(userObj);
      alert(`Sessão alterada com sucesso! Agora está a operar como: ${userObj.name} (${userObj.cargo}). Toda a inteligência e permissões da plataforma foram adaptadas a este perfil!`);
    }
  };

  // Re-login to the main original admin
  const handleResetToAdmin = () => {
    if (onUpdateSessionUser) {
      const originalAdmin: User = {
        id: 'u_prime_main',
        name: 'Administrador Central',
        email: 'admin@abc.com',
        role: 'Administrador',
        cargo: 'Gestor Executivo e Fundador',
        department: 'Direção',
        status: 'Ativo',
        onboarded: true
      };
      onUpdateSessionUser(originalAdmin);
      alert('Sessão restaurada como Administrador Central do Núcleo!');
    }
  };

  // Trigger copied link state feedback
  const handleCopyInviteLink = (deptId: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedDeptId(deptId);
    setTimeout(() => setCopiedDeptId(null), 2000);
  };

  // Open simulator modal for a given department
  const handleOpenInviteSimulator = (deptId: string) => {
    const matched = DEPARTMENTS_METADATA.find(d => d.id === deptId);
    setInviteDeptId(deptId);
    
    // Set default names for simulation convenience
    if (deptId === 'rh') {
      setInviteName('João Silva');
      setInviteEmail('joao.silva@empresa.com');
      setInviteCargo('Diretor de Recursos Humanos');
    } else if (deptId === 'financeiro') {
      setInviteName('Maria Antunes');
      setInviteEmail('maria.antunes@empresa.com');
      setInviteCargo('Diretora Financeira');
    } else if (deptId === 'comercial') {
      setInviteName('Pedro Mendes');
      setInviteEmail('pedro.mendes@empresa.com');
      setInviteCargo('Diretor Comercial');
    } else if (deptId === 'operacoes') {
      setInviteName('Engº Carlos Rodrigues');
      setInviteEmail('carlos.rodrigues@empresa.com');
      setInviteCargo('Diretor de Engenharia');
    } else {
      setInviteName('Ana Patrícia');
      setInviteEmail('ana.patricia@empresa.com');
      setInviteCargo('Brand Manager AI');
    }
    
    setInvitePassword('sope123pass');
    setInviteSuccess(false);
    setRegisteredUserObj(null);
    setShowInviteModal(true);
  };

  // Submit invited responsible registrations to dynamic DB JSON (Step 5 & 6)
  const handleRegisterResponsibleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;

    setIsSubmittingInvite(true);
    const targetDept = DEPARTMENTS_METADATA.find(d => d.id === inviteDeptId);
    const dbDeptName = targetDept ? targetDept.dbDepartment : 'Operações';

    try {
      // 1. Submit through official API channel
      if (onInviteUser) {
        await onInviteUser({
          name: inviteName,
          email: inviteEmail,
          role: 'Gestor',
          cargo: inviteCargo,
          department: dbDeptName
        });
      }

      // 2. Simulate local registration object responses
      const fakeRegistered: User = {
        id: 'u_sim_' + Date.now(),
        name: inviteName,
        email: inviteEmail,
        role: 'Gestor',
        cargo: inviteCargo,
        department: dbDeptName,
        status: 'Ativo',
        onboarded: true
      };

      setRegisteredUserObj(fakeRegistered);
      setInviteSuccess(true);
    } catch (err) {
      console.error(err);
      alert('Erro ao registar responsável do departamento.');
    } finally {
      setIsSubmittingInvite(false);
    }
  };

  // General departments structure dictionary in the visual panel
  const departmentsList = [
    { name: 'Direção', icon: Building, color: 'text-rose-400 border-rose-500/20 bg-rose-500/5', agent: 'Sope Core AI', countDocs: documents.filter(d => d.category === 'Direção' || d.category === 'Jurídico').length, countUsers: users.filter(u => u.department === 'Direção').length },
    { name: 'Recursos Humanos', icon: Users, color: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/5', agent: 'RH GPT', countDocs: documents.filter(d => d.category === 'RH').length, countUsers: users.filter(u => u.department === 'Recursos Humanos' || u.department === 'RH').length },
    { name: 'Financeiro', icon: Briefcase, color: 'text-teal-400 border-teal-500/20 bg-teal-500/5', agent: 'Finance GPT', countDocs: documents.filter(d => d.category === 'Financeiro').length, countUsers: users.filter(u => u.department === 'Financeiro').length },
    { name: 'Comercial', icon: TrendingUp, color: 'text-amber-400 border-amber-500/20 bg-amber-500/5', agent: 'Sales GPT', countDocs: documents.filter(d => d.category === 'Comercial' || d.category === 'Jurídico').length, countUsers: users.filter(u => u.department === 'Comercial').length },
    { name: 'Operações', icon: FolderDot, color: 'text-purple-400 border-purple-500/20 bg-purple-500/5', agent: 'Operations GPT', countDocs: documents.filter(d => d.category === 'Operações').length, countUsers: users.filter(u => u.department === 'Operações').length },
    { name: 'Marketing', icon: Zap, color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5', agent: 'Creative GPT', countDocs: documents.filter(d => d.category === 'Marketing').length, countUsers: users.filter(u => u.department === 'Marketing').length },
  ];

  return (
    <div id="dashboard-view-root" className="space-y-6">
      
      {/* Dynamic Hero banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-neutral-950 via-neutral-900 to-indigo-950/40 rounded-2xl border border-neutral-800 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl text-left">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-[10px] font-mono font-bold text-teal-400 uppercase tracking-widest leading-none">
            <Sparkles className="w-3.5 h-3.5" /> NÚCLEO DE INTELIGÊNCIA OPERACIONAL ATIVO
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight leading-tight">
            Gestão Orgânica Corporativa do SOPE AI
          </h2>
          <p className="text-xs text-neutral-400 leading-relaxed max-w-xl">
            Toda a documentação, políticas de RH, contratos e processos corporativos estão indexados e disponíveis para consulta instantânea pelo núcleo de raciocínio RAG do SOPE.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto shrink-0">
          {sessionUser?.department !== 'Direção' && (
            <button
              onClick={handleResetToAdmin}
              className="px-4 py-2.5 rounded-xl border border-neutral-700 bg-neutral-900 hover:bg-neutral-850 text-neutral-300 font-bold font-mono text-[10px] tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Voltar a Admin Central
            </button>
          )}
          <button
            id="btn-talk-to-sope-core"
            onClick={() => onNavigate('chat')}
            className="px-5 py-2.5 rounded-xl bg-teal-400 hover:bg-teal-350 text-neutral-950 font-bold font-mono text-[10px] tracking-wider uppercase transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
          >
            <MessageSquare className="w-4 h-4 text-neutral-950 fill-neutral-950" />
            Conversar com o Núcleo
          </button>
        </div>
      </div>

      {/* User Session Identity Banner Display (Playground feedback) */}
      <div className="bg-neutral-950/60 p-4 border border-neutral-850/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <UserCheck className="w-5 h-5 text-teal-400 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-neutral-450 block uppercase tracking-wider">Perfil Ativo de Sessão (Playground)</span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-sm font-bold text-white font-sans">{sessionUser?.name || "Administrador Central"}</span>
              <span className="px-2 py-0.5 rounded bg-teal-500/15 border border-teal-500/20 text-[9px] text-teal-300 font-mono font-bold uppercase tracking-wider">
                {sessionUser?.department || "Direção"}
              </span>
            </div>
          </div>
        </div>
        
        <div className="text-xs leading-relaxed max-w-md text-neutral-450 pr-4 sm:border-l sm:border-neutral-900 sm:pl-4">
          {sessionUser?.department === 'Direção' ? (
            <span>Está logado como <strong>CEO/Fundador</strong>. Tem controlo absoluto do Núcleo Central de IA, pode criar departamentos, extrair links institucionais e controlar o cérebro RAG global de dados.</span>
          ) : (
            <span>Sessão de Gestor de <strong>{sessionUser?.department}</strong>. Toda a plataforma, incluindo o <strong>Agente IA especializado {sessionUser?.department}</strong> se adaptará ao seu contexto corporativo específico e às suas regras próprias de departamento!</span>
          )}
        </div>
      </div>

      {/* Corporate KPIs Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1 - Colaboradores */}
        <div 
          onClick={() => onNavigate('utilizadores')}
          className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 hover:border-teal-500/30 transition-all cursor-pointer group text-left relative overflow-hidden"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-105 transition-transform">
            <Users className="w-5 h-5" />
          </div>
          <span className="text-2xl font-black text-white block font-mono">{totalCollaborators}</span>
          <span className="text-xs text-neutral-400 block mt-0.5">Colaboradores</span>
          <span className="text-[10px] text-neutral-500 block mt-1 font-mono">Contas e Perfis</span>
          <span className="absolute top-4 right-4 text-neutral-600 group-hover:text-indigo-400 transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>

        {/* KPI 2 - Documentos */}
        <div 
          onClick={() => onNavigate('documentos')}
          className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 hover:border-teal-500/30 transition-all cursor-pointer group text-left relative overflow-hidden"
        >
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 mb-3 group-hover:scale-105 transition-transform">
            <FileText className="w-5 h-5" />
          </div>
          <span className="text-2xl font-black text-white block font-mono">{totalDocuments}</span>
          <span className="text-xs text-neutral-400 block mt-0.5">Documentos</span>
          <span className="text-[10px] text-neutral-500 block mt-1 font-mono">Carregados em RAG</span>
          <span className="absolute top-4 right-4 text-neutral-600 group-hover:text-teal-400 transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>

        {/* KPI 3 - Tarefas / Processos */}
        <div 
          onClick={() => onNavigate('departamentos')}
          className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 hover:border-teal-500/30 transition-all cursor-pointer group text-left relative overflow-hidden"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-3 group-hover:scale-105 transition-transform">
            <CheckSquare className="w-5 h-5" />
          </div>
          <span className="text-2xl font-black text-white block font-mono">
            {tasks.filter(t => t.status === 'Concluído').length} / {totalTasks}
          </span>
          <span className="text-xs text-neutral-400 block mt-0.5">Processos</span>
          <span className="text-[10px] text-neutral-500 block mt-1 font-mono">Tarefas Monitoradas</span>
          <span className="absolute top-4 right-4 text-neutral-600 group-hover:text-purple-400 transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>

        {/* KPI 4 - Departamentos */}
        <div 
          onClick={() => onNavigate('departamentos')}
          className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 hover:border-teal-500/30 transition-all cursor-pointer group text-left relative overflow-hidden"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 mb-3 group-hover:scale-105 transition-transform">
            <Building className="w-5 h-5" />
          </div>
          <span className="text-2xl font-black text-white block font-mono">{totalDepartments}</span>
          <span className="text-xs text-neutral-400 block mt-0.5">Departamentos</span>
          <span className="text-[10px] text-neutral-500 block mt-1 font-mono">Células Conetadas</span>
          <span className="absolute top-4 right-4 text-neutral-600 group-hover:text-amber-500 transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* --- RECONSTRUCTED MODULE: ARCHITECTURE TRIP FLOW & PENDING LINKS PANEL --- */}
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 text-left space-y-6">
        <div>
          <div className="flex items-center gap-2">
            <Workflow className="w-5 h-5 text-teal-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Trilha da Organização Digital (8 Passos Corporativos)
            </h3>
          </div>
          <p className="text-[10px] text-neutral-400 mt-0.5">
            O fluxo ideal que reflete uma estrutura organizacional real: a empresa cria o cérebro central, distribui os nodos a responsáveis específicos e ativa os agentes de IA especializados.
          </p>
        </div>

        {/* 8-steps progress nodes map visualizer */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {[
            { step: '1', title: 'Registo Empresa', desc: 'Fundador regista a conta principal', status: 'concluido' },
            { step: '2', title: 'Núcleo Central', desc: 'Criação do cérebro de RAG e IA', status: 'concluido' },
            { step: '3', title: 'Criar Departamentos', desc: 'Administrador cria as células de negócio', status: 'concluido' },
            { step: '4', title: 'Gerar Convites', desc: 'Sistema cria links de registo de responsáveis', status: 'processo' },
            { step: '5', title: 'Responsável Recebe', desc: 'Aceder a sope.ai/invite/dept/id', status: 'pendente' },
            { step: '6', title: 'Associar Perfil', desc: 'Registo do profissional no departamento', status: 'pendente' },
            { step: '7', title: 'IA Ativa', desc: 'Agente especializado saúda o gestor', status: 'pendente' },
            { step: '8', title: 'Convidar Equipa', desc: 'Responsáveis convidam os seus técnicos', status: 'pendente' }
          ].map((item, index) => {
            const isFinished = item.status === 'concluido';
            const isProcessing = item.status === 'processo';
            return (
              <div 
                key={index} 
                className={`p-3 rounded-xl border flex flex-col justify-between text-left transition-all ${isFinished ? 'bg-teal-500/10 border-teal-500/30' : (isProcessing ? 'bg-indigo-500/10 border-indigo-500/40 animate-pulse' : 'bg-neutral-900/35 border-neutral-850')}`}
              >
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className={`text-[9px] font-mono font-bold font-mono px-2 py-0.2 rounded ${isFinished ? 'bg-teal-400 text-neutral-950' : (isProcessing ? 'bg-indigo-500 text-white' : 'bg-neutral-800 text-neutral-450')}`}>
                      PASSO {item.step}
                    </span>
                    <span className="text-[8px] font-mono text-neutral-500">
                      {isFinished ? '✔ Ativo' : (isProcessing ? '✦ Pendente' : '❄ Aguarda')}
                    </span>
                  </div>
                  <h4 className="text-neutral-200 font-bold block leading-tight text-[11px]">{item.title}</h4>
                  <p className="text-[9px] text-neutral-500 mt-0.5 leading-snug">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* RECONSTRUCTED CENTRAL NODE: INVITE LINKS MATRIX & ORGANOGRAM ACTION BOARD */}
        <div className="border-t border-neutral-900 pt-6">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono mb-4 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 inline-block animate-ping" />
            Canat de Conexão: Links de Convite dos Departamentos Corporativos
          </h4>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {DEPARTMENTS_METADATA.map((dept) => {
              const manager = getDepartmentManager(dept.dbDepartment);
              const isConnected = !!manager;
              const inviteUrl = `https://sope.ai/invite/${dept.id}/${dept.inviteCode}`;

              return (
                <div 
                  key={dept.id} 
                  className={`rounded-2xl border p-4 text-left flex flex-col justify-between transition-all ${isConnected ? 'bg-teal-500/5 border-teal-500/30 shadow-md shadow-teal-500/5' : 'bg-neutral-900/60 border-neutral-850 hover:bg-neutral-900/80 hover:border-neutral-750'}`}
                >
                  <div className="space-y-2">
                    {/* Header badge */}
                    <div className="flex justify-between items-start">
                      <div className={`p-2 rounded-xl h-fit w-fit ${dept.color} border`}>
                        <dept.icon className="w-4 h-4" />
                      </div>
                      <span className={`text-[8px] font-mono font-bold px-1.5 py-0.4 rounded border uppercase tracking-wider ${isConnected ? 'bg-teal-500/20 text-teal-300 border-teal-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}`}>
                        {isConnected ? 'Ativo' : 'Convite'}
                      </span>
                    </div>

                    <div>
                      <h5 className="font-bold text-white text-xs leading-none">{dept.name}</h5>
                      <span className="text-[9px] text-neutral-500 font-mono block mt-0.5">Agente: {dept.agentName}</span>
                    </div>

                    <p className="text-[9px] text-neutral-400 leading-tight">{dept.desc}</p>
                  </div>

                  {/* Operational status action area */}
                  <div className="border-t border-neutral-850 mt-4 pt-3 space-y-2">
                    {isConnected ? (
                      /* Connected Manager View. Allows simulating changing roles to them */
                      <div className="space-y-2">
                        <div className="bg-neutral-950 p-2 rounded-lg border border-neutral-850">
                          <span className="text-[8px] font-mono text-neutral-500 uppercase block leading-none">Responsável Ativo</span>
                          <span className="text-[10px] font-bold text-teal-400 block truncate mt-1">{manager.name}</span>
                          <span className="text-[8px] font-mono text-neutral-500 block truncate">{manager.email}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAssumeIdentity(manager)}
                          className="w-full py-1.5 rounded-lg bg-teal-400 hover:bg-teal-350 text-neutral-950 font-bold text-[9px] font-mono uppercase tracking-wider flex items-center justify-center gap-1 transition-colors cursor-pointer"
                        >
                          <UserCheck className="w-3 h-3" />
                          Simular Sessão
                        </button>
                      </div>
                    ) : (
                      /* Disconnected Manager View. Displaying the registration URL */
                      <div className="space-y-1.5">
                        <div className="bg-neutral-950 p-1.5 rounded-lg border border-neutral-850 text-center select-all">
                          <span className="text-[8px] font-mono text-neutral-500 uppercase block tracking-wide">URL Institucional</span>
                          <span className="text-[9px] font-mono text-neutral-450 block truncate mt-0.5">{inviteUrl}</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-1 font-mono text-[9px] font-bold">
                          <button
                            type="button"
                            onClick={() => handleCopyInviteLink(dept.id, inviteUrl)}
                            className="py-1 px-1.5 rounded bg-neutral-950 hover:bg-neutral-850 text-neutral-300 border border-neutral-850 flex items-center justify-center gap-1 cursor-pointer transition-colors"
                          >
                            <Copy className="w-2.5 h-2.5" />
                            {copiedDeptId === dept.id ? 'Pronto!' : 'Copiar'}
                          </button>
                          
                          <button
                            type="button"
                            onClick={() => handleOpenInviteSimulator(dept.id)}
                            className="py-1 px-1.5 rounded bg-teal-500 hover:brightness-110 text-neutral-950 flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <ExternalLink className="w-2.5 h-2.5 text-neutral-950" />
                            Registar
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left Section: Departments Overview Grid or Network Visualizer */}
        <div className="lg:col-span-2 bg-neutral-950 p-6 rounded-2xl border border-neutral-800 text-left flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6 border-b border-neutral-900 pb-4">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Estrutura e Conetividade do SOPE OS</h3>
                <p className="text-[10px] text-neutral-400">Todos os perfis ligam-se e alimentam o mesmo núcleo central da inteligência.</p>
              </div>

              {/* TABS SELECTOR */}
              <div className="flex p-0.5 bg-neutral-900 border border-neutral-850 rounded-lg self-start sm:self-auto shrink-0 font-mono text-[10px]">
                <button
                  type="button"
                  onClick={() => setActiveNetworkTab('network')}
                  className={`px-2.5 py-1 rounded-md font-bold transition-all ${activeNetworkTab === 'network' ? 'bg-teal-500 text-neutral-950' : 'text-neutral-400 hover:text-white'}`}
                >
                  <Network className="w-3 h-3 inline mr-1" />
                  Rede Central
                </button>
                <button
                  type="button"
                  onClick={() => setActiveNetworkTab('grid')}
                  className={`px-2.5 py-1 rounded-md font-bold transition-all ${activeNetworkTab === 'grid' ? 'bg-teal-500 text-neutral-950' : 'text-neutral-400 hover:text-white'}`}
                >
                  Grelha Geral
                </button>
              </div>
            </div>

            {activeNetworkTab === 'grid' ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {departmentsList.map((dept, index) => {
                  const IconComp = dept.icon;
                  return (
                    <div 
                      key={index}
                      onClick={() => onNavigate('departamentos')}
                      className="bg-neutral-900/40 hover:bg-neutral-900 border border-neutral-850 hover:border-neutral-700 rounded-xl p-4 transition-all cursor-pointer text-left flex flex-col justify-between"
                    >
                      <div>
                        <div className={`p-2 rounded-lg w-fit ${dept.color} border mb-3`}>
                          <IconComp className="w-4 h-4 shrink-0" />
                        </div>
                        <h4 className="text-xs font-bold text-white">{dept.name}</h4>
                        <p className="text-[10px] text-neutral-500 mt-0.5 leading-tight">
                          Inteligência especializada equipada.
                        </p>
                      </div>
                      
                      <div className="border-t border-neutral-850 mt-4 pt-3 flex items-center justify-between font-mono text-[9px] text-neutral-400">
                        <div>
                          <span className="text-white font-bold">{dept.countDocs}</span> Doc(s) · <span className="text-white font-bold">{dept.countUsers}</span> Colab.
                        </div>
                        <span className="px-1.5 py-0.5 rounded bg-neutral-950 border border-neutral-800 text-teal-400 font-bold leading-none shrink-0 scale-95 origin-right">
                          {dept.agent}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid md:grid-cols-12 gap-6 items-center">
                  
                  {/* SVG Map of the Live Enterprise Connectivity */}
                  <div className="md:col-span-5 bg-neutral-950 rounded-2xl border border-neutral-850 p-4 relative overflow-hidden flex flex-col items-center justify-center min-h-[220px]">
                    <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:12px_12px] opacity-15" />
                    
                    <svg className="w-full h-40 relative z-10" viewBox="0 0 300 200">
                      {/* Connection cables radiating from core */}
                      {[
                        { id: 'direcao', name: 'Executiva' },
                        { id: 'rh', name: 'Recursos Humanos' },
                        { id: 'financeiro', name: 'Finanças' },
                        { id: 'comercial', name: 'Comercial' },
                        { id: 'operacoes', name: 'Operações' },
                        { id: 'marketing', name: 'Marketing' }
                      ].map((item, idx, arr) => {
                        const angle = (idx * 2 * Math.PI) / arr.length;
                        const len = 65;
                        const x = 150 + len * Math.cos(angle);
                        const y = 100 + len * Math.sin(angle);
                        const isChosen = selectedDeptId === item.id;

                        return (
                          <g key={item.id}>
                            <line 
                              x1="150" 
                              y1="100" 
                              x2={x} 
                              y2={y} 
                              stroke={isChosen ? '#14b8a6' : '#262626'} 
                              strokeWidth={isChosen ? '2.5' : '1.2'} 
                            />
                            {isChosen && (
                              <circle cx={150 + (len * 0.5) * Math.cos(angle)} cy={100 + (len * 0.5) * Math.sin(angle)} r="3" fill="#14b8a6">
                                <animate attributeName="r" values="2;4;2" dur="1s" repeatCount="indefinite" />
                              </circle>
                            )}
                          </g>
                        );
                      })}

                      {/* Hub node */}
                      <circle cx="150" cy="100" r="22" fill="#111827" stroke="#0d9488" strokeWidth="2" />
                      <text x="150" y="103" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold" fontFamily="monospace">NÚCLEO</text>

                      {/* Radiating Peripheral departmental nodes */}
                      {[
                        { id: 'direcao', name: 'Executiva' },
                        { id: 'rh', name: 'RH' },
                        { id: 'financeiro', name: 'Finanças' },
                        { id: 'comercial', name: 'Comercial' },
                        { id: 'operacoes', name: 'Operações' },
                        { id: 'marketing', name: 'Mkting' }
                      ].map((item, idx, arr) => {
                        const angle = (idx * 2 * Math.PI) / arr.length;
                        const len = 65;
                        const x = 150 + len * Math.cos(angle);
                        const y = 100 + len * Math.sin(angle);
                        const isChosen = selectedDeptId === item.id;

                        return (
                          <g 
                            key={item.id} 
                            transform={`translate(${x}, ${y})`} 
                            className="cursor-pointer"
                            onClick={() => setSelectedDeptId(item.id)}
                          >
                            <circle 
                              r="12" 
                              fill={isChosen ? 'rgba(20, 184, 166, 0.2)' : '#09090b'} 
                              stroke={isChosen ? '#14b8a6' : '#27272a'} 
                              strokeWidth="1.5" 
                            />
                            <text 
                              y="-16" 
                              textAnchor="middle" 
                              fill={isChosen ? '#14b8a6' : '#71717a'} 
                              fontSize="8" 
                              fontWeight="bold"
                              fontFamily="sans-serif"
                            >
                              {item.name}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  {/* Operational Queries Dashboard Panel */}
                  <div className="md:col-span-7 bg-neutral-900/60 p-4 border border-neutral-850 rounded-xl space-y-4 text-left">
                    <div className="flex justify-between items-center pb-2 border-b border-neutral-800">
                      <span className="text-[11px] font-mono font-black text-white flex items-center gap-1.5 uppercase">
                        <Bot className="w-3.5 h-3.5 text-teal-400" />
                        Comunicação Unipada SOPE OS
                      </span>
                      <span className="text-[9px] font-mono text-neutral-500 uppercase">
                        Canal Alvo: {selectedDeptId.toUpperCase()}
                      </span>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[9px] font-bold text-neutral-500 uppercase mb-1">Escolher Perfil</label>
                          <select 
                            value={selectedDeptId}
                            onChange={(e) => setSelectedDeptId(e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 rounded p-1.5 outline-none font-mono text-xs focus:border-teal-500"
                          >
                            <option value="direcao">Diretoria Executiva</option>
                            <option value="rh">Recursos Humanos (SST)</option>
                            <option value="financeiro">Financeiro (Faturamento)</option>
                            <option value="comercial">Comercial (Pipeline)</option>
                            <option value="operacoes">Operações (Produção)</option>
                            <option value="marketing">Marketing (Copy AI)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-neutral-500 uppercase mb-1">Ações de Alinhamento</label>
                          <button
                            type="button"
                            onClick={() => {
                              alert(`Sincronização de faturamento e SST efetuada com sucesso para o departamento: ${selectedDeptId.toUpperCase()}`);
                            }}
                            className="w-full bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 rounded p-1.5 font-bold transition-all text-left text-xs flex items-center gap-1 cursor-pointer"
                          >
                            <Zap className="w-3.5 h-3.5 text-amber-400" />
                            Forçar Sincronia
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-neutral-500 uppercase mb-1 font-mono">Dúvida Estratégica</label>
                        <div className="flex gap-1.5">
                          <input 
                            type="text"
                            value={dashboardQuery}
                            onChange={(e) => setDashboardQuery(e.target.value)}
                            placeholder="Escreva uma pergunta corporativa..."
                            className="flex-1 bg-neutral-950 border border-neutral-850 rounded px-2.5 py-1.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-teal-500"
                          />
                          <button
                            type="button"
                            onClick={handleDashboardQuery}
                            disabled={diagLoading}
                            className="bg-teal-500 hover:brightness-110 text-neutral-950 font-bold px-3 py-1.5 rounded transition-all shrink-0 cursor-pointer text-xs"
                          >
                            {diagLoading ? '...' : 'Enviar'}
                          </button>
                        </div>
                      </div>
                    </div>

                    {diagOutput && (
                      <div className="p-2.5 bg-neutral-950 rounded border border-neutral-850 text-[10px] font-mono text-teal-400 whitespace-pre-wrap leading-tight max-h-[140px] overflow-y-auto">
                        {diagOutput}
                      </div>
                    )}
                  </div>

                </div>
              </div>
            )}
          </div>
          
          <div className="border-t border-neutral-900 mt-6 pt-4 flex justify-between items-center text-[10px] font-mono text-neutral-500">
            <span>Rede Ativa de Conectividade SOPE AI v2.0 MVP</span>
            <span className="text-teal-400">Total de departamentos: {totalDepartments}</span>
          </div>
        </div>

        {/* Right Section: Real-time Activity Logs */}
        <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 text-left flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-400 animate-pulse" />
              Atividade Recente (Auditoria)
            </h3>
            <p className="text-[10px] text-neutral-500">Fluxos de tomada de acção em tempo real.</p>
          </div>

          <div id="activity-log-list" className="space-y-3 max-h-[260px] overflow-y-auto pr-1 flex-1">
            {recentLogs.length === 0 ? (
              <div className="text-xs text-neutral-500 text-center py-8 font-mono">Sem registos cronológicos.</div>
            ) : (
              recentLogs.map((log) => (
                <div key={log.id} className="text-xs border-b border-neutral-900 pb-2.5 last:border-0">
                  <div className="flex justify-between text-[10px] font-mono mb-0.5">
                    <span className="font-bold text-neutral-300">{log.user}</span>
                    <span className="text-neutral-500">{new Date(log.timestamp).toLocaleTimeString("pt-PT")}</span>
                  </div>
                  <p className="text-neutral-400 leading-tight text-[11px]">{log.action}</p>
                  <span className="inline-block mt-1 text-[8px] uppercase tracking-wider px-1.5 py-0.2 bg-neutral-900 rounded border border-neutral-850 text-teal-400 font-mono scale-95 origin-left">
                    {log.category}
                  </span>
                </div>
              ))
            )}
          </div>

          <button 
            onClick={() => onNavigate('relatorios')}
            className="w-full mt-4 py-2 bg-neutral-900 hover:bg-neutral-855 border border-neutral-850 rounded-xl text-center text-xs font-semibold text-neutral-300 transition-colors cursor-pointer"
          >
            Ver Relatórios de Auditoria
          </button>
        </div>

      </div>

      {/* Context awareness tip */}
      <div className="p-4 bg-teal-950/10 border border-teal-500/10 rounded-2xl flex items-start gap-3 text-left">
        <ShieldAlert className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
        <div>
          <span className="text-xs font-bold text-teal-400 block font-mono uppercase tracking-wide">Dica de Raciocínio Empresarial</span>
          <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
            Todas as ações registradas no sistema alimentam a Base de Conhecimento em tempo real. Se um processo for concluído ou um novo documento for catalogado, a IA estará imediatamente consciente destas alterações.
          </p>
        </div>
      </div>

      {/* --- MOCK PORTAL MODAL DIALOG: GUEST INVITATION SIMULATOR INDEX (Step 5 & 6) --- */}
      {showInviteModal && (
        <div id="invite-portal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md">
          <div 
            id="invite-portal-card" 
            className="w-full max-w-lg bg-neutral-950 border border-neutral-800 rounded-3xl p-6 md:p-8 space-y-6 text-left relative overflow-hidden animate-slide-in shadow-2xl shadow-teal-500/5"
          >
            {/* Ambient visual aura */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex justify-between items-center pb-4 border-b border-neutral-900">
              <div className="flex items-center gap-2">
                <Building className="w-5 h-5 text-teal-400 animate-pulse" />
                <span className="text-xs font-mono font-bold text-teal-400">sope.ai/invite/{inviteDeptId}</span>
              </div>
              <button 
                type="button"
                onClick={() => setShowInviteModal(false)}
                className="text-neutral-500 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            {!inviteSuccess ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <h2 className="text-lg font-black text-white tracking-tight leading-snug">
                    Bem-vindo ao Departamento de {DEPARTMENTS_METADATA.find(d => d.id === inviteDeptId)?.name}
                  </h2>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Você foi convidado como **Responsável de Departamento** para configurar e integrar este nodo inteligente. Complete o registro para sincronizar a Base de Conhecimento e ativar o seu Agente de IA específico.
                  </p>
                </div>

                <form onSubmit={handleRegisterResponsibleSubmit} className="space-y-4">
                  <div className="space-y-3 font-sans text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-450 uppercase mb-1">Nome Completo</label>
                      <input 
                        type="text"
                        required
                        value={inviteName}
                        onChange={(e) => setInviteName(e.target.value)}
                        placeholder="Ex: João Silva"
                        className="w-full bg-neutral-900 border border-neutral-850 rounded-xl px-3.2 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-teal-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-neutral-450 uppercase mb-1">Email Corporativo</label>
                      <input 
                        type="email"
                        required
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        placeholder="Ex: joao.silva@empresa.com"
                        className="w-full bg-neutral-900 border border-neutral-850 rounded-xl px-3.2 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-teal-500 font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-450 uppercase mb-1">Palavra-passe Inicial</label>
                        <input 
                          type="password"
                          required
                          value={invitePassword}
                          onChange={(e) => setInvitePassword(e.target.value)}
                          placeholder="sope123pass"
                          className="w-full bg-neutral-900 border border-neutral-850 rounded-xl px-3.2 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-teal-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-neutral-450 uppercase mb-1">Cargo Técnico</label>
                        <input 
                          type="text"
                          required
                          value={inviteCargo}
                          onChange={(e) => setInviteCargo(e.target.value)}
                          placeholder="Ex: Diretor de RH"
                          className="w-full bg-neutral-900 border border-neutral-850 rounded-xl px-3.2 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-teal-500"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingInvite || !inviteName || !inviteEmail}
                    className="w-full py-3 rounded-xl bg-teal-500 hover:brightness-110 text-neutral-950 font-bold font-mono text-[10px] tracking-wider uppercase transition-all disabled:opacity-40 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {isSubmittingInvite ? 'A processar conetividade neural...' : 'Ativar Nodo & Registar Perfil'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-6 py-4 text-center">
                <div className="w-16 h-16 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-teal-400 animate-bounce" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-white">Nodo Ativado e Conetado!</h3>
                  <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                    O perfil de **{registeredUserObj?.name}** foi associado automaticamente como Gestor do departamento de **{registeredUserObj?.department}** no núcleo central do SOPE OS de forma instantânea.
                  </p>
                </div>

                <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-2xl text-[11px] text-left space-y-1">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase block tracking-wider">Mapeamento Registrado (db.json)</span>
                  <div className="grid grid-cols-2 gap-1 text-neutral-300">
                    <span>Responsável: <strong>{registeredUserObj?.name}</strong></span>
                    <span>Cargo: <strong>{registeredUserObj?.cargo}</strong></span>
                    <span className="col-span-2">Email: <strong className="font-mono">{registeredUserObj?.email}</strong></span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (registeredUserObj) {
                        handleAssumeIdentity(registeredUserObj);
                        setShowInviteModal(false);
                      }
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-teal-400 hover:bg-teal-350 text-neutral-950 font-bold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  >
                    Simular Login Imediato
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowInviteModal(false)}
                    className="px-4 py-2.5 rounded-xl border border-neutral-800 bg-neutral-900 hover:bg-neutral-850 text-neutral-300 text-xs cursor-pointer"
                  >
                    Fechar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
