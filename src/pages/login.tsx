import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { Shield, Mail, Lock } from 'lucide-react';
import { auth, isFirebaseConfigured } from '@/lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useGuardiaStore } from '@/lib/store';
import { generateAnonymousId, isValidEmail } from '@/lib/security';

export default function LoginPage() {
  const router = useRouter();
  const { setUser, setAuthenticated } = useGuardiaStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [mode, setMode] = useState<'login' | 'signup' | 'anonymous'>('anonymous');

  const handleAnonymousAccess = async () => {
    const anonId = generateAnonymousId();
    localStorage.setItem('guardia_anon_id', anonId);

    setUser({
      id: anonId,
      created_at: new Date().toISOString(),
      is_anonymous: true
    });
    setAuthenticated(true);
    router.push('/');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!isFirebaseConfigured || !auth) {
        throw new Error('Firebase nao configurado. Preencha o arquivo .env.local.');
      }

      if (!isValidEmail(email)) {
        throw new Error('Email inválido');
      }

      if (password.length < 6) {
        throw new Error('Senha deve ter no mínimo 6 caracteres');
      }

      const { user } = await signInWithEmailAndPassword(auth, email, password);

      if (user) {
        setUser({
          id: user.uid,
          email: user.email ?? undefined,
          created_at: user.metadata.creationTime || '',
          is_anonymous: false
        });
        setAuthenticated(true);
        router.push('/');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao fazer login');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!isFirebaseConfigured || !auth) {
        throw new Error('Firebase nao configurado. Preencha o arquivo .env.local.');
      }

      if (!isValidEmail(email)) {
        throw new Error('Email inválido');
      }

      if (password.length < 6) {
        throw new Error('Senha deve ter no mínimo 6 caracteres');
      }

      const { user } = await createUserWithEmailAndPassword(auth, email, password);

      if (user) {
        setUser({
          id: user.uid,
          email: user.email ?? undefined,
          created_at: user.metadata.creationTime || '',
          is_anonymous: false
        });
        setAuthenticated(true);
        setError('Verifique seu email para confirmar o cadastro');
        setTimeout(() => router.push('/'), 3000);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao fazer cadastro');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Shield className="w-16 h-16 mx-auto mb-4 text-white" />
          <h1 className="text-4xl font-bold text-white mb-2">Guardiã</h1>
          <p className="text-white text-opacity-90">Proteção. Segurança. Dignidade.</p>
        </div>

        {/* Cards */}
        <div className="space-y-4 mb-8">
          {/* Anonymous Access */}
          <button
            onClick={handleAnonymousAccess}
            className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-4 rounded-lg transition border-2 border-white border-opacity-30 font-semibold"
          >
            <p className="mb-1">👤 Acessar Anonimamente</p>
            <p className="text-sm text-white text-opacity-80">Sem cadastro necessário</p>
          </button>
        </div>

        {/* Auth Forms */}
        <div className="bg-white rounded-lg shadow-2xl p-6">
          {/* Mode Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`flex-1 py-2 font-bold rounded-lg transition ${
                mode === 'login'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => {
                setMode('signup');
                setError('');
              }}
              className={`flex-1 py-2 font-bold rounded-lg transition ${
                mode === 'signup'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Cadastro
            </button>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={mode === 'login' ? handleLogin : handleSignup} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                  disabled={isLoading}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading
                ? 'Processando...'
                : mode === 'login'
                  ? 'Entrar'
                  : 'Criar Conta'}
            </button>
          </form>

          <p className="text-center text-gray-600 text-sm mt-4">
            {mode === 'login'
              ? "Não tem conta? "
              : 'Já tem conta? '}
            <button
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              className="text-primary hover:underline font-semibold"
            >
              {mode === 'login' ? 'Cadastre-se' : 'Faça login'}
            </button>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-white text-opacity-80 text-xs mt-6">
          Sua privacidade é prioridade. Seus dados são confidenciais e nunca serão compartilhados.
        </p>
      </div>
    </div>
  );
}
