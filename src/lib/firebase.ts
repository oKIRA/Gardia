import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = typeof window !== 'undefined' && isFirebaseConfigured ? getAuth(app) : (null as any);
export const db = typeof window !== 'undefined' && isFirebaseConfigured ? getFirestore(app) : (null as any);

// ─── Tipos de dados ────────────────────────────────────────────────────────

export interface GuardiaUser {
  id: string;
  email?: string;
  phone?: string;
  created_at: string;
  is_anonymous: boolean;
}

export interface EmergencyAlert {
  id: string;
  user_id: string;
  location?: {
    latitude: number;
    longitude: number;
  };
  trusted_contacts: string[];
  created_at: string;
  status: 'active' | 'resolved' | 'cancelled';
}

export interface TrustedContact {
  id: string;
  user_id: string;
  name: string;
  phone: string;
  is_emergency_contact: boolean;
  created_at: string;
}

export default app;
