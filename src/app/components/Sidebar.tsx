import {
  Building2,
  LayoutDashboard,
  Brain,
  Users,
  DollarSign,
  ShoppingCart,
  Megaphone,
  Briefcase,
  FileText,
  BookOpen,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Scale,
  Laptop,
  Mail
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  companyName: string;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({ currentPage, onNavigate, companyName, collapsed, onToggleCollapse }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ai-core', label: 'Núcleo SOPE', icon: Brain },
    { id: 'invites', label: 'Gestão de Convites', icon: Mail },
    { id: 'hr', label: 'RH', icon: Users },
    { id: 'finance', label: 'Financeiro', icon: DollarSign },
    { id: 'sales', label: 'Comercial', icon: ShoppingCart },
    { id: 'marketing', label: 'Marketing', icon: Megaphone },
    { id: 'operations', label: 'Operações', icon: Briefcase },
    { id: 'juridico', label: 'Jurídico', icon: Scale },
    { id: 'ti', label: 'TI', icon: Laptop },
    { id: 'documents', label: 'Documentos', icon: FileText },
    { id: 'knowledge', label: 'Base de Conhecimento', icon: BookOpen },
  ];

  return (
    <div className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <Building2 className="w-8 h-8 text-blue-600" />
            <div>
              <h2 className="text-sm text-gray-900">SOPE AI</h2>
              <p className="text-xs text-gray-500 truncate max-w-[140px]">{companyName}</p>
            </div>
          </div>
        )}
        {collapsed && <Building2 className="w-8 h-8 text-blue-600 mx-auto" />}
        <button
          onClick={onToggleCollapse}
          className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                isActive
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              } ${collapsed ? 'justify-center' : ''}`}
              title={collapsed ? item.label : ''}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="text-sm">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 space-y-1">
        <button
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors ${collapsed ? 'justify-center' : ''}`}
          title={collapsed ? 'Configurações' : ''}
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="text-sm">Configurações</span>}
        </button>
        <button
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors ${collapsed ? 'justify-center' : ''}`}
          title={collapsed ? 'Sair' : ''}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="text-sm">Sair</span>}
        </button>
      </div>
    </div>
  );
}
