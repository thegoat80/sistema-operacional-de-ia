import { useState } from 'react';
import { 
  Users, DollarSign, ShoppingCart, Megaphone, Briefcase, Scale, Laptop,
  Plus, Trash2, Copy, Check, Link2, Clock, Mail, UserCheck, AlertCircle, Network, ArrowRight 
} from 'lucide-react';

interface Invite {
  id: string;
  code: string;
  department: string;
  role: string;
  cargo: string;
  status: 'Pendente' | 'Aceito';
  createdAt: string;
  acceptedBy?: string;
  link: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  cargo: string;
  department: string;
  status: 'Ativo' | 'Pendente';
}

interface InvitesViewProps {
  invites: Invite[];
  users: User[];
  onCreateInvite: (inviteData: { department: string; role: string; cargo: string }) => void;
  onDeleteInvite: (id: string) => void;
}

export default function InvitesView({ invites, users, onCreateInvite, onDeleteInvite }: InvitesViewProps) {
  const [department, setDepartment] = useState('Recursos Humanos');
  const [role, setRole] = useState('Funcionário');
  const [cargo, setCargo] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const getDeptColor = (dept: string) => {
    switch (dept) {
      case 'Recursos Humanos':
        return 'bg-blue-600 text-blue-600';
      case 'Financeiro':
        return 'bg-green-600 text-green-600';
      case 'Comercial':
        return 'bg-indigo-600 text-indigo-600';
      case 'Marketing':
        return 'bg-pink-600 text-pink-600';
      case 'Operações':
        return 'bg-orange-600 text-orange-600';
      case 'Jurídico':
        return 'bg-amber-700 text-amber-700';
      case 'TI':
        return 'bg-cyan-600 text-cyan-600';
      case 'Direção':
        return 'bg-purple-600 text-purple-600';
      default:
        return 'bg-gray-600 text-gray-600';
    }
  };

  const getDeptIcon = (dept: string) => {
    switch (dept) {
      case 'Recursos Humanos':
        return Users;
      case 'Financeiro':
        return DollarSign;
      case 'Comercial':
        return ShoppingCart;
      case 'Marketing':
        return Megaphone;
      case 'Operações':
        return Briefcase;
      case 'Jurídico':
        return Scale;
      case 'TI':
        return Laptop;
      case 'Direção':
        return Briefcase;
      default:
        return Link2;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cargo.trim()) {
      alert('Selecione ou escreva o cargo correspondente.');
      return;
    }
    onCreateInvite({ department, role, cargo });
    setCargo('');
  };

  const handleCopyLink = (linkStr: string, code: string) => {
    // Correct link representation for live environment
    const currentOrigin = window.location.origin;
    const cleanPath = linkStr.replace('sope.ai', '');
    const finalURL = `${currentOrigin}${cleanPath}`;

    navigator.clipboard.writeText(finalURL);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const pendingInvites = invites.filter(i => i.status === 'Pendente');
  const acceptedInvites = invites.filter(i => i.status === 'Aceito');

  return (
    <div className="flex-1 bg-gray-50 overflow-auto h-screen text-left">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div>
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider block">Segurança & Onboarding</span>
          <h1 className="text-3xl text-gray-900 mt-1 font-bold">Gestão de Convites</h1>
          <p className="text-gray-600 mt-1">Crie canais de acesso seguros e customizados para cada departamento da organização.</p>
        </div>
      </div>

      {/* Main Panel Content */}
      <div className="p-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Form Create Invite */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 space-y-6 h-fit">
            <div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Plus className="w-5 h-5 text-blue-600" />
                Gerar Link de Convite
              </h2>
              <p className="text-sm text-gray-600 mt-1">Gere um token único. Ao registar-se, o utilizador ocupará este perfil de forma automática.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">DEPARTAMENTO DESTINATÁRIO</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="Recursos Humanos">Recursos Humanos (RH)</option>
                  <option value="Financeiro">Financeiro</option>
                  <option value="Comercial">Comercial</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Operações">Operações</option>
                  <option value="Jurídico">Jurídico</option>
                  <option value="TI">TI</option>
                  <option value="Direção">Direção</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">CARGO / FUNÇÃO</label>
                <input
                  type="text"
                  required
                  value={cargo}
                  onChange={(e) => setCargo(e.target.value)}
                  placeholder="Ex: Responsável de Recursos Humanos"
                  className="block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">NÍVEL DE PERMISSÕES</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="Funcionário">Funcionário (Acesso Padrão)</option>
                  <option value="Gestor">Gestor (Acesso a relatórios)</option>
                  <option value="Administrador">Administrador (Controle Total)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm py-2.5 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow shadow-blue-500/10 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Gerar Link Seguro
              </button>
            </form>

            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl space-y-2">
              <span className="text-xs font-bold text-blue-800 flex items-center gap-1">
                <Network className="w-4 h-4" />
                Arquitetura Orientada a Núcleo
              </span>
              <p className="text-xs text-blue-700 leading-relaxed">
                Este fluxo de convites descentraliza a criação de utilizadores mantendo herança imediata da base de conhecimento do Núcleo da empresa.
              </p>
            </div>
          </div>

          {/* List Tracker Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Pending Invites List */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Convites Pendentes ({pendingInvites.length})</h2>
                <p className="text-sm text-gray-600">Links ativos aguardando resposta do responsável convidado.</p>
              </div>

              <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                {pendingInvites.length === 0 ? (
                  <div className="text-gray-500 text-sm text-center py-16 border border-dashed border-gray-200 rounded-xl">
                    Nenhum convite pendente. Crie um novo convite no painel esquerdo para partilhar.
                  </div>
                ) : (
                  pendingInvites.map((invite) => {
                    const style = getDeptColor(invite.department);
                    const isBg = style.split(' ')[0];
                    const isTxt = style.split(' ')[1];
                    const IconComp = getDeptIcon(invite.department);

                    return (
                      <div key={invite.id} className="p-4 bg-gray-50 border border-gray-200 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div className={`p-2.5 rounded-lg text-white ${isBg} shrink-0`}>
                            <IconComp className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-gray-900 text-sm">{invite.cargo}</span>
                              <span className={`text-[10px] uppercase font-bold px-2 py-0.2 rounded ${isBg}/10 ${isTxt}`}>
                                {invite.department}
                              </span>
                            </div>
                            <span className="text-xs text-gray-600 block truncate font-mono bg-white border border-gray-200 px-2 py-1 mt-1.5 rounded select-all max-w-full">
                              {window.location.origin}/invite/{invite.department.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-")}/{invite.code}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                          <button
                            onClick={() => handleCopyLink(invite.link, invite.code)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                              copiedCode === invite.code
                              ? 'bg-green-100 border-green-200 text-green-700'
                              : 'bg-white border-gray-300 text-blue-600 hover:bg-blue-50 hover:border-blue-300'
                            }`}
                          >
                            {copiedCode === invite.code ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Copiado
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copiar Link
                              </>
                            )}
                          </button>

                          <button
                            onClick={() => onDeleteInvite(invite.id)}
                            className="p-1 px-1.5 rounded-lg border border-gray-300 bg-white hover:bg-red-50 hover:border-red-300 text-gray-500 hover:text-red-500 transition-colors cursor-pointer"
                            title="Eliminar Convite"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Accepted Invites / Active Users registered through links */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Histórico de Colaboradores Integrados ({acceptedInvites.length})</h2>
                <p className="text-sm text-gray-600">Representa os utilizadores que preencheram o perfil via link de convite.</p>
              </div>

              <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                {acceptedInvites.length === 0 ? (
                  <div className="text-gray-500 text-sm text-center py-10 border border-dashed border-gray-200 rounded-xl">
                    Nenhum colaborador integrado por link de convite único até o momento.
                  </div>
                ) : (
                  acceptedInvites.map((invite) => {
                    const style = getDeptColor(invite.department);
                    const isBg = style.split(' ')[0];
                    const isTxt = style.split(' ')[1];
                    const IconComp = getDeptIcon(invite.department);

                    return (
                      <div key={invite.id} className="p-4 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className={`p-2.5 rounded-lg text-white ${isBg} shrink-0`}>
                            <IconComp className="w-4.5 h-4.5" />
                          </div>
                          <div className="text-left min-w-0">
                            <span className="font-bold text-gray-900 text-sm block truncate">
                              {users.find(u => u.email.toLowerCase() === invite.acceptedBy?.toLowerCase())?.name || 'Novo Integrante'}
                            </span>
                            <span className="text-xs text-gray-600 font-mono block truncate">{invite.acceptedBy}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3.5 shrink-0">
                          <div className="text-right">
                            <span className="text-xs font-semibold text-gray-900 block">{invite.cargo}</span>
                            <span className="text-[10px] text-gray-500 font-mono block">{invite.department}</span>
                          </div>

                          <div className="px-2.5 py-1 text-[11px] font-bold font-mono bg-emerald-100 text-emerald-800 rounded-lg flex items-center gap-1">
                            <UserCheck className="w-3.5 h-3.5" />
                            <span>ATIVO</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
