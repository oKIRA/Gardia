'use client';

import React, { useState } from 'react';
import { Phone, Send, MessageSquare } from 'lucide-react';
import {
  launchCall,
  launchSMS,
  launchWhatsApp,
  generateEmergencyMessage
} from '@/lib/messaging';

interface ContactActionButtonsProps {
  phone: string;
  name: string;
  onActionComplete?: (action: string) => void;
  showLabels?: boolean;
  compact?: boolean;
}

export const ContactActionButtons: React.FC<ContactActionButtonsProps> = ({
  phone,
  name,
  onActionComplete,
  showLabels = false,
  compact = false
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showError, setShowError] = useState<string | null>(null);

  const handleCall = () => {
    try {
      setIsLoading(true);
      launchCall(phone);
      onActionComplete?.('call');
      setShowError(null);
    } catch (error) {
      setShowError('Erro ao fazer chamada');
      console.error('Erro ao fazer chamada:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleWhatsApp = () => {
    try {
      setIsLoading(true);
      const message = generateEmergencyMessage(name);
      launchWhatsApp(phone, message);
      onActionComplete?.('whatsapp');
      setShowError(null);
    } catch (error) {
      setShowError('Erro ao enviar WhatsApp');
      console.error('Erro ao enviar WhatsApp:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSMS = () => {
    try {
      setIsLoading(true);
      const message = generateEmergencyMessage(name);
      launchSMS(phone, message);
      onActionComplete?.('sms');
      setShowError(null);
    } catch (error) {
      setShowError('Erro ao abrir SMS');
      console.error('Erro ao abrir SMS:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const buttonClass = compact
    ? 'px-3 py-1 text-sm'
    : 'px-4 py-2 text-base';

  const containerClass = compact ? 'gap-2' : 'gap-3';

  return (
    <div className={`flex ${containerClass} flex-wrap`}>
      {/* Botão Ligar */}
      <button
        onClick={handleCall}
        disabled={isLoading}
        className={`${buttonClass} bg-info hover:bg-opacity-80 text-white font-semibold rounded-lg transition disabled:opacity-50 flex items-center gap-1 bg-opacity-70`}
        title={`Ligar para ${name}`}
        aria-label={`Ligar para ${name}`}
      >
        <Phone size={compact ? 16 : 20} />
        {showLabels && 'Ligar'}
      </button>

      {/* Botão WhatsApp */}
      <button
        onClick={handleWhatsApp}
        disabled={isLoading}
        className={`${buttonClass} bg-success hover:bg-opacity-80 text-white font-semibold rounded-lg transition disabled:opacity-50 flex items-center gap-1 bg-opacity-70`}
        title={`Enviar WhatsApp para ${name}`}
        aria-label={`Enviar WhatsApp para ${name}`}
      >
        <Send size={compact ? 16 : 20} />
        {showLabels && 'WhatsApp'}
      </button>

      {/* Botão SMS */}
      <button
        onClick={handleSMS}
        disabled={isLoading}
        className={`${buttonClass} bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition disabled:opacity-50 flex items-center gap-1`}
        title={`Enviar SMS para ${name}`}
        aria-label={`Enviar SMS para ${name}`}
      >
        <MessageSquare size={compact ? 16 : 20} />
        {showLabels && 'SMS'}
      </button>

      {/* Mensagem de erro */}
      {showError && <p className="text-red-500 text-xs w-full">{showError}</p>}
    </div>
  );
};

export default ContactActionButtons;
