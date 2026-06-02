import { useState, useEffect } from 'react';
import Register from './components/Register';
import DepartmentSetup from './components/DepartmentSetup';
import InviteAccept from './components/InviteAccept';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AICore from './components/AICore';
import InvitesView from './components/InvitesView';
import DepartmentModule from './components/DepartmentModule';
import DepartmentAIAgent from './components/DepartmentAIAgent';
import {
  Users,
  DollarSign,
  ShoppingCart,
  Megaphone,
  Briefcase,
  FileText,
  BookOpen,
  Settings as SettingsIcon,
  Scale,
  Laptop
} from 'lucide-react';

type ViewMode = 'register' | 'department-setup' | 'invite' | 'dashboard';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('register');
  const [companyName, setCompanyName] = useState('');
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // States synchronized with the database
  const [users, setUsers] = useState<any[]>([]);
  const [invites, setInvites] = useState<any[]>([]);

  // User credentials session
  const [userDepartment, setUserDepartment] = useState('Recursos Humanos');
  const [userName, setUserName] = useState('Carlos Sousa');

  // Currently opened invite details
  const [activeInvite, setActiveInvite] = useState<{
    code: string;
    department: string;
    role: string;
    cargo: string;
    companyName: string;
  } | null>(null);

  const syncState = async () => {
    try {
      const response = await fetch('/api/state');
      if (response.ok) {
        const data = await response.json();
        setCompanyName(data.company?.name || 'Mundial Logística Lda');
        setUsers(data.users || []);
        setInvites(data.invites || []);
        
        // Find main admin or default name info if users load
        if (data.users && data.users.length > 0) {
          const mainUser = data.users.find((u: any) => u.status === 'Ativo') || data.users[0];
          setUserName(mainUser.name);
          setUserDepartment(mainUser.department);
        }
      }
    } catch (err) {
      console.warn("Failed to synchronize with server", err);
    }
  };

  useEffect(() => {
    syncState();
  }, []);

  // Intercept invite routes like /invite/:dept/:code on mount
  useEffect(() => {
    const path = window.location.pathname;
    const parts = path.split('/').filter(Boolean);
    if (parts.length >= 3 && parts[0] === 'invite') {
      const code = parts[2];
      fetch(`/api/invites/${code}`)
        .then(res => {
          if (res.ok) return res.json();
          throw new Error('Convite inválido');
        })
        .then(data => {
          setActiveInvite({
            code: code,
            department: data.invite.department,
            role: data.invite.role,
            cargo: data.invite.cargo,
            companyName: data.companyName
          });
          setViewMode('invite');
        })
        .catch(() => {
          // Robust mapping fallback for offline/isolated runtime simulations
          setActiveInvite({
            code: code,
            department: parts[1] === 'rh' ? 'Recursos Humanos' : 'Comercial',
            role: 'Funcionário',
            cargo: 'Gestor',
            companyName: companyName || 'Mundial Logística Lda'
          });
          setViewMode('invite');
        });
    }
  }, [companyName]);

  const handleRegister = (company: string) => {
    setCompanyName(company);
    setViewMode('department-setup');
  };

  const handleDepartmentSetupComplete = () => {
    setViewMode('dashboard');
    syncState();
  };

  const handleCreateInvite = async (inviteData: { department: string; role: string; cargo: string }) => {
    try {
      const res = await fetch('/api/invites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inviteData)
      });
      if (res.ok) {
        syncState();
      }
    } catch (err) {
      console.warn("Error creating invite connection", err);
    }
  };

  const handleDeleteInvite = async (id: string) => {
    try {
      const res = await fetch(`/api/invites/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        syncState();
      }
    } catch (err) {
      console.warn("Error deleting invite connection", err);
    }
  };

  const handleInviteAccept = async (formData: any) => {
    try {
      const res = await fetch('/api/invites/accept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: activeInvite?.code || 'DEMO123',
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });
      if (res.ok) {
        const data = await res.json();
        setUserName(data.user.name);
        setUserDepartment(data.user.department);
        setViewMode('dashboard');
        
        // Map target department directly to active tab 
        const deptTabs: Record<string, string> = {
          'Recursos Humanos': 'hr',
          'Financeiro': 'finance',
          'Comercial': 'sales',
          'Marketing': 'marketing',
          'Operações': 'operations',
          'Jurídico': 'juridico',
          'TI': 'ti'
        };
        setCurrentPage(deptTabs[data.user.department] || 'dashboard');
        syncState();
      } else {
        alert('Erro ao criar conta de equipa. Introduza dados válidos.');
      }
    } catch (err) {
      console.warn("Acceptance exception", err);
      setViewMode('dashboard');
    }
  };

  if (viewMode === 'register') {
    return <Register onRegister={handleRegister} />;
  }

  if (viewMode === 'department-setup') {
    return (
      <DepartmentSetup
        companyName={companyName}
        onComplete={handleDepartmentSetupComplete}
      />
    );
  }

  if (viewMode === 'invite') {
    const deptColors: Record<string, string> = {
      'Recursos Humanos': 'bg-blue-600',
      'Financeiro': 'bg-green-600',
      'Comercial': 'bg-indigo-600',
      'Marketing': 'bg-pink-600',
      'Operações': 'bg-orange-600',
      'Jurídico': 'bg-amber-750',
      'TI': 'bg-cyan-600',
      'Direção': 'bg-purple-600'
    };
    const deptIcons: Record<string, any> = {
      'Recursos Humanos': Users,
      'Financeiro': DollarSign,
      'Comercial': ShoppingCart,
      'Marketing': Megaphone,
      'Operações': Briefcase,
      'Jurídico': Scale,
      'TI': Laptop,
      'Direção': Briefcase
    };

    return (
      <InviteAccept
        departmentName={activeInvite?.department || 'Recursos Humanos'}
        companyName={activeInvite?.companyName || companyName || 'Mundial Logística Lda'}
        departmentIcon={deptIcons[activeInvite?.department || 'Recursos Humanos'] || Users}
        departmentColor={deptColors[activeInvite?.department || 'Recursos Humanos'] || 'bg-blue-600'}
        inviteToken={activeInvite?.code || 'ABX123'}
        onAccept={handleInviteAccept}
      />
    );
  }

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard companyName={companyName} onNavigateToAI={() => setCurrentPage('ai-core')} />;
      case 'ai-core':
        return <AICore />;
      case 'invites':
        return <InvitesView
          invites={invites}
          users={users}
          onCreateInvite={handleCreateInvite}
          onDeleteInvite={handleDeleteInvite}
        />;
      case 'hr':
        return <DepartmentAIAgent
          departmentName="Recursos Humanos"
          userName={userName}
          departmentColor="bg-blue-600"
          departmentIcon={Users}
        />;
      case 'finance':
        return <DepartmentAIAgent
          departmentName="Financeiro"
          userName={userName}
          departmentColor="bg-green-600"
          departmentIcon={DollarSign}
        />;
      case 'sales':
        return <DepartmentAIAgent
          departmentName="Comercial"
          userName={userName}
          departmentColor="bg-indigo-600"
          departmentIcon={ShoppingCart}
        />;
      case 'marketing':
        return <DepartmentAIAgent
          departmentName="Marketing"
          userName={userName}
          departmentColor="bg-pink-600"
          departmentIcon={Megaphone}
        />;
      case 'operations':
        return <DepartmentAIAgent
          departmentName="Operações"
          userName={userName}
          departmentColor="bg-orange-600"
          departmentIcon={Briefcase}
        />;
      case 'juridico':
        return <DepartmentAIAgent
          departmentName="Jurídico"
          userName={userName}
          departmentColor="bg-amber-700"
          departmentIcon={Scale}
        />;
      case 'ti':
        return <DepartmentAIAgent
          departmentName="TI"
          userName={userName}
          departmentColor="bg-cyan-600"
          departmentIcon={Laptop}
        />;
      case 'documents':
        return <DepartmentModule
          title="Gestão de Documentos"
          icon={FileText}
          description="Upload, organização e pesquisa de documentos"
          color="bg-indigo-600"
        />;
      case 'knowledge':
        return <DepartmentModule
          title="Base de Conhecimento"
          icon={BookOpen}
          description="Artigos, guias e documentação interna"
          color="bg-teal-600"
        />;
      case 'settings':
        return <DepartmentModule
          title="Configurações"
          icon={SettingsIcon}
          description="Configurações da empresa e permissões"
          color="bg-gray-600"
        />;
      default:
        return <Dashboard companyName={companyName} onNavigateToAI={() => setCurrentPage('ai-core')} />;
    }
  };

  return (
    <div className="size-full flex bg-gray-50">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        companyName={companyName}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      {renderContent()}
    </div>
  );
}