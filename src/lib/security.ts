import CryptoJS from 'crypto-js';

// Chave de criptografia (em produção, usar variável de ambiente segura)
const ENCRYPTION_KEY = process.env.NEXT_PUBLIC_ENCRYPTION_KEY || 'guardia-secure-key-2024';

/**
 * Criptografa um texto usando AES
 */
export const encryptData = (data: string): string => {
  try {
    return CryptoJS.AES.encrypt(data, ENCRYPTION_KEY).toString();
  } catch (error) {
    console.error('Erro ao criptografar dados:', error);
    return data;
  }
};

/**
 * Descriptografa um texto criptografado
 */
export const decryptData = (encryptedData: string): string => {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedData, ENCRYPTION_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error('Erro ao descriptografar dados:', error);
    return '';
  }
};

/**
 * Gera um hash SHA256 para PIN
 */
export const hashPin = (pin: string): string => {
  return CryptoJS.SHA256(pin).toString();
};

/**
 * Valida um PIN contra seu hash
 */
export const validatePin = (pin: string, hashedPin: string): boolean => {
  return hashPin(pin) === hashedPin;
};

/**
 * Remove dados sensíveis do localStorage
 */
export const clearSensitiveData = (): void => {
  const sensitiveKeys = ['guardia_pin', 'guardia_session', 'guardia_user'];
  sensitiveKeys.forEach(key => {
    localStorage.removeItem(key);
  });
  sessionStorage.clear();
};

/**
 * Limpa histórico de navegação
 */
export const clearBrowsingHistory = (): void => {
  if (window.history && window.history.length) {
    window.history.go(-window.history.length);
  }
};

/**
 * Ativa modo camuflado (UI discreta)
 */
export const activeCamouflagedMode = (): void => {
  document.documentElement.classList.add('disguised-mode');
  localStorage.setItem('guardia_mode', 'camouflaged');
};

/**
 * Desativa modo camuflado
 */
export const deactiveCamouflagedMode = (): void => {
  document.documentElement.classList.remove('disguised-mode');
  localStorage.removeItem('guardia_mode');
};

/**
 * Verifica se está em modo camuflado
 */
export const isCamouflagedMode = (): boolean => {
  return localStorage.getItem('guardia_mode') === 'camouflaged';
};

/**
 * Gera um ID anônimo para usuária não registrada
 */
export const generateAnonymousId = (): string => {
  return `anon_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Valida email simples
 */
export const isValidEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Valida número de telefone brasileiro
 */
export const isValidPhoneBR = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length === 11 && cleaned.startsWith('1');
};

export default {
  encryptData,
  decryptData,
  hashPin,
  validatePin,
  clearSensitiveData,
  clearBrowsingHistory,
  activeCamouflagedMode,
  deactiveCamouflagedMode,
  isCamouflagedMode,
  generateAnonymousId,
  isValidEmail,
  isValidPhoneBR
};
