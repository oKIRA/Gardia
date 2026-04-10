/**
 * Messaging Utilities for Guardiã
 * Handles SMS, WhatsApp, and Call interactions
 */

/**
 * Formata número de telefone para SMS
 * Remove caracteres especiais e valida
 */
export const formatPhoneNumberForSMS = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  // Ensure starts with country code or 1 (Brazil default)
  if (cleaned.startsWith('55')) {
    return cleaned;
  } else if (cleaned.startsWith('0')) {
    return '55' + cleaned.substring(1);
  } else if (cleaned.length === 11) {
    return '55' + cleaned;
  }
  return cleaned;
};

/**
 * Formata número de telefone para WhatsApp
 * WhatsApp precisa do formato: countrycode+number sem formatação
 */
export const formatPhoneNumberForWhatsApp = (phone: string): string => {
  const cleaned = formatPhoneNumberForSMS(phone);
  // Remove + e espaços
  return cleaned.startsWith('+') ? cleaned.substring(1) : cleaned;
};

/**
 * URL encoda um texto de forma segura
 */
const encodeURIComponent_ = (str: string): string => {
  return encodeURIComponent(str);
};

/**
 * Gera mensagem de emergência formatada
 */
export const generateEmergencyMessage = (
  userName?: string | null,
  location?: { latitude: number; longitude: number }
): string => {
  const timestamp = new Date().toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  let message = `🆘 PEDIDO DE AJUDA - ${timestamp}`;
  message += `\n\n⚠️ PRECISO DE AJUDA URGENTEMENTE!`;

  if (userName && userName !== 'User') {
    message += `\n\nMeu nome: ${userName}`;
  }

  message += `\n\nEstou usando o aplicativo Guardiã de proteção.`;
  message += `\nEste é um ALERTA DE EMERGÊNCIA.`;

  message += `\n\n🚨 SE VOCÊ RECEBEU ESTE ALERTA:`;
  message += `\n✓ Ligue para a POLÍCIA (190)`;
  message += `\n✓ Ou para a CENTRAL DE MULHER (180)`;
  message += `\n✓ Venha me ajudar ou envie ajuda`;

  return message;
};

/**
 * Gera link para compartilhar localização
 */
export const generateLocationShareLink = (
  latitude: number,
  longitude: number
): string => {
  return `https://maps.google.com/maps?q=${latitude},${longitude}`;
};

/**
 * Cria link SMS com mensagem
 * Formato: sms:+551199999999?body=Mensagem
 */
export const createSMSLink = (phone: string, message: string): string => {
  const cleanPhone = formatPhoneNumberForSMS(phone);
  const phoneWithPlus = cleanPhone.startsWith('+') ? cleanPhone : '+' + cleanPhone;
  const encodedMessage = encodeURIComponent_(message);
  return `sms:${phoneWithPlus}?body=${encodedMessage}`;
};

/**
 * Cria link WhatsApp
 * Use: https://wa.me/551199999999?text=Mensagem para web
 */
export const createWhatsAppLink = (phone: string, message: string): string => {
  const cleanPhone = formatPhoneNumberForWhatsApp(phone);
  const encodedMessage = message
    .replace(/\n/g, '%0A') // quebras de linha
    .replace(/\+/g, '%2B') // símbolo +
    .replace(/#/g, '%23'); // hashtag

  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
};

/**
 * Cria link para chamada telefônica
 */
export const createCallLink = (phone: string): string => {
  const cleanPhone = phone.replace(/\D/g, '');
  const phoneWithPlus = cleanPhone.startsWith('+') ? cleanPhone : '+55' + cleanPhone;
  return `tel:${phoneWithPlus}`;
};

/**
 * Abre SMS no app nativo
 */
export const launchSMS = (phone: string, message: string): void => {
  try {
    if (typeof window === 'undefined') return;
    const link = createSMSLink(phone, message);
    const a = document.createElement('a');
    a.href = link;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch (error) {
    console.error('Erro ao abrir SMS:', error);
  }
};

/**
 * Abre WhatsApp no app ou web usando iframe oculto
 * Não redireciona a página - permite múltiplos envios automáticos
 */
/**
 * Abre WhatsApp com mensagem pré-preenchida.
 * Mobile: usa o deep link whatsapp:// que abre o app instalado.
 * Desktop: abre o WhatsApp Web via wa.me.
 * Usa <a> programático para contornar bloqueio de popups em mobile.
 */
export const launchWhatsApp = (phone: string, message: string): void => {
  try {
    if (typeof window === 'undefined') return;

    const cleanPhone = formatPhoneNumberForWhatsApp(phone);
    const encodedMessage = encodeURIComponent(message);

    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );

    const url = isMobile
      ? `whatsapp://send?phone=${cleanPhone}&text=${encodedMessage}`
      : `https://wa.me/${cleanPhone}?text=${encodedMessage}`;

    // Cria link programático – mais confiável que window.open para deep links
    const a = document.createElement('a');
    a.href = url;
    a.rel = 'noopener noreferrer';
    // target="_blank" no desktop; no mobile navega direto
    if (!isMobile) a.target = '_blank';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch (error) {
    console.error('Erro ao abrir WhatsApp:', error);
  }
};

/**
 * Faz uma chamada telefônica
 */
export const launchCall = (phone: string): void => {
  try {
    if (typeof window === 'undefined') return;
    const link = createCallLink(phone);
    const a = document.createElement('a');
    a.href = link;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch (error) {
    console.error('Erro ao fazer chamada:', error);
  }
};

/**
 * Envelope de resultado para distribução de notificações
 */
export interface NotificationResult {
  phone: string;
  name: string;
  sms: {
    sent: boolean;
    error?: string;
  };
  whatsapp: {
    sent: boolean;
    error?: string;
  };
  call: {
    sent: boolean;
    error?: string;
  };
}

/**
 * Envia notificação para múltiplos canais
 */
export const notifyContact = async (
  phone: string,
  name: string,
  message: string,
  channels: ('sms' | 'whatsapp' | 'all')[] = ['all']
): Promise<NotificationResult> => {
  const result: NotificationResult = {
    phone,
    name,
    sms: { sent: false },
    whatsapp: { sent: false },
    call: { sent: false }
  };

  const shouldSendSMS = channels.includes('sms') || channels.includes('all');
  const shouldSendWhatsApp = channels.includes('whatsapp') || channels.includes('all');

  try {
    if (shouldSendSMS) {
      launchSMS(phone, message);
      result.sms.sent = true;
    }
  } catch (error) {
    result.sms.error = error instanceof Error ? error.message : 'Erro desconhecido';
  }

  try {
    if (shouldSendWhatsApp) {
      launchWhatsApp(phone, message);
      result.whatsapp.sent = true;
    }
  } catch (error) {
    result.whatsapp.error = error instanceof Error ? error.message : 'Erro desconhecido';
  }

  return result;
};

/**
 * Valida se um número é válido para Brasil
 */
export const isValidBrazilianPhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  // 11 dígitos, começa com 1 (DDD de 2 dígitos)
  return cleaned.length === 11 && /^[1-9]/.test(cleaned);
};

/**
 * Extrai dígitos apenas
 */
export const cleanPhoneNumber = (phone: string): string => {
  return phone.replace(/\D/g, '');
};

export default {
  formatPhoneNumberForSMS,
  formatPhoneNumberForWhatsApp,
  generateEmergencyMessage,
  generateLocationShareLink,
  createSMSLink,
  createWhatsAppLink,
  createCallLink,
  launchSMS,
  launchWhatsApp,
  launchCall,
  notifyContact,
  isValidBrazilianPhone,
  cleanPhoneNumber
};
