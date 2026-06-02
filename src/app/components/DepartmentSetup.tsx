import { useState } from 'react';
import {
  Brain,
  Users,
  DollarSign,
  ShoppingCart,
  Megaphone,
  Briefcase,
  Scale,
  Laptop,
  Plus,
  Link2,
  Copy,
  CheckCircle,
  ArrowRight,
  Network
} from 'lucide-react';

interface Department {
  id: string;
  name: string;
  icon: any;
  color: string;
  description: string;
  inviteLink?: string;
  hasResponsible: boolean;
}

interface DepartmentSetupProps {
  companyName: string;
  onComplete: () => void;
}

export default function DepartmentSetup({ companyName, onComplete }: DepartmentSetupProps) {
  const [departments, setDepartments] = useState<Department[]>([
    {
      id: 'direcao',
      name: 'Direção',
      icon: Briefcase,
      color: 'bg-purple-600',
      description: 'Gestão estratégica e decisões executivas',
      hasResponsible: false,
    },
    {
      id: 'rh',
      name: 'Recursos Humanos',
      icon: Users,
      color: 'bg-blue-600',
      description: 'Gestão de colaboradores e recrutamento',
      hasResponsible: false,
    },
    {
      id: 'financeiro',
      name: 'Financeiro',
      icon: DollarSign,
      color: 'bg-green-600',
      description: 'Receitas, despesas e fluxo de caixa',
      hasResponsible: false,
    },
    {
      id: 'comercial',
      name: 'Comercial',
      icon: ShoppingCart,
      color: 'bg-indigo-600',
      description: 'Vendas, leads e clientes',
      hasResponsible: false,
    },
    {
      id: 'marketing',
      name: 'Marketing',
      icon: Megaphone,
      color: 'bg-pink-600',
      description: 'Campanhas e métricas',
      hasResponsible: false,
    },
    {
      id: 'operacoes',
      name: 'Operações',
      icon: Briefcase,
      color: 'bg-orange-600',
      description: 'Projetos e execução',
      hasResponsible: false,
    },
    {
      id: 'juridico',
      name: 'Jurídico',
      icon: Scale,
      color: 'bg-amber-700',
      description: 'Compliance e contratos',
      hasResponsible: false,
    },
    {
      id: 'ti',
      name: 'TI',
      icon: Laptop,
      color: 'bg-cyan-600',
      description: 'Infraestrutura e tecnologia',
      hasResponsible: false,
    },
  ]);

  const [customDeptName, setCustomDeptName] = useState('');
  const [showCustomDept, setShowCustomDept] = useState(false);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const generateInviteLink = (deptId: string) => {
    const token = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `sope.ai/invite/${deptId}/${token}`;
  };

  const handleCreateDepartment = async (deptId: string) => {
    const deptMap: Record<string, string> = {
      'rh': 'Recursos Humanos',
      'financeiro': 'Financeiro',
      'comercial': 'Comercial',
      'marketing': 'Marketing',
      'operacoes': 'Operações',
      'juridico': 'Jurídico',
      'ti': 'TI',
      'direcao': 'Direção'
    };
    
    const label = deptMap[deptId] || deptId;
    const token = Math.random().toString(36).substring(2, 8).toUpperCase();
    const localLink = `sope.ai/invite/${deptId}/${token}`;

    try {
      const res = await fetch('/api/invites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          department: label,
          role: 'Gestor',
          cargo: `Responsável de ${label}`
        })
      });
      if (res.ok) {
        const data = await res.json();
        setDepartments(departments.map(dept =>
          dept.id === deptId
            ? { ...dept, inviteLink: data.link }
            : dept
        ));
        return;
      }
    } catch (err) {
      console.warn("Backend link setup offline, falling back", err);
    }

    setDepartments(departments.map(dept =>
      dept.id === deptId
        ? { ...dept, inviteLink: localLink }
        : dept
    ));
  };

  const handleCreateCustomDepartment = async () => {
    if (!customDeptName.trim()) return;

    const customId = customDeptName.toLowerCase().replace(/\s+/g, '-');
    const localLink = `sope.ai/invite/${customId}/${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    try {
      const res = await fetch('/api/invites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          department: customDeptName,
          role: 'Gestor',
          cargo: `Responsável de ${customDeptName}`
        })
      });
      if (res.ok) {
        const data = await res.json();
        const newDept: Department = {
          id: customId,
          name: customDeptName,
          icon: Briefcase,
          color: 'bg-gray-600',
          description: 'Departamento personalizado',
          inviteLink: data.link,
          hasResponsible: false,
        };
        setDepartments([...departments, newDept]);
        setCustomDeptName('');
        setShowCustomDept(false);
        return;
      }
    } catch (err) {
      console.warn("Backend logic custom invite offline", err);
    }

    const newDept: Department = {
      id: customId,
      name: customDeptName,
      icon: Briefcase,
      color: 'bg-gray-600',
      description: 'Departamento personalizado',
      inviteLink: localLink,
      hasResponsible: false,
    };

    setDepartments([...departments, newDept]);
    setCustomDeptName('');
    setShowCustomDept(false);
  };

  const handleCopyLink = (link: string, deptId: string) => {
    navigator.clipboard.writeText(`https://${link}`);
    setCopiedLink(deptId);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  const createdDepartments = departments.filter(d => d.inviteLink);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg mb-6">
            <Brain className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl text-gray-900">SOPE AI</h1>
          </div>
          <h2 className="text-4xl text-gray-900 mb-4">
            Configure os Departamentos
          </h2>
          <p className="text-lg text-gray-700 mb-2">
            {companyName}
          </p>
          <p className="text-gray-600">
            Crie departamentos e gere links de convite para os responsáveis
          </p>
        </div>

        {/* Núcleo Central Visualization */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center justify-center gap-8">
            <div className="text-center">
              <div className="relative mx-auto w-24 h-24 mb-4">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur-xl opacity-30 animate-pulse"></div>
                <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 w-full h-full rounded-full flex items-center justify-center shadow-2xl">
                  <Brain className="w-12 h-12 text-white" />
                </div>
              </div>
              <h3 className="text-lg text-gray-900 mb-1">Núcleo Central</h3>
              <p className="text-sm text-gray-600">Criado automaticamente</p>
            </div>

            <div className="flex flex-col gap-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Base de conhecimento inicializada</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>IA central ativada</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Sistema de permissões configurado</span>
              </div>
              <div className="flex items-center gap-2">
                <Network className="w-4 h-4 text-blue-600" />
                <span>Pronto para conectar departamentos</span>
              </div>
            </div>
          </div>
        </div>

        {/* Department Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {departments.map((dept) => {
            const Icon = dept.icon;
            const isCreated = dept.inviteLink !== undefined;

            return (
              <div
                key={dept.id}
                className={`bg-white rounded-xl shadow-lg p-6 border-2 transition-all ${
                  isCreated ? 'border-green-200' : 'border-gray-100 hover:border-blue-200'
                }`}
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`${dept.color} w-16 h-16 rounded-full flex items-center justify-center mb-4 relative`}>
                    <Icon className="w-8 h-8 text-white" />
                    {isCreated && (
                      <div className="absolute -top-1 -right-1 bg-green-500 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>

                  <h3 className="text-lg text-gray-900 mb-2">{dept.name}</h3>
                  <p className="text-sm text-gray-600 mb-4 min-h-[40px]">{dept.description}</p>

                  {!isCreated ? (
                    <button
                      onClick={() => handleCreateDepartment(dept.id)}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors w-full justify-center"
                    >
                      <Plus className="w-4 h-4" />
                      Criar Departamento
                    </button>
                  ) : (
                    <div className="w-full space-y-2">
                      <div className="flex items-center gap-2 text-green-600 text-sm justify-center mb-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>Criado</span>
                      </div>
                      <div className="bg-gray-50 p-2 rounded text-xs text-gray-700 break-all">
                        {dept.inviteLink}
                      </div>
                      <button
                        onClick={() => handleCopyLink(dept.inviteLink!, dept.id)}
                        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-xs hover:bg-blue-50 px-3 py-2 rounded-lg transition-colors w-full justify-center"
                      >
                        {copiedLink === dept.id ? (
                          <>
                            <CheckCircle className="w-4 h-4" />
                            Copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copiar Link
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Department */}
        {!showCustomDept ? (
          <div className="text-center mb-8">
            <button
              onClick={() => setShowCustomDept(true)}
              className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Criar Departamento Personalizado
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8 max-w-md mx-auto">
            <h4 className="text-lg text-gray-900 mb-4">Novo Departamento</h4>
            <div className="flex gap-3">
              <input
                type="text"
                value={customDeptName}
                onChange={(e) => setCustomDeptName(e.target.value)}
                placeholder="Nome do departamento"
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                onKeyPress={(e) => e.key === 'Enter' && handleCreateCustomDepartment()}
              />
              <button
                onClick={handleCreateCustomDepartment}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Criar
              </button>
              <button
                onClick={() => setShowCustomDept(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Instructions */}
        {createdDepartments.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex gap-4">
              <Link2 className="w-6 h-6 text-blue-600 flex-shrink-0" />
              <div>
                <h4 className="text-lg text-blue-900 mb-2">Próximos Passos</h4>
                <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
                  <li>Copie os links de convite dos departamentos criados</li>
                  <li>Envie cada link ao responsável do respetivo departamento</li>
                  <li>Cada responsável irá criar o seu perfil através do link</li>
                  <li>O perfil será automaticamente associado ao departamento e ao Núcleo Central</li>
                  <li>O responsável do departamento poderá depois convidar a sua equipa</li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="flex justify-center">
          <button
            onClick={onComplete}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg flex items-center gap-3 text-lg"
          >
            {createdDepartments.length > 0 ? 'Continuar para o Dashboard' : 'Pular e Configurar Depois'}
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
