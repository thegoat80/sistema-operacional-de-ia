import { useState } from 'react';
import { Brain, Send, Sparkles, TrendingUp, Users, DollarSign, FileText, CheckCircle } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  sources?: string[];
}

export default function AICore() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Olá! Sou o Núcleo Central SOPE da sua empresa. Tenho acesso a informações de todos os departamentos e posso ajudar com perguntas estratégicas, análises e relatórios. Como posso ajudar hoje?',
      timestamp: new Date(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const suggestedQuestions = [
    { text: 'Qual foi a receita deste mês?', icon: DollarSign },
    { text: 'Quantos colaboradores foram contratados este ano?', icon: Users },
    { text: 'Quais projetos estão atrasados?', icon: CheckCircle },
    { text: 'Resumo da atividade dos últimos 7 dias', icon: TrendingUp },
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

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: generateAIResponse(inputMessage),
        timestamp: new Date(),
        sources: ['Departamento Financeiro', 'Base de Conhecimento', 'Documentos Recentes'],
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 1000);

    setInputMessage('');
  };

  const generateAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();

    if (lowerQuestion.includes('receita') || lowerQuestion.includes('financeiro')) {
      return 'Com base nos dados do departamento financeiro, a receita deste mês está em €127,450, representando um crescimento de 15% em relação ao mês anterior. As principais fontes de receita foram: Vendas de produtos (€85,000), Serviços (€32,450) e Consultoria (€10,000).';
    }

    if (lowerQuestion.includes('colaboradores') || lowerQuestion.includes('contratados')) {
      return 'De acordo com o departamento de RH, foram contratados 12 novos colaboradores este ano, distribuídos da seguinte forma: Comercial (5), Operações (4), Marketing (2) e TI (1). A taxa de retenção está em 94%.';
    }

    if (lowerQuestion.includes('projetos') || lowerQuestion.includes('atrasados')) {
      return 'Atualmente existem 3 projetos com atrasos: Projeto Alpha (5 dias de atraso, responsável: Operações), Projeto Beta (2 dias de atraso, responsável: TI) e Projeto Gamma (1 dia de atraso, responsável: Marketing). Já foram notificados os gestores responsáveis.';
    }

    return 'Analisando os dados de todos os departamentos, posso fornecer informações detalhadas sobre diversos aspetos da empresa. Pode fazer perguntas sobre receitas, despesas, colaboradores, projetos, clientes, ou qualquer outro aspeto do negócio. Todas as respostas são baseadas em dados reais da organização.';
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputMessage(question);
  };

  return (
    <div className="flex-1 bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
            <Brain className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl text-gray-900 flex items-center gap-2">
              Núcleo Central SOPE
              <Sparkles className="w-5 h-5 text-yellow-500" />
            </h1>
            <p className="text-sm text-gray-600">Inteligência artificial conectada a todos os departamentos</p>
          </div>
        </div>
      </div>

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
                    : 'bg-gradient-to-br from-blue-600 to-indigo-700'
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

                  {message.sources && (
                    <div className="mt-2 flex items-center gap-2 flex-wrap">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <span className="text-xs text-gray-500">Fontes:</span>
                      {message.sources.map((source, index) => (
                        <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {source}
                        </span>
                      ))}
                    </div>
                  )}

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
            <p className="text-sm text-gray-600 mb-3">Perguntas sugeridas:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {suggestedQuestions.map((question, index) => {
                const Icon = question.icon;
                return (
                  <button
                    key={index}
                    onClick={() => handleSuggestedQuestion(question.text)}
                    className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-all text-left group"
                  >
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
                    <span className="text-sm text-gray-700 group-hover:text-blue-600">{question.text}</span>
                  </button>
                );
              })}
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
              placeholder="Faça uma pergunta sobre a empresa..."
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
            O Núcleo SOPE tem acesso a informações de: RH, Financeiro, Comercial, Marketing, Operações, Jurídico e TI
          </p>
        </div>
      </div>
    </div>
  );
}
