'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Phone } from 'lucide-react';
import { TrustedContact } from '@/lib/firebase';
import { useGuardiaStore } from '@/lib/store';
import { useTrustedContacts } from '@/lib/hooks';
import { ContactActionButtons } from './ContactActionButtons';

interface TrustedContactsProps {
  onContactAdded?: () => void;
}

export const TrustedContacts: React.FC<TrustedContactsProps> = ({ onContactAdded }) => {
  const { user, trustedContacts, setTrustedContacts } = useGuardiaStore();
  const { addContact, deleteContact, loadContactsFromFirestore } = useTrustedContacts();
  const [showForm, setShowForm] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadContacts = async () => {
      if (!user || user.is_anonymous) return;
      const contacts = await loadContactsFromFirestore();
      if (contacts.length > 0) {
        setTrustedContacts(contacts);
      }
    };
    loadContacts();
  }, [user, loadContactsFromFirestore, setTrustedContacts]);

  const handleAddContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!contactName.trim()) {
      setError('Nome é obrigatório');
      return;
    }

    if (!contactPhone.trim()) {
      setError('Telefone é obrigatório');
      return;
    }

    const cleanPhone = contactPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setError('Telefone inválido');
      return;
    }

    try {
      await addContact(contactName, contactPhone);
      setContactName('');
      setContactPhone('');
      setShowForm(false);
      onContactAdded?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao adicionar contato');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Contatos de Confiança</h3>

      <div className="space-y-3 mb-6">
        {trustedContacts.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Nenhum contato adicionado ainda
          </p>
        ) : (
          trustedContacts.map((contact) => (
            <div
              key={contact.id}
              className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-primary bg-opacity-20 p-2 rounded-full">
                    <Phone size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{contact.name}</p>
                    <p className="text-sm text-gray-600">{contact.phone}</p>
                  </div>
                </div>
                <button
                  onClick={() => deleteContact(contact.id)}
                  className="p-2 hover:bg-red-100 rounded-lg transition text-red-500"
                  aria-label="Remover contato"
                  title="Remover contato"
                >
                  <Trash2 size={20} />
                </button>
              </div>

              {/* Ações de contato */}
              <ContactActionButtons
                phone={contact.phone}
                name={contact.name}
                compact={true}
                showLabels={false}
              />
            </div>
          ))
        )}
      </div>

      {showForm ? (
        <form onSubmit={handleAddContact} className="bg-gray-50 p-4 rounded-lg">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Nome</label>
            <input
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Ex: Mãe, Amiga"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Telefone</label>
            <input
              type="tel"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="(11) 99999-9999"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-2 rounded-lg transition"
            >
              Adicionar
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 rounded-lg transition"
            >
              Cancelar
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-lg transition"
        >
          <Plus size={24} />
          Adicionar Contato
        </button>
      )}
    </div>
  );
};

export default TrustedContacts;
