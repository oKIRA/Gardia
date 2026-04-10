'use client';

import { useEffect, useState } from 'react';
import { useGuardiaStore } from '@/lib/store';
import { auth, db, isFirebaseConfigured, TrustedContact } from '@/lib/firebase';
import { ContactNotificationStatus, EmergencyDistributionResult } from '@/types/emergency';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  addDoc,
  deleteDoc,
  getDocs,
  query,
  where,
} from 'firebase/firestore';

/**
 * Hook para gerenciar emergências
 */
export const useEmergency = () => {
  const { user, trustedContacts } = useGuardiaStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const triggerEmergency = async (location?: { latitude: number; longitude: number }) => {
    setIsLoading(true);
    setError(null);
    try {
      if (!user?.id) throw new Error('Usuário não identificado');
      console.log('Emergency triggered for user:', user.id, 'location:', location);
      return { id: `emergency_${Date.now()}`, user_id: user.id, status: 'active' };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao enviar alerta';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const resolveEmergency = async (alertId: string) => {
    console.log('Emergency resolved:', alertId);
  };

  return { triggerEmergency, resolveEmergency, isLoading, error };
};

/**
 * Hook para gerenciar contatos confiáveis
 */
export const useTrustedContacts = () => {
  const { user, trustedContacts, addTrustedContact, removeTrustedContact } = useGuardiaStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addContact = async (name: string, phone: string) => {
    setIsLoading(true);
    setError(null);
    try {
      if (!user?.id) throw new Error('Usuário não identificado');
      if (!user.is_anonymous && (!isFirebaseConfigured || !db)) {
        throw new Error('Firebase nao configurado. Preencha o arquivo .env.local.');
      }

      const contact: Omit<TrustedContact, 'id'> = {
        user_id: user.id,
        name,
        phone,
        is_emergency_contact: true,
        created_at: new Date().toISOString(),
      };

      if (!user.is_anonymous) {
        const docRef = await addDoc(collection(db, 'trusted_contacts'), contact);
        const newContact: TrustedContact = { id: docRef.id, ...contact };
        addTrustedContact(newContact);
        return newContact;
      } else {
        const newContact: TrustedContact = { id: `contact_${Date.now()}`, ...contact };
        addTrustedContact(newContact);
        return newContact;
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao adicionar contato';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteContact = async (contactId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      if (user && !user.is_anonymous) {
        await deleteDoc(doc(db, 'trusted_contacts', contactId));
      }
      removeTrustedContact(contactId);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao remover contato';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const loadContactsFromFirestore = async (): Promise<TrustedContact[]> => {
    if (!user?.id || user.is_anonymous || !isFirebaseConfigured || !db) return [];
    try {
      const q = query(collection(db, 'trusted_contacts'), where('user_id', '==', user.id));
      const snapshot = await getDocs(q);
      return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TrustedContact, 'id'>) }));
    } catch (err) {
      console.warn('Erro ao carregar contatos do Firestore:', err);
      return [];
    }
  };

  return { addContact, deleteContact, loadContactsFromFirestore, isLoading, error };
};

/**
 * Hook para buscar recursos (telefones, delegacias)
 */
export const useResources = (region: string = 'br') => {
  const [resources, setResources] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        if (!isFirebaseConfigured || !db) {
          setResources([]);
          return;
        }
        const q = query(collection(db, 'resources'), where('region', 'in', [region, 'br']));
        const snapshot = await getDocs(q);
        setResources(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao buscar recursos');
      } finally {
        setIsLoading(false);
      }
    };
    fetchResources();
  }, [region]);

  return { resources, isLoading, error };
};

/**
 * Hook para buscar conteúdo educativo
 */
export const useEducationalContent = (category: string = 'inicio') => {
  const [content, setContent] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        if (!isFirebaseConfigured || !db) {
          setContent([]);
          return;
        }
        const q = query(collection(db, 'educational_content'), where('category', '==', category));
        const snapshot = await getDocs(q);
        setContent(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao buscar conteúdo');
      } finally {
        setIsLoading(false);
      }
    };
    fetchContent();
  }, [category]);

  return { content, isLoading, error };
};

/**
 * Hook para autenticação
 */
export const useAuth = () => {
  const { setUser, setAuthenticated, logout } = useGuardiaStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      if (!isFirebaseConfigured || !auth) {
        throw new Error('Firebase nao configurado. Preencha o arquivo .env.local.');
      }
      const { user: firebaseUser } = await signInWithEmailAndPassword(auth, email, password);
      setUser({
        id: firebaseUser.uid,
        email: firebaseUser.email ?? undefined,
        created_at: firebaseUser.metadata.creationTime ?? new Date().toISOString(),
        is_anonymous: false,
      });
      setAuthenticated(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao fazer login';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      if (!isFirebaseConfigured || !auth) {
        throw new Error('Firebase nao configurado. Preencha o arquivo .env.local.');
      }
      const { user: firebaseUser } = await createUserWithEmailAndPassword(auth, email, password);
      setUser({
        id: firebaseUser.uid,
        email: firebaseUser.email ?? undefined,
        created_at: firebaseUser.metadata.creationTime ?? new Date().toISOString(),
        is_anonymous: false,
      });
      setAuthenticated(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao fazer cadastro';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      logout();
    } catch (err) {
      console.error('Erro ao fazer logout:', err);
    }
  };

  return { login, signup, logout: handleLogout, isLoading, error };
};

/**
 * Hook para gerenciar distribuição de emergência para múltiplos contatos
 */
export const useEmergencyNotifications = () => {
  const { user, trustedContacts, lastEmergencyResult, setLastEmergencyResult } = useGuardiaStore();
  const { triggerEmergency, isLoading: emergencyLoading } = useEmergency();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const triggerAndNotify = async (
    location?: { latitude: number; longitude: number }
  ): Promise<EmergencyDistributionResult> => {
    setIsLoading(true);
    setError(null);

    try {
      // 1. Trigger emergency alert
      let alertId: string | undefined;
      try {
        const alertResult = await triggerEmergency(location);
        alertId = alertResult?.id;
      } catch (dbError) {
        console.warn('Falha ao salvar no banco, continuando com notificações:', dbError);
      }

      // 2. Prepare notifications for contacts
      const notifiedContacts: ContactNotificationStatus[] = [];
      let successCount = 0;

      // Dynamically import to avoid SSR issues
      const { generateEmergencyMessage, generateLocationShareLink, launchWhatsApp } =
        await import('./messaging');

      const message = generateEmergencyMessage(user?.email, location);
      const locationLink = location ? generateLocationShareLink(location.latitude, location.longitude) : null;
      const fullMessage = locationLink ? `${message}\n\n📍 ${locationLink}` : message;

      // 3. Send WhatsApp notifications to each contact
      // Detecta se é mobile
      // 3. Envia deep link nativo de WhatsApp para cada contato
      //    Funciona em mobile (app nativo) e desktop (WhatsApp Web)
      for (let i = 0; i < trustedContacts.length; i++) {
        const contact = trustedContacts[i];
        const status: ContactNotificationStatus = {
          id: contact.id,
          name: contact.name,
          phone: contact.phone,
          sms: false,
          whatsapp: false,
        };

        try {
          // Pequeno delay escalonado para não sobrescrever aberturas no mobile
          setTimeout(() => {
            launchWhatsApp(contact.phone, fullMessage);
          }, i * 800);
          status.whatsapp = true;
          successCount++;
        } catch (err) {
          console.error(`Erro ao abrir WhatsApp para ${contact.name}:`, err);
          status.error = err instanceof Error ? err.message : 'Erro desconhecido';
        }

        notifiedContacts.push(status);
      }

      // 4. Registra no audit log (não bloqueia o fluxo)
      if (user?.id && !user.is_anonymous && isFirebaseConfigured && db) {
        try {
          await addDoc(collection(db, 'audit_logs'), {
            user_id: user.id,
            action: 'EMERGENCY_WHATSAPP_SENT',
            created_at: new Date().toISOString(),
            details: {
              alert_id: alertId,
              contact_count: trustedContacts.length,
              success_count: successCount,
              has_location: !!location,
            },
          });
        } catch (logError) {
          console.warn('Falha ao registrar no audit log:', logError);
        }
      }

      const result: EmergencyDistributionResult = {
        alertId,
        location,
        notifiedContacts,
        totalContacts: trustedContacts.length,
        successCount
      };

      setLastEmergencyResult(result);
      return result;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Erro ao distribuir emergência';
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const retryNotification = async (contactId: string): Promise<boolean> => {
    try {
      const contact = trustedContacts.find((c) => c.id === contactId);
      if (!contact) throw new Error('Contato não encontrado');

      const { launchSMS, launchWhatsApp, generateEmergencyMessage } = await import('./messaging');
      const message = generateEmergencyMessage(user?.email, lastEmergencyResult?.location);

      launchWhatsApp(contact.phone, message);
      setTimeout(() => {
        launchSMS(contact.phone, message);
      }, 900);

      if (lastEmergencyResult) {
        setLastEmergencyResult({
          ...lastEmergencyResult,
          notifiedContacts: lastEmergencyResult.notifiedContacts.map((item) =>
            item.id === contactId ? { ...item, whatsapp: true, sms: true } : item
          ),
          successCount: Math.max(lastEmergencyResult.successCount, 1)
        });
      }

      return true;
    } catch (err) {
      console.error('Erro ao reenviar notificação:', err);
      return false;
    }
  };

  return {
    triggerAndNotify,
    retryNotification,
    isLoading: isLoading || emergencyLoading,
    error,
    distributionStatus: lastEmergencyResult
  };
};

/**
 * Hook para verificar se o usuário é admin
 */
export const useIsAdmin = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || typeof window === 'undefined') {
      setLoading(false);
      return;
    }

    const checkAdminStatus = async () => {
      try {
        const currentUser = auth?.currentUser;
        if (!currentUser) {
          setIsAdmin(false);
          setLoading(false);
          return;
        }

        const tokenResult = await currentUser.getIdTokenResult(true);
        setIsAdmin(tokenResult.claims.admin === true);
      } catch (error) {
        console.error('Erro ao verificar admin status:', error);
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    };

    checkAdminStatus();

    // Re-check quando auth state mudar
    const unsubscribe = auth?.onAuthStateChanged((user: User | null) => {
      if (user) {
        checkAdminStatus();
      } else {
        setIsAdmin(false);
        setLoading(false);
      }
    });

    return () => unsubscribe?.();
  }, []);

  return { isAdmin, loading };
};

export default {
  useEmergency,
  useTrustedContacts,
  useResources,
  useEducationalContent,
  useAuth,
  useEmergencyNotifications,
  useIsAdmin
};
