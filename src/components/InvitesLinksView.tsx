import React, { useState, useEffect } from 'react';
import {
  Link as LinkIcon,
  Copy,
  Check,
  Plus,
  Trash2,
  Clock,
  CheckCircle2,
  Mail,
  Building,
  Share2,
  QrCode,
  AlertCircle,
  Loader2
} from 'lucide-react';

interface Invite {
  id: string;
  code: string;
  department: string;
  role: 'Administrador' | 'Gestor' | 'Funcionário';
  cargo: string;
  status: 'Pendente' | 'Aceito';
  createdAt: string;
  acceptedBy?: string;
  link: string;
}

interface InvitesLinksViewProps {
  onGenerateInvite?: (dept: string, role: string, cargo: string) => Promise<Invite>;
  onDeleteInvite?: (inviteId: string) => Promise<void>;
  invites?: Invite[];
}

export default function InvitesLinksView({
  onGenerateInvite,
  onDeleteInvite,
  invites = []
}: InvitesLinksViewProps) {
  
  const [activeTab, setActiveTab] = useState<'overview' | 'generate' | 'accepted'>('overview');
  const [copied, setCopied] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'accepted'>('all');
  
  // Form state for generating new invites
  const [formData, setFormData] = useState({
    department: 'Recursos Humanos',
    role: 'Gestor',
    cargo: 'Gestor de Departamento'
  });

  const departments = [
    'Recursos Humanos',
    'Financeiro',
    'Comercial',
    'Operações',
    'Marketing'
  ];

  const roles: Array<'Administrador' | 'Gestor' | 'Funcionário'> = [
    'Administrador',
    'Gestor',
    'Funcionário'
  ];

  // Filter invites based on selected filter
  const filteredInvites = invites.filter(inv => {
    if (filter === 'pending') return inv.status === 'Pendente';
    if (filter === 'accepted') return inv.status === 'Aceito';
    return true;
  });

  // Calculate metrics
  const totalInvites = invites.length;
  const pendingInvites = invites.filter(i => i.status === 'Pendente').length;
  const acceptedInvites = invites.filter(i => i.status === 'Aceito').length;
  const invitesByDept = departments.map(dept => ({
    dept,
    count: invites.filter(i => i.department === dept).length,
    accepted: invites.filter(i => i.department === dept && i.status === 'Aceito').length
  }));

  const copyToClipboard = async (text: string, inviteId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(inviteId);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Falha ao copiar:', err);
    }
  };

  const handleGenerateInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onGenerateInvite) return;

    setLoading(true);
    try {
      await onGenerateInvite(formData.department, formData.role, formData.cargo);
      // Reset form
      setFormData({
        department: 'Recursos Humanos',
        role: 'Gestor',
        cargo: 'Gestor de Departamento'
      });
      alert('✓ Link de convite gerado com sucesso!');
    } catch (err) {
      console.error('Erro ao gerar convite:', err);
      alert('✗ Erro ao gerar o convite. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteInvite = async (inviteId: string) => {
    if (!onDeleteInvite) return;
    if (!confirm('Tem certeza que deseja revogar este link de convite?')) return;

    try {
      await onDeleteInvite(inviteId);
      alert('✓ Link de convite revogado com sucesso!');
    } catch (err) {
      console.error('Erro ao revogar convite:', err);
      alert('✗ Erro ao revogar o convite.');
    }
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* HEADER WITH TITLE */}
      <div className="bg-gradient-to-r from-teal-500/10 to-blue-500/10 border border-teal-500/20 p-6 rounded-2xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 bg-teal-500/20 rounded-lg text-teal-400">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-teal-400 uppercase tracking-widest block">SISTEMA DE CONVITES</span>
            <h1 className="text-lg font-black text-white mt-1">Gestão de Links de Departamentos</h1>
          </div>
        </div>
        <p className="text-xs text-neutral-400 mt-2">
          Crie e compartilhe links únicos de convite para que responsáveis e membros da equipa se juntem aos departamentos da empresa.
        </p>
      </div>

      {/* METRICS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl">
          <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider block">Total de Links</span>
          <span className="text-2xl font-black text-white mt-2 block font-mono">{totalInvites}</span>
        </div>
        <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl">
          <span className="text-[9px] font-mono text-amber-400 uppercase tracking-wider block">Pendentes</span>
          <span className="text-2xl font-black text-amber-400 mt-2 block font-mono">{pendingInvites}</span>
        </div>
        <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl">
          <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-wider block">Aceitos</span>
          <span className="text-2xl font-black text-emerald-400 mt-2 block font-mono">{acceptedInvites}</span>
        </div>
        <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl">
          <span className="text-[9px] font-mono text-blue-400 uppercase tracking-wider block">Taxa Aceitação</span>
          <span className="text-2xl font-black text-blue-400 mt-2 block font-mono">
            {totalInvites > 0 ? `${Math.round((acceptedInvites / totalInvites) * 100)}%` : '0%'}
          </span>
        </div>
      </div>

      {/* TAB NAVIGATION */}
      <div className="flex gap-2 bg-neutral-950 border border-neutral-850 rounded-xl p-1 w-fit">
        {(['overview', 'generate', 'accepted'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === tab
                ? 'bg-teal-500 text-neutral-950'
                : 'text-neutral-400 hover:text-neutral-200 bg-transparent'
            }`}
          >
            {tab === 'overview' && '📊 Visão Geral'}
            {tab === 'generate' && '➕ Gerar Link'}
            {tab === 'accepted' && '✓ Aceitos'}
          </button>
        ))}
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* Department Summary Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {invitesByDept.map((item) => (
              <div key={item.dept} className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl">
                <div className="flex items-center gap-2 mb-3">
                  <Building className="w-4 h-4 text-teal-400" />
                  <span className="text-sm font-bold text-white">{item.dept}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-neutral-400">Convites Ativos:</span>
                    <span className="text-xs font-mono font-bold text-white">{item.count}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-neutral-400">Aceitos:</span>
                    <span className="text-xs font-mono font-bold text-emerald-400">{item.accepted}</span>
                  </div>
                  {item.count > 0 && (
                    <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden border border-neutral-750">
                      <div 
                        className="h-full bg-gradient-to-r from-teal-500 to-emerald-500"
                        style={{ width: item.count > 0 ? `${(item.accepted / item.count) * 100}%` : '0%' }}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Filter buttons */}
          <div className="flex gap-2 border-b border-neutral-850 pb-3">
            {(['all', 'pending', 'accepted'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-xs font-mono rounded transition-colors ${
                  filter === f
                    ? 'bg-neutral-800 text-teal-400 border border-neutral-700'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                {f === 'all' && `Todos (${invites.length})`}
                {f === 'pending' && `Pendentes (${pendingInvites})`}
                {f === 'accepted' && `Aceitos (${acceptedInvites})`}
              </button>
            ))}
          </div>

          {/* Invites List */}
          <div className="space-y-3">
            {filteredInvites.length === 0 ? (
              <div className="text-center py-12 bg-neutral-900/30 border border-dashed border-neutral-800 rounded-xl">
                <AlertCircle className="w-8 h-8 text-neutral-600 mx-auto mb-2" />
                <p className="text-xs text-neutral-500 font-mono">
                  {filter === 'pending' && 'Nenhum convite pendente'}
                  {filter === 'accepted' && 'Nenhum convite aceito'}
                  {filter === 'all' && 'Nenhum link de convite gerado ainda'}
                </p>
                <p className="text-[10px] text-neutral-600 mt-1">Clique em "Gerar Link" para criar um novo convite</p>
              </div>
            ) : (
              filteredInvites.map((invite) => (
                <div
                  key={invite.id}
                  className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl hover:border-neutral-700 transition-all"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-bold text-white">{invite.department}</span>
                        <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                          invite.status === 'Aceito'
                            ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20'
                            : 'bg-amber-500/15 text-amber-400 border-amber-500/20'
                        }`}>
                          {invite.status === 'Aceito' ? '✓ ACEITO' : '⏳ PENDENTE'}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-400">
                        <strong>Cargo:</strong> {invite.cargo} · <strong>Nível:</strong> {invite.role}
                      </p>
                      <p className="text-[10px] text-neutral-500 mt-1 font-mono">
                        Criado em: {new Date(invite.createdAt).toLocaleDateString('pt-PT')}
                        {invite.acceptedBy && ` · Aceito por: ${invite.acceptedBy}`}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteInvite(invite.id)}
                      className="p-2 text-neutral-600 hover:text-red-400 transition-colors"
                      title="Revogar este convite"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Link Display and Copy */}
                  <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-lg flex items-center gap-2">
                    <LinkIcon className="w-4 h-4 text-teal-400 shrink-0" />
                    <code className="text-xs text-neutral-300 font-mono truncate flex-1">
                      {invite.link}
                    </code>
                    <button
                      onClick={() => copyToClipboard(invite.link, invite.id)}
                      className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-850 text-teal-400 transition-colors shrink-0"
                      title="Copiar link"
                    >
                      {copied === invite.id ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Quick Share Options */}
                  <div className="flex gap-2 mt-3 pt-3 border-t border-neutral-850">
                    <button
                      onClick={() => {
                        const mailto = `mailto:?subject=Convite para ${invite.department}&body=Está convidado para se juntar ao departamento de ${invite.department}:%0A%0A${invite.link}`;
                        window.location.href = mailto;
                      }}
                      className="text-[10px] px-2 py-1 bg-neutral-850 hover:bg-neutral-800 text-neutral-300 rounded transition-colors flex items-center gap-1"
                      title="Enviar por email"
                    >
                      <Mail className="w-3 h-3" />
                      Email
                    </button>
                    <button
                      onClick={() => {
                        const text = `Convite: ${invite.link}`;
                        const whatsapp = `https://wa.me/?text=${encodeURIComponent(text)}`;
                        window.open(whatsapp, '_blank');
                      }}
                      className="text-[10px] px-2 py-1 bg-neutral-850 hover:bg-neutral-800 text-neutral-300 rounded transition-colors flex items-center gap-1"
                      title="Enviar por WhatsApp"
                    >
                      <Share2 className="w-3 h-3" />
                      WhatsApp
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* GENERATE TAB */}
      {activeTab === 'generate' && (
        <div className="max-w-2xl mx-auto">
          <div className="p-6 bg-neutral-900 border border-neutral-850 rounded-2xl">
            <div className="mb-6">
              <h2 className="text-sm font-bold text-white mb-1">Gerar Novo Link de Convite</h2>
              <p className="text-xs text-neutral-400">
                Configure os dados do convite e ele será automaticamente compartilhável
              </p>
            </div>

            <form onSubmit={handleGenerateInvite} className="space-y-5">
              
              {/* Department Selection */}
              <div>
                <label className="text-xs font-mono font-bold text-neutral-400 block mb-2 uppercase">Departamento Destino</label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full p-3 bg-neutral-950 border border-neutral-800 rounded-lg text-sm text-white focus:outline-none focus:border-teal-500"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              {/* Role Selection */}
              <div>
                <label className="text-xs font-mono font-bold text-neutral-400 block mb-2 uppercase">Nível de Acesso</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                  className="w-full p-3 bg-neutral-950 border border-neutral-800 rounded-lg text-sm text-white focus:outline-none focus:border-teal-500"
                >
                  {roles.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-neutral-500 mt-1.5">
                  {formData.role === 'Administrador' && '🔐 Acesso total ao departamento e gestão de convites'}
                  {formData.role === 'Gestor' && '👤 Responsável pelo departamento, pode convidar membros'}
                  {formData.role === 'Funcionário' && '👥 Membro da equipa com acesso limitado'}
                </p>
              </div>

              {/* Job Title */}
              <div>
                <label className="text-xs font-mono font-bold text-neutral-400 block mb-2 uppercase">Cargo / Função</label>
                <input
                  type="text"
                  value={formData.cargo}
                  onChange={(e) => setFormData({ ...formData, cargo: e.target.value })}
                  placeholder="ex: Diretor de Operações"
                  className="w-full p-3 bg-neutral-950 border border-neutral-800 rounded-lg text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-teal-500"
                />
              </div>

              {/* Generate Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 disabled:opacity-50 text-neutral-950 font-bold rounded-lg transition-all flex items-center justify-center gap-2 uppercase text-sm tracking-wider"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Gerando Link...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Gerar Link de Convite
                  </>
                )}
              </button>

              {/* Info box */}
              <div className="p-3 bg-neutral-950/50 border border-neutral-800 rounded-lg text-[10px] text-neutral-400 space-y-1">
                <p>📌 <strong>O que acontece após gerar:</strong></p>
                <ul className="list-disc list-inside space-y-0.5">
                  <li>Um link único é criado (válido até ser aceito)</li>
                  <li>O link pode ser copiado e compartilhado por email ou WhatsApp</li>
                  <li>Quando aceito, o usuário é automaticamente associado ao departamento</li>
                  <li>O agente IA especializado do departamento é ativado</li>
                </ul>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ACCEPTED TAB */}
      {activeTab === 'accepted' && (
        <div className="space-y-4">
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-bold text-emerald-400">Convites Aceitos</p>
              <p className="text-xs text-emerald-300/80 mt-1">
                Aqui estão listados todos os links de convite que foram aceitos e geraram novos utilizadores no sistema.
              </p>
            </div>
          </div>

          {acceptedInvites === 0 ? (
            <div className="text-center py-12 bg-neutral-900/30 border border-dashed border-neutral-800 rounded-xl">
              <CheckCircle2 className="w-8 h-8 text-neutral-600 mx-auto mb-2" />
              <p className="text-xs text-neutral-500 font-mono">
                Ainda nenhum convite foi aceito
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {invites.filter(i => i.status === 'Aceito').map((invite) => (
                <div key={invite.id} className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="text-sm font-bold text-white">{invite.department}</p>
                      <p className="text-xs text-neutral-400 mt-1">{invite.cargo}</p>
                    </div>
                    <div className="px-2 py-1 bg-emerald-500/15 border border-emerald-500/20 rounded text-[8px] text-emerald-400 font-mono font-bold">
                      ✓ ACEITO
                    </div>
                  </div>
                  <div className="pt-3 border-t border-neutral-800 space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-neutral-500">Aceito por:</span>
                      <span className="text-teal-400 font-mono font-bold">{invite.acceptedBy || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between text-[10px]">
                      <span className="text-neutral-500">Data:</span>
                      <span className="text-neutral-300 font-mono">{new Date(invite.createdAt).toLocaleDateString('pt-PT')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
