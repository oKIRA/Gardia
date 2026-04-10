export interface ContactNotificationStatus {
  id: string;
  name: string;
  phone: string;
  sms: boolean;
  whatsapp: boolean;
  smsStatus?: 'pending' | 'opened' | 'failed';
  whatsappStatus?: 'pending' | 'opened' | 'failed';
  lastAttemptAt?: string;
  call?: boolean;
  error?: string;
}

export interface EmergencyDistributionResult {
  alertId?: string;
  location?: { latitude: number; longitude: number };
  notifiedContacts: ContactNotificationStatus[];
  totalContacts: number;
  successCount: number;
}