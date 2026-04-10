'use client';

import React from 'react';
import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { useGuardiaStore } from '@/lib/store';
import { auth, isFirebaseConfigured } from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { BottomNav } from '@/components/BottomNav';
import '@/styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  const { setUser, setAuthenticated, setLoading } = useGuardiaStore();

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      const anonId = localStorage.getItem('guardia_anon_id');
      if (anonId) {
        setUser({
          id: anonId,
          created_at: new Date().toISOString(),
          is_anonymous: true,
        });
        setAuthenticated(true);
      }
      setLoading(false);
      return;
    }

    // Listener Firebase Auth – dispara assim que a sessão é conhecida
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          id: firebaseUser.uid,
          email: firebaseUser.email ?? undefined,
          created_at: firebaseUser.metadata.creationTime ?? new Date().toISOString(),
          is_anonymous: firebaseUser.isAnonymous,
        });
        setAuthenticated(true);
      } else {
        // Usuário anônimo local (sem conta Firebase)
        const anonId = localStorage.getItem('guardia_anon_id');
        if (anonId) {
          setUser({
            id: anonId,
            created_at: new Date().toISOString(),
            is_anonymous: true,
          });
          setAuthenticated(true);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setAuthenticated, setLoading]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('Falha ao registrar service worker:', err);
    });
  }, []);

  return (
    <>
      <Component {...pageProps} />
      <BottomNav />
    </>
  );
}

export default MyApp;
