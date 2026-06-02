import { useState } from 'react';
import { Brain, Send, Sparkles, FileText, Users, UserPlus, Settings } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface DepartmentAIAgentProps {
  departmentName: string;
  userName: string;
  departmentColor: string;
  departmentIcon: any;
}

export default function DepartmentAIAgent({
  departmentName,
  userName,
  departmentColor,
  departmentIcon: DeptIcon,
}: DepartmentAIAgentProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: `Olá ${userName}, sou o Agente ${departmentName}. Estou conectado ao Núcleo Central da empresa e tenho acesso a todas as informações do departamento de ${departmentName}. Como posso ajudar hoje?`,
      timestamp: new Date(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'chat' | 'team' | 'settings'>('chat');

  const departmentSuggestions = {
    'Recursos Humanos': [
      'Quantos colaboradores temos atualmente?',
      'Mostrar processos de recrutamento ativos',
      'Análise de rotatividade de pessoal',
      'Próximas formações agendadas',
    ],
    'Financeiro': [
      'Qual é o saldo atual?',
      'Relatório de receitas do mês',
      'Despesas pendentes de aprovação',
      'Análise de fluxo de caixa',
    ],
    'Comercial': [
      'Leads em aberto',
      'Taxa de conversão deste mês',
      'Clientes com renovação próxima',
      'Top 5 vendedores',
    ],
  };

  const suggestions = departmentSuggestions[departmentName as keyof typeof departmentSuggestions] || [
    'Mostrar atividades recentes',
    'Estatísticas do departamento',
    'Relatório semanal',
    'Tarefas pendentes',
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);

    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: `Como Agente ${departmentName}, tenho acesso a dados específicos do departamento e também posso consultar informações de outros departamentos através do Núcleo Central. Posso ajudar com análises, relatórios e responder perguntas específicas do ${departmentName}.`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 1000);

    setInputMessage('');
  };

  return (
    <div className="flex-1 bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 ${departmentColor} rounded-xl flex items-center justify-center relative`}>
              <DeptIcon className="w-7 h-7 text-white" />
              <div className="absolute -bottom-1 -right-1 bg-gradient-to-br from-blue-600 to-indigo-700 w-7 h-7 rounded-full flex items-center justify-center border-2 border-white">
                <Brain className="w-4 h-4 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl text-gray-900 flex items-center gap-2">
                Agente {departmentName}
                <Sparkles className="w-5 h-5 text-yellow-500" />
              </h1>
              <p className="text-sm text-gray-600">
                Conectado ao Núcleo Central | Bem-vindo, {userName}
              </p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'chat'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Brain className="w-4 h-4" />
              Agente IA
            </button>
            <button
              onClick={() => setActiveTab('team')}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'team'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Users className="w-4 h-4" />
              Equipa
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'settings'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Settings className="w-4 h-4" />
              Configurações
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      {activeTab === 'chat' && (
        <>
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-3xl ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                  <div className={`flex items-start gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === 'user'
                        ? 'bg-gray-200'
                        : departmentColor
                    }`}>
                      {message.type === 'user' ? (
                        <Users className="w-5 h-5 text-gray-700" />
                      ) : (
                        <Brain className="w-5 h-5 text-white" />
                      )}
                    </div>

                    <div className={`flex-1 ${message.type === 'user' ? 'text-right' : ''}`}>
                      <div className={`inline-block p-4 rounded-2xl ${
                        message.type === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-white border border-gray-200 text-gray-900'
                      }`}>
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        {message.timestamp.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Suggested Questions */}
            {messages.length <= 1 && (
              <div className="max-w-3xl mx-auto">
                <p className="text-sm text-gray-600 mb-3">Perguntas sugeridas para {departmentName}:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => setInputMessage(suggestion)}
                      className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-all text-left group"
                    >
                      <FileText className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
                      <span className="text-sm text-gray-700 group-hover:text-blue-600">{suggestion}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="bg-white border-t border-gray-200 p-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={`Pergunte ao Agente ${departmentName}...`}
                  className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Enviar
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Conectado ao Núcleo Central | Acesso a dados de {departmentName}
              </p>
            </div>
          </div>
        </>
      )}

      {activeTab === 'team' && (
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl text-gray-900">Gestão de Equipa</h2>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <UserPlus className="w-5 h-5" />
                Convidar Membro
              </button>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
              <h3 className="text-lg text-gray-900 mb-4">Membros do Departamento</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
                      {userName.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">{userName}</p>
                      <p className="text-xs text-gray-600">Responsável do Departamento</p>
                    </div>
                  </div>
                  <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full">Ativo</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h4 className="text-sm text-blue-900 mb-3">Como convidar membros da equipa:</h4>
              <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
                <li>Clique em "Convidar Membro"</li>
                <li>Sistema gera link de convite único</li>
                <li>Envie o link ao membro da equipa</li>
                <li>Membro cria perfil e fica automaticamente associado a {departmentName}</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl text-gray-900 mb-6">Configurações do Departamento</h2>

            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg text-gray-900 mb-4">Informações</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">Departamento</label>
                    <p className="text-gray-900">{departmentName}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Responsável</label>
                    <p className="text-gray-900">{userName}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Estado</label>
                    <p className="text-green-600">Conectado ao Núcleo Central</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg text-gray-900 mb-4">Permissões</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Acesso a dados do departamento</span>
                    <span className="text-sm text-green-600">Ativo</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Conexão ao Núcleo Central</span>
                    <span className="text-sm text-green-600">Ativo</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Convidar membros da equipa</span>
                    <span className="text-sm text-green-600">Ativo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
