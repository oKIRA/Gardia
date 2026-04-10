// Baileys removido.
// O projeto agora usa deep links nativos em src/lib/messaging.ts,
// compatíveis com Firebase Hosting e execução em celulares.

export function isWhatsAppConnected() {
  return false;
}

export async function sendWhatsAppMessage(_phone: string, _message: string) {
  throw new Error('Envio servidor removido. Use deep links no cliente.');
}

export async function sendBulkMessages(
  _messages: Array<{ phone: string; message: string }>
) {
  return [];
}

export function hasExistingSession() {
  return false;
}

export async function initializeWhatsApp() {
  return null;
}

export function getSocket() {
  return null;
}

export function getQRCode() {
  return null;
}

export async function disconnectWhatsApp() {
  return null;
}
