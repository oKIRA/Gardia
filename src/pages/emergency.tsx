import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Header } from '@/components/Header';
import { AlertCircle, Loader, PhoneCall } from 'lucide-react';
import { useGuardiaStore } from '@/lib/store';
import { useEmergencyNotifications } from '@/lib/hooks';
import { EmergencyConfirmation } from '@/components/EmergencyConfirmation';
import { EmergencyButton } from '@/components/EmergencyButton';

export default function EmergencyPage() {
  const router = useRouter();
  const { lastEmergencyResult } = useGuardiaStore();
  const { retryNotification, sendNextQueued, isLoading, distributionStatus } =
    useEmergencyNotifications();
  const [status, setStatus] = useState<'idle' | 'done'>('idle');

  useEffect(() => {
    if (distributionStatus) {
      setStatus('done');
    }
  }, [distributionStatus]);

  const handleLogout = () => {
    router.push('/');
  };

  const handleRetry = async (contactId: string): Promise<boolean> => {
    try {
      const result = await retryNotification(contactId);
      return result;
    } catch (err) {
      console.error('Erro ao reenviar:', err);
      return false;
    }
  };

  return (
    <div className="min-h-screen bg-red-50 pb-24">
      <Header title="Emergência" showMenu={false} />

      <main className="p-6 pt-12">
        {/* Success/Done State */}
        {status === 'done' && distributionStatus && (
          <EmergencyConfirmation
            result={distributionStatus}
            onRetry={handleRetry}
            onSendNext={sendNextQueued}
            onBack={() => router.push('/')}
            isRetrying={isLoading}
          />
        )}

        {/* Initial state */}
        {status === 'idle' && !distributionStatus && (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <AlertCircle className="text-danger" size={64} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Acionar Alerta</h2>
                <p className="text-gray-600">
                  O primeiro WhatsApp abre automaticamente. Os demais podem ser enviados em
                  sequencia com um toque para funcionar melhor no celular.
                </p>
              </div>
            </div>

            <EmergencyButton variant="secondary" />

            <div className="bg-white rounded-lg shadow-md p-5 space-y-3">
              <h3 className="font-bold text-gray-800">Atalho imediato</h3>
              <a
                href="tel:190"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
              >
                <PhoneCall size={18} />
                Ligar para 190
              </a>
            </div>
          </div>
        )}

        {status === 'idle' && lastEmergencyResult && !distributionStatus && (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <AlertCircle className="text-danger" size={64} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Atualizando status...</h2>
              <p className="text-gray-600">Carregando o resultado do ultimo alerta.</p>
              <Loader className="animate-spin text-primary mx-auto mt-4" size={30} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
