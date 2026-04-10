export interface ContactNotificationStatus {
  id: string;
  name: string;
  phone: string;
  sms: boolean;
  whatsapp: boolean;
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