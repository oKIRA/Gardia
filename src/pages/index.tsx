import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useGuardiaStore } from '@/lib/store';
import { useIsAdmin } from '@/lib/hooks';
import { generateAnonymousId } from '@/lib/security';
import { Header } from '@/components/Header';
import { EmergencyButton } from '@/components/EmergencyButton';
import { Phone, BookOpen, Users, Shield } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, setUser, setAuthenticated, logout } =
    useGuardiaStore();
  const { isAdmin } = useIsAdmin();
  const [showOptions, setShowOptions] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Permite usuária anônima
      const anonId = localStorage.getItem('guardia_anon_id');
      if (!anonId) {
        const newAnonId = generateAnonymousId();
        localStorage.setItem('guardia_anon_id', newAnonId);
        setUser({
          id: newAnonId,
          created_at: new Date().toISOString(),
          is_anonymous: true
        });
      }
      setAuthenticated(true);
    }
  }, [isLoading, isAuthenticated, setUser, setAuthenticated]);

  const handleLogout = () => {
    logout();
    localStorage.removeItem('guardia_anon_id');
    router.push('/login');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary to-secondary">
        <div className="text-center">
          <Shield className="text-white mx-auto mb-4 animate-pulse" size={48} />
          <p className="text-white text-lg">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light pb-24">
      <Header title="Início" onLogout={handleLogout} showAdminLink={isAdmin} />

      <main className="pb-24">
        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white p-6">
          <h2 className="text-2xl font-bold mb-2">Bem-vinda ao Guardiã</h2>
          <p className="text-sm text-white text-opacity-90">
            Um espaço seguro e sigiloso para você
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Botão de Emergência Grande */}
          <div className="pt-4">
            <EmergencyButton variant="primary" />
            <p className="text-center text-sm text-gray-600 mt-3">
              💡 Você pode pedir ajuda a qualquer momento
            </p>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-4">
            <Link href="/resources">
              <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition cursor-pointer">
                <Phone className="mx-auto mb-3 text-info" size={32} />
                <h3 className="font-semibold text-gray-800 text-sm">Telefones Úteis</h3>
              </div>
            </Link>

            <Link href="/content">
              <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition cursor-pointer">
                <BookOpen className="mx-auto mb-3 text-warning" size={32} />
                <h3 className="font-semibold text-gray-800 text-sm">Conteúdo</h3>
              </div>
            </Link>

            <Link href="/contacts">
              <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition cursor-pointer">
                <Users className="mx-auto mb-3 text-success" size={32} />
                <h3 className="font-semibold text-gray-800 text-sm">Meus Contatos</h3>
              </div>
            </Link>

            <Link href="/settings">
              <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition cursor-pointer">
                <Shield className="mx-auto mb-3 text-secondary" size={32} />
                <h3 className="font-semibold text-gray-800 text-sm">Segurança</h3>
              </div>
            </Link>
          </div>

          {/* Info Cards */}
          <div className="bg-blue-50 border-l-4 border-info p-4 rounded">
            <h4 className="font-bold text-gray-800 mb-2">💙 Modo Camuflado</h4>
            <p className="text-sm text-gray-700">
              O app pode ser configurado para parecer um aplicativo comum, protegendo sua privacidade.
            </p>
          </div>

          <div className="bg-green-50 border-l-4 border-success p-4 rounded">
            <h4 className="font-bold text-gray-800 mb-2">✓ Sem Rastreamento</h4>
            <p className="text-sm text-gray-700">
              Seus dados não são rastreados ou compartilhados. Sua privacidade é prioridade.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
