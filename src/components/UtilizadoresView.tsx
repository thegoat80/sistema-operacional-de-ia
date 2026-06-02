import React, { useState } from 'react';
import { Users, Search, Plus, Trash2, ShieldAlert, Key, UserCheck, ShieldCheck, Mail, Loader2 } from 'lucide-react';
import { User, UserRole } from '../types';

interface UtilizadoresViewProps {
  users: User[];
  onInviteUser: (userData: { name: string; email: string; role: UserRole; cargo: string; department: string }) => Promise<void>;
  onDeleteUser: (id: string) => Promise<void>;
}

export default function UtilizadoresView({ users, onInviteUser, onDeleteUser }: UtilizadoresViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Invite form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('Funcionário');
  const [cargo, setCargo] = useState('');
  const [department, setDepartment] = useState('Comercial');
  
  const [loading, setLoading] = useState(false);

  // Filter lists
  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.cargo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert('Nome e Email são campos fundamentais para convite.');
      return;
    }

    setLoading(true);

    try {
      await onInviteUser({
        name,
        email,
        role,
        cargo,
        department
      });

      setName('');
      setEmail('');
      setCargo('');
    } catch (err) {
      alert('Falha ao registar o novo utilizador no portal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="users-view-root" className="space-y-6">
      <div className="flex justify-between items-center bg-neutral-900 border border-neutral-800 p-6 rounded-2xl text-left">
        <div>
          <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest block">Governança Corporativa</span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight mt-1">Gestão de Utilizadores & Permissões</h1>
          <p className="text-xs text-neutral-400 mt-0.5 font-mono">Controle o acesso e visualize as credenciais ativas da sua equipa.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Invite User Card Form */}
        <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 text-left h-fit space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-teal-400" />
              Convidar Novo Colaborador
            </h3>
            <p className="text-[10px] text-neutral-500">Insira as credenciais profissionais para instação de perfil associado.</p>
          </div>

          <form onSubmit={handleInvite} className="space-y-3.5">
            <div>
              <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Nome Completo</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Carlos Rodrigues"
                className="block w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-lg text-xs placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Email Profissional</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Ex: carlos.rodrigues@empresa.com"
                className="block w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-lg text-xs placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Cargo</label>
                <input
                  type="text"
                  value={cargo}
                  onChange={(e) => setCargo(e.target.value)}
                  placeholder="Ex: Analista Sénior"
                  className="block w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-lg text-xs placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Departamento</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="block w-full px-2 py-2 bg-neutral-900 border border-neutral-850 rounded-lg text-xs text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="Recursos Humanos">R.H.</option>
                  <option value="Comercial">Comercial</option>
                  <option value="Financeiro">Financeiro</option>
                  <option value="Operações">Operações</option>
                  <option value="Jurídico">Jurídico</option>
                  <option value="Direção">Direção</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">Nível de Acesso (Perfil)</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="block w-full px-2.5 py-2 bg-neutral-900 border border-neutral-850 rounded-lg text-xs text-white focus:outline-none focus:border-teal-500 font-bold"
              >
                <option value="Funcionário">Funcionário (Acesso limitado)</option>
                <option value="Gestor">Gestor (Acesso a relatórios)</option>
                <option value="Administrador">Administrador (Controle Total)</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading || !name || !email}
              className="w-full py-2.5 rounded-xl bg-teal-500 hover:brightness-110 text-neutral-950 font-bold text-xs flex items-center justify-center gap-1 transition-all disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  A enviar convite...
                </>
              ) : (
                'Registar & Enviar Carta'
              )}
            </button>
          </form>

          {/* Role clearance instructions tips panel */}
          <div className="p-4 bg-neutral-900 border border-neutral-850 rounded-xl text-[10px] text-neutral-400 space-y-2.5">
            <span className="font-bold text-white block uppercase tracking-wider font-mono">Matriz de Autorizações:</span>
            <div className="flex gap-2 items-start">
              <span className="font-bold text-emerald-400 shrink-0 font-mono">ADM</span>
              <span>Acesso administrativo ilimitado (gestão, modelos e credenciais).</span>
            </div>
            <div className="flex gap-2 items-start">
              <span className="font-bold text-teal-400 shrink-0 font-mono">GES</span>
              <span>Edita artigos científicos, consulta logs operacionais e relatórios.</span>
            </div>
            <div className="flex gap-2 items-start">
              <span className="font-bold text-neutral-500 shrink-0 font-mono">FUN</span>
              <span>Apenas visualiza e faz perguntas à IA sobre recursos previamente autorizados.</span>
            </div>
          </div>
        </div>

        {/* Existing users list panel */}
        <div className="lg:col-span-2 bg-neutral-950 p-6 rounded-2xl border border-neutral-800 text-left space-y-4">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-900 pb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Equipa Registada ({filteredUsers.length})</h3>
              <p className="text-[10px] text-neutral-500">Membros corporativos e estado de convite.</p>
            </div>

            {/* Keyword filter search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-neutral-400">
                <Search className="w-3.5 h-3.5" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar equipa..."
                className="block w-60 pl-8 pr-2.5 py-1.5 bg-neutral-900 border border-neutral-850 rounded-xl text-xs placeholder-neutral-500 text-white focus:outline-none"
              />
            </div>
          </div>

          <div id="users-cred-list" className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {filteredUsers.length === 0 ? (
              <div className="text-neutral-500 text-xs text-center py-20">
                A pesquisa de utilizador não obteve qualquer resultado associado.
              </div>
            ) : (
              filteredUsers.map((user) => {
                const isAdmin = user.role === 'Administrador';
                const isGestor = user.role === 'Gestor';
                
                return (
                  <div key={user.id} className="p-3.5 bg-neutral-900 rounded-xl border border-neutral-850 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${isAdmin ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/10' : (isGestor ? 'bg-teal-500/10 text-teal-400' : 'bg-neutral-950 text-neutral-500')}`}>
                        {isAdmin ? <ShieldCheck className="w-5 h-5" /> : (isGestor ? <UserCheck className="w-5 h-5" /> : <Mail className="w-5 h-5" />)}
                      </div>

                      <div className="min-w-0 text-left">
                        <span className="font-bold text-white text-xs block truncate max-w-[150px]">{user.name}</span>
                        <span className="text-[10px] text-neutral-400 block truncate max-w-[180px] font-mono">{user.email}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-right hidden sm:block">
                        <span className="text-[10px] font-semibold text-neutral-300 block">{user.cargo || 'Membro'}</span>
                        <span className="text-[9px] text-neutral-500 block font-mono">{user.department || 'Operações'}</span>
                      </div>

                      <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded ${isAdmin ? 'bg-indigo-500/10 text-indigo-400' : (isGestor ? 'bg-teal-500/10 text-teal-400' : 'bg-neutral-800 text-neutral-400')}`}>
                        {user.role}
                      </span>

                      <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.2 rounded border ${user.status === 'Ativo' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/10' : 'bg-amber-500/10 text-amber-500 border-amber-500/10'}`}>
                        {user.status}
                      </span>

                      {/* Avoid deleting core managers */}
                      {user.id !== 'u1' && (
                        <button
                          onClick={() => onDeleteUser(user.id)}
                          className="p-1 px-1.5 rounded text-neutral-600 hover:text-red-400 hover:bg-red-400/10 transition-colors cursor-pointer"
                          title="Excluir Colaborador"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="pt-2 border-t border-neutral-900 text-[10px] text-neutral-500 font-mono text-left leading-relaxed">
            🔒 Todas as contas utilizadoras utilizam chaves com hashing estrito de segurança empresarial no cloud run.
          </div>
        </div>

      </div>
    </div>
  );
}
