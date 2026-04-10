import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { Header } from '@/components/Header';
import { MessageCircle, Phone, MessageSquare, CheckCircle } from 'lucide-react';
import { useGuardiaStore } from '@/lib/store';
import { launchWhatsApp, launchSMS, launchCall, generateEmergencyMessage } from '@/lib/messaging';

export default function MessagingTestPage() {
  const router = useRouter();
  const { trustedContacts, user } = useGuardiaStore();
  const [tested, setTested] = useState<string[]>([]);

  const handleTestWhatsApp = (phone: string) => {
    const message = generateEmergencyMessage(user?.email);
    launchWhatsApp(phone, `[TESTE] ${message}`);
    setTested((prev) => [...new Set([...prev, `wa_${phone}`])]);
  };

  const handleTestSMS = (phone: string) => {
    const message = generateEmergencyMessage(user?.email);
    launchSMS(phone, `[TESTE] ${message}`);
    setTested((prev) => [...new Set([...prev, `sms_${phone}`])]);
  };

  const handleTestCall = (phone: string) => {
    launchCall(phone);
    setTested((prev) => [...new Set([...prev, `call_${phone}`])]);
  };

  return (
    <div className="min-h-screen bg-light pb-24">
      <Header title="Testar Mensagens" onLogout={() => router.push('/')} />

      <main className="p-6 max-w-md mx-auto space-y-6">
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-lg">
          <h2 className="font-bold text-gray-800 mb-1">Como funciona</h2>
          <p className="text-sm text-gray-700">
            Ao acionar a emergencia, o app abre o WhatsApp automaticamente com a mensagem
            pre-preenchida para cada contato. Sem QR code e sem configuracao extra.
          </p>
        </div>

        {trustedContacts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-6 text-center space-y-3">
            <MessageCircle className="mx-auto text-gray-400" size={40} />
            <p className="text-gray-600">Nenhum contato cadastrado ainda.</p>
            <button
              onClick={() => router.push('/contacts')}
              className="w-full bg-primary text-white font-bold py-2 rounded-lg"
            >
              Adicionar contatos
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <h3 className="font-bold text-gray-700">Seus contatos ({trustedContacts.length})</h3>
            {trustedContacts.map((contact) => (
              <div key={contact.id} className="bg-white rounded-lg shadow-md p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="bg-primary bg-opacity-10 p-2 rounded-full">
                    <Phone size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{contact.name}</p>
                    <p className="text-sm text-gray-500">{contact.phone}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleTestWhatsApp(contact.phone)}
                    className={`flex flex-col items-center gap-1 py-2 px-1 rounded-lg text-xs font-semibold transition ${
                      tested.includes(`wa_${contact.phone}`)
                        ? 'bg-green-100 text-green-700 border border-green-300'
                        : 'bg-green-500 text-white hover:bg-green-600'
                    }`}
                  >
                    {tested.includes(`wa_${contact.phone}`) ? (
                      <CheckCircle size={18} />
                    ) : (
                      <MessageCircle size={18} />
                    )}
                    WhatsApp
                  </button>

                  <button
                    onClick={() => handleTestSMS(contact.phone)}
                    className={`flex flex-col items-center gap-1 py-2 px-1 rounded-lg text-xs font-semibold transition ${
                      tested.includes(`sms_${contact.phone}`)
                        ? 'bg-blue-100 text-blue-700 border border-blue-300'
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                  >
                    {tested.includes(`sms_${contact.phone}`) ? (
                      <CheckCircle size={18} />
                    ) : (
                      <MessageSquare size={18} />
                    )}
                    SMS
                  </button>

                  <button
                    onClick={() => handleTestCall(contact.phone)}
                    className={`flex flex-col items-center gap-1 py-2 px-1 rounded-lg text-xs font-semibold transition ${
                      tested.includes(`call_${contact.phone}`)
                        ? 'bg-amber-100 text-amber-700 border border-amber-300'
                        : 'bg-amber-500 text-white hover:bg-amber-600'
                    }`}
                  >
                    {tested.includes(`call_${contact.phone}`) ? (
                      <CheckCircle size={18} />
                    ) : (
                      <Phone size={18} />
                    )}
                    Ligar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
          <h3 className="font-semibold text-yellow-900 mb-1">Dica</h3>
          <ul className="text-sm text-yellow-800 space-y-1">
            <li>WhatsApp abre com a mensagem ja escrita.</li>
            <li>SMS funciona mesmo sem internet.</li>
            <li>Nenhum QR code ou configuracao de servidor e necessaria.</li>
          </ul>
        </div>

        <button
          onClick={() => router.push('/')}
          className="w-full bg-primary text-white font-bold py-3 rounded-lg"
        >
          Voltar ao inicio
        </button>
      </main>
    </div>
  );
}
