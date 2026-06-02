import React, { useState } from 'react';
import { Bot, Zap, Clock, ToggleLeft, ToggleRight, Play, Loader2, Sparkles, Check, FileDown, Eye } from 'lucide-react';
import { Automation } from '../types';

interface AutomacoesViewProps {
  automations: Automation[];
  onToggleAutomation: (id: string) => Promise<void>;
  onRunAutomation: (id: string) => Promise<{ success: boolean; result: string }>;
}

export default function AutomacoesView({ automations, onToggleAutomation, onRunAutomation }: AutomacoesViewProps) {
  const [runningId, setRunningId] = useState<string | null>(null);
  const [resultText, setResultText] = useState<string | null>(null);
  const [resultTitle, setResultTitle] = useState('');

  const handleRun = async (aut: Automation) => {
    setRunningId(aut.id);
    setResultText(null);
    setResultTitle(aut.name);

    try {
      const res = await onRunAutomation(aut.id);
      if (res && res.success) {
        setResultText(res.result);
      } else {
        alert('Houve uma falha na ligação de automação.');
      }
    } catch (err) {
      alert('Erro ao forçar a tarefa automática.');
    } finally {
      setRunningId(null);
    }
  };

  return (
    <div id="automations-view-root" className="space-y-6">
      <div className="flex justify-between items-center bg-neutral-900 border border-neutral-800 p-6 rounded-2xl text-left">
        <div>
          <span className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest block">Motores Autónomos</span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight mt-1">Gatilhos & Automações de IA</h1>
          <p className="text-xs text-neutral-400 mt-0.5 font-mono">Trabalhos automáticos de IA para poupar tempo operacional.</p>
        </div>
      </div>

      {/* Grid of existing automations */}
      <div id="automations-grid-list" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        {automations.map((aut) => {
          const isActive = aut.status === 'Ativo';
          const isTriggeringNow = runningId === aut.id;
          
          return (
            <div 
              key={aut.id} 
              className={`p-6 rounded-2xl border bg-neutral-950 flex flex-col justify-between h-72 transition-all relative overflow-hidden ${isActive ? 'border-neutral-800 hover:border-teal-500/30 shadow-lg shadow-teal-500/2' : 'border-neutral-900 opacity-60'}`}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${isActive ? 'bg-teal-500/10 text-teal-400' : 'bg-neutral-900 text-neutral-600'}`}>
                    <Bot className="w-5.5 h-5.5" />
                  </div>

                  {/* Toggle controls button */}
                  <button
                    onClick={() => onToggleAutomation(aut.id)}
                    className="p-1 rounded text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    title={isActive ? 'Pausar automação' : 'Ativar automação'}
                  >
                    {isActive ? (
                      <ToggleRight className="w-8 h-8 text-teal-400" />
                    ) : (
                      <ToggleLeft className="w-8 h-8 text-neutral-600" />
                    )}
                  </button>
                </div>

                <div className="space-y-1">
                  <h3 className="font-bold text-white text-sm flex items-center gap-1.5">
                    {aut.name}
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping" />}
                  </h3>
                  <div className="flex items-center gap-1 text-[10px] text-neutral-500 font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Frequência: {aut.frequency}</span>
                  </div>
                </div>

                <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed">
                  {aut.description}
                </p>
              </div>

              {/* Run controls footer row */}
              <div className="pt-4 border-t border-neutral-900 mt-3 flex justify-between items-center text-xs">
                <div className="text-[10px] text-neutral-500 font-mono text-left">
                  <span>Último Ciclo:</span>
                  <span className="block font-bold text-neutral-300">{aut.lastRun || 'Por executar'}</span>
                </div>

                <button
                  onClick={() => handleRun(aut)}
                  disabled={isTriggeringNow || !isActive}
                  className="px-3.5 py-1.8 rounded-xl bg-teal-500 disabled:bg-neutral-900 enabled:hover:brightness-110 disabled:text-neutral-600 text-neutral-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md active:scale-95 disabled:pointer-events-none cursor-pointer"
                >
                  {isTriggeringNow ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-neutral-950" />
                      A correr...
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-neutral-950 fill-neutral-950" />
                      Executar Agora
                    </>
                  )}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* RESULT/Briefing DISPLAY MODAL OVERLAY */}
      {resultText && (
        <div id="briefing-modal" className="fixed inset-0 bg-neutral-950/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-850 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 text-left shadow-2xl relative">
            <div className="flex justify-between items-start border-b border-neutral-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                  <Sparkles className="w-5 h-5 text-teal-400 animate-spin" />
                </div>
                <div>
                  <span className="text-[9px] font-mono font-bold text-teal-400 uppercase tracking-widest block leading-none">EXECUTOR DE TAREFA IA</span>
                  <h3 className="text-base font-bold text-white mt-1">Briefing Gerado: {resultTitle}</h3>
                </div>
              </div>
              <button
                onClick={() => setResultText(null)}
                className="text-xs font-mono font-bold text-neutral-400 hover:text-white bg-neutral-950 border border-neutral-850 px-2.5 py-1 rounded"
              >
                FECHAR GATILHO
              </button>
            </div>

            {/* Markdown briefing output details */}
            <div className="p-5 bg-neutral-950 rounded-2xl border border-neutral-850 text-xs text-neutral-300 leading-relaxed max-h-96 overflow-y-auto space-y-3 font-mono">
              {resultText.split('\n').map((para, i) => {
                if (para.startsWith('###')) {
                  return <h4 key={i} className="text-teal-400 font-bold mt-4 first:mt-0 text-sm">{para.replace('###', '')}</h4>;
                }
                if (para.startsWith('-')) {
                  return (
                    <div key={i} className="flex gap-2 items-start pl-2">
                      <span className="text-teal-400 font-bold shrink-0">•</span>
                      <span>{para.replace('-', '').trim()}</span>
                    </div>
                  );
                }
                return <p key={i} className="whitespace-pre-wrap">{para}</p>;
              })}
            </div>

            <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono">
              <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                DADOS EXPORTADOS PARA O EMAIL DO GESTOR
              </span>
              <button
                onClick={() => {
                  const blob = new Blob([resultText], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `Briefing_${resultTitle.replace(/\s+/g, '_')}.txt`;
                  a.click();
                }}
                className="text-teal-400 hover:text-white flex items-center gap-1 bg-neutral-950 px-2 py-1 rounded border border-neutral-850"
              >
                <FileDown className="w-3.5 h-3.5" />
                Baixar TXT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
