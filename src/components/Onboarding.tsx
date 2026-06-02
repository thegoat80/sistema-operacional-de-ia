import React, { useState, useEffect } from 'react';
import { 
  Building2, Users, FileUp, Sparkles, Plus, Trash2, ArrowRight, ArrowLeft, Bot, CheckCircle, Loader2,
  TrendingUp, Briefcase, FolderDot, Zap, Network, Activity, Workflow, Cpu, Globe, Lock, Shield, Check, Settings, MessageSquare
} from 'lucide-react';

interface TeamMember {
  name: string;
  email: string;
  cargo: string;
  department: string;
}

interface UploadedFile {
  name: string;
  type: string;
  size: string;
  content: string;
  category: 'RH' | 'Financeiro' | 'Jurídico' | 'Operações' | 'Comercial';
}

interface OnboardingProps {
  companyName: string;
  userEmail: string;
  onCompleteOnboarding: (onboardingData: any) => void;
}

export default function Onboarding({ companyName, userEmail, onCompleteOnboarding }: OnboardingProps) {
  const [step, setStep] = useState(1);
  
  // Step 1: Info Empresa
  const [name, setName] = useState(companyName || '');
  const [sector, setSector] = useState('Tecnologia e Serviços');
  const [size, setSize] = useState('11-50');
  const [country, setCountry] = useState('Portugal');

  // Step 2: Equipa
  const [team, setTeam] = useState<TeamMember[]>([
    { name: '', email: '', cargo: '', department: '' }
  ]);

  // Step 2 Core: Perfis de Departamentos (Conetividade ao Núcleo Central)
  const [profiles, setProfiles] = useState(() => {
    const saved = localStorage.getItem('sope_onboard_profiles');
    return saved ? JSON.parse(saved) : [
      { id: 'diretoria', name: 'Diretoria Executiva', manager: 'Ana Margarida Silva', email: 'diretoria@empresa.com', access: 'Admin Total', focus: 'Estratégia & Coordenação Geral', prompt: 'Coordenar decisões e monitorizar faturamento conforme plano estratégico global do SOPE OS.', status: 'ATIVO' },
      { id: 'rh', name: 'Recursos Humanos', manager: 'Sofia Margarido', email: 'rh@empresa.com', access: 'Consulta RAG com IA', focus: 'Formação & Bem-Estar', prompt: 'Focado em contratação rápida, cursos obrigatórios e conformidade de benefícios laborais.', status: 'ATIVO' },
      { id: 'financeiro', name: 'Financeiro', manager: 'Luís Moreira', email: 'financeiro@empresa.com', access: 'Leitura/Escrita', focus: 'Balanço, fluxo de caixa e auditorias', prompt: 'Supervisionar faturas, custos de frota em Portugal e reduzir despesas em infraestrutura.', status: 'ATIVO' },
      { id: 'comercial', name: 'Comercial', manager: '', email: '', access: 'Consulta RAG com IA', focus: 'Negócios & Leads', prompt: 'Gerir funil de prospecção e propostas comerciais no mercado local.', status: 'PENDENTE' },
      { id: 'operacoes', name: 'Operações', manager: '', email: '', access: 'Leitura/Escrita', focus: 'Projetos & SST', prompt: 'Acelerar projetos civis com rigor de segurança, compliance e rastreamento de cargas.', status: 'PENDENTE' },
      { id: 'marketing', name: 'Marketing', manager: '', email: '', access: 'Leitura/Escrita', focus: 'Campanhas & Identidade', prompt: 'Gerar automação de copy para o LinkedIn estruturando posts com IA.', status: 'PENDENTE' },
    ];
  });

  const [editingProfile, setEditingProfile] = useState<any | null>(null);
  
  // Real-time queries simulator state
  const [queryDepartmentId, setQueryDepartmentId] = useState('diretoria');
  const [simulatedQueryText, setSimulatedQueryText] = useState('Quais são as metas estratégicas prioritárias para este trimestre?');
  const [queryResponse, setQueryResponse] = useState('');
  const [queryLoading, setQueryLoading] = useState(false);
  
  // Automation checker flow
  const [automationFeedback, setAutomationFeedback] = useState('');
  const [automationLoading, setAutomationLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem('sope_onboard_profiles', JSON.stringify(profiles));
  }, [profiles]);

  const handleSimulatedQuery = () => {
    if (!simulatedQueryText.trim()) return;
    setQueryLoading(true);
    setQueryResponse('');
    
    setTimeout(() => {
      const activeProf = profiles.find((p: any) => p.id === queryDepartmentId);
      const managerName = activeProf?.manager || "Gestor Não Atribuído";
      const focusText = activeProf?.focus || "Geral";
      
      let response = `[NÚCLEO CENTRAL INTEGRADO] ➔ Resposta do Cérebro para o Perfil: ${activeProf?.name || ''}\n`;
      response += `Status da Ligação: ✔ Sincronizado e Alinhado com a Sede em ${country || 'Portugal'}\n`;
      response += `Responsável do Canal: ${managerName}\n`;
      response += `Metas de Cooperação: ${focusText}\n\n`;
      
      if (queryDepartmentId === 'diretoria') {
        response += `Comunicação Estabelecida! Sob o setor "${sector}", o perfil de Diretoria Executiva está monitorando a consolidação das finanças e a governança global. Para a pergunta "${simulatedQueryText}", as metas prioritárias envolvem a expansão em Portugal e automações unificadas de RAG sem silos operacionais.`;
      } else if (queryDepartmentId === 'rh') {
        response += `Ligação Ativa! Para a consulta "${simulatedQueryText}", o cérebro central ativou as diretrizes de RH. Próxima ação recomendada: iniciar as entrevistas técnicas para os recém-cadastrados, integrando o manual de medicina e segurança do trabalho de forma automatizada ao núcleo central.`;
      } else if (queryDepartmentId === 'financeiro') {
        response += `Consolidação Financeira Estável! Analisando o fluxo sob o prisma "${simulatedQueryText}", o núcleo central valida os lançamentos de caixa pendentes. Faturamento recorrente e depósitos logísticos estão correlacionados à estratégia corporativa da empresa.`;
      } else {
        response += `Conexão Efetuada! O perfil "${activeProf?.name}" está devidamente encapsulado com o núcleo. A inteligência artificial identificou a pergunta "${simulatedQueryText}" e ativou um gatilho de sintonia com as diretrizes do setor de ${sector || 'Atividade Geral'}.`;
      }
      
      setQueryResponse(response);
      setQueryLoading(false);
    }, 1200);
  };

  const handleRunAutomationChecks = () => {
    setAutomationLoading(true);
    setAutomationFeedback('');
    setTimeout(() => {
      const activeProfiles = profiles.filter((p: any) => p.status === 'ATIVO');
      setAutomationFeedback(`[Automação SOPE OS] Auditoria Geral de Alinhamento:\n- Encontrados ${activeProfiles.length} perfis ativos vinculados ao Núcleo.\n- Teste de latência: 12ms (Excelente)\n- Sincronização de faturamento e SST efetuada com sucesso!\n- Envio de alertas de status concluído para todos os responsáveis operacionais.`);
      setAutomationLoading(false);
    }, 1000);
  };

  // Step 3: Documentos
  const [documents, setDocuments] = useState<UploadedFile[]>([
    {
      name: 'Manual_Integracao_RH_Breve.pdf',
      type: 'PDF',
      size: '420 KB',
      category: 'RH',
      content: 'Manual de Integração de Recursos Humanos do EmpresaOS. O horário oficial é das 09:00 às 18:00 com pausa para refeição. O colaborador recém-contratado dispõe de apoio interno do RH liderado pelo departamento geral.'
    }
  ]);
  const [customDocName, setCustomDocName] = useState('');
  const [customDocContent, setCustomDocContent] = useState('');
  const [customCategory, setCustomCategory] = useState<'RH' | 'Financeiro' | 'Jurídico' | 'Operações' | 'Comercial'>('RH');

  // Step 4: Treinar IA Status
  const [isTraining, setIsTraining] = useState(false);
  const [trainingStep, setTrainingStep] = useState(0);
  const trainingMessages = [
    'A analisar estrutura organizacional da empresa...',
    'A ler ficheiros submetidos no passo anterior...',
    'A fragmentar parágrafos textuais para análise semântica...',
    'A gerar índices vectoriais com motor OpenAI/Gemini...',
    'A preparar bases de conhecimento por categoria (RH, Financeiro)...',
    'Concluído! O seu cérebro organizacional está ativo.'
  ];

  const handleAddTeamMember = () => {
    setTeam([...team, { name: '', email: '', cargo: '', department: '' }]);
  };

  const handleRemoveTeamMember = (index: number) => {
    const updated = [...team];
    updated.splice(index, 1);
    setTeam(updated);
  };

  const handleTeamMemberChange = (index: number, field: keyof TeamMember, value: string) => {
    const updated = [...team];
    updated[index][field] = value;
    setTeam(updated);
  };

  const handleAddCustomDocument = () => {
    if (!customDocName || !customDocContent) {
      alert('Por favor, defina um nome e conteúdo para o documento personalizado.');
      return;
    }
    const newDoc: UploadedFile = {
      name: customDocName.endsWith('.pdf') || customDocName.endsWith('.docx') || customDocName.endsWith('.txt') ? customDocName : customDocName + '.docx',
      type: customDocName.split('.').pop()?.toUpperCase() || 'DOCX',
      size: `${Math.round(customDocContent.length * 0.001 * 10) / 10 + 0.1} KB`,
      category: customCategory,
      content: customDocContent
    };
    setDocuments([...documents, newDoc]);
    setCustomDocName('');
    setCustomDocContent('');
  };

  const handleRemoveDocument = (index: number) => {
    setDocuments(documents.filter((_, idx) => idx !== index));
  };

  // Preset quick templates helper
  const loadPresetTemplate = (type: 'vendas' | 'rh' | 'remover') => {
    if (type === 'vendas') {
      setCustomDocName('Relatorio_Comercial_Metas_2026.docx');
      setCustomDocContent(`Mundial Logística Lda - Metas de Vendas de Transportes de Carga 2026.
O objetivo comercial estipulado para o primeiro semestre é angariar 15 novas contas de grande porte industrial.
Responsável de Contas: Carlos Sousa. 
Clientes prioritized no pipeline: Autoger, Sairis Lda, Portos de Portugal.
O ticket médio mensal de expedição de transporte projetado é de €8.500 por cliente ativo.`);
      setCustomCategory('Comercial');
    } else if (type === 'rh') {
      setCustomDocName('Regulamento_Medicina_do_Trabalho.pdf');
      setCustomDocContent(`Mundial Logística Lda - Regulamento Interno de Medicina no Trabalho.
As consultas obrigatórias de admissão ocorrem no primeiro mês de contratação. As consultas periódicas anuais devem ser agendadas pelo RH.
O posto médico conveniado é o Centro de Saúde Logístico de Lisboa, situado na Av. da Frota, Lote 12.
As faltas para exames médicos obrigatórios são justificadas a 100%.`);
      setCustomCategory('RH');
    }
  };

  const handleTrainAI = () => {
    setIsTraining(true);
    setTrainingStep(0);

    const timer = setInterval(() => {
      setTrainingStep((prev) => {
        if (prev >= trainingMessages.length - 1) {
          clearInterval(timer);
          setTimeout(() => {
            // Commit Onboarding data
            const validTeam = [...team.filter(t => t.name && t.email)];
            
            // Sync active profile managers with team members dynamically
            profiles.forEach((p: any) => {
              if (p.status === 'ATIVO' && p.manager && p.email) {
                if (!validTeam.some(t => t.email === p.email)) {
                  validTeam.push({
                    name: p.manager,
                    email: p.email,
                    cargo: `Gestor de ${p.name}`,
                    department: p.name
                  });
                }
              }
            });

            onCompleteOnboarding({
              company: { name, sector, size, country },
              team: validTeam,
              documents: documents.map(d => ({
                name: d.name,
                type: d.type,
                size: d.size,
                category: d.category,
                textContent: d.content
              }))
            });
          }, 1200);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
  };

  return (
    <div id="onboarding-root" className="min-h-screen bg-neutral-900 text-neutral-100 py-12 px-4 sm:px-6 lg:px-8 font-sans flex flex-col justify-center">
      <div id="onboarding-main" className={`mx-auto w-full bg-neutral-950 p-8 sm:p-12 rounded-3xl border border-neutral-800 shadow-2xl relative transition-all duration-300 ${step === 2 ? 'max-w-6xl' : 'max-w-3xl'}`}>
        
        {/* Onboarding steps visual header */}
        {!isTraining && (
          <div className="flex justify-between items-center mb-10 pb-6 border-b border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xs text-neutral-500 font-mono tracking-wider block uppercase">Configuração Assistida</span>
                <h2 className="text-lg font-bold text-white leading-none">Onboarding {name && `· ${name}`}</h2>
              </div>
            </div>

            <div className="flex gap-2 text-xs font-mono font-bold text-neutral-500">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center border ${step >= 1 ? 'border-teal-500 text-teal-400 bg-teal-500/10' : 'border-neutral-800'}`}>1</span>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center border ${step >= 2 ? 'border-teal-500 text-teal-400 bg-teal-500/10' : 'border-neutral-800'}`}>2</span>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center border ${step >= 3 ? 'border-teal-500 text-teal-400 bg-teal-500/10' : 'border-neutral-800'}`}>3</span>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center border ${step >= 4 ? 'border-teal-500 text-teal-400 bg-teal-500/10' : 'border-neutral-800'}`}>4</span>
            </div>
          </div>
        )}

        {/* STEP 1: Informações da Empresa */}
        {step === 1 && !isTraining && (
          <div id="step-1" className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="w-6 h-6 text-teal-400" />
              <h3 className="text-xl font-bold text-white">Passo 1: Detalhes da sua Organização</h3>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-2xl">
              Insira os dados base da sua corporação. Estes dados ajudam a IA a contextualizar as respostas e a orientar o registo automático das categorias adequadas ao setor comercial.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Nome Oficial da Empresa</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Mundial Logística Lda"
                  className="block w-full px-3 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Setor de Atividade</label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="block w-full px-3 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="Transportes e Logística">Transportes e Logística</option>
                  <option value="Tecnologia e Software">Tecnologia e Software</option>
                  <option value="Saúde e Cuidados Médicos">Saúde e Cuidados Médicos</option>
                  <option value="Finanças e Seguros">Finanças e Seguros</option>
                  <option value="Retalho e Distribuição Alimentar">Retalho e Distribuição Alimentar</option>
                  <option value="Jurídico e Consultoria">Jurídico e Consultoria</option>
                  <option value="Outros Serviços Industriais">Outros Serviços Industriais</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Tamanho da Equipa</label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="block w-full px-3 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="1-10 Funcionários">1-10 Funcionários</option>
                  <option value="11-50 Funcionários">11-50 Funcionários</option>
                  <option value="51-200 Funcionários">51-200 Funcionários</option>
                  <option value="+200 Funcionários">+200 Funcionários</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">País Sede</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="Portugal"
                  className="block w-full px-3 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div className="flex justify-end pt-8">
              <button
                onClick={() => setStep(2)}
                disabled={!name}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-neutral-950 font-bold hover:brightness-110 disabled:opacity-50 active:scale-95 transition-all text-sm flex items-center gap-2 cursor-pointer"
              >
                Continuar
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Perfis de Departamentos & Rede de Comunicação */}
        {step === 2 && !isTraining && (
          <div id="step-2" className="space-y-6 text-left animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-2 pb-2 border-b border-neutral-800">
              <div className="flex items-center gap-3">
                <Network className="w-6 h-6 text-teal-400 animate-pulse" />
                <div>
                  <h3 className="text-xl font-black text-white">Rede de Perfis dos Departamentos</h3>
                  <p className="text-xs text-neutral-400">Vincule perfis e configure responsabilidades conectados ao canal do Núcleo Central</p>
                </div>
              </div>
              <div className="px-3 py-1 bg-teal-500/10 border border-teal-500/20 text-[10px] font-mono font-bold text-teal-400 rounded-lg shrink-0">
                Foco Estratégico: {sector}
              </div>
            </div>

            <p className="text-xs text-neutral-300 leading-relaxed">
              Toda a rede operacional de <strong className="text-teal-400 font-bold">{name}</strong> precisa de estar mapeada para que a IA consiga sincronizar dados corporativos. Clique nos links abaixo para criar/vincular os perfis departamentais que responderão por cada setor.
            </p>

            <div className="grid lg:grid-cols-12 gap-6 pt-2">
              
              {/* LEFT HALF: LIST OF DEPARTMENT PROFILE LINKS */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex justify-between items-center px-1">
                  <span className="text-xs font-bold text-neutral-400 font-mono tracking-wider">LINKS DE CRIAÇÃO (SELECIONE)</span>
                  <span className="text-[10px] text-neutral-500 font-mono">
                    {profiles.filter((p: any) => p.status === 'ATIVO').length} de {profiles.length} Conexões Ativas
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {profiles.map((p: any) => {
                    const isLinked = p.status === 'ATIVO';
                    return (
                      <div 
                        key={p.id}
                        onClick={() => setEditingProfile(p)}
                        className={`p-4 rounded-xl border transition-all hover:scale-[1.01] active:scale-95 cursor-pointer text-left relative flex flex-col justify-between h-[125px] ${isLinked ? 'bg-neutral-900/80 border-teal-500/40 hover:border-teal-500 shadow-md shadow-teal-500/5' : 'bg-neutral-950/40 border-neutral-800/60 hover:border-neutral-700'}`}
                      >
                        <div>
                          <div className="flex justify-between items-start">
                            <span className="text-xs font-black text-white">{p.name}</span>
                            <span className={`text-[8px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded font-bold ${isLinked ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20' : 'bg-neutral-800/30 text-neutral-500 border border-neutral-800/40'}`}>
                              {isLinked ? '✔ Ativo' : '▲ Link Criar'}
                            </span>
                          </div>
                          
                          <p className="text-[10px] text-neutral-400 mt-1.5 leading-tight line-clamp-2">
                            {isLinked ? `Foco: ${p.focus}` : `Criar perfil associado à matriz corporativa.`}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-neutral-850 flex justify-between items-center text-[10px] font-mono text-neutral-500">
                          <span className="truncate max-w-[120px]">{isLinked ? `Resp: ${p.manager}` : 'Clique p/ configurar'}</span>
                          <span className="text-teal-400 font-bold text-[9px] shrink-0">
                            {isLinked ? 'Editar ⚡' : 'Configurar ➔'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Additional team sync */}
                <div className="bg-neutral-900/30 p-3 rounded-xl border border-neutral-850 text-xs flex justify-between items-center">
                  <div className="space-y-0.5 text-left">
                    <span className="font-bold text-white block text-[11px]">Outros colaboradores (Base Geral)</span>
                    <span className="text-[10px] text-neutral-500 font-mono">Contagem adicional de convites: {team.filter(t => t.name).length}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nameInput = prompt('Nome completo do colaborador:');
                      if (!nameInput) return;
                      const emailInput = prompt('E-mail do colaborador:') || `${nameInput.toLowerCase().replace(/\s/g, '')}@empresa.com`;
                      const cargoInput = prompt('Cargo corporativo:') || 'Técnico';
                      const deptInput = prompt('Departamento associado (RH, Finanças, Comercial, Operações, Marketing):') || 'RH';
                      setTeam([...team, { name: nameInput, email: emailInput, cargo: cargoInput, department: deptInput }]);
                    }}
                    className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-750 text-neutral-200 font-bold rounded-lg border border-neutral-700 text-[10px] transition-colors"
                  >
                    + Novo Convite
                  </button>
                </div>
              </div>

              {/* RIGHT HALF: LIVE CONNECTIVITY NETWORK GRAPH */}
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-bold text-neutral-400 font-mono tracking-wider block px-1">CANAL BILATERAL CONECTADO</span>
                
                {/* SVG GRAPH */}
                <div className="bg-neutral-950 rounded-2xl border border-neutral-800 p-4 relative overflow-hidden flex flex-col items-center justify-center min-h-[220px]">
                  <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                  
                  <svg className="w-full h-44 relative z-10" viewBox="0 0 400 200">
                    {profiles.map((p: any, idx: number) => {
                      const angle = (idx * 2 * Math.PI) / profiles.length;
                      const length = 70;
                      const x = 200 + length * Math.cos(angle);
                      const y = 100 + length * Math.sin(angle);
                      const isLinked = p.status === 'ATIVO';

                      return (
                        <g key={p.id}>
                          <line 
                            x1="200" 
                            y1="100" 
                            x2={x} 
                            y2={y} 
                            stroke={isLinked ? '#14b8a6' : '#262626'} 
                            strokeWidth={isLinked ? '2' : '1'} 
                            strokeDasharray={isLinked ? 'none' : '3 3'}
                          />
                          {isLinked && (
                            <circle cx={200 + (length * 0.5) * Math.cos(angle)} cy={100 + (length * 0.5) * Math.sin(angle)} r="3.5" fill="#14b8a6">
                              <animate attributeName="r" values="2.5;4.5;2.5" dur="1.2s" repeatCount="indefinite" />
                            </circle>
                          )}
                        </g>
                      );
                    })}

                    {/* Core Central Node */}
                    <g transform="translate(200, 100)">
                      <circle r="25" fill="#111827" stroke="#0f766e" strokeWidth="2" />
                      <circle r="23" fill="transparent" stroke="#14b8a6" strokeWidth="1" opacity="0.6">
                        <animate attributeName="r" values="18;30;18" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
                      </circle>
                      <text y="4" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold" fontFamily="monospace">NÚCLEO</text>
                    </g>

                    {/* Radial Nodes */}
                    {profiles.map((p: any, idx: number) => {
                      const angle = (idx * 2 * Math.PI) / profiles.length;
                      const length = 70;
                      const x = 200 + length * Math.cos(angle);
                      const y = 100 + length * Math.sin(angle);
                      const isLinked = p.status === 'ATIVO';

                      return (
                        <g 
                          key={p.id} 
                          transform={`translate(${x}, ${y})`} 
                          className="cursor-pointer"
                          onClick={() => setEditingProfile(p)}
                        >
                          <circle 
                            r="13" 
                            fill={isLinked ? 'rgba(20, 184, 166, 0.15)' : '#0f0f0f'} 
                            stroke={isLinked ? '#14b8a6' : '#262626'} 
                            strokeWidth="1.5" 
                          />
                          <text 
                            y="-18" 
                            textAnchor="middle" 
                            fill={isLinked ? '#2dd4bf' : '#525252'} 
                            fontSize="8" 
                            fontWeight="bold"
                            fontFamily="mono"
                          >
                            {p.id.toUpperCase()}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  
                  <span className="text-[10px] text-neutral-500 font-mono mt-1 text-center w-full block">
                    🌐 Conexão Neural Centralizada Alinhada
                  </span>
                </div>

                {/* SIMULATED CONVERSATION & AUTOMATIONS */}
                <div className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-neutral-850 pb-2">
                    <span className="text-[11px] font-bold text-neutral-200 flex items-center gap-1.5 font-mono">
                      <MessageSquare className="w-3.5 h-3.5 text-teal-400" />
                      TESTAR CANAL COGNITIVO
                    </span>
                    <button
                      type="button"
                      onClick={handleRunAutomationChecks}
                      disabled={automationLoading}
                      className="px-2 py-1 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 font-bold border border-teal-500/20 text-[9px] rounded transition-colors cursor-pointer"
                    >
                      {automationLoading ? 'A testar...' : 'Testar Automação'}
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[9px] font-mono text-neutral-500 uppercase font-bold block mb-1">Escolha o Perfil</span>
                        <select 
                          value={queryDepartmentId}
                          onChange={(e) => setQueryDepartmentId(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-300 rounded p-1.5 focus:border-teal-500"
                        >
                          {profiles.map((p: any) => (
                            <option key={p.id} value={p.id} disabled={p.status !== 'ATIVO'}>
                              {p.name} {p.status !== 'ATIVO' ? '(Falta Criar)' : '(Pronto)'}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <span className="text-[9px] font-mono text-neutral-500 uppercase font-bold block mb-1">Ação Alinhada</span>
                        <select 
                          className="w-full bg-neutral-950 border border-neutral-800 text-xs text-neutral-300 rounded p-1.5 focus:border-teal-500"
                          onChange={(e) => {
                            if (e.target.value === 'sync') {
                              alert('Ações e Metas Alinhadas! Todas as diretrizes foram recalibradas com o Núcleo.');
                            } else if (e.target.value === 'audit') {
                              handleRunAutomationChecks();
                            }
                            e.target.value = '';
                          }}
                        >
                          <option value="">Ações de Apoio...</option>
                          <option value="sync">Sincronizar Estratégia</option>
                          <option value="audit">Auditoria de Conectividade</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <span className="text-[9px] font-mono text-neutral-500 uppercase font-bold block mb-1">Questão Estratégica ao Núcleo</span>
                      <div className="flex gap-1">
                        <input 
                          type="text"
                          value={simulatedQueryText}
                          onChange={(e) => setSimulatedQueryText(e.target.value)}
                          placeholder="Ex: Qual o foco trimestral?"
                          className="flex-1 bg-neutral-950 border border-neutral-850 text-xs text-neutral-100 placeholder-neutral-600 rounded px-2.5 py-1.5 outline-none focus:border-teal-500"
                        />
                        <button
                          type="button"
                          onClick={handleSimulatedQuery}
                          disabled={queryLoading || profiles.filter((p: any) => p.status === 'ATIVO').length === 0}
                          className="px-3 bg-teal-500 hover:brightness-110 disabled:opacity-50 text-neutral-950 font-bold text-xs rounded transition-all cursor-pointer shrink-0"
                        >
                          {queryLoading ? '...' : 'Enviar'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {(queryResponse || automationFeedback) && (
                    <div className="p-2.5 bg-neutral-950 rounded-lg border border-neutral-850 space-y-2 text-[10px] font-mono leading-tight">
                      {queryResponse && (
                        <div className="text-teal-400 whitespace-pre-wrap bg-teal-500/5 p-2 rounded">
                          {queryResponse}
                        </div>
                      )}
                      {automationFeedback && (
                        <div className="text-amber-400 whitespace-pre-wrap bg-amber-500/5 p-2 rounded">
                          {automationFeedback}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* PREPARATION FOOTER ACTION PANELS */}
            <div className="flex justify-between pt-8 border-t border-neutral-800">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-3 rounded-xl border border-neutral-700 font-semibold hover:bg-neutral-800 text-xs text-neutral-300 flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Anterior
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-neutral-950 font-bold hover:brightness-110 transition-all text-sm flex items-center gap-2 cursor-pointer"
              >
                Avançar para Documentos
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* PROFILE DETAILS CREATION MODAL OVERLAY */}
            {editingProfile && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-sm">
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-md w-full p-6 text-left space-y-4 shadow-2xl animate-fade-in">
                  <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
                    <div className="flex items-center gap-2">
                      <Settings className="w-4.5 h-4.5 text-teal-400" />
                      <h4 className="text-sm font-black text-white">Criar/Editar Link: {editingProfile.name}</h4>
                    </div>
                    <button 
                      onClick={() => setEditingProfile(null)}
                      className="text-neutral-500 hover:text-white text-xs font-mono font-bold"
                    >
                      [Fechar]
                    </button>
                  </div>

                  <p className="text-[11px] text-neutral-400">
                    Ao criar este perfil, ele estará vinculado ao Núcleo Central de <strong className="text-teal-400">{name}</strong> para consultas e automações alinhadas à estratégia empresarial.
                  </p>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Nome do Responsável / Gestor</label>
                      <input 
                        type="text"
                        value={editingProfile.manager}
                        onChange={(e) => setEditingProfile({ ...editingProfile, manager: e.target.value })}
                        placeholder="Ex: Carlos Sousa"
                        className="block w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white focus:outline-none focus:border-teal-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">E-mail Profissional</label>
                      <input 
                        type="email"
                        value={editingProfile.email}
                        onChange={(e) => setEditingProfile({ ...editingProfile, email: e.target.value })}
                        placeholder="Ex: comercial@empresa.com"
                        className="block w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white focus:outline-none focus:border-teal-500"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Nível de Acesso RAG</label>
                        <select 
                          value={editingProfile.access}
                          onChange={(e) => setEditingProfile({ ...editingProfile, access: e.target.value })}
                          className="block w-full px-2 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white focus:outline-none"
                        >
                          <option value="Admin Total">Admin Total</option>
                          <option value="Leitura/Escrita">Leitura/Escrita</option>
                          <option value="Consulta RAG com IA">Consulta RAG</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Prioridade Alinhada</label>
                        <input 
                          type="text"
                          value={editingProfile.focus}
                          onChange={(e) => setEditingProfile({ ...editingProfile, focus: e.target.value })}
                          placeholder="Ex: Leads, funil, conversão"
                          className="block w-full px-2.5 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Directivas do Sistema (Prompt AI)</label>
                      <textarea 
                        rows={3}
                        value={editingProfile.prompt}
                        onChange={(e) => setEditingProfile({ ...editingProfile, prompt: e.target.value })}
                        placeholder="Focado em prospecção ativa, funil estratégico..."
                        className="block w-full px-3 py-2 bg-neutral-950 border border-neutral-850 rounded-lg text-xs text-white focus:outline-none focus:border-teal-500 font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-850">
                    <button
                      type="button"
                      onClick={() => {
                        const updated = profiles.map((p: any) => p.id === editingProfile.id ? { ...p, manager: '', email: '', status: 'PENDENTE' } : p);
                        setProfiles(updated);
                        setEditingProfile(null);
                      }}
                      className="py-2 rounded-xl bg-neutral-950 hover:bg-neutral-850 border border-neutral-800 text-neutral-400 font-bold text-xs"
                    >
                      Limpar Link
                    </button>
                    <button
                      type="button"
                      disabled={!editingProfile.manager || !editingProfile.email}
                      onClick={() => {
                        const updated = profiles.map((p: any) => p.id === editingProfile.id ? { ...editingProfile, status: 'ATIVO' } : p);
                        setProfiles(updated);
                        setEditingProfile(null);
                      }}
                      className="py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-neutral-950 font-extrabold text-xs disabled:opacity-50"
                    >
                      Salvar e Vincular
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: Carregar Documentos */}
        {step === 3 && !isTraining && (
          <div id="step-3" className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <FileUp className="w-6 h-6 text-teal-400" />
              <h3 className="text-xl font-bold text-white">Passo 3: Carregar Ficheiros da Empresa</h3>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              O cérebro da Inteligência Artificial do EmpresaOS ativa-se com os seus próprios documentos. Introduza dados abaixo para treinar o sistema. Pode carregar ficheiros de texto simulados, manuais ou usar os nossos modelos predefinidos instantâneos.
            </p>

            <div className="grid md:grid-cols-2 gap-6 pt-2">
              {/* Manual Creator Form */}
              <div className="bg-neutral-900/60 p-5 rounded-2xl border border-neutral-800 space-y-3.5 text-left">
                <span className="text-xs font-bold text-teal-400 font-mono block">CRIAR NOVO DOCUMENTO MOCK</span>
                
                <div>
                  <label className="block text-[10px] uppercase font-bold text-neutral-500 mb-1">Nome do Arquivo</label>
                  <input
                    type="text"
                    value={customDocName}
                    onChange={(e) => setCustomDocName(e.target.value)}
                    placeholder="Ex: Regulamento_Interno_Viagens.docx"
                    className="block w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-neutral-500 mb-1">Departamento</label>
                    <select
                      value={customCategory}
                      onChange={(e) => setCustomCategory(e.target.value as any)}
                      className="block w-full px-2 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white focus:outline-none"
                    >
                      <option value="RH">Recursos Humanos (RH)</option>
                      <option value="Financeiro">Financeiro</option>
                      <option value="Jurídico">Jurídico</option>
                      <option value="Comercial">Comercial</option>
                      <option value="Operações">Operações</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-neutral-500 mb-1">Modelos Rápidos</label>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => loadPresetTemplate('vendas')}
                        className="px-2 py-2 bg-neutral-850 hover:bg-neutral-800 text-[10px] font-bold text-teal-400 rounded border border-neutral-700 flex-1 text-center"
                      >
                        Vendas Q1
                      </button>
                      <button
                        type="button"
                        onClick={() => loadPresetTemplate('rh')}
                        className="px-2 py-2 bg-neutral-850 hover:bg-neutral-800 text-[10px] font-bold text-indigo-400 rounded border border-neutral-700 flex-1 text-center"
                      >
                        Medicina RH
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-neutral-500 mb-1">Texto / Artigo Completo para Vectorização</label>
                  <textarea
                    rows={4}
                    value={customDocContent}
                    onChange={(e) => setCustomDocContent(e.target.value)}
                    placeholder="Escreva aqui as diretivas financeiras da empresa, regras de horário, limites de combustíveis..."
                    className="block w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500 font-mono"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleAddCustomDocument}
                  className="w-full py-2.5 rounded-xl bg-teal-500 hover:brightness-110 text-neutral-950 font-bold text-xs cursor-pointer transition-all"
                >
                  Registar Documento no Cérebro da IA
                </button>
              </div>

              {/* Uploaded Files State Tracker */}
              <div className="flex flex-col h-full justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-neutral-400 font-mono block">FICHEIROS PRONTOS A PROCESSAR ({documents.length})</span>
                  
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {documents.length === 0 ? (
                      <div className="border border-dashed border-neutral-850 p-6 rounded-xl text-center text-xs text-neutral-500">
                        Nenhum documento registado ainda. Use o criador à esquerda ou ative um modelo rápido.
                      </div>
                    ) : (
                      documents.map((doc, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-neutral-950 rounded-xl border border-neutral-850 text-xs">
                          <div className="text-left">
                            <span className="font-bold text-white block truncate max-w-[180px]">{doc.name}</span>
                            <span className="text-[10px] text-neutral-500 font-mono">{doc.type} · {doc.size} · Categoria: <b className="text-teal-500">{doc.category}</b></span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveDocument(index)}
                            className="p-1.5 text-neutral-500 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Simulated Drag & Drop Banner */}
                <div className="p-4 border border-dashed border-neutral-800 bg-neutral-900/40 rounded-xl text-center text-[10px] text-neutral-500 font-mono mt-4">
                  💡 Os ficheiros Word (.docx), Excel (.xlsx) e PDFs acima serão totalmente vetorizados por IA no Passo 4.
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-8 border-t border-neutral-800">
              <button
                onClick={() => setStep(2)}
                className="px-5 py-3 rounded-xl border border-neutral-700 font-semibold hover:bg-neutral-800 text-xs text-neutral-300 flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Anterior
              </button>
              <button
                onClick={() => setStep(4)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-neutral-950 font-bold hover:brightness-110 transition-all text-sm flex items-center gap-2 cursor-pointer"
              >
                Avançar
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Treinar IA */}
        {step === 4 && (
          <div id="step-4" className="space-y-6 text-center">
            {!isTraining ? (
              <>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-teal-500/10 flex items-center justify-center text-teal-400 mb-6 animate-bounce">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-white">Passo 4: Treinar o Cérebro Organizacional</h3>
                  <p className="text-sm text-neutral-400 mt-2 max-w-lg mx-auto leading-relaxed">
                    Estamos prontos. O EmpresaOS agora começará a escanear todos os {documents.length} documentos da sua corporação e a carregar o modelo de processamento RAG de linguagem natural.
                  </p>
                </div>

                <div className="p-6 bg-neutral-900 rounded-2xl border border-neutral-800 max-w-md mx-auto text-left text-xs space-y-2">
                  <span className="font-bold text-white block">Sintese de ativação do EmpresaOS:</span>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Nome do Cérebro:</span>
                    <span className="font-mono text-teal-400 font-bold">{name} INTEL</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Total de Ficheiros a Processar:</span>
                    <span className="font-mono text-white font-bold">{documents.length} arquivos</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Colaboradores no Convite:</span>
                    <span className="font-mono text-white font-bold">{team.filter(t => t.name).length} convidados</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Nível de Segurança:</span>
                    <span className="font-mono text-emerald-400 font-bold">Criação Privada Activa (RGPD)</span>
                  </div>
                </div>

                <div className="flex justify-between pt-8 border-t border-neutral-800">
                  <button
                    onClick={() => setStep(3)}
                    className="px-5 py-3 rounded-xl border border-neutral-700 font-semibold hover:bg-neutral-800 text-xs text-neutral-300 flex items-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Anterior
                  </button>
                  <button
                    onClick={handleTrainAI}
                    className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-extrabold hover:brightness-110 shadow-lg shadow-teal-500/15 active:scale-95 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Bot className="w-5 h-5 text-white animate-pulse" />
                    Processar Conhecimento
                  </button>
                </div>
              </>
            ) : (
              /* Training state animation UI */
              <div id="onboarding-training-anim" className="py-12 space-y-8 flex flex-col items-center">
                
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center text-white relative">
                  <span className="absolute inset-0 rounded-full border border-teal-500 animate-ping opacity-25" />
                  <Loader2 className="w-10 h-10 text-white animate-spin" />
                </div>

                <div className="space-y-2 max-w-md mx-auto">
                  <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest block">Treino Corporativo em Progresso</span>
                  <div className="w-64 h-2 bg-neutral-800 rounded-full overflow-hidden mx-auto border border-neutral-700">
                    <div 
                      className="h-full bg-gradient-to-r from-teal-400 to-indigo-500 transition-all duration-1000"
                      style={{ width: `${((trainingStep + 1) / trainingMessages.length) * 100}%` }}
                    />
                  </div>
                  <div className="h-5 text-xs text-neutral-300 mt-2 font-mono italic">
                    {trainingMessages[trainingStep]}
                  </div>
                </div>

                <div className="p-4 bg-neutral-900/60 rounded-xl border border-neutral-850 text-[10px] text-neutral-500 max-w-lg text-left leading-relaxed space-y-1">
                  <span>- Ligações de Embeddings construídas com êxito.</span>
                  <span>- Base de dados local db.json atualizada no Cloud Run.</span>
                  <span>- Mapeamento cognitivo segmentado por categorias estruturais.</span>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
