import { LucideIcon, Plus, Search, Filter } from 'lucide-react';

interface DepartmentModuleProps {
  title: string;
  icon: LucideIcon;
  description: string;
  color: string;
}

export default function DepartmentModule({ title, icon: Icon, description, color }: DepartmentModuleProps) {
  const sampleData = [
    { id: 1, name: 'Item de Exemplo 1', status: 'Ativo', date: '01/06/2026' },
    { id: 2, name: 'Item de Exemplo 2', status: 'Em Progresso', date: '28/05/2026' },
    { id: 3, name: 'Item de Exemplo 3', status: 'Concluído', date: '25/05/2026' },
    { id: 4, name: 'Item de Exemplo 4', status: 'Ativo', date: '20/05/2026' },
  ];

  return (
    <div className="flex-1 bg-gray-50 overflow-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
              <Icon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl text-gray-900">{title}</h1>
              <p className="text-sm text-gray-600">{description}</p>
            </div>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Adicionar Novo
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Pesquisar..."
                className="w-full pl-11 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-5 h-5 text-gray-600" />
              Filtros
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Total de Itens</p>
            <p className="text-3xl text-gray-900">24</p>
            <p className="text-sm text-green-600 mt-1">+3 esta semana</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Em Progresso</p>
            <p className="text-3xl text-gray-900">8</p>
            <p className="text-sm text-gray-600 mt-1">33% do total</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Concluídos</p>
            <p className="text-3xl text-gray-900">16</p>
            <p className="text-sm text-green-600 mt-1">67% do total</p>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase">Nome</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase">Estado</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase">Data</th>
                  <th className="px-6 py-3 text-right text-xs text-gray-600 uppercase">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sampleData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-900">{item.name}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                        item.status === 'Ativo' ? 'bg-green-100 text-green-800' :
                        item.status === 'Em Progresso' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.date}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-blue-600 hover:text-blue-700 text-sm">
                        Ver detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
