import React from 'react';
import { Header } from '@/components/Header';
import { TrustedContacts } from '@/components/TrustedContacts';
import { useRouter } from 'next/router';

export default function ContactsPage() {
  const router = useRouter();

  const handleLogout = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-light pb-24">
      <Header title="Contatos de Confiança" onLogout={handleLogout} />

      <main className="p-6">
        <TrustedContacts />

        <div className="mt-8 bg-blue-50 border-l-4 border-info p-4 rounded">
          <h4 className="font-bold text-gray-800 mb-2">💡 Por que adicionar contatos?</h4>
          <p className="text-sm text-gray-700">
            Seus contatos de confiança serão notificados imediatamente quando você ativar a emergência.
            Eles receberão sua localização e poderão ajudá-la rapidamente.
          </p>
        </div>
      </main>
    </div>
  );
}
