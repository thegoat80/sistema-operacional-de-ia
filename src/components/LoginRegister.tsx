import React, { useState } from 'react';
import { Bot, KeyRound, Mail, Building2, User, Eye, EyeOff, Loader2 } from 'lucide-react';

interface LoginRegisterProps {
  initialMode: 'login' | 'register';
  onBackToHome: () => void;
  onSuccess: (userData: any, companyData: any, isNewUser: boolean) => void;
}

export default function LoginRegister({ initialMode, onBackToHome, onSuccess }: LoginRegisterProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  
  const [showPass, setShowPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    if (mode === 'register') {
      if (!companyName || !ownerName) {
        setErrorMsg('Nome da empresa e Responsável são obrigatórios para inscrição.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('As palavras-passe não coincidem.');
        return;
      }
    }

    setLoading(true);

    try {
      if (mode === 'register') {
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ companyName, ownerName, email, password }),
        });
        const resData = await response.json();
        if (!response.ok || resData.error) {
          throw new Error(resData.error || 'Erro ao criar conta empresarial.');
        }
        onSuccess(resData.user, resData.company, true);
      } else {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        const resData = await response.json();
        if (!response.ok || resData.error) {
          throw new Error(resData.error || 'Palavra-passe inválida ou utilizador inexistente.');
        }
        // If they log in, we can jump them straight to the main app dashboard
        onSuccess(resData.user, resData.company, false);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Houve uma falha inesperada de comunicação.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="auth-root" className="min-h-screen bg-neutral-900 text-neutral-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div id="auth-card" className="sm:mx-auto sm:w-full sm:max-w-md bg-neutral-950 p-8 sm:p-10 rounded-2xl border border-neutral-800 shadow-2xl relative">
        
        {/* Top Branding Header */}
        <div className="flex flex-col items-center mb-8">
          <button 
            onClick={onBackToHome}
            className="w-12 h-12 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center shadow-lg mb-4 hover:scale-105 transition-transform"
          >
            <Bot className="w-7 h-7 text-white" />
          </button>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            {mode === 'login' ? 'Entre na sua Conta' : 'Registe a sua Empresa'}
          </h2>
          <p className="text-xs text-neutral-400 mt-1.5 font-mono uppercase tracking-widest">
            {mode === 'login' ? 'Aceder ao AI Operating System' : 'Iniciar 14 dias de Teste Gratuito'}
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 font-mono">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {mode === 'register' && (
            <>
              {/* Company Name */}
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Nome da Empresa</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ex: Mundial Logística Lda"
                    className="block w-full pl-10 pr-3 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>
              </div>

              {/* Owner Name */}
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Nome do Responsável</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Ex: Ana Silva"
                    className="block w-full pl-10 pr-3 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>
              </div>
            </>
          )}

          {/* Email Address */}
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">Email Corporativo</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nome@empresa.com"
                className="block w-full pl-10 pr-3 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">Palavra-passe</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                <KeyRound className="w-4 h-4" />
              </div>
              <input
                type={showPass ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="block w-full pl-10 pr-10 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-500 hover:text-neutral-300"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mode === 'register' && (
            /* Confirm Password */
            <div>
              <label className="block text-xs font-semibold text-neutral-400 mb-1">Confirmar Palavra-passe</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="block w-full pl-10 pr-3 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm placeholder-neutral-500 text-white focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>
            </div>
          )}

          {mode === 'login' && (
            <div className="flex items-center justify-between text-xs font-medium pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-neutral-400 hover:text-white">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="rounded bg-neutral-900 border-neutral-800 text-teal-500 focus:ring-0 focus:ring-offset-0 w-3.5 h-3.5"
                />
                Lembrar-me neste browser
              </label>
              <button 
                type="button"
                onClick={() => alert("As credenciais foram memorizadas de forma temporária. Caso tenha esquecido da palavra de passe do seu utilizador mock, use qualquer outro email para efetuar login imediato na plataforma.")}
                className="text-teal-400 hover:text-teal-300 transition-colors font-semibold"
              >
                Esqueci-me da senha?
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-neutral-950 font-bold hover:brightness-110 disabled:opacity-55 active:scale-95 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                A processar autenticação...
              </>
            ) : mode === 'login' ? (
              'Entrar'
            ) : (
              'Criar Minha Conta'
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-neutral-800/80 text-center text-xs text-neutral-400">
          {mode === 'login' ? (
            <span>
              Ainda não possui conta registada?{' '}
              <button 
                onClick={() => setMode('register')}
                className="text-teal-400 font-bold hover:underline"
              >
                Inscreva-se grátis
              </button>
            </span>
          ) : (
            <span>
              Já tem conta criada?{' '}
              <button 
                onClick={() => setMode('login')}
                className="text-teal-400 font-bold hover:underline"
              >
                Faça Login
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
