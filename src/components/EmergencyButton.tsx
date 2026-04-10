'use client';

import React, { useState } from 'react';
import { AlertCircle, Loader } from 'lucide-react';
import { useGuardiaStore } from '@/lib/store';
import { useEmergencyNotifications } from '@/lib/hooks';
import { useRouter } from 'next/router';

interface EmergencyButtonProps {
  onEmergencyTriggered?: () => void;
  variant?: 'primary' | 'secondary';
}

export const EmergencyButton: React.FC<EmergencyButtonProps> = ({
  onEmergencyTriggered,
  variant = 'primary'
}) => {
  const router = useRouter();
  const { user, trustedContacts } = useGuardiaStore();
  const { triggerAndNotify, isLoading } = useEmergencyNotifications();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleEmergency = async () => {
    if (!user) {
      alert('Por favor, faça login para usar a emergência');
      return;
    }

    if (trustedContacts.length === 0) {
      const allowContinue = confirm(
        'Você não tem contatos de confiança adicionados.\n\nDeseja continuar mesmo assim? A emergência será registrada, mas seus contatos não serão notificados.\n\nAdicione contatos antes de usar a emergência.'
      );
      if (!allowContinue) return;
    }

    setIsProcessing(true);

    try {
      let location: { latitude: number; longitude: number } | undefined;

      // Tenta obter localização
      if ('geolocation' in navigator) {
        try {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
              timeout: 5000,
              enableHighAccuracy: true,
              maximumAge: 0
            });
          });

          location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          };
        } catch (error) {
          console.log('Localização não disponível, enviando alerta sem coordenadas:', error);
        }
      }

      // Dispara emergência e notifica TODOS os contatos de confiança
      const result = await triggerAndNotify(location);

      // Mostra confirmação inicial
      const contactsOpened = result.notifiedContacts.filter((c) => c.whatsapp).length;
      const queuedContacts = Math.max(result.notifiedContacts.length - contactsOpened, 0);

      if (contactsOpened > 0) {
        alert(
          `🆘 ALERTA INICIADO COM SUCESSO!\n\n✓ Alerta de emergência registrado\n✓ ${contactsOpened}/${result.notifiedContacts.length} contato(s) com WhatsApp aberto\n${
            queuedContacts > 0
              ? `⚠️ ${queuedContacts} contato(s) pendente(s) para envio manual em sequência`
              : '✓ Todos os contatos processados'
          }\n${location ? '✓ Localização compartilhada' : '⚠️ Sem localização'}\n\nContinue na tela de emergência para enviar os próximos contatos com um toque.`
        );
      } else if (result.notifiedContacts.length === 0) {
        alert(
          '⚠️ Alerta registrado, mas nenhum contato foi notificado.\n\nAdicione contatos de confiança para receber notificações.'
        );
      } else {
        alert(
          '⚠️ Falha ao notificar contatos.\n\nSeu alerta foi registrado no sistema. Tente novamente ou ligue 190.'
        );
      }

      // Redireciona para página de emergência para ver detalhes
      if (onEmergencyTriggered) {
        onEmergencyTriggered();
      } else {
        router.push('/emergency');
      }
    } catch (error) {
      console.error('Erro ao enviar alerta:', error);
      alert(
        '❌ Erro ao enviar alerta de emergência.\n\nTente novamente ou ligue 190 (Polícia Militar) ou 180 (Central de Atendimento à Mulher)'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const primaryStyles =
    'w-full h-24 bg-gradient-to-br from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white font-bold text-lg shadow-2xl transform transition hover:scale-105 active:scale-95 rounded-full';
  const secondaryStyles =
    'px-6 py-3 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-semibold rounded-lg shadow-lg transition';

  const buttonClass = variant === 'primary' ? primaryStyles : secondaryStyles;
  const isDisabled = isProcessing || isLoading || !user;

  return (
    <button
      onClick={handleEmergency}
      disabled={isDisabled}
      className={`${buttonClass} disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2`}
      aria-label="Botão de emergência"
      title={
        !user
          ? 'Faça login para usar a emergência'
          : trustedContacts.length === 0
            ? 'Adicione contatos de confiança primeiro'
            : 'Clique para iniciar o envio de emergência por WhatsApp'
      }
    >
      {isProcessing || isLoading ? (
        <>
          <Loader size={variant === 'primary' ? 32 : 20} className="animate-spin" />
          <span>Enviando...</span>
        </>
      ) : (
        <>
          <AlertCircle size={variant === 'primary' ? 32 : 20} />
          <span>EMERGÊNCIA</span>
        </>
      )}
    </button>
  );
};

export default EmergencyButton;
