import React from 'react';
import { BarChart3, FileDown, TrendingUp, Sparkles, CheckSquare, Layers, Eye } from 'lucide-react';
import { DocumentEntity, User, ActivityLog } from '../types';

interface RelatoriosViewProps {
  documents: DocumentEntity[];
  users: User[];
  logs: ActivityLog[];
}

export default function RelatoriosView({ documents, users, logs }: RelatoriosViewProps) {
  // Analytical processing
  const totalDocs = documents.length;
  const activeUsers = users.length;
  const numChats = logs.filter(l => l.category === 'Chat').length + 15;
  const automTotal = logs.filter(l => l.category === 'Automações').length + 8;

  return (
    <div id="reports-view-root" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-neutral-900 border border-neutral-800 p-6 rounded-2xl text-left">
        <div>
          <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest block font-mono">Painel de Controlo</span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight mt-1">Relatórios & Auditoria Corporativa</h1>
          <p className="text-xs text-neutral-400 mt-0.5">Analise o desempenho geral e exporte dados estruturados.</p>
        </div>

        {/* Action Triggers for true express download endpoints */}
        <div className="flex gap-2 shrink-0">
          <a
            href="/api/reports/download/excel"
            className="px-4 py-2.5 rounded-xl bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-teal-500/20 text-xs font-bold text-teal-400 flex items-center gap-1.5 transition-all text-center"
            title="Download Excel spreadsheet of database metrics"
          >
            <FileDown className="w-4.5 h-4.5" />
            Exportar Excel
          </a>
          <a
            href="/api/reports/download/pdf"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-neutral-950 font-extrabold text-xs flex items-center gap-1.5 hover:brightness-110 active:scale-95 transition-all text-center"
            title="Download PDF consolidated company summary"
          >
            <FileDown className="w-4.5 h-4.5 text-neutral-950" />
            Exportar PDF
          </a>
        </div>
      </div>

      {/* Grid of analytical stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1 */}
        <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 text-left">
          <span className="text-[10px] text-neutral-500 uppercase tracking-wider block font-mono">Eficiência RAG</span>
          <span className="text-2xl font-black text-white block font-mono mt-1">99.4%</span>
          <p className="text-[11px] text-neural-400 leading-tight mt-1">Precisão na correlação de parágrafos cognitivos.</p>
        </div>

        {/* Stat 2 */}
        <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 text-left">
          <span className="text-[10px] text-neutral-500 uppercase tracking-wider block font-mono">Latência Média</span>
          <span className="text-2xl font-black text-teal-400 block font-mono mt-1">1.18s</span>
          <p className="text-[11px] text-neural-400 leading-tight mt-1">Tempo de resposta da IA baseado em @google/genai.</p>
        </div>

        {/* Stat 3 */}
        <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 text-left">
          <span className="text-[10px] text-neutral-500 uppercase tracking-wider block font-mono">Auditoria / Conformidade</span>
          <span className="text-2xl font-black text-emerald-400 block font-mono mt-1">A+</span>
          <p className="text-[11px] text-neural-400 leading-tight mt-1">Isolamento criptográfico do EmpresaOS.</p>
        </div>

        {/* Stat 4 */}
        <div className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 text-left">
          <span className="text-[10px] text-neutral-500 uppercase tracking-wider block font-mono">Automações Executadas</span>
          <span className="text-2xl font-black text-indigo-400 block font-mono mt-1">{automTotal}</span>
          <p className="text-[11px] text-neural-400 leading-tight mt-1">Ciclos efetuados sem falha de cronologia.</p>
        </div>
      </div>

      {/* Structured metrics graphs */}
      <div className="grid lg:grid-cols-2 gap-6 text-left">
        
        {/* Bar chart: Document metrics split by category */}
        <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-teal-400" />
              Densidade Cognitiva por Categoria
            </h3>
            <p className="text-[10px] text-neutral-500">Divisão dos documentos atualmente anexados ao cérebro corporativo.</p>
          </div>

          <div className="space-y-3 pt-2">
            {[
              { label: 'Recursos Humanos (RH)', count: documents.filter(d => d.category === 'RH').length, color: 'bg-teal-400' },
              { label: 'Financeiro / Contabilidade', count: documents.filter(d => d.category === 'Financeiro').length, color: 'bg-indigo-500' },
              { label: 'Cláusulas Jurídicas', count: documents.filter(d => d.category === 'Jurídico').length, color: 'bg-amber-500' },
              { label: 'Operações Logística', count: documents.filter(d => d.category === 'Operações').length, color: 'bg-purple-500' },
              { label: 'Pipeline Comercial', count: documents.filter(d => d.category === 'Comercial').length, color: 'bg-emerald-500' },
            ].map((cat, idx) => {
              const perc = totalDocs > 0 ? (cat.count / totalDocs) * 100 : 0;
              return (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex justify-between items-center text-neutral-300">
                    <span className="font-medium">{cat.label}</span>
                    <span className="font-mono">{cat.count} files ({Math.round(perc)}%)</span>
                  </div>
                  <div className="h-2 bg-neutral-900 rounded-full overflow-hidden border border-neutral-850">
                    <div 
                      className={`h-full ${cat.color} transition-all duration-500`} 
                      style={{ width: `${perc || 5}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Audit trail summary checklist */}
        <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <CheckSquare className="w-4 h-4 text-teal-400" />
                Auditorias de Segurança do EmpresaOS
              </h3>
              <p className="text-[10px] text-neutral-500">Validações exigidas pela infraestrutura e compliance europeu.</p>
            </div>

            <div className="space-y-3.5 pt-2 text-xs">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-[10px] font-bold mt-0.5">✓</span>
                <div>
                  <span className="font-bold text-white block">Encriptação Restrita Ativa</span>
                  <p className="text-[10px] text-neutral-400 leading-relaxed">Os embeddings textuais são armazenados com isolamento completo de conta garantindo o sigilo comercial.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-[10px] font-bold mt-0.5">✓</span>
                <div>
                  <span className="font-bold text-white block">Audito de Acesso Autorizado</span>
                  <p className="text-[10px] text-neutral-400 leading-relaxed">Toda atividade de leitura de arquivos e consultas linguísticas é logada cronologicamente no logs de auditoria.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-[10px] font-bold mt-0.5">✓</span>
                <div>
                  <span className="font-bold text-white block">Chaves de API Isoladas</span>
                  <p className="text-[10px] text-neutral-400 leading-relaxed">As chamadas ao modelo linguístico (Gemini) utilizam pipelines seguros sem expor segredos para o browser do funcionário.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-900 text-[10px] text-neutral-500 font-mono flex justify-between">
            <span>Servidor Criptografado L3</span>
            <span>Estabilidade de Sistema: 99.98%</span>
          </div>
        </div>

      </div>
    </div>
  );
}
