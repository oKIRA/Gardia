'use client';

import React, { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { validatePin, hashPin } from '@/lib/security';

interface PinInputProps {
  onPinVerified: () => void;
  onCancel?: () => void;
  mode?: 'verify' | 'create';
}

export const PinInput: React.FC<PinInputProps> = ({
  onPinVerified,
  onCancel,
  mode = 'verify'
}) => {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleVerifyPin = async () => {
    if (pin.length !== 4) {
      setError('PIN deve ter exatamente 4 dígitos');
      return;
    }

    setIsLoading(true);
    try {
      const storedPin = localStorage.getItem('guardia_pin');
      if (!storedPin) {
        setError('PIN não configurado');
        return;
      }

      if (validatePin(pin, storedPin)) {
        onPinVerified();
      } else {
        setError('PIN incorreto');
        setPin('');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreatePin = async () => {
    if (pin.length !== 4) {
      setError('PIN deve ter exatamente 4 dígitos');
      return;
    }

    if (pin !== confirmPin) {
      setError('PINs não conferem');
      return;
    }

    setIsLoading(true);
    try {
      const hashedPin = hashPin(pin);
      localStorage.setItem('guardia_pin', hashedPin);
      setError('');
      onPinVerified();
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'verify') {
      handleVerifyPin();
    } else {
      handleCreatePin();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-sm"
      >
        <div className="flex justify-center mb-6">
          <Lock className="text-primary" size={40} />
        </div>

        <h2 className="text-2xl font-bold text-center mb-2 text-gray-800">
          {mode === 'verify' ? 'Verificar PIN' : 'Criar PIN'}
        </h2>

        <p className="text-center text-gray-600 mb-6 text-sm">
          {mode === 'verify'
            ? 'Digite seu PIN para continuar'
            : 'Crie um PIN de 4 dígitos para proteger o app'}
        </p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <div className="mb-4 relative">
          <label className="block text-gray-700 font-semibold mb-2">PIN</label>
          <div className="relative">
            <input
              type={showPin ? 'text' : 'password'}
              value={pin}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 4);
                setPin(value);
              }}
              placeholder="0000"
              maxLength={4}
              inputMode="numeric"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg tracking-widest text-center text-2xl font-bold focus:outline-none focus:border-primary"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPin(!showPin)}
              className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
            >
              {showPin ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {mode === 'create' && (
          <div className="mb-6 relative">
            <label className="block text-gray-700 font-semibold mb-2">
              Confirmar PIN
            </label>
            <input
              type={showPin ? 'text' : 'password'}
              value={confirmPin}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 4);
                setConfirmPin(value);
              }}
              placeholder="0000"
              maxLength={4}
              inputMode="numeric"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg tracking-widest text-center text-2xl font-bold focus:outline-none focus:border-primary"
              disabled={isLoading}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-lg mb-3 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {isLoading ? 'Processando...' : mode === 'verify' ? 'Verificar' : 'Criar PIN'}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 rounded-lg transition"
            disabled={isLoading}
          >
            Cancelar
          </button>
        )}
      </form>
    </div>
  );
};

export default PinInput;
