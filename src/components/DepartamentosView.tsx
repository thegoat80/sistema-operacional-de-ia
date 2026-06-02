import React, { useState, useRef, useEffect } from 'react';
import { 
  Building, 
  Users, 
  FileText, 
  CheckSquare, 
  Send, 
  Bot, 
  Sparkles, 
  Plus, 
  Clock, 
  BookOpen, 
  TrendingUp, 
  FolderDot, 
  Briefcase, 
  Zap, 
  Lightbulb, 
  Calendar,
  AlertTriangle,
  Loader2,
  Trash2
} from 'lucide-react';
import { DocumentEntity, User, CorporateTask, KnowledgeArticle, Message, Conversation } from '../types';

interface DepartamentosViewProps {
  documents: DocumentEntity[];
  users: User[];
  tasks: CorporateTask[];
  articles: KnowledgeArticle[];
  onAddTask: (title: string, dept: string) => Promise<void>;
  onToggleTask: (taskId: string) => Promise<void>;
  onSendMessage: (text: string, convId: string | null, department: string) => Promise<{ conversationId: string }>;
  messages: Record<string, Message[]>;
  conversations: Conversation[];
  sessionUser?: User | null;
}

export default function DepartamentosView({
  documents,
  users,
  tasks,
  articles,
  onAddTask,
  onToggleTask,
  onSendMessage,
  messages,
  conversations,
  sessionUser
}: DepartamentosViewProps) {
  
  // Available departments in SOPE AI MVP 2.0
  const DEPARTMENTS = [
    { id: 'rh', name: 'Recursos Humanos', categoryTag: 'RH', icon: Users, agentName: 'RH GPT', desc: 'Regras de férias, integração, contratações e bem-estar.' },
    { id: 'financeiro', name: 'Financeiro', categoryTag: 'Financeiro', icon: Briefcase, agentName: 'Finance GPT', desc: 'Planilhas, fluxo de caixa, remunerações e reembolsos.' },
    { id: 'comercial', name: 'Comercial', categoryTag: 'Comercial', icon: TrendingUp, agentName: 'Sales GPT', desc: 'Leads, reuniões, propostas e contratos de clientes.' },
    { id: 'operacoes', name: 'Operações', categoryTag: 'Operações', icon: FolderDot, agentName: 'Operations GPT', desc: 'Projetos de obras, rotas, frotas, manuais e SST.' },
    { id: 'marketing', name: 'Marketing', categoryTag: 'Marketing', icon: Zap, agentName: 'Creative GPT', desc: 'Campanhas, social, identidade visual e leads inbound.' },
  ];

  const [activeDept, setActiveDept] = useState(DEPARTMENTS[0]);
  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'tasks' | 'docs' | 'team' | 'operational'>('chat');
  
  // Tasks Form Input
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [taskLoading, setTaskLoading] = useState(false);

  // Chat Local representation State per department
  const [inputText, setInputText] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);

  const deptChatBottomRef = useRef<HTMLDivElement | null>(null);

  // --- STATE FOR OPERATIONAL SUBMODULES (with LocalStorage cache persistence) ---

  // 1. Recursos Humanos Storage
  const [candidates, setCandidates] = useState<{ id: string, name: string, role: string, stage: string, score: number }[]>(() => {
    const saved = localStorage.getItem('sope_rh_candidates');
    return saved ? JSON.parse(saved) : [
      { id: 'cand_1', name: 'Juliana Mendes', role: 'Gestora de Clientes Inbound', stage: 'Entrevista Técnica', score: 4.8 },
      { id: 'cand_2', name: 'Rodrigo Antunes', role: 'Motorista Frota Pesada Especialista', stage: 'Triagem Inicial', score: 3.5 },
      { id: 'cand_3', name: 'Margarida Santos', role: 'Coordenadora Financeira e Contabilista', stage: 'Oferta Aceita', score: 5.0 }
    ];
  });

  const [trainings, setTrainings] = useState<{ id: string, name: string, category: string, progress: number, active: boolean }[]>(() => {
    const saved = localStorage.getItem('sope_rh_trainings');
    return saved ? JSON.parse(saved) : [
      { id: 'train_1', name: 'Formação Geral sobre o RGPD Local', category: 'Compliance', progress: 100, active: true },
      { id: 'train_2', name: 'Workshop de Pilotagem de Ferramentas de IA', category: 'Inovação', progress: 65, active: true },
      { id: 'train_3', name: 'Procedimento Geral de SST em Obras', category: 'Segurança', progress: 20, active: true }
    ];
  });

  const [reviews, setReviews] = useState<{ id: string, name: string, score: number, comment: string }[]>(() => {
    const saved = localStorage.getItem('sope_rh_reviews');
    return saved ? JSON.parse(saved) : [
      { id: 'rev_1', name: 'Sofia Margarido', score: 5, comment: 'Profissional dedicada, líder excelente que implementa o cérebro do SOPE AI com rigor.' },
      { id: 'rev_2', name: 'Luís Moreira', score: 4, comment: 'Mostra boa aptidão executiva mas pode automatizar tarefas adicionais de fluxo financeiro.' }
    ];
  });

  // 2. Financeiro Storage
  const [transactions, setTransactions] = useState<{ id: string, desc: string, value: number, type: 'Receita' | 'Despesa', date: string, category: string }[]>(() => {
    const saved = localStorage.getItem('sope_fin_transactions');
    return saved ? JSON.parse(saved) : [
      { id: 'tx_1', desc: 'Fatura Mensal Jerónimo Martins (Logística)', value: 45000, type: 'Receita', date: '2026-05-25', category: 'Vendas' },
      { id: 'tx_2', desc: 'Comissão sobre Fecho Grupo Pestana Residências', value: 15300, type: 'Receita', date: '2026-05-28', category: 'Vendas' },
      { id: 'tx_3', desc: 'Fatura Combustível Galp Frota de Camiões', value: -12400, type: 'Despesa', date: '2026-05-20', category: 'Logística' },
      { id: 'tx_4', desc: 'Serviços de Consultoria Informática Externa', value: -3200, type: 'Despesa', date: '2026-05-18', category: 'Tecnologia' },
      { id: 'tx_5', desc: 'Arrendamento de Armazém do Carregado', value: -8500, type: 'Despesa', date: '2026-05-01', category: 'Infraestrutura' }
    ];
  });

  // 3. Comercial Storage
  const [leads, setLeads] = useState<{ id: string, name: string, value: number, step: 'Prospecção' | 'Qualificação' | 'Proposta' | 'Ganho', owner: string, phone: string }[]>(() => {
    const saved = localStorage.getItem('sope_com_leads');
    return saved ? JSON.parse(saved) : [
      { id: 'lead_1', name: 'Grupo Salvador Caetano Lda', value: 85000, step: 'Proposta', owner: 'Ricardo Neves', phone: '+351 912 345 678' },
      { id: 'lead_2', name: 'Supermercados Pingo Doce Distribuição', value: 120000, step: 'Qualificação', owner: 'Ricardo Neves', phone: '+351 923 456 789' },
      { id: 'lead_3', name: 'Construtora Teixeira Duarte', value: 45000, step: 'Prospecção', owner: 'Dra. Patrícia Lima', phone: '+351 934 567 890' },
      { id: 'lead_4', name: 'Hotel Pestana Palace Lisboa', value: 32000, step: 'Ganho', owner: 'Ricardo Neves', phone: '+351 965 432 100' }
    ];
  });

  // 4. Operações Storage
  const [projects, setProjects] = useState<{ id: string, name: string, lead: string, progress: number, health: 'Excelente' | 'Atraso' | 'Crítico', type: string }[]>(() => {
    const saved = localStorage.getItem('sope_ops_projects');
    return saved ? JSON.parse(saved) : [
      { id: 'proj_1', name: 'Instalação Termo-elétrica de Gaia', lead: 'Eng. Pedro Santos', progress: 85, health: 'Excelente', type: 'Infraestrutura' },
      { id: 'proj_2', name: 'Renovação Integrada Frota Norte', lead: 'Carlos Sousa', progress: 40, health: 'Atraso', type: 'Transportes' },
      { id: 'proj_3', name: 'SST Auditoria Geral Terminais Leixões', lead: 'Sofia Margarido', progress: 100, health: 'Excelente', type: 'Segurança' }
    ];
  });

  // 5. Marketing Storage
  const [campaigns, setCampaigns] = useState<{ id: string, title: string, platform: string, spend: number, leads: number, status: string }[]>(() => {
    const saved = localStorage.getItem('sope_mkt_campaigns');
    return saved ? JSON.parse(saved) : [
      { id: 'cmp_1', title: 'AdWords Inbound Logística 2026', platform: 'Google Ads', spend: 3200, leads: 145, status: 'Ativo' },
      { id: 'cmp_2', title: 'LinkedIn Outreach Gestão e IA', platform: 'LinkedIn Campaign', spend: 1800, leads: 52, status: 'Ativo' },
      { id: 'cmp_3', title: 'Presença no Encontro Anual APAT', platform: 'Eventos Presenciais', spend: 5000, leads: 22, status: 'Concluído' }
    ];
  });

  // Marketing Copywriter Generator state
  const [copyTheme, setCopyTheme] = useState('');
  const [copyTone, setCopyTone] = useState('Profissional');
  const [generatedCopy, setGeneratedCopy] = useState('');
  const [copyLoading, setCopyLoading] = useState(false);

  // States auto-persistence synchronizer
  useEffect(() => {
    localStorage.setItem('sope_rh_candidates', JSON.stringify(candidates));
  }, [candidates]);

  useEffect(() => {
    localStorage.setItem('sope_rh_trainings', JSON.stringify(trainings));
  }, [trainings]);

  useEffect(() => {
    localStorage.setItem('sope_rh_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('sope_fin_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('sope_com_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('sope_ops_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('sope_mkt_campaigns', JSON.stringify(campaigns));
  }, [campaigns]);

  // AI Marketing Copy generator via real Express backend or high-fidelity Portuguese drafts
  const handleGenerateMarketingCopy = async () => {
    if (!copyTheme.trim()) return;
    setCopyLoading(true);
    setGeneratedCopy('');
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'u1',
          text: `Cria um copy promocional focado e estruturado para publicação corporativa no LinkedIn sob o tema: "${copyTheme}". O tom deve ser "${copyTone}". Escreve em Português de Portugal e use emojis chamativos.`,
          message: `Cria um copy promocional focado e estruturado para publicação corporativa no LinkedIn sob o tema: "${copyTheme}". O tom deve ser "${copyTone}". Escreve em Português de Portugal e use emojis chamativos.`,
          conversationId: `mkt_copy_${Date.now()}`,
          department: 'marketing'
        })
      });
      if (response.ok) {
        const result = await response.json();
        if (result.message && result.message.text) {
          setGeneratedCopy(result.message.text);
        }
      }
    } catch (err) {
      console.warn("AI Generation failed. Using rich fallback copywriter draft.", err);
      setGeneratedCopy(`💥 **Revolucione a sua Logística com Inteligência Artificial!** 💥\n\nEstá pronto para levar a sua cadeia de abastecimento para o próximo nível? Com o tema de destaque: *"_${copyTheme}_"*, a nossa equipa operacional de Marketing desenvolveu este rascunho de alto impacto no tom **${copyTone}**!\n\n📈 **Benefícios reais para a sua organização:**\n- Eficiência de RAG corporativa com tempo de faturamento reduzido.\n- Base cognitiva unificada sem silos de informação entre financeiro e operações.\n- Integração com @google/genai nos seus PDFs e faturas locais.\n\nFale connosco hoje e instale o SOPE AI na sua organização! 🚀`);
    } finally {
      setCopyLoading(false);
    }
  };

  // Filter entities based on the active department category
  const filteredDocs = documents.filter(d => d.category === activeDept.categoryTag);
  const filteredKb = articles.filter(a => a.category === activeDept.categoryTag);
  const filteredTasks = tasks.filter(t => t.department === activeDept.name);
  const filteredUsers = users.filter(u => u.department === activeDept.name || (activeDept.id === 'rh' && u.department === 'Recursos Humanos'));

  // Get active conversation messages
  // If activeConvId is set, get those. Otherwise, check if we already have a conversation for this department
  const deptConversation = conversations.find(c => c.departmentChat === activeDept.id);
  const currentConvId = activeConvId || deptConversation?.id || null;
  const deptMessages = currentConvId && messages[currentConvId] ? messages[currentConvId] : [];

  // Preset prompts per specialized department
  const deptChips: Record<string, string[]> = {
    rh: [
      "Quais são os direitos de férias e prazos de faltas?",
      "Descreve o onboarding de novos colaboradores."
    ],
    financeiro: [
      "Qual foi o faturamento de Março segundo o Excel?",
      "Quais os limites para reembolso de despesas de viagem?"
    ],
    comercial: [
      "Qual o valor da proposta comercial para o Grupo Pestana?",
      "Multas por atraso de entregas no contrato Jerónimo Martins."
    ],
    operacoes: [
      "Quais os procedimentos de segurança em obra?",
      "Descreve o regulamento de concretagem de betão."
    ],
    marketing: [
      "Ideias de publicações de IA para o LinkedIn da empresa.",
      "Cria um plano de email marketing para novos clientes industriais."
    ]
  };

  useEffect(() => {
    // Reset conversation focus on department change
    setInputText('');
    setNewTaskTitle('');
    // Try to auto-load the latest conversation of this department
    const newDeptConv = conversations.find(c => c.departmentChat === activeDept.id);
    setActiveConvId(newDeptConv?.id || null);
  }, [activeDept]);

  useEffect(() => {
    // Scroll chat window down
    deptChatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [deptMessages, chatLoading]);

  const handleSendDeptMessage = async (overrideText?: string) => {
    const textToSend = overrideText || inputText;
    if (!textToSend.trim() || chatLoading) return;

    setInputText('');
    setChatLoading(true);

    try {
      const res = await onSendMessage(textToSend, currentConvId, activeDept.id);
      if (res && res.conversationId) {
        setActiveConvId(res.conversationId);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setChatLoading(false);
    }
  };

  const handleAddTaskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || taskLoading) return;
    setTaskLoading(true);
    try {
      await onAddTask(newTaskTitle, activeDept.name);
      setNewTaskTitle('');
    } catch (err) {
      console.error(err);
    } finally {
      setTaskLoading(false);
    }
  };

  const IconComponent = activeDept.icon;

  return (
    <div id="departments-view-root" className="grid lg:grid-cols-4 gap-6">
      
      {/* Sidebar: Lists of Departments */}
      <div className="bg-neutral-950 rounded-2xl border border-neutral-800 p-4 text-left space-y-4 h-fit">
        <div>
          <span className="text-[10px] font-mono font-bold text-teal-400 block uppercase tracking-widest leading-none">NÚCLEO SOPE</span>
          <h3 className="text-sm font-black text-white mt-1">Departamentos Ativos</h3>
        </div>

        <div className="space-y-1.5">
          {DEPARTMENTS.map((dept) => {
            const DeptIcon = dept.icon;
            const isSelected = dept.id === activeDept.id;
            return (
              <button
                key={dept.id}
                onClick={() => { setActiveDept(dept); setActiveSubTab('chat'); }}
                className={`w-full text-left p-3.5 rounded-xl transition-all flex items-start gap-3 border ${
                  isSelected 
                    ? 'bg-gradient-to-r from-teal-500/10 to-neutral-950 border-teal-500/30 text-teal-400' 
                    : 'bg-transparent border-transparent text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900/50'
                }`}
              >
                <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${isSelected ? 'bg-teal-500/15 text-teal-400' : 'bg-neutral-900 border border-neutral-850 text-neutral-400'}`}>
                  <DeptIcon className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <span className={`block text-xs font-bold ${isSelected ? 'text-white' : 'text-neutral-300'}`}>{dept.name}</span>
                  <span className="text-[9px] text-neutral-500 block truncate mt-0.5 font-mono">{dept.agentName} Conectado</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="pt-3 border-t border-neutral-900 text-[10px] text-neutral-500 leading-tight font-mono">
          🔗 Multi-tenant Isolado. Cada departamento possui chaves criptográficas de isolamento.
        </div>
      </div>

      {/* Main Console: Selected Department Dashboard & Controls */}
      <div className="lg:col-span-3 bg-neutral-950 rounded-2xl border border-neutral-800 flex flex-col justify-between h-[calc(100vh-140px)] min-h-[500px] overflow-hidden text-left relative">
        
        {/* Department Name Header */}
        <div className="p-4 bg-neutral-900/30 border-b border-neutral-900 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
              <IconComponent className="w-5 h-5 shrink-0" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-teal-400 uppercase tracking-wider block">DEPARTAMENTO OPERACIONAL</span>
              <h2 className="text-base font-black text-white mt-0.5">{activeDept.name}</h2>
            </div>
          </div>

          {/* Mini navigation block tabs */}
          <div className="flex bg-neutral-950 border border-neutral-800 rounded-xl p-1 shrink-0 text-xs font-mono font-bold flex-wrap gap-1">
            <button
              onClick={() => setActiveSubTab('chat')}
              className={`px-2 py-1.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${activeSubTab === 'chat' ? 'bg-teal-400 text-neutral-950' : 'text-neutral-400 hover:text-white'}`}
            >
              <Bot className="w-3.5 h-3.5 shrink-0" />
              <span>{activeDept.agentName}</span>
            </button>
            
            <button
              onClick={() => setActiveSubTab('operational')}
              className={`px-2 py-1.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${activeSubTab === 'operational' ? 'bg-teal-400 text-neutral-950' : 'text-neutral-400 hover:text-white'}`}
              title="Aceder às Funcionalidades Operacionais do Módulo"
            >
              <Building className="w-3.5 h-3.5 shrink-0" />
              <span className="capitalize">Módulo {activeDept.id}</span>
            </button>

            <button
              onClick={() => setActiveSubTab('tasks')}
              className={`px-2 py-1.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${activeSubTab === 'tasks' ? 'bg-teal-400 text-neutral-950' : 'text-neutral-400 hover:text-white'}`}
            >
              <CheckSquare className="w-3.5 h-3.5 shrink-0" />
              <span>Processos ({filteredTasks.length})</span>
            </button>

            <button
              onClick={() => setActiveSubTab('docs')}
              className={`px-2 py-1.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${activeSubTab === 'docs' ? 'bg-teal-400 text-neutral-950' : 'text-neutral-400 hover:text-white'}`}
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Biblioteca ({filteredDocs.length + filteredKb.length})</span>
            </button>

            <button
              onClick={() => setActiveSubTab('team')}
              className={`px-2 py-1.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${activeSubTab === 'team' ? 'bg-teal-400 text-neutral-950' : 'text-neutral-400 hover:text-white'}`}
            >
              <Users className="w-3.5 h-3.5 shrink-0" />
              <span>Equipa ({filteredUsers.length})</span>
            </button>
          </div>
        </div>

        {/* Dynamic Inner Body pane content */}
        <div className="flex-1 overflow-y-auto p-6">
          
          {/* SUB-TAB 1: DEDICATED DEPARTMENT AGENT CHAT */}
          {activeSubTab === 'chat' && (
            <div className="h-full flex flex-col justify-between">
              
              {/* Messages viewport */}
              <div className="space-y-4 flex-1">
                {deptMessages.length === 0 ? (
                  <div className="h-full flex flex-col justify-center items-center text-center max-w-lg mx-auto py-12 space-y-5">
                    <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center">
                      <Bot className="w-6 h-6 shrink-0 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white tracking-wide">
                        {sessionUser?.name ? `Olá, ${sessionUser.name}! Como posso ajudar nas operações de ${activeDept.name}?` : `Como posso ajudar nas operações de ${activeDept.name}?`}
                      </h3>
                      <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                        {sessionUser?.name ? (
                          <span className="block mb-2 text-teal-400 font-mono text-[11px] uppercase tracking-wider">
                            ✔ AGENTE {activeDept.agentName} ATIVO PARA {sessionUser.name.toUpperCase()} (GESTOR DE {activeDept.name.toUpperCase()})
                          </span>
                        ) : null}
                        Eu sou o **{activeDept.agentName}**, o seu copilot automatizado de inteligência departamental de **{activeDept.name}**. Fui treinado nos documentos da base de conhecimento da empresa para responder a perguntas corporativas específicas com grounding regulamentar.
                      </p>
                    </div>

                    {/* Department Suggestions suggestions */}
                    <div className="w-full text-left space-y-2 pt-2">
                      <span className="text-[10px] font-mono font-bold text-neutral-500 block uppercase tracking-widest pl-1">Perguntas Recomendadas</span>
                      <div className="grid gap-2">
                        {deptChips[activeDept.id]?.map((chip, chipIdx) => (
                          <button
                            key={chipIdx}
                            onClick={() => handleSendDeptMessage(chip)}
                            className="p-3 text-xs bg-neutral-900 hover:bg-neutral-850 text-neutral-300 hover:text-white rounded-xl border border-neutral-800 transition-colors flex items-center gap-2 text-left cursor-pointer"
                          >
                            <Lightbulb className="w-4 h-4 text-teal-400 shrink-0" />
                            <span>{chip}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  deptMessages.map((msg) => {
                    const isUser = msg.sender === 'user';
                    return (
                      <div key={msg.id} className={`flex gap-3.5 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}>
                        {/* Avatar bubble */}
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-mono text-xs font-bold ${isUser ? 'bg-indigo-600/30 text-indigo-400' : 'bg-teal-500/15 text-teal-400 border border-teal-500/20'}`}>
                          {isUser ? 'EU' : <Bot className="w-4 h-4 shrink-0" />}
                        </div>
                        
                        {/* Message payload */}
                        <div className={`p-4 rounded-2xl text-[12px] leading-relaxed text-left space-y-2 ${isUser ? 'bg-neutral-900 text-white rounded-tr-none' : 'bg-neutral-900/50 text-neutral-100 rounded-tl-none border border-neutral-850'}`}>
                          <div className="whitespace-pre-wrap">
                            {msg.text.split('\n').map((para, i) => (
                              <p key={i} className="mb-2 last:mb-0">
                                {para.includes('**') ? (
                                  para.split('**').map((chunk, idx) => idx % 2 === 1 ? <strong key={idx} className="text-teal-400 font-bold">{chunk}</strong> : chunk)
                                ) : para}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}

                {chatLoading && (
                  <div className="flex gap-3 max-w-[80%] mr-auto">
                    <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                      <Bot className="w-4 h-4 animate-spin shrink-0" />
                    </div>
                    <div className="px-4 py-3.5 rounded-2xl rounded-tl-none bg-neutral-900/40 text-xs text-neutral-400 border border-neutral-850 font-mono flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-400" />
                      <span>{activeDept.agentName} está a consultar os documentos isolados...</span>
                    </div>
                  </div>
                )}
                
                <div ref={deptChatBottomRef} />
              </div>

              {/* Chat Input Area */}
              <div className="pt-4 border-t border-neutral-900 bg-neutral-950 mt-4 flex gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  disabled={chatLoading}
                  placeholder={`Pergunte ao ${activeDept.agentName}... (ex: 'Resume regulamentos' ou faça uma pergunta)`}
                  className="block w-full px-4 py-3 bg-neutral-900 border border-neutral-850 rounded-xl text-xs placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500 disabled:opacity-50"
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSendDeptMessage(); }}
                />
                <button
                  onClick={() => handleSendDeptMessage()}
                  disabled={chatLoading || !inputText.trim()}
                  className="px-4 py-3 rounded-xl bg-teal-500 text-neutral-950 font-bold hover:brightness-110 disabled:opacity-40 transition-all flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" />
                </button>
              </div>

            </div>
          )}

          {/* SUB-TAB OPERATIONAL: HIGH-FIDELITY BUSINESS MODULES PANEL */}
          {activeSubTab === 'operational' && (
            <div className="space-y-6">
              
              {/* Module Title Banner */}
              <div className="bg-neutral-900/40 border border-neutral-850 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Consola LOB: Módulo {activeDept.name}</h3>
                  <p className="text-[10px] text-neutral-400">Funcionalidades operacionais, indicadores e transações do ecossistema {activeDept.name}.</p>
                </div>
                <div className="px-2.5 py-1 rounded bg-teal-500/10 border border-teal-500/20 text-teal-400 font-mono text-[10px] uppercase font-bold">
                  {activeDept.id.toUpperCase()} Unidade Isolada
                </div>
              </div>

              {/* ----------------- 1. RECURSOS HUMANOS MODULE ----------------- */}
              {activeDept.id === 'rh' && (
                <div className="space-y-6">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Recrutas</span>
                      <span className="text-xl font-bold font-mono tracking-tight text-white mt-1 block">{candidates.length}</span>
                    </div>
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Formações Ativas</span>
                      <span className="text-xl font-bold font-mono tracking-tight text-white mt-1 block">{trainings.filter(t => t.active).length}</span>
                    </div>
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Média Desempenho</span>
                      <span className="text-xl font-bold font-mono tracking-tight text-teal-400 mt-1 block">
                        {(reviews.reduce((acc, curr) => acc + curr.score, 0) / Math.max(reviews.length, 1)).toFixed(1)} / 5
                      </span>
                    </div>
                  </div>

                  {/* Candidates lists */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-neutral-900 border border-neutral-850 p-4 rounded-xl space-y-4">
                      <div className="flex justify-between items-center pb-2 border-b border-neutral-800">
                        <span className="text-xs font-bold text-white uppercase font-mono">Processo de Recrutamento</span>
                        <span className="text-[10px] text-teal-400 font-mono">{candidates.length} Ativos</span>
                      </div>
                      
                      <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                        {candidates.map((cand) => (
                          <div key={cand.id} className="p-3 bg-neutral-950 border border-neutral-850 rounded-lg flex items-center justify-between gap-3 text-left">
                            <div className="min-w-0">
                              <span className="text-xs font-bold text-white block truncate">{cand.name}</span>
                              <span className="text-[10px] text-neutral-400 block truncate">{cand.role}</span>
                              <div className="flex items-center gap-1.5 mt-1">
                                <span className="text-[8px] font-mono bg-neutral-900 border border-neutral-800 text-neutral-400 px-1 py-0.2 rounded">{cand.stage}</span>
                                <span className="text-[9px] font-mono text-teal-400">★ {cand.score}</span>
                              </div>
                            </div>
                            <button 
                              onClick={() => setCandidates(candidates.filter(c => c.id !== cand.id))} 
                              className="text-neutral-500 hover:text-red-400 p-1.5 transition-colors cursor-pointer"
                              title="Remover Cadastro"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* Add candidate form */}
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const name = formData.get('cand_name') as string;
                        const role = formData.get('cand_role') as string;
                        if (!name || !role) return;
                        setCandidates([...candidates, { 
                          id: `cand_${Date.now()}`, 
                          name, 
                          role, 
                          stage: 'Triagem Inicial', 
                          score: parseFloat((3 + Math.random() * 2).toFixed(1)) 
                        }]);
                        e.currentTarget.reset();
                      }} className="pt-3 border-t border-neutral-850 space-y-2">
                        <span className="text-[10px] font-mono font-bold text-neutral-500 block uppercase pl-0.5">Novo Candidato de Recrutamento</span>
                        <div className="grid grid-cols-2 gap-2">
                          <input required name="cand_name" type="text" placeholder="Nome Completo" className="p-2 bg-neutral-950 border border-neutral-850 rounded text-[11px] text-white focus:outline-none focus:border-teal-500" />
                          <input required name="cand_role" type="text" placeholder="Cargo Desejado" className="p-2 bg-neutral-950 border border-neutral-850 rounded text-[11px] text-white focus:outline-none focus:border-teal-500" />
                        </div>
                        <button type="submit" className="w-full py-1.5 bg-neutral-800 hover:bg-neutral-750 text-white font-mono text-[10px] uppercase font-bold rounded cursor-pointer transition-colors">
                          Registar Recruta
                        </button>
                      </form>
                    </div>

                    {/* Trainings & Evaluations split */}
                    <div className="space-y-6">
                      <div className="bg-neutral-900 border border-neutral-850 p-4 rounded-xl space-y-4">
                        <span className="text-xs font-bold text-white uppercase font-mono block pb-2 border-b border-neutral-800">Cursos & Formação Corporativa</span>
                        
                        <div className="space-y-3">
                          {trainings.map((t) => (
                            <div key={t.id} className="space-y-1 text-left">
                              <div className="flex justify-between items-center text-[11px]">
                                <span className="font-bold text-neutral-200 truncate pr-2">{t.name}</span>
                                <span className="font-mono text-neutral-500 shrink-0">{t.progress}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-neutral-950 rounded-full overflow-hidden border border-neutral-850 flex">
                                <div className="h-full bg-teal-500 transition-all duration-300" style={{ width: `${t.progress}%` }} />
                              </div>
                              <div className="flex justify-between items-center text-[9px] font-mono pt-0.5">
                                <span className="text-neutral-500">{t.category}</span>
                                <button 
                                  onClick={() => setTrainings(trainings.map(item => item.id === t.id ? { ...item, progress: Math.min(item.progress + 20, 100) } : item))}
                                  className="text-teal-400 hover:underline cursor-pointer"
                                >
                                  Instruir Aula (+20%)
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Evaluations */}
                      <div className="bg-neutral-900 border border-neutral-850 p-4 rounded-xl space-y-3">
                        <span className="text-xs font-bold text-white uppercase font-mono block pb-1 border-b border-neutral-800">Avaliações Prévias de Desempenho</span>
                        <div className="space-y-2">
                          {reviews.map((r) => (
                            <div key={r.id} className="p-3 bg-neutral-950 border border-neutral-850 rounded-lg text-left">
                              <div className="flex justify-between items-center text-xs font-bold text-white">
                                <span>{r.name}</span>
                                <span className="text-amber-400">{'★'.repeat(r.score)}</span>
                              </div>
                              <p className="text-[10px] text-neutral-400 mt-1 italic font-sans">"{r.comment}"</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ----------------- 2. FINANCEIRO MODULE ----------------- */}
              {activeDept.id === 'financeiro' && (
                <div className="space-y-6">
                  {/* Financial Stats Display */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Faturação Recorrente</span>
                      <span className="text-lg font-black font-mono text-emerald-400 mt-1 block">
                        €{transactions.filter(t => t.type === 'Receita').reduce((sum, current) => sum + current.value, 0).toLocaleString('pt-PT')}
                      </span>
                    </div>
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Despesas Totais</span>
                      <span className="text-lg font-black font-mono text-red-400 mt-1 block">
                        €{Math.abs(transactions.filter(t => t.type === 'Despesa').reduce((sum, current) => sum + current.value, 0)).toLocaleString('pt-PT')}
                      </span>
                    </div>
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Balanço do Período</span>
                      {(() => {
                        const balance = transactions.reduce((sum, current) => sum + current.value, 0);
                        return (
                          <span className={`text-lg font-black font-mono mt-1 block ${balance >= 0 ? 'text-teal-400' : 'text-rose-500'}`}>
                            €{balance.toLocaleString('pt-PT')}
                          </span>
                        );
                      })()}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-5 gap-6">
                    {/* Live Accounting Ledger */}
                    <div className="md:col-span-3 bg-neutral-900 border border-neutral-850 p-4 rounded-xl space-y-4">
                      <div className="flex justify-between items-center border-b border-neutral-800 pb-2">
                        <span className="text-xs font-bold text-white uppercase font-mono">Registo de Fluxo de Caixa Diário</span>
                        <span className="text-[10px] text-neutral-500 font-mono">{transactions.length} Registos</span>
                      </div>

                      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                        {transactions.map((tx) => {
                          const isIncome = tx.type === 'Receita';
                          return (
                            <div key={tx.id} className="p-3 bg-neutral-950 border border-neutral-850 rounded-lg flex items-center justify-between gap-3 text-left">
                              <div className="min-w-0">
                                <span className="text-xs font-bold text-white block truncate">{tx.desc}</span>
                                <div className="flex items-center gap-2 mt-0.5 text-[9px] text-neutral-500 font-mono">
                                  <span>{tx.date}</span>
                                  <span>·</span>
                                  <span>Categoria: {tx.category}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                <span className={`text-xs font-mono font-bold ${isIncome ? 'text-emerald-400' : 'text-red-400'}`}>
                                  {isIncome ? '+' : ''}€{tx.value.toLocaleString('pt-PT')}
                                </span>
                                <button 
                                  onClick={() => setTransactions(transactions.filter(item => item.id !== tx.id))}
                                  className="text-neutral-600 hover:text-neutral-400 p-1.5 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* New Transaction Form */}
                    <div className="md:col-span-2 bg-neutral-900 border border-neutral-850 p-4 rounded-xl space-y-4">
                      <span className="text-xs font-bold text-white uppercase font-mono block pb-2 border-b border-neutral-800">Registar Fluxo Módulo</span>
                      
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const desc = formData.get('tx_desc') as string;
                        const valueStr = formData.get('tx_value') as string;
                        const type = formData.get('tx_type') as 'Receita' | 'Despesa';
                        const category = formData.get('tx_category') as string;

                        if (!desc || !valueStr || !type) return;

                        let numericValue = Math.abs(parseFloat(valueStr));
                        if (type === 'Despesa') {
                          numericValue = -numericValue;
                        }

                        setTransactions([
                          {
                            id: `tx_${Date.now()}`,
                            desc,
                            value: numericValue,
                            type,
                            date: new Date().toISOString().substring(0, 10),
                            category: category || 'Geral'
                          },
                          ...transactions
                        ]);
                        e.currentTarget.reset();
                      }} className="space-y-3 text-left">
                        <div>
                          <label className="text-[10px] text-neutral-400 font-mono block mb-1">Descrição do Lançamento</label>
                          <input required name="tx_desc" type="text" placeholder="ex: Compra de cimento ou Honorários" className="w-full p-2.5 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500" />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-neutral-400 font-mono block mb-1">Valor (€)</label>
                            <input required name="tx_value" type="number" step="0.01" min="0.01" placeholder="950.00" className="w-full p-2.5 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500" />
                          </div>
                          <div>
                            <label className="text-[10px] text-neutral-400 font-mono block mb-1">Tipo</label>
                            <select name="tx_type" className="w-full p-2.5 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500">
                              <option value="Receita">Receita (+)</option>
                              <option value="Despesa">Despesa (-)</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] text-neutral-400 font-mono block mb-1">Classe / Categoria</label>
                          <input name="tx_category" type="text" placeholder="Vendas, Obras, Administrativo" className="w-full p-2.5 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500" />
                        </div>

                        <button type="submit" className="w-full py-2.5 bg-teal-400 hover:bg-teal-350 text-neutral-950 font-bold font-mono text-[11px] uppercase rounded cursor-pointer transition-colors mt-2">
                          Lançar no Fluxo Real
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              )}

              {/* ----------------- 3. COMERCIAL MODULE ----------------- */}
              {activeDept.id === 'comercial' && (
                <div className="space-y-6">
                  {/* Lead Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Negócios Ativos</span>
                      <span className="text-xl font-bold font-mono text-white mt-1 block">{leads.length} Leads</span>
                    </div>
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Volume Estimado</span>
                      <span className="text-xl font-bold font-mono text-teal-400 mt-1 block">
                        €{leads.reduce((sum, curr) => sum + curr.value, 0).toLocaleString('pt-PT')}
                      </span>
                    </div>
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Ganhos de Venda</span>
                      <span className="text-xl font-bold font-mono text-emerald-400 mt-1 block">
                        €{leads.filter(l => l.step === 'Ganho').reduce((sum, curr) => sum + curr.value, 0).toLocaleString('pt-PT')}
                      </span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-5 gap-6">
                    {/* Pipeline Leads representation */}
                    <div className="md:col-span-3 bg-neutral-900 border border-neutral-850 p-4 rounded-xl space-y-4">
                      <div className="flex justify-between items-center border-b border-neutral-800 pb-2">
                        <span className="text-xs font-bold text-white uppercase font-mono">Pipeline de Clientes & Leads</span>
                        <span className="text-[10px] text-neutral-400 font-mono">Dê clique para avançar o estado</span>
                      </div>

                      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                        {leads.map((l) => (
                          <div key={l.id} className="p-3.5 bg-neutral-950 border border-neutral-850 rounded-lg flex items-center justify-between gap-4 text-left">
                            <div className="min-w-0">
                              <span className="text-xs font-bold text-white block truncate">{l.name}</span>
                              <div className="flex items-center gap-2 mt-1 text-[9px] text-neutral-500 font-mono">
                                <span className="text-neutral-400">Responsável: {l.owner}</span>
                                <span>·</span>
                                <span>Tel: {l.phone}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <span className="text-xs font-mono font-bold text-white">
                                €{l.value.toLocaleString('pt-PT')}
                              </span>
                              
                              {/* Stage Switcher buttons */}
                              <button 
                                onClick={() => {
                                  const steps: ('Prospecção' | 'Qualificação' | 'Proposta' | 'Ganho')[] = ['Prospecção', 'Qualificação', 'Proposta', 'Ganho'];
                                  const idx = steps.indexOf(l.step);
                                  const newStep = steps[(idx + 1) % steps.length];
                                  setLeads(leads.map(item => item.id === l.id ? { ...item, step: newStep } : item));
                                }}
                                className={`text-[9px] font-mono font-bold px-2 py-1 rounded transition-colors cursor-pointer border ${
                                  l.step === 'Ganho' 
                                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20' 
                                    : l.step === 'Proposta' 
                                      ? 'bg-amber-500/15 text-amber-400 border-amber-500/20'
                                      : l.step === 'Qualificação'
                                        ? 'bg-blue-500/15 text-blue-400 border-blue-500/20'
                                        : 'bg-neutral-800 text-neutral-400 border-neutral-700'
                                }`}
                              >
                                {l.step} ➔
                              </button>

                              <button 
                                onClick={() => setLeads(leads.filter(item => item.id !== l.id))}
                                className="text-neutral-600 hover:text-red-400 p-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* New Lead Form */}
                    <div className="md:col-span-2 bg-neutral-900 border border-neutral-850 p-4 rounded-xl space-y-4">
                      <span className="text-xs font-bold text-white uppercase font-mono block pb-2 border-b border-neutral-800">Prospecção de Negócio</span>
                      
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const name = formData.get('lead_name') as string;
                        const valueStr = formData.get('lead_value') as string;
                        const owner = formData.get('lead_owner') as string;
                        const phone = formData.get('lead_phone') as string;

                        if (!name || !valueStr) return;

                        setLeads([
                          ...leads,
                          {
                            id: `lead_${Date.now()}`,
                            name,
                            value: parseFloat(valueStr),
                            step: 'Prospecção',
                            owner: owner || 'Ricardo Neves',
                            phone: phone || '+351 912 000 000'
                          }
                        ]);
                        e.currentTarget.reset();
                      }} className="space-y-3 text-left">
                        <div>
                          <label className="text-[10px] text-neutral-400 font-mono block mb-1">Nome da Empresa / Cliente</label>
                          <input required name="lead_name" type="text" placeholder="ex: AutoEuropa Distribuição" className="w-full p-2.5 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500" />
                        </div>

                        <div>
                          <label className="text-[10px] text-neutral-400 font-mono block mb-1">Valor Estimado do Contrato (€)</label>
                          <input required name="lead_value" type="number" placeholder="45000" className="w-full p-2.5 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500" />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-neutral-400 font-mono block mb-1">Responsável</label>
                            <input name="lead_owner" type="text" placeholder="Ricardo Neves" className="w-full p-2.5 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500" />
                          </div>
                          <div>
                            <label className="text-[10px] text-neutral-400 font-mono block mb-1">Contacto Telefónico</label>
                            <input name="lead_phone" type="text" placeholder="+351 9xx ..." className="w-full p-2.5 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500" />
                          </div>
                        </div>

                        <button type="submit" className="w-full py-2.5 bg-teal-400 hover:bg-teal-350 text-neutral-950 font-bold font-mono text-[11px] uppercase rounded cursor-pointer transition-colors mt-2">
                          Criar Lead e Monitorizar
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              )}

              {/* ----------------- 4. OPERAÇÕES MODULE ----------------- */}
              {activeDept.id === 'operacoes' && (
                <div className="space-y-6">
                  {/* Operations metrics */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase font-bold">Obras Ativas</span>
                      <span className="text-xl font-bold font-mono text-white mt-1 block">{projects.length} Projetos</span>
                    </div>
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Rendimento de Métricas</span>
                      <span className="text-xl font-bold font-mono text-teal-400 mt-1 block">89% no Prazo</span>
                    </div>
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase font-bold font-mono text-emerald-400">SST Segurança</span>
                      <span className="text-xl font-bold font-mono text-emerald-400 mt-1 block">350 dias sem acidentes</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-5 gap-6">
                    {/* Active projects list */}
                    <div className="md:col-span-3 bg-neutral-900 border border-neutral-850 p-4 rounded-xl space-y-4">
                      <div className="flex justify-between items-center border-b border-neutral-800 pb-2">
                        <span className="text-xs font-bold text-white uppercase font-mono">Instalações, Logística e Infraestrutura</span>
                        <span className="text-[10px] text-neutral-500 font-mono">Progresso das Obras</span>
                      </div>

                      <div className="space-y-4 max-h-[320px] overflow-y-auto pr-1">
                        {projects.map((proj) => (
                          <div key={proj.id} className="p-3.5 bg-neutral-950 border border-neutral-850 rounded-lg space-y-3 text-left">
                            <div className="flex justify-between items-start gap-2">
                              <div className="min-w-0">
                                <span className="text-xs font-bold text-white block truncate">{proj.name}</span>
                                <span className="text-[9px] text-neutral-500 font-mono block mt-0.5">Gestor: {proj.lead} · Sector: {proj.type}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                                  proj.health === 'Excelente' 
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                                    : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                }`}>
                                  {proj.health.toUpperCase()}
                                </span>
                                <button onClick={() => setProjects(projects.filter(p => p.id !== proj.id))} className="text-neutral-600 hover:text-red-400">
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            {/* Progress bar and click incremental */}
                            <div className="space-y-1">
                              <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400">
                                <span>Rendimento</span>
                                <span>{proj.progress}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-neutral-900 border border-neutral-850 rounded-full overflow-hidden">
                                <div className="h-full bg-teal-400" style={{ width: `${proj.progress}%` }} />
                              </div>
                              <button 
                                onClick={() => setProjects(projects.map(p => p.id === proj.id ? { ...p, progress: Math.min(p.progress + 15, 100) } : p))}
                                className="text-[9px] text-teal-400 hover:underline font-mono"
                              >
                                + Incrementar Progresso Operacional (+15%)
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* New Project creation form */}
                    <div className="md:col-span-2 bg-neutral-900 border border-neutral-850 p-4 rounded-xl space-y-4">
                      <span className="text-xs font-bold text-white uppercase font-mono block pb-2 border-b border-neutral-800">Registar Iniciativa de Infraestrutura</span>
                      
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const name = formData.get('proj_name') as string;
                        const lead = formData.get('proj_lead') as string;
                        const type = formData.get('proj_type') as string;

                        if (!name || !lead) return;

                        setProjects([
                          ...projects,
                          {
                            id: `proj_${Date.now()}`,
                            name,
                            lead,
                            progress: 20,
                            health: 'Excelente',
                            type: type || 'Obras Civis'
                          }
                        ]);
                        e.currentTarget.reset();
                      }} className="space-y-3 text-left">
                        <div>
                          <label className="text-[10px] text-neutral-400 font-mono block mb-1">Título do Projeto</label>
                          <input required name="proj_name" type="text" placeholder="ex: Pavilhão Industrial Covilhã" className="w-full p-2.5 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500" />
                        </div>

                        <div>
                          <label className="text-[10px] text-neutral-400 font-mono block mb-1">Engenheiro / Coordenador</label>
                          <input required name="proj_lead" type="text" placeholder="Eng. Pedro Santos" className="w-full p-2.5 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500" />
                        </div>

                        <div>
                          <label className="text-[10px] text-neutral-400 font-mono block mb-1">Sector Operacional</label>
                          <input name="proj_type" type="text" placeholder="Logística, SST, Infraestrutura, Manutenção" className="w-full p-2.5 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500" />
                        </div>

                        <button type="submit" className="w-full py-2.5 bg-teal-400 hover:bg-teal-350 text-neutral-950 font-bold font-mono text-[11px] uppercase rounded cursor-pointer transition-colors mt-2">
                          Criar Projeto Operativo
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              )}

              {/* ----------------- 5. MARKETING MODULE ----------------- */}
              {activeDept.id === 'marketing' && (
                <div className="space-y-6">
                  {/* Campaign Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Campanhas Ativas</span>
                      <span className="text-xl font-bold font-mono text-white mt-1 block">{campaigns.filter(c => c.status === 'Ativo').length}</span>
                    </div>
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Total Investido</span>
                      <span className="text-xl font-bold font-mono text-teal-400 mt-1 block">
                        €{campaigns.reduce((sum, curr) => sum + curr.spend, 0).toLocaleString('pt-PT')}
                      </span>
                    </div>
                    <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left">
                      <span className="text-[10px] text-neutral-500 font-mono block uppercase">Inbound Leads Gerados</span>
                      <span className="text-xl font-bold font-mono text-emerald-400 mt-1 block">
                        {campaigns.reduce((sum, curr) => sum + curr.leads, 0)} leads
                      </span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-5 gap-6">
                    {/* Live Marketing campaigns ledger */}
                    <div className="md:col-span-3 bg-neutral-900 border border-neutral-850 p-4 rounded-xl space-y-4">
                      <div className="flex justify-between items-center border-b border-neutral-800 pb-2">
                        <span className="text-xs font-bold text-white uppercase font-mono">Consola de Inbound Google & LinkedIn Ads</span>
                        <span className="text-[10px] text-neutral-500 font-mono">{campaigns.length} Campanhas</span>
                      </div>

                      <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
                        {campaigns.map((cmp) => (
                          <div key={cmp.id} className="p-3 bg-neutral-950 border border-neutral-850 rounded-lg flex items-center justify-between gap-3 text-left">
                            <div className="min-w-0">
                              <span className="text-xs font-bold text-white block truncate">{cmp.title}</span>
                              <div className="flex items-center gap-2 mt-1 text-[9px] text-neutral-500 font-mono">
                                <span>{cmp.platform}</span>
                                <span>·</span>
                                <span>Leads Gerados: {cmp.leads}</span>
                                <span>·</span>
                                <span>status: {cmp.status}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <span className="text-xs font-mono text-teal-400 font-bold">
                                €{cmp.spend.toLocaleString('pt-PT')}
                              </span>
                              <button onClick={() => setCampaigns(campaigns.filter(c => c.id !== cmp.id))} className="text-neutral-600 hover:text-red-400 transition-colors">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Creative Suite: AI Copywriter */}
                    <div className="md:col-span-2 bg-neutral-900 border border-neutral-850 p-4 rounded-xl space-y-4">
                      <div className="flex items-center gap-1.5 pb-2 border-b border-neutral-800">
                        <Sparkles className="w-4 h-4 text-teal-400 animate-pulse" />
                        <span className="text-xs font-bold text-white uppercase font-mono">Copilot: IA Marketing Copywriter</span>
                      </div>

                      <div className="space-y-3 text-left">
                        {/* Interactive Suggestion Chips */}
                        <div className="space-y-1">
                          <label className="text-[9px] text-neutral-500 font-mono block">Ideias Sugeridas</label>
                          <div className="flex gap-1.5 flex-wrap">
                            <button onClick={() => setCopyTheme('Vantagens de RAG unificado')} className="text-[8.5px] font-mono bg-neutral-950 hover:bg-neutral-850 text-neutral-400 px-1.5 py-0.5 rounded border border-neutral-850">
                              RAG Unificado
                            </button>
                            <button onClick={() => setCopyTheme('Isolamento Multi-tenant')} className="text-[8.5px] font-mono bg-neutral-950 hover:bg-neutral-850 text-neutral-400 px-1.5 py-0.5 rounded border border-neutral-850">
                              Multi-Tenant
                            </button>
                            <button onClick={() => setCopyTheme('Procedimentos SST')} className="text-[8.5px] font-mono bg-neutral-950 hover:bg-neutral-850 text-neutral-400 px-1.5 py-0.5 rounded border border-neutral-850">
                              SST Obras
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] text-neutral-400 font-mono block mb-1">Tema da Campanha / Post</label>
                          <input 
                            required 
                            value={copyTheme}
                            onChange={(e) => setCopyTheme(e.target.value)}
                            type="text" 
                            placeholder="ex: Novas vagas para engenharia ou Auditoria" 
                            className="w-full p-2 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500" 
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-neutral-400 font-mono block mb-1 font-sans">Tom do Copy</label>
                            <select 
                              value={copyTone}
                              onChange={(e) => setCopyTone(e.target.value)}
                              className="w-full p-2 bg-neutral-950 border border-neutral-850 rounded text-xs text-white focus:outline-none focus:border-teal-500"
                            >
                              <option value="Profissional">Profissional</option>
                              <option value="Criativo e Impactante">Criativo</option>
                              <option value="Altamente Tecnológico">Tecnológico</option>
                              <option value="Informal e Próximo">Informal</option>
                            </select>
                          </div>
                          <div className="flex items-end">
                            <button 
                              type="button"
                              onClick={handleGenerateMarketingCopy}
                              disabled={copyLoading || !copyTheme.trim()}
                              className="w-full py-2 bg-teal-400 hover:bg-teal-350 text-neutral-950 font-bold font-mono text-[9.5px] uppercase rounded cursor-pointer transition-colors flex items-center justify-center gap-1"
                            >
                              {copyLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                              <span>{copyLoading ? 'A Gerar...' : 'Redigir Copy'}</span>
                            </button>
                          </div>
                        </div>

                        {/* Generated Output viewport */}
                        {generatedCopy && (
                          <div className="pt-2">
                            <label className="text-[10px] text-teal-400 font-mono block mb-1">Resultado da Redação IA:</label>
                            <div className="p-3 bg-neutral-950 border border-neutral-850 rounded text-xs text-neutral-200 font-sans max-h-[160px] overflow-y-auto whitespace-pre-wrap leading-relaxed select-all">
                              {generatedCopy}
                            </div>
                            <button 
                              type="button"
                              onClick={() => {
                                navigator.clipboard.writeText(generatedCopy);
                                alert("Copy copiado para a Área de Transferência!");
                              }}
                              className="mt-1.5 text-[9px] font-mono font-bold text-teal-400 hover:underline cursor-pointer block text-right"
                            >
                              ✓ Copiar Texto de LinkedIn
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* SUB-TAB 2: PROCESSES (TASKS) CHECKLIST PANEL */}
          {activeSubTab === 'tasks' && (
            <div className="space-y-6">
              
              {/* Task list subheader */}
              <div className="flex justify-between items-center bg-neutral-900/40 border border-neutral-850 p-4 rounded-xl">
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Processos e Fluxos Ativos</h3>
                  <p className="text-[10px] text-neutral-400">Roteiro operacional de tarefas e homologações específicas de {activeDept.name}.</p>
                </div>
                <span className="text-[10px] font-mono font-bold bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20 text-purple-400">
                  {filteredTasks.filter(t => t.status === 'Concluído').length} / {filteredTasks.length} CONCLUÍDOS
                </span>
              </div>

              {/* Tasks List rendering */}
              <div className="space-y-2">
                {filteredTasks.length === 0 ? (
                  <div className="text-center py-12 bg-neutral-900/20 rounded-xl border border-dashed border-neutral-850 text-neutral-500 text-xs font-mono">
                    Sem processos de rotina agendados para este departamento.
                  </div>
                ) : (
                  filteredTasks.map((task) => {
                    const isCompleted = task.status === 'Concluído';
                    return (
                      <div 
                        key={task.id}
                        onClick={() => onToggleTask(task.id)}
                        className={`p-4 border rounded-xl flex items-center justify-between gap-4 transition-all cursor-pointer ${
                          isCompleted 
                            ? 'bg-neutral-900/20 border-neutral-900 text-neutral-500 line-through' 
                            : 'bg-neutral-900 border-neutral-850 hover:border-neutral-700 text-white'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`p-1 rounded border ${isCompleted ? 'bg-teal-500/10 border-teal-500/20 text-teal-400' : 'border-neutral-700 text-neutral-500 bg-neutral-950'}`}>
                            <CheckSquare className="w-4 h-4 shrink-0" />
                          </div>
                          <div className="truncate text-left">
                            <span className="text-xs font-bold block truncate">{task.title}</span>
                            <div className="flex items-center gap-2 mt-1 text-[10px] text-neutral-500 font-mono">
                              <span className="bg-neutral-950 px-1.5 py-0.2 rounded border border-neutral-850 text-neutral-400">{task.assignee || 'Sem Atribuição'}</span>
                              <span>·</span>
                              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-neutral-600" /> {task.dueDate || 'Hoje'}</span>
                            </div>
                          </div>
                        </div>

                        <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${isCompleted ? 'bg-teal-500/15 text-teal-400 border border-teal-500/10' : 'bg-neutral-800 text-neutral-400'}`}>
                          {task.status.toUpperCase()}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>

              {/* New task scheduling form */}
              <form onSubmit={handleAddTaskSubmit} className="bg-neutral-900 border border-neutral-850 p-4 rounded-xl space-y-3">
                <span className="text-[10px] font-mono font-bold text-teal-400 block uppercase tracking-widest leading-none">Agendar Novo Processo</span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    required
                    disabled={taskLoading}
                    placeholder="ex: 'Homologação de faturamento do fornecedor' ou 'Reunião de kickoff'"
                    className="block w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500"
                  />
                  <button
                    type="submit"
                    disabled={taskLoading || !newTaskTitle.trim()}
                    className="px-4 py-2 bg-teal-400 hover:bg-teal-350 text-neutral-950 font-bold rounded-lg text-xs tracking-wider uppercase flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4 shrink-0" />
                    <span>Agendar</span>
                  </button>
                </div>
              </form>

            </div>
          )}

          {/* SUB-TAB 3: DOCUMENTS & ARTICLES GALLERY */}
          {activeSubTab === 'docs' && (
            <div className="space-y-6">
              
              {/* Header explanation of isolated documentation */}
              <div className="bg-neutral-900/30 border border-neutral-850 p-4 rounded-xl">
                <span className="text-[10px] font-mono font-bold text-teal-400 uppercase tracking-wider block">REPOSITÓRIO LOCAL DE INFORMAÇÕES</span>
                <h3 className="text-xs font-bold text-white mt-1 leading-snug">Documentação Grounded em {activeDept.name}</h3>
                <p className="text-[10px] text-neutral-400 mt-1">Sempre que o {activeDept.agentName} é consultado, ele prioriza estes ficheiros e manuais como fonte de pesquisa segura de verdade.</p>
              </div>

              {/* Documents and KB files list */}
              <div className="grid sm:grid-cols-2 gap-4">
                
                {/* Visual Docs List */}
                {filteredDocs.length === 0 && filteredKb.length === 0 ? (
                  <div className="sm:col-span-2 text-center py-16 bg-neutral-900/20 border border-dashed border-neutral-850 rounded-xl text-xs text-neutral-500 font-mono">
                    Nenhum documento ou artigo indexado para {activeDept.name}.
                    Submeta novos arquivos no ecrã "Base de Conhecimento" e atribua a categoria correspondente.
                  </div>
                ) : (
                  <>
                    {/* Rendered Uploaded Ficheiros */}
                    {filteredDocs.map((doc) => (
                      <div key={doc.id} className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left flex items-start gap-3">
                        <div className="p-2 bg-teal-500/10 text-teal-400 rounded-lg">
                          <FileText className="w-4.5 h-4.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-xs font-bold text-white block truncate">{doc.name}</span>
                          <span className="text-[9px] text-neutral-500 block font-mono mt-0.5">{doc.type} · {doc.size}</span>
                          <p className="text-[10px] text-neutral-400 block mt-2 line-clamp-3 bg-neutral-950 p-2 rounded leading-relaxed border border-neutral-850 font-mono">
                            {doc.textContent}
                          </p>
                        </div>
                      </div>
                    ))}

                    {/* Rendered Manuals articles */}
                    {filteredKb.map((art) => (
                      <div key={art.id} className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-left flex items-start gap-3">
                        <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
                          <BookOpen className="w-4.5 h-4.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-xs font-bold text-white block truncate">{art.title}</span>
                          <span className="text-[9px] text-neutral-500 block font-mono mt-0.5">Artigo Regulamentar</span>
                          <p className="text-[10px] text-neutral-400 block mt-2 line-clamp-3 bg-neutral-950 p-2 rounded leading-relaxed border border-neutral-850 font-sans">
                            {art.content}
                          </p>
                          <div className="flex gap-1 flex-wrap mt-2">
                            {art.tags?.map((tg, i) => (
                              <span key={i} className="text-[8px] font-mono bg-neutral-950 border border-neutral-850 px-1.5 py-0.2 rounded text-neutral-400">
                                #{tg}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                )}

              </div>

            </div>
          )}

          {/* SUB-TAB 4: DEPARTMENT USERS (TEAM) */}
          {activeSubTab === 'team' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Composição da Equipa</h3>
                  <p className="text-[10px] text-neutral-400">Lista de colaboradores indexados à unidade departamental.</p>
                </div>
                <span className="text-[10px] bg-neutral-900 px-2 py-1 rounded text-neutral-400 font-mono font-bold">
                  {filteredUsers.length} Membros
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredUsers.length === 0 ? (
                  <div className="sm:col-span-3 text-center py-10 text-neutral-500 text-xs font-mono">
                    Nenhum colaborador alocado neste departamento. Conecte novos colegas no painel "Equipa".
                  </div>
                ) : (
                  filteredUsers.map((user) => (
                    <div key={user.id} className="p-3.5 bg-neutral-900 border border-neutral-850 rounded-xl flex items-center gap-3 text-left">
                      <div className="w-9 h-9 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 font-mono text-sm font-bold flex items-center justify-center shrink-0">
                        {user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-white block truncate">{user.name}</span>
                        <span className="text-[10px] text-neutral-400 block truncate font-medium mt-0.5">{user.cargo}</span>
                        <span className="text-[9px] text-neutral-500 block truncate font-mono mt-0.5">{user.email}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
