'use client';

import React from 'react';
import { Check, AlertCircle, RefreshCw } from 'lucide-react';
import { EmergencyDistributionResult } from '@/types/emergency';
import { ContactActionButtons } from './ContactActionButtons';

interface EmergencyConfirmationProps {
  result: EmergencyDistributionResult;
  onRetry?: (contactId: string) => Promise<boolean>;
  onBack?: () => void;
  isRetrying?: boolean;
}

export const EmergencyConfirmation: React.FC<EmergencyConfirmationProps> = ({
  result,
  onRetry,
  onBack,
  isRetrying = false
}) => {
  const [retryingContactId, setRetryingContactId] = React.useState<string | null>(null);

  const handleRetry = async (contactId: string) => {
    if (!onRetry) return;

    setRetryingContactId(contactId);
    try {
      await onRetry(contactId);
    } finally {
      setRetryingContactId(null);
    }
  };

  const hasFailures = result.notifiedContacts.some((c) => !c.whatsapp && !c.sms);

  return (
    <div className="space-y-6">
      {/* Status Geral */}
      <div
        className={`rounded-lg shadow-md p-6 text-center ${
          result.successCount > 0 ? 'bg-green-50 border-l-4 border-success' : 'bg-yellow-50 border-l-4 border-warning'
        }`}
      >
        <div className="flex justify-center mb-3">
          {result.successCount > 0 ? (
            <Check className="text-success" size={48} />
          ) : (
            <AlertCircle className="text-warning" size={48} />
          )}
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {result.successCount > 0 ? '🆘 Alerta Enviado!' : '⚠️ Alerta com Problemas'}
        </h2>

        <p className="text-gray-700 mb-4">
          {result.successCount > 0
            ? `${result.successCount} contato(s) notificado(s) com sucesso`
            : 'Não conseguimos notificar seus contatos'}
        </p>

        {result.location && (
          <a
            href={`https://maps.google.com/maps?q=${result.location.latitude},${result.location.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-info hover:underline font-semibold inline-block"
          >
            📍 Ver localização no mapa
          </a>
        )}
      </div>

      {/* Lista de Contatos */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-primary text-white px-6 py-4">
          <h3 className="font-bold text-lg">
            Status dos Contatos ({result.notifiedContacts.length})
          </h3>
        </div>

        <div className="divide-y divide-gray-200">
          {result.notifiedContacts.length === 0 ? (
            <div className="p-6 text-center text-gray-600">
              <p>Nenhum contato adicionado</p>
              <p className="text-sm text-gray-500 mt-2">
                Adicione contatos de confiança para receber notificações
              </p>
            </div>
          ) : (
            result.notifiedContacts.map((contact) => (
              <div key={contact.id} className="p-4 hover:bg-gray-50 transition">
                {/* Contact Info */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-800">{contact.name}</h4>
                    <p className="text-sm text-gray-600">{contact.phone}</p>
                  </div>
                </div>

                {/* Notification Status */}
                <div className="flex gap-3 flex-wrap mb-3">
                  {/* WhatsApp Status */}
                  <div
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium ${
                      contact.whatsapp
                        ? 'bg-success bg-opacity-20 text-success'
                        : 'bg-red-100 bg-opacity-50 text-red-700'
                    }`}
                  >
                    {contact.whatsapp ? <Check size={16} /> : <AlertCircle size={16} />}
                    WhatsApp {contact.whatsapp ? 'Enviado' : 'Falhou'}
                  </div>

                  <div
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium ${
                      contact.sms
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {contact.sms ? <Check size={16} /> : <AlertCircle size={16} />}
                    SMS {contact.sms ? 'Usado' : 'Disponivel'}
                  </div>
                </div>

                <ContactActionButtons
                  phone={contact.phone}
                  name={contact.name}
                  compact={true}
                  showLabels={true}
                />

                {/* Retry Button */}
                {!contact.whatsapp && onRetry && (
                  <button
                    onClick={() => handleRetry(contact.id)}
                    disabled={retryingContactId === contact.id || isRetrying}
                    className="text-xs font-semibold text-primary hover:underline disabled:opacity-50 flex items-center gap-1"
                  >
                    <RefreshCw
                      size={14}
                      className={retryingContactId === contact.id ? 'animate-spin' : ''}
                    />
                    Reenviar
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 flex-col">
        <button
          onClick={onBack}
          className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-lg transition"
        >
          Voltar ao Início
        </button>

        {hasFailures && onRetry && (
          <button
            onClick={() => {
              result.notifiedContacts.forEach((contact) => {
                if (!contact.whatsapp) {
                  handleRetry(contact.id);
                }
              });
            }}
            disabled={isRetrying}
            className="w-full bg-secondary hover:bg-opacity-80 text-white font-bold py-3 rounded-lg transition bg-opacity-70 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <RefreshCw size={20} className={isRetrying ? 'animate-spin' : ''} />
            Reenviar Todos
          </button>
        )}
      </div>

      {/* Help Text */}
      <div className="bg-blue-50 border-l-4 border-info p-4 rounded">
        <h4 className="font-bold text-gray-800 mb-2">ℹ️ Próximos Passos</h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>✓ Dirija-se a um local seguro se possível</li>
          <li>✓ Ligue para a polícia (190) ou central de mulher (180)</li>
          <li>✓ Se o WhatsApp falhar, use os botoes de SMS ou ligacao logo acima</li>
          <li>✓ Mantenha-se em segurança sempre</li>
        </ul>
      </div>
    </div>
  );
};

export default EmergencyConfirmation;
