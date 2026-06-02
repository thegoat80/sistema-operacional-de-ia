import React from 'react';
import { Bot, Shield, FileText, Zap, ChevronRight, BarChart3, Users, Network } from 'lucide-react';

interface LandingPageProps {
  onStartSignUp: () => void;
  onStartLogin: () => void;
}

export default function LandingPage({ onStartSignUp, onStartLogin }: LandingPageProps) {
  return (
    <div id="landing-page-root" className="min-h-screen bg-neutral-900 text-neutral-100 flex flex-col font-sans selection:bg-teal-500 selection:text-neutral-900">
      {/* Header */}
      <header id="landing-header" className="border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-teal-500/10">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent">
                EmpresaOS
              </span>
              <span className="text-[10px] block text-neutral-500 font-mono uppercase tracking-widest -mt-1">
                AI Operating System
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
            <a href="#features" className="hover:text-white transition-colors">Funcionalidades</a>
            <a href="#benefits" className="hover:text-white transition-colors">Benefícios</a>
            <a href="#pricing" className="hover:text-white transition-colors">Preços</a>
            <a href="#contact" className="hover:text-white transition-colors">Contacto</a>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={onStartLogin}
              className="text-sm font-semibold text-neutral-300 hover:text-white transition-colors px-3 py-1.5"
            >
              Entrar
            </button>
            <button 
              onClick={onStartSignUp}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 text-neutral-950 font-semibold text-sm hover:brightness-110 active:scale-95 transition-all shadow-md shadow-teal-500/15"
            >
              Testar Grátis
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="landing-hero" className="relative py-20 md:py-32 overflow-hidden bg-radial from-teal-950/20 via-neutral-900 to-neutral-900">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-1/3 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-800/80 border border-neutral-700/50 text-xs text-teal-400 mb-6 font-mono">
            <span className="flex h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
            Vanguardia em Inteligência Artificial para Negócios
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent leading-[1.15]">
            Transforme a sua empresa com <br />
            <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-indigo-400 bg-clip-text text-transparent">
              Inteligência Artificial Ativa
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-neutral-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            Centralize todos os documentos da sua organização numa base de conhecimento unificada. Converse com um agente de IA integrado em tempo real e automatize tarefas demoradas.
          </p>

          <div className="flex flex-col sm:flex-row shadow-sm justify-center items-center gap-4 max-w-md mx-auto">
            <button 
              onClick={onStartSignUp}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-neutral-950 font-bold hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 group cursor-pointer"
            >
              Testar Gratuitamente
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={onStartLogin}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-neutral-800 border border-neutral-700 font-semibold hover:bg-neutral-700/80 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer text-neutral-200"
            >
              Agendar Demonstração
            </button>
          </div>

          {/* Quick Stats Frame */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-4xl mx-auto pt-10 border-t border-neutral-800/60 text-left">
            <div>
              <span className="text-3xl font-bold text-white block">98%</span>
              <span className="text-xs text-neutral-500">Aumento de produtividade</span>
            </div>
            <div>
              <span className="text-3xl font-bold text-white block">10x</span>
              <span className="text-xs text-neutral-500">Pesquisa de dados mais rápida</span>
            </div>
            <div>
              <span className="text-3xl font-bold text-white block">S3/RAG</span>
              <span className="text-xs text-neutral-500">Arquitetura de dados segura</span>
            </div>
            <div>
              <span className="text-3xl font-bold text-teal-400 block">Ativo</span>
              <span className="text-xs text-neutral-500">Privacidade Europeia e RGPD</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section id="features" className="py-20 bg-neutral-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-teal-400 uppercase tracking-widest font-mono mb-2">
              Pilares Fundamentais
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              A arquitetura corporativa do futuro, hoje
            </p>
            <p className="text-neutral-400 mt-4">
              O EmpresaOS substitui processos desestruturados por soluções inteligentes de processamento de texto, busca semântica e regras automatizadas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Box 1 */}
            <div className="bg-neutral-900/60 p-8 rounded-2xl border border-neutral-800 hover:border-teal-500/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">IA treinada em documentos</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Carregue manuais de RH, faturas de contabilidade, relatórios ou regulamentações internas. A nossa IA processa tudo imediatamente para respostas ultra-precisas.
              </p>
            </div>

            {/* Box 2 */}
            <div className="bg-neutral-900/60 p-8 rounded-2xl border border-neutral-800 hover:border-teal-500/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">Automação de tarefas diárias</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Configure gatilhos para gerar e-mails com resumos diários, classificar e-mails de faturas recebidas autonomamente e otimizar relatórios executivos para a gerência.
              </p>
            </div>

            {/* Box 3 */}
            <div className="bg-neutral-900/60 p-8 rounded-2xl border border-neutral-800 hover:border-teal-500/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">Segurança Empresarial</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Garantia de isolamento absoluto de dados. Os modelos gerados não misturam informações entre contas e seguem estritamente as regras de conformidade e RGPD.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Split Details Section */}
      <section id="benefits" className="py-20 bg-neutral-900 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-xs font-bold text-teal-400 uppercase tracking-widest font-mono mb-2">
              Pesquisa Avançada (RAG)
            </h2>
            <h3 className="text-3xl font-extrabold text-white tracking-tight mb-6">
              Esqueça termos exatos. Encontre respostas semânticas.
            </h3>
            <p className="text-neutral-400 text-sm mb-6 leading-relaxed">
              Carregue toda a papelada de faturamento, atas de projetos ou regulamentos. O EmpresaOS varre o conteúdo completo em segundos, correlaciona parágrafos e responde com referências diretas do parágrafo exato de onde o dado foi extraído.
            </p>

            <ul className="space-y-4 text-sm text-neutral-300">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-teal-500/10 text-teal-400 flex items-center justify-center text-xs font-bold mt-0.5">✓</span>
                <span>Análise integrada de planilhas de faturamento (XLSX) e contratos PDF.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-teal-500/10 text-teal-400 flex items-center justify-center text-xs font-bold mt-0.5">✓</span>
                <span>Criação imediata de rascunhos de e-mails, contratos e relatórios internos.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-teal-500/10 text-teal-400 flex items-center justify-center text-xs font-bold mt-0.5">✓</span>
                <span>Gestão inteligente de permissões de privacidade conforme o cargo funcionário.</span>
              </li>
            </ul>
          </div>

          <div className="bg-neutral-950 rounded-2xl p-6 border border-neutral-800 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-4">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="ml-2">Interface de Busca e Raciocínio</span>
              </div>
              <span className="text-[10px] font-mono bg-teal-500/10 px-2 py-0.5 rounded text-teal-400">GPT / GEMINI ACTIVE</span>
            </div>

            <div className="space-y-4">
              <div className="bg-neutral-900 p-4 rounded-xl text-xs border border-neutral-800 text-neutral-300 max-w-[85%]">
                <span className="font-bold text-teal-400 block mb-1">Carlos Sousa</span>
                "Qual é a multa por atraso contratual se não entregarmos ao Jerónimo Martins?"
              </div>

              <div className="bg-teal-950/30 p-4 rounded-xl text-xs border border-teal-500/20 text-neutral-200 ml-auto max-w-[90%]">
                <span className="font-bold text-teal-400 block mb-1">EmpresaOS Intel</span>
                "Com base no ficheiro **Contrato_Prestacao_Servicos_Jeronimo_Martins.pdf** (Capítulo 4, Secção C), está estipulado um valor penalizador de **€500 por cada hora de atraso** injustificado em grandes superfícies."
                <div className="mt-2.5 pt-2 border-t border-teal-500/10 flex gap-2 items-center text-[10px] text-neutral-400">
                  <span className="font-mono bg-neutral-900 px-1.5 py-0.5 rounded">PDF</span>
                  <span>1 fonte interna correlacionada</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-teal-400 uppercase tracking-widest font-mono mb-2">Preços</h2>
            <h3 className="text-3xl font-bold text-white tracking-tight">Planos transparentes e escaláveis</h3>
            <p className="text-sm text-neutral-400 mt-2">Sem taxas ocultas. Cancele ou mude de plano a qualquer altura.</p>
          </div>

          <div className="grid md:grid-cols-2 max-w-4xl mx-auto gap-8">
            {/* Plan 1 */}
            <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-2xl text-left flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold text-neutral-200">Plano PME</h4>
                <p className="text-xs text-neutral-400 mt-1">Ideal para pequenas equipas que querem centralizar conhecimento.</p>
                <div className="my-6">
                  <span className="text-4xl font-extrabold text-white">49€</span>
                  <span className="text-sm text-neutral-500"> / mês (faturado anualmente)</span>
                </div>
                <ul className="space-y-3.5 text-xs text-neutral-300 border-t border-neutral-800 pt-6">
                  <li className="flex items-center gap-2">✓ Até 10 utilizadores ativos</li>
                  <li className="flex items-center gap-2">✓ Upload até 50 documentos</li>
                  <li className="flex items-center gap-2">✓ Chat IA & RAG ilimitado</li>
                  <li className="flex items-center gap-2">✓ 2 automações básicas</li>
                </ul>
              </div>
              <button 
                onClick={onStartSignUp}
                className="w-full mt-8 py-3 rounded-xl bg-neutral-800 text-white hover:bg-neutral-700 transition-all font-semibold text-sm cursor-pointer border border-neutral-700 hover:border-neutral-500 text-center"
              >
                Iniciar Teste Grátis
              </button>
            </div>

            {/* Plan 2 */}
            <div className="bg-neutral-900 border-2 border-teal-500/80 p-8 rounded-2xl text-left flex flex-col justify-between relative shadow-xl shadow-teal-500/5">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-500 text-neutral-950 text-[10px] font-bold py-1 px-3 rounded-full uppercase tracking-wider">
                Recomendado
              </span>
              <div>
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  Plano Pro
                </h4>
                <p className="text-xs text-neutral-400 mt-1">Para empresas em rápido crescimento que automatizam rotinas diárias.</p>
                <div className="my-6">
                  <span className="text-4xl font-extrabold text-white">129€</span>
                  <span className="text-sm text-neutral-500"> / mês</span>
                </div>
                <ul className="space-y-3.5 text-xs text-neutral-300 border-t border-neutral-800 pt-6">
                  <li className="flex items-center gap-2 text-teal-400">✓ Utilizadores ilimitados</li>
                  <li className="flex items-center gap-2">✓ Upload inteligente ilimitado de ficheiros</li>
                  <li className="flex items-center gap-2">✓ RAG Avançado & Configurações de IA</li>
                  <li className="flex items-center gap-2">✓ Automações Avançadas e gatilhos</li>
                  <li className="flex items-center gap-2">✓ Relatórios e logs de auditoria de segurança</li>
                </ul>
              </div>
              <button 
                onClick={onStartSignUp}
                className="w-full mt-8 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-neutral-950 hover:brightness-110 transition-all font-bold text-sm cursor-pointer text-center"
              >
                Adquirir plano Pro
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-neutral-800 bg-neutral-950 py-12 mt-auto text-sm text-neutral-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <span className="font-bold text-teal-400 text-sm tracking-tight block">EmpresaOS</span>
            <span className="text-xs text-neutral-500">Todos os direitos reservados © 2026.</span>
          </div>

          <div className="flex gap-8 text-xs">
            <a href="#" className="hover:text-neutral-300 transition-colors">Termos de Serviço</a>
            <a href="#" className="hover:text-neutral-300 transition-colors">Políticas de Privacidade</a>
            <a href="#" className="hover:text-neutral-300 transition-colors">Contactos Comerciais</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
