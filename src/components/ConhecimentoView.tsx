import React, { useState } from 'react';
import { BookOpen, Search, Plus, Trash2, Edit2, Tag, Calendar, FolderHeart, Save, Loader2 } from 'lucide-react';
import { KnowledgeArticle } from '../types';

interface ConhecimentoViewProps {
  kb: KnowledgeArticle[];
  onCreateArticle: (articleData: { title: string; content: string; category: any; tags: string }) => Promise<void>;
  onEditArticle: (id: string, articleData: { title: string; content: string; category: any; tags: string }) => Promise<void>;
  onDeleteArticle: (id: string) => Promise<void>;
}

export default function ConhecimentoView({ kb, onCreateArticle, onEditArticle, onDeleteArticle }: ConhecimentoViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('TUDO');
  
  // Editor/Creator modes
  const [showEditor, setShowEditor] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [artTitle, setArtTitle] = useState('');
  const [artCategory, setArtCategory] = useState<'RH' | 'Comercial' | 'Financeiro' | 'Operações' | 'Jurídico'>('RH');
  const [artContent, setArtContent] = useState('');
  const [artTags, setArtTags] = useState('');
  
  const [loading, setLoading] = useState(false);

  // Categories list
  const categoriesList = ['TUDO', 'RH', 'Comercial', 'Financeiro', 'Operações', 'Jurídico'];

  // Filter listings
  const filteredArticles = kb.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'TUDO' || art.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleOpenCreator = () => {
    setEditingId(null);
    setArtTitle('');
    setArtCategory('RH');
    setArtContent('');
    setArtTags('');
    setShowEditor(true);
  };

  const handleOpenEditor = (art: KnowledgeArticle) => {
    setEditingId(art.id);
    setArtTitle(art.title);
    setArtCategory(art.category);
    setArtContent(art.content);
    setArtTags(art.tags.join(', '));
    setShowEditor(true);
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle || !artContent) {
      alert('Preencha o título e o conteúdo do artigo.');
      return;
    }

    setLoading(true);

    try {
      if (editingId) {
        await onEditArticle(editingId, {
          title: artTitle,
          content: artContent,
          category: artCategory,
          tags: artTags
        });
      } else {
        await onCreateArticle({
          title: artTitle,
          content: artContent,
          category: artCategory,
          tags: artTags
        });
      }
      setShowEditor(false);
      setEditingId(null);
    } catch (err) {
      alert('Erro ao guardar o artigo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="knowledge-view-root" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-neutral-900 border border-neutral-800 p-6 rounded-2xl text-left">
        <div>
          <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest block">Base Científica Unificada</span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight mt-1">Base de Conhecimento Estruturada</h1>
          <p className="text-xs text-neutral-400 mt-0.5 font-mono">Artigos e manuais internos que alimentam a Inteligência Artificial corporativa.</p>
        </div>
        
        {!showEditor && (
          <button
            onClick={handleOpenCreator}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-neutral-950 font-bold hover:brightness-110 active:scale-95 transition-all text-xs flex items-center gap-1.5 cursor-pointer text-left"
          >
            <Plus className="w-4 h-4 text-neutral-950" />
            Criar Novo Artigo
          </button>
        )}
      </div>

      {!showEditor ? (
        /* Main grid lists */
        <div className="space-y-6">
          {/* Categories Tab selectors & search row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Tabs */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-full">
              {categoriesList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.8 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer border ${cat === selectedCategory ? 'bg-teal-500/10 text-teal-400 border-teal-500/20' : 'bg-neutral-950 hover:bg-neutral-900 text-neutral-400 border-neutral-850'}`}
                >
                  {cat === 'TUDO' ? '🌐 TUDO' : cat}
                </button>
              ))}
            </div>

            {/* Keyword Search field */}
            <div className="relative max-w-md w-full ml-auto">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar por título, conteúdo ou tags..."
                className="block w-full pl-9 pr-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          {/* Grid output */}
          <div id="kb-articles-grid" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.length === 0 ? (
              <div className="sm:col-span-2 lg:col-span-3 text-neutral-500 text-xs text-center py-24 border border-dashed border-neutral-900 rounded-3xl">
                Não localizámos nenhum manual correspondente ao filtro de pesquisa.
              </div>
            ) : (
              filteredArticles.map((art) => (
                <div key={art.id} className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 hover:border-neutral-700/60 transition-all text-left flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-neutral-900 border border-neutral-850 text-teal-400">
                        {art.category}
                      </span>
                      <div className="flex items-center gap-1.5 text-[10px] text-neutral-500 font-mono">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{art.date}</span>
                      </div>
                    </div>

                    <h3 className="font-bold text-white text-sm line-clamp-1 hover:text-teal-400 transition-colors cursor-pointer" onClick={() => handleOpenEditor(art)}>
                      {art.title}
                    </h3>
                    
                    <p className="text-xs text-neutral-400 line-clamp-4 leading-relaxed whitespace-pre-wrap">
                      {art.content}
                    </p>
                  </div>

                  {/* Tags and control buttons footer row */}
                  <div className="pt-4 border-t border-neutral-900 mt-4 flex justify-between items-center gap-2">
                    {/* Tags flow */}
                    <div className="flex gap-1 overflow-hidden max-w-[140px] truncate">
                      {art.tags.slice(0, 2).map((tag, idx) => (
                        <span key={idx} className="inline-flex items-center gap-0.5 text-[9px] font-mono font-bold text-neutral-500 px-1.5 py-0.2 bg-neutral-900 rounded">
                          <Tag className="w-2.5 h-2.5" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Controls actions */}
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        onClick={() => handleOpenEditor(art)}
                        className="p-1 px-2.5 bg-neutral-900 hover:bg-neutral-800 text-[10px] text-neutral-200 rounded border border-neutral-800 cursor-pointer"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => onDeleteArticle(art.id)}
                        className="p-1 text-neutral-500 hover:text-red-400 rounded transition-colors cursor-pointer"
                        title="Eliminar artigo de conhecimento"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        /* Rich Artigo Creator/Editor form block */
        <div className="bg-neutral-950 p-8 rounded-2xl border border-neutral-800 text-left max-w-2xl mx-auto space-y-6">
          <div className="flex justify-between items-center border-b border-neutral-900 pb-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest font-mono">
              {editingId ? '📝 EDITAR ARTIGO DO SMART-BRAIN' : '✨ INSERIR ARTIGO CONHECIMENTO'}
            </h3>
            <button
              onClick={() => { setShowEditor(false); setEditingId(null); }}
              className="text-xs font-mono font-bold text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 px-2 py-0.8 rounded"
            >
              CANCELAR
            </button>
          </div>

          <form onSubmit={handleSaveArticle} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-400 mb-1">Título do Artigo</label>
              <input
                type="text"
                required
                value={artTitle}
                onChange={(e) => setArtTitle(e.target.value)}
                placeholder="Ex: Regulamento de reembolsos de combustível e refeição..."
                className="block w-full px-3 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Categoria Principal</label>
                <select
                  value={artCategory}
                  onChange={(e) => setArtCategory(e.target.value as any)}
                  className="block w-full px-2.5 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-xs text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="RH">Recursos Humanos (RH)</option>
                  <option value="Comercial">Comercial</option>
                  <option value="Financeiro">Financeiro / Contabilidade</option>
                  <option value="Operações">Operações</option>
                  <option value="Jurídico">Jurídico</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Palavras-chave / Tags (Texto com vírgulas)</label>
                <input
                  type="text"
                  value={artTags}
                  onChange={(e) => setArtTags(e.target.value)}
                  placeholder="Ex: reembolso, viagens, despesa, finanças"
                  className="block w-full px-3 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-sm placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-400 mb-1">Conteúdo Integral Estruturado</label>
              <textarea
                required
                rows={8}
                value={artContent}
                onChange={(e) => setArtContent(e.target.value)}
                placeholder="Escreva as providências, regras, processos pormenorizados ou guias práticos deste conhecimento..."
                className="block w-full px-3 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-xs text-white focus:outline-none focus:border-teal-500 font-sans leading-relaxed"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !artTitle}
              className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-neutral-950 font-bold hover:brightness-110 active:scale-95 disabled:opacity-55 transition-all text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-neutral-950" />
                  A guardar alterações corporativas...
                </>
              ) : (
                <>
                  <Save className="w-4.5 h-4.5 text-neutral-950" />
                  Registar Manual na Base Científica
                </>
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
