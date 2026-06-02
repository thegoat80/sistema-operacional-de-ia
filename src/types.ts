export type UserRole = 'Administrador' | 'Gestor' | 'Funcionário';

export interface Company {
  name: string;
  sector: string;
  size: string;
  country: string;
}

export interface CompanyTenant {
  id: string;
  name: string;
  sector: string;
  size: string;
  country: string;
}

export interface CorporateTask {
  id: string;
  title: string;
  department: string;
  status: 'Pendente' | 'Concluído';
  assignee?: string;
  dueDate?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  cargo: string;
  department: string;
  status: 'Ativo' | 'Pendente';
  onboarded?: boolean;
}

export interface DocumentEntity {
  id: string;
  name: string;
  type: string;
  date: string;
  size: string;
  status: 'Processado' | 'Em Processamento' | 'Erro';
  category: string;
  textContent: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  content: string;
  category: 'RH' | 'Comercial' | 'Financeiro' | 'Operações' | 'Jurídico';
  tags: string[];
  date: string;
}

export interface Automation {
  id: string;
  name: string;
  frequency: string;
  status: 'Ativo' | 'Pausado';
  type: 'summary' | 'weekly_report' | 'classification';
  description: string;
  lastRun?: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  category: 'Documentos' | 'Chat' | 'Utilizadores' | 'Automações' | 'Sistema';
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  title: string;
  date: string;
  departmentChat?: string;
}

export interface AISettings {
  model: string;
  temperature: number;
  answerLimit: number;
}

export interface Invite {
  id: string;
  code: string;
  department: string;
  role: UserRole;
  cargo: string;
  status: 'Pendente' | 'Aceito';
  createdAt: string;
  acceptedBy?: string;
  companyId?: string;
  link: string;
}
