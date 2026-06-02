import React, { useState } from 'react';
import { FileText, FileUp, Search, Trash2, BookOpen, AlertCircle, Plus, Sparkles, CheckCircle2 } from 'lucide-react';
import { DocumentEntity } from '../types';

interface DocumentosViewProps {
  documents: DocumentEntity[];
  onUploadDocument: (docData: { name: string; type: string; category: string; textContent: string }) => Promise<void>;
  onDeleteDocument: (id: string) => Promise<void>;
}

export default function DocumentosView({ documents, onUploadDocument, onDeleteDocument }: DocumentosViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Custom File creator modal or widget state
  const [docName, setDocName] = useState('');
  const [docCategory, setDocCategory] = useState('Financeiro');
  const [docContent, setDocContent] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [viewedDoc, setViewedDoc] = useState<DocumentEntity | null>(null);

  // Filter lists
  const filteredDocs = documents.filter(doc => 
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    doc.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName || !docContent) {
      alert('Por favor, defina um nome e conteúdo de texto.');
      return;
    }

    setLoading(true);
    setSuccessMsg('');

    try {
      const type = docName.split('.').pop()?.toUpperCase() || 'DOCX';
      await onUploadDocument({
        name: docName,
        type,
        category: docCategory,
        textContent: docContent
      });

      setSuccessMsg('Documento guardado e vectorizado com sucesso! Pronto para consulta IA.');
      setDocName('');
      setDocContent('');
      
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch (err: any) {
      alert('Erro ao registar o documento.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="docs-view-root" className="space-y-6">
      <div className="flex justify-between items-center bg-neutral-900 border border-neutral-800 p-6 rounded-2xl text-left">
        <div>
          <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest block">Gestor de Conhecimento</span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight mt-1">Repositório de Documentos</h1>
          <p className="text-xs text-neutral-400 mt-0.5">Submeta faturas, notas fiscais, contratos ou manuais operacionais.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Document creation widget */}
        <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 text-left h-fit space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <FileUp className="w-4 h-4 text-teal-400 animate-pulse" />
              Carregar & Extrair Documentos
            </h3>
            <p className="text-[10px] text-neutral-500">Adicione conteúdos personalizados para treinar a IA em tempo real.</p>
          </div>

          {successMsg && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-neutral-300 text-xs flex gap-2 items-start font-mono text-[10px]">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleCreateDocument} className="space-y-3">
            <div>
              <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Nome do Ficheiro</label>
              <input
                type="text"
                required
                value={docName}
                onChange={(e) => setDocName(e.target.value)}
                placeholder="Ex: Tabela_Precos_Frota_Lisboa.docx"
                className="block w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-xs placeholder-neutral-500 text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Categoria de Arquivamento</label>
              <select
                value={docCategory}
                onChange={(e) => setDocCategory(e.target.value)}
                className="block w-full px-2 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-white focus:outline-none"
              >
                <option value="Financeiro">Financeiro / Faturamento</option>
                <option value="RH">Recursos Humanos (RH)</option>
                <option value="Jurídico">Contratos e Cláusulas Jurídicas</option>
                <option value="Operações">Procedimentos Operacionais</option>
                <option value="Comercial">Pipeline e Vendas Comerciais</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Conteúdo Integral ou Transcrição</label>
              <textarea
                required
                rows={6}
                value={docContent}
                onChange={(e) => setDocContent(e.target.value)}
                placeholder="Exemplo: O valor de frete logístico acordado para a filial de Faro é fixado em 180€ por expedição ordinária de camião..."
                className="block w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-xs placeholder-neutral-500 text-white focus:outline-none font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !docName}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-neutral-950 font-bold hover:brightness-110 active:scale-95 disabled:opacity-55 transition-all text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-neutral-950" />
              Executar Extração Cognitiva
            </button>
          </form>

          <div className="pt-2 border-t border-neutral-900 text-[10px] text-neutral-500 font-mono leading-relaxed">
            💡 Formato suportado: Word (.docx), PDF e planilhas eletrónicas .xlsx. O EmpresaOS extrai texto bruto e formata tabelas automaticamente na base.
          </div>
        </div>

        {/* Existing files list */}
        <div className="lg:col-span-2 bg-neutral-950 p-6 rounded-2xl border border-neutral-800 text-left space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-900 pb-4">
              <div>
                <h3 className="text-sm font-bold text-white">Documentos Disponíveis ({filteredDocs.length})</h3>
                <p className="text-[10px] text-neutral-500">Lista completa de bases ativas para o RAG.</p>
              </div>

              {/* Search bar inside list */}
              <div className="relative max-w-xs">
                <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-neutral-500">
                  <Search className="w-3.5 h-3.5" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filtrar arquivos..."
                  className="block w-64 pl-8 pr-2.5 py-1.5 bg-neutral-900 border border-neutral-850 rounded-xl text-xs placeholder-neutral-500 text-white focus:outline-none"
                />
              </div>
            </div>

            {/* Document collection List */}
            <div id="documents-collection-table" className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
              {filteredDocs.length === 0 ? (
                <div className="text-neutral-500 text-xs text-center py-16 border border-dashed border-neutral-900 rounded-2xl">
                  Nenhum arquivo empresarial corresponde aos critérios de pesquisa.
                </div>
              ) : (
                filteredDocs.map((doc) => (
                  <div key={doc.id} className="p-3.5 bg-neutral-900 rounded-xl border border-neutral-850 hover:border-neutral-700 transition-colors flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-neutral-950 border border-neutral-850 flex items-center justify-center text-teal-400 shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 text-left">
                        <span className="font-bold text-white block text-xs truncate max-w-[220px]">{doc.name}</span>
                        <div className="flex items-center gap-2 mt-0.5 text-[10px] text-neutral-500 font-mono">
                          <span>{doc.size}</span>
                          <span>•</span>
                          <span>{doc.type}</span>
                          <span>•</span>
                          <span className="text-teal-400 font-bold">{doc.category}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-mono tracking-widest bg-emerald-500/10 text-emerald-400 uppercase font-bold px-2 py-0.5 rounded border border-emerald-500/10">
                        {doc.status}
                      </span>
                      <button
                        onClick={() => setViewedDoc(doc)}
                        className="p-1 px-2.1 rounded bg-neutral-850 hover:bg-neutral-800 text-[10px] text-neutral-300 hover:text-white transition-colors border border-neutral-700 cursor-pointer"
                      >
                        Ver Texto
                      </button>
                      <button
                        onClick={() => onDeleteDocument(doc.id)}
                        className="p-1.5 rounded text-neutral-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                        title="Eliminar documento"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-900 flex justify-between text-[10px] text-neutral-500 font-mono">
            <span>Isolamento total: Base privada restrita à Mundial Logística</span>
            <span>RGPD em Conformidade Ativa</span>
          </div>
        </div>

      </div>

      {/* TEXT READER MODAL OVERLAY */}
      {viewedDoc && (
        <div className="fixed inset-0 bg-neutral-950/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-850 rounded-2xl max-w-2xl w-full p-6 space-y-4 text-left shadow-2xl">
            <div className="flex justify-between items-start border-b border-neutral-800 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-teal-400 uppercase tracking-widest block">EXTRACTOR COGNITIVO</span>
                <h3 className="text-sm font-bold text-white">{viewedDoc.name}</h3>
              </div>
              <button
                onClick={() => setViewedDoc(null)}
                className="text-neutral-500 hover:text-white font-bold font-mono text-xs text-right bg-neutral-950 border border-neutral-800 px-2 py-0.8 rounded"
              >
                FECHAR
              </button>
            </div>

            <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-850 max-h-96 overflow-y-auto font-mono text-xs text-neutral-300 leading-relaxed whitespace-pre-wrap">
              {viewedDoc.textContent}
            </div>

            <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono">
              <span>Carregado em: {viewedDoc.date}</span>
              <span>Total de caracteres: {viewedDoc.textContent.length}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
