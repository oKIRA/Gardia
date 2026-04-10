import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { GuardiaUser, TrustedContact } from './firebase';
import { EmergencyDistributionResult } from '@/types/emergency';

interface GuardiaStore {
  // User state
  user: GuardiaUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Security
  isPinProtected: boolean;
  isCamouflagedMode: boolean;

  // Data
  trustedContacts: TrustedContact[];
  lastEmergencyResult: EmergencyDistributionResult | null;

  // Actions
  setUser: (user: GuardiaUser | null) => void;
  setAuthenticated: (value: boolean) => void;
  setLoading: (value: boolean) => void;
  setPinProtected: (value: boolean) => void;
  setCamouflagedMode: (value: boolean) => void;
  setTrustedContacts: (contacts: TrustedContact[]) => void;
  setLastEmergencyResult: (result: EmergencyDistributionResult | null) => void;
  addTrustedContact: (contact: TrustedContact) => void;
  removeTrustedContact: (contactId: string) => void;
  logout: () => void;
}

export const useGuardiaStore = create<GuardiaStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,
      isPinProtected: false,
      isCamouflagedMode: false,
      trustedContacts: [],
      lastEmergencyResult: null,

      setUser: (user) => set({ user }),
      setAuthenticated: (value) => set({ isAuthenticated: value }),
      setLoading: (value) => set({ isLoading: value }),
      setPinProtected: (value) => set({ isPinProtected: value }),
      setCamouflagedMode: (value) => set({ isCamouflagedMode: value }),
      setTrustedContacts: (contacts) => set({ trustedContacts: contacts }),
      setLastEmergencyResult: (result) => set({ lastEmergencyResult: result }),

      addTrustedContact: (contact) =>
        set((state) => ({
          trustedContacts: [...state.trustedContacts, contact]
        })),

      removeTrustedContact: (contactId) =>
        set((state) => ({
          trustedContacts: state.trustedContacts.filter((c) => c.id !== contactId)
        })),

      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
          trustedContacts: [],
          isPinProtected: false,
          lastEmergencyResult: null
        })
    }),
    {
      name: 'guardia-storage',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' ? localStorage : ({ getItem: () => null, setItem: () => {}, removeItem: () => {} } as any)
      ),
      // Persiste apenas contatos e configurações; não persiste estado de loading
      partialize: (state) => ({
        trustedContacts: state.trustedContacts,
        isPinProtected: state.isPinProtected,
        isCamouflagedMode: state.isCamouflagedMode,
        lastEmergencyResult: state.lastEmergencyResult,
      }),
    }
  )
);

export default useGuardiaStore;
