import { useState } from 'react';
import { Brain, Mail, Lock, User, Briefcase, CheckCircle, Network } from 'lucide-react';

interface InviteAcceptProps {
  departmentName: string;
  companyName: string;
  departmentIcon: any;
  departmentColor: string;
  inviteToken: string;
  onAccept: (data: any) => void;
}

export default function InviteAccept({
  departmentName,
  companyName,
  departmentIcon: Icon,
  departmentColor,
  inviteToken,
  onAccept,
}: InviteAcceptProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('As palavras-passe não coincidem');
      return;
    }

    if (!formData.name || !formData.email || !formData.password || !formData.role) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    onAccept(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-8 items-center">
        {/* Left Side - Welcome */}
        <div className="text-center md:text-left space-y-6">
          <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg">
            <Brain className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl text-gray-900">SOPE AI</h1>
          </div>

          <div>
            <h2 className="text-4xl text-gray-900 mb-2">Bem-vindo!</h2>
            <p className="text-xl text-gray-700">
              Foi convidado para o <span className="text-blue-600">{departmentName}</span>
            </p>
            <p className="text-lg text-gray-600">da empresa {companyName}</p>
          </div>

          {/* Department Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 inline-block">
            <div className="flex flex-col items-center text-center">
              <div className={`${departmentColor} w-20 h-20 rounded-full flex items-center justify-center mb-4`}>
                <Icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900 mb-2">{departmentName}</h3>
              <p className="text-sm text-gray-600 mb-4">Departamento</p>
            </div>
          </div>

          {/* What happens next */}
          <div className="space-y-3 bg-white rounded-xl p-6 shadow-lg">
            <h4 className="text-sm text-gray-900 mb-3">O que acontece ao criar o seu perfil:</h4>
            <div className="flex items-start gap-3 text-sm text-gray-700">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span>Perfil associado automaticamente ao {departmentName}</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-gray-700">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span>Acesso ao Agente IA especializado do departamento</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-gray-700">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span>Conexão ao Núcleo Central da empresa</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-gray-700">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span>Permissões configuradas automaticamente</span>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="mb-6">
            <h3 className="text-2xl text-gray-900 mb-2">Criar o Seu Perfil</h3>
            <p className="text-sm text-gray-600">Preencha os dados para aceder à plataforma</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Nome Completo <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="O seu nome"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Email <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="email@empresa.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Cargo <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Ex: Diretor de RH"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Palavra-passe <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Mínimo 8 caracteres"
                  required
                  minLength={8}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Confirmar Palavra-passe <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Repita a palavra-passe"
                  required
                  minLength={8}
                />
              </div>
            </div>

            {/* Connection Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex gap-3">
                <Network className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-900 mb-1">Conexão Automática</p>
                  <p className="text-xs text-blue-700">
                    Ao criar o perfil, será automaticamente conectado ao Núcleo Central da {companyName}
                    através do departamento de {departmentName}.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg mt-6"
            >
              Criar Perfil e Entrar
            </button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-4">
            Token de convite: {inviteToken}
          </p>
        </div>
      </div>
    </div>
  );
}
