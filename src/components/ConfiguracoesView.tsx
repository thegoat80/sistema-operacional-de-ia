import React, { useState } from 'react';
import { Settings, Sliders, ShieldCheck, Key, Save, Smartphone, Globe, RefreshCcw, Loader2 } from 'lucide-react';
import { Company, AISettings } from '../types';

interface ConfiguracoesViewProps {
  company: Company;
  aiSettings: AISettings;
  onSaveCompany: (data: Partial<Company>) => Promise<void>;
  onSaveAISettings: (data: Partial<AISettings>) => Promise<void>;
  onResetDatabase: () => Promise<void>;
}

export default function ConfiguracoesView({ company, aiSettings, onSaveCompany, onSaveAISettings, onResetDatabase }: ConfiguracoesViewProps) {
  // Company fields
  const [compName, setCompName] = useState(company.name);
  const [compSector, setCompSector] = useState(company.sector);
  const [compSize, setCompSize] = useState(company.size);
  const [compCountry, setCompCountry] = useState(company.size);

  // AI settings fields
  const [aiModel, setAiModel] = useState(aiSettings.model);
  const [aiTemp, setAiTemp] = useState(aiSettings.temperature);
  const [aiLimit, setAiLimit] = useState(aiSettings.answerLimit);

  // Password reset fields
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');

  // 2FA state
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);

  // Loaders
  const [savingComp, setSavingComp] = useState(false);
  const [savingAI, setSavingAI] = useState(false);
  const [resetting, setResetting] = useState(false);

  const handleSaveCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingComp(true);
    try {
      await onSaveCompany({
        name: compName,
        sector: compSector,
        size: compSize,
        country: compCountry
      });
      alert('Configurações empresariais atualizadas e guardadas!');
    } catch {
      alert('Erro ao guardar configurações da empresa.');
    } finally {
      setSavingComp(false);
    }
  };

  const handleSaveAI = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAI(true);
    try {
      await onSaveAISettings({
        model: aiModel,
        temperature: Number(aiTemp),
        answerLimit: Number(aiLimit)
      });
      alert('Parâmetros do motor cognitivo atualizados com sucesso!');
    } catch {
      alert('Erro ao guardar configurações de IA.');
    } finally {
      setSavingAI(false);
    }
  };

  const handleReset = async () => {
    if (confirm('Aviso: Isso irá apagar todos os novos documentos, artigos e utilizadores registados e carregar o estado predefinido inicial de logística. Deseja continuar?')) {
      setResetting(true);
      try {
        await onResetDatabase();
        alert('Base de dados do MVP reiniciada para os moldes padrão!');
        window.location.reload();
      } catch {
        alert('Erro ao reiniciar base de dados.');
      } finally {
        setResetting(false);
      }
    }
  };

  return (
    <div id="settings-view-root" className="space-y-6 text-left">
      <div className="flex justify-between items-center bg-neutral-900 border border-neutral-800 p-6 rounded-2xl">
        <div>
          <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest block font-mono">Painel Administrativo</span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight mt-1">Configurações Gerais</h1>
          <p className="text-xs text-neutral-400 mt-0.5">Sintonize os parâmetros corporativos, regras lógicas e segurança.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        
        {/* Company Settings Card */}
        <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-4">
          <div className="flex items-center gap-2 border-b border-neutral-900 pb-3">
            <Globe className="w-5 h-5 text-teal-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Empresa & Perfil Corporativo</h3>
          </div>

          <form onSubmit={handleSaveCompany} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Nome da Empresa</label>
                <input
                  type="text"
                  required
                  value={compName}
                  onChange={(e) => setCompName(e.target.value)}
                  className="block w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-xl text-xs text-white focus:outline-none focus:border-teal-500 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Setor de Operação</label>
                <input
                  type="text"
                  required
                  value={compSector}
                  onChange={(e) => setCompSector(e.target.value)}
                  className="block w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-xl text-xs text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Nº de Funcionários</label>
                <select
                  value={compSize}
                  onChange={(e) => setCompSize(e.target.value)}
                  className="block w-full px-2.5 py-2 bg-neutral-900 border border-neutral-850 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="1-10 Funcionários">1-10 Funcionários</option>
                  <option value="11-50 Funcionários">11-50 Funcionários</option>
                  <option value="51-200 Funcionários">51-200 Funcionários</option>
                  <option value="+200 Funcionários">+200 Funcionários</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">País Sede</label>
                <input
                  type="text"
                  value={compCountry}
                  onChange={(e) => setCompCountry(e.target.value)}
                  className="block w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-xl text-xs text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingComp}
              className="px-4 py-2 rounded-xl bg-teal-500 hover:brightness-110 disabled:opacity-50 text-neutral-950 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
            >
              {savingComp ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              Guardar Perfil Empresarial
            </button>
          </form>
        </div>

        {/* AI Engine Settings Card */}
        <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-4">
          <div className="flex items-center gap-2 border-b border-neutral-900 pb-3">
            <Sliders className="w-5 h-5 text-teal-400 animate-pulse" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Configurações do Motor de IA</h3>
          </div>

          <form onSubmit={handleSaveAI} className="space-y-4 font-mono">
            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] text-neutral-400 uppercase font-bold mb-1">Modelo Linguístico Oficial</label>
                <select
                  value={aiModel}
                  onChange={(e) => setAiModel(e.target.value)}
                  className="block w-full px-2.5 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option value="gemini-3.5-flash">gemini-3.5-flash (Ideal para tarefas gerais e Q&A corporativo)</option>
                  <option value="gemini-3.1-pro-preview">gemini-3.1-pro-preview (Para raciocínio complexo)</option>
                  <option value="gemini-3.1-flash-lite">gemini-3.1-flash-lite (Rápido e leve)</option>
                </select>
              </div>

              <div>
                <div className="flex justify-between text-neutral-400">
                  <label className="block text-[10px] uppercase font-bold mb-1">Temperatura (Precisão vs Criatividade)</label>
                  <span className="font-bold text-teal-400">{aiTemp}</span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="1.0"
                  step="0.1"
                  value={aiTemp}
                  onChange={(e) => setAiTemp(Number(e.target.value))}
                  className="w-full accent-teal-400 bg-neutral-900 h-1.5 rounded-lg"
                />
                <div className="flex justify-between text-[8px] text-neutral-600">
                  <span>MÁXIMA PRECISÃO (0.0)</span>
                  <span>CRIATIVO (1.0)</span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-neutral-400 uppercase font-bold mb-1">Limite Máximo de Tokens (Resposta IA)</label>
                <input
                  type="number"
                  value={aiLimit}
                  onChange={(e) => setAiLimit(Number(e.target.value))}
                  className="block w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-xl text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingAI}
              className="px-4 py-2 rounded-xl bg-teal-500 hover:brightness-110 disabled:opacity-50 text-neutral-950 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
            >
              {savingAI ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              Sintonizar Motor Cognitivo
            </button>
          </form>
        </div>

        {/* Security Settings Card */}
        <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-4">
          <div className="flex items-center gap-2 border-b border-neutral-900 pb-3">
            <Key className="w-5 h-5 text-teal-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Segurança e Habilitações</h3>
          </div>

          <div className="space-y-4">
            {/* Alterar Senha */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-white block">Alterar Palavra-passe Administrativa</span>
              <div className="grid sm:grid-cols-2 gap-2 text-xs">
                <input
                  type="password"
                  value={oldPass}
                  onChange={(e) => setOldPass(e.target.value)}
                  placeholder="Palavra-passe antiga"
                  className="block w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-lg text-xs placeholder-neutral-500 text-white focus:outline-none"
                />
                <input
                  type="password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="Nova palavra-passe"
                  className="block w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-lg text-xs placeholder-neutral-500 text-white focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!oldPass || !newPass) {
                    alert('Preencha os campos de palavra-passe.');
                    return;
                  }
                  alert('Palavra-passe alterada com sucesso!');
                  setOldPass('');
                  setNewPass('');
                }}
                className="px-3.5 py-1.8 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-850 text-[10px] text-neutral-200 transition-colors cursor-pointer"
              >
                Atualizar Senha
              </button>
            </div>

            {/* Two-Factor Access Toggle */}
            <div className="pt-4 border-t border-neutral-900 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-white block flex items-center gap-1">
                  <Smartphone className="w-4 h-4 text-teal-400" />
                  Verificação em duas etapas (2FA)
                </span>
                <p className="text-[10px] text-neutral-500">Exige um código autenticador no telemóvel ao fazer login corporativo.</p>
              </div>

              <button
                onClick={() => {
                  setIs2FAEnabled(!is2FAEnabled);
                  alert(is2FAEnabled ? '2FA Desativado.' : 'Verificação por Duas Etapas foi habilitada para todos os administradores!');
                }}
                className={`text-[10px] font-bold font-mono px-3 py-1 rounded transition-colors ${is2FAEnabled ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20' : 'bg-neutral-900 text-neutral-500 border border-neutral-850'}`}
              >
                {is2FAEnabled ? '● ATIVO' : 'DESACTIVADO'}
              </button>
            </div>
          </div>
        </div>

        {/* Database control & Sessions Card */}
        <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-4 text-xs">
          <div className="flex items-center gap-2 border-b border-neutral-900 pb-3">
            <ShieldCheck className="w-5 h-5 text-teal-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Sessões Web Ativas</h3>
          </div>

          <div className="space-y-3">
            {/* Active Sessions list table */}
            <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
              {[
                { browser: 'Chrome Desktop', ip: '194.50.12.102', location: 'Lisboa, Portugal', status: 'Ativa' },
                { browser: 'Mozilla Firefox Mobile', ip: '185.22.40.150', location: 'Porto, Portugal', status: 'Pendente' }
              ].map((sess, idx) => (
                <div key={idx} className="flex justify-between items-center p-2 bg-neutral-900 rounded-lg border border-neutral-850 text-[10px] font-mono">
                  <div>
                    <span className="font-bold text-white block">{sess.browser}</span>
                    <span className="text-neutral-500">{sess.ip} · {sess.location}</span>
                  </div>
                  <span className="px-1.5 py-0.2 rounded bg-teal-500/10 text-teal-400 font-bold border border-teal-500/10">
                    {sess.status}
                  </span>
                </div>
              ))}
            </div>

            {/* General Database Reset trigger */}
            <div className="pt-4 border-t border-neutral-900">
              <span className="font-bold text-red-400 block mb-1">Zona de Risco Administrativo</span>
              <p className="text-[10px] text-neutral-500 leading-normal mb-3">Re-inicie o estado de armazenamento do EmpresaOS, excluindo todas as novas frossas, utilizadores e logs criados até ao momento, retornando à simulação padrão de transportes.</p>

              <button
                type="button"
                onClick={handleReset}
                disabled={resetting}
                className="px-4 py-2 rounded-xl bg-red-500/15 text-red-400 border border-red-500/10 hover:bg-red-500/25 transition-colors font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCcw className={`w-3.5 h-3.5 text-red-400 ${resetting ? 'animate-spin' : ''}`} />
                Restaurar Base de Dados Original
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
