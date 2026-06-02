import { Users, FileText, Building2, Activity, TrendingUp, Brain, Clock, CheckCircle } from 'lucide-react';

interface DashboardProps {
  companyName: string;
  onNavigateToAI: () => void;
}

export default function Dashboard({ companyName, onNavigateToAI }: DashboardProps) {
  const stats = [
    { label: 'Total de Colaboradores', value: '47', icon: Users, change: '+5 este mês', positive: true },
    { label: 'Total de Documentos', value: '1,243', icon: FileText, change: '+128 esta semana', positive: true },
    { label: 'Departamentos Ativos', value: '8', icon: Building2, change: 'Todos conectados', positive: true },
    { label: 'Utilizadores Ativos', value: '42', icon: Activity, change: '89% de taxa de uso', positive: true },
  ];

  const recentActivity = [
    { user: 'Ana Silva (RH)', action: 'Adicionou 3 novos colaboradores', time: 'Há 15 min', type: 'hr' },
    { user: 'João Santos (Financeiro)', action: 'Atualizou relatório de receitas', time: 'Há 1 hora', type: 'finance' },
    { user: 'Maria Costa (Comercial)', action: 'Registou novo cliente - Tech Solutions', time: 'Há 2 horas', type: 'sales' },
    { user: 'Pedro Oliveira (Operações)', action: 'Marcou Projeto Alpha como concluído', time: 'Há 3 horas', type: 'operations' },
  ];

  const departments = [
    { name: 'RH', status: 'active', users: 5, docs: 234 },
    { name: 'Financeiro', status: 'active', users: 6, docs: 567 },
    { name: 'Comercial', status: 'active', users: 12, docs: 189 },
    { name: 'Marketing', status: 'active', users: 4, docs: 145 },
    { name: 'Operações', status: 'active', users: 15, docs: 678 },
    { name: 'Jurídico', status: 'active', users: 3, docs: 432 },
  ];

  return (
    <div className="flex-1 bg-gray-50 overflow-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl text-gray-900">Bem-vindo ao {companyName}</h1>
            <p className="text-gray-600 mt-1">Visão geral do seu sistema operacional empresarial</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">Última sincronização</p>
              <p className="text-sm text-gray-900">Há 2 minutos</p>
            </div>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-3xl text-gray-900 mb-2">{stat.value}</p>
                    <div className="flex items-center gap-1 text-sm">
                      {stat.positive && <TrendingUp className="w-4 h-4 text-green-600" />}
                      <span className={stat.positive ? 'text-green-600' : 'text-gray-600'}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Action Card */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <Brain className="w-8 h-8" />
                <h2 className="text-2xl">Núcleo Central SOPE</h2>
              </div>
              <p className="text-blue-100 mb-6 max-w-2xl">
                Converse com a inteligência artificial da sua empresa. O Núcleo SOPE tem acesso a todos os dados
                dos departamentos e pode responder perguntas estratégicas cruzando informações de toda a organização.
              </p>
              <button
                onClick={onNavigateToAI}
                className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
              >
                <Brain className="w-5 h-5" />
                Conversar com o Núcleo SOPE
              </button>
            </div>
            <div className="hidden lg:block">
              <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Brain className="w-16 h-16 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg text-gray-900">Atividade Recente</h3>
              <Clock className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.user}</p>
                    <p className="text-sm text-gray-600 truncate">{activity.action}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Departments Status */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg text-gray-900">Estado dos Departamentos</h3>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div className="space-y-3">
              {departments.map((dept, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-900">{dept.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-600">
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      <span>{dept.users}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      <span>{dept.docs}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
