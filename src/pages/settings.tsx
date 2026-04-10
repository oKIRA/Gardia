import React, { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { PinInput } from '@/components/PinInput';
import { Lock, Eye, Trash2, Moon, MessageCircle } from 'lucide-react';
import { useRouter } from 'next/router';
import { useGuardiaStore } from '@/lib/store';
import {
  clearSensitiveData,
  clearBrowsingHistory,
  activeCamouflagedMode,
  deactiveCamouflagedMode,
  isCamouflagedMode
} from '@/lib/security';

export default function SettingsPage() {
  const router = useRouter();
  const { setPinProtected, setCamouflagedMode, isCamouflagedMode: isInCamouflage } =
    useGuardiaStore();

  const [showPinModal, setShowPinModal] = useState(false);
  const [pinMode, setPinMode] = useState<'verify' | 'create'>('create');
  const [isPinSet, setIsPinSet] = useState(false);
  const [camouflageMode, setCamouflageMode] = useState(false);

  useEffect(() => {
    // Check PIN status on client side only
    setIsPinSet(!!localStorage.getItem('guardia_pin'));
    setCamouflageMode(isCamouflagedMode());
  }, []);

  const handleLogout = () => {
    router.push('/');
  };

  const handlePinSetup = () => {
    setPinMode('create');
    setShowPinModal(true);
  };

  const handlePinVerify = () => {
    setPinMode('verify');
    setShowPinModal(true);
  };

  const handlePinVerified = () => {
    setShowPinModal(false);
    setIsPinSet(true);
    setPinProtected(true);
  };

  const handleClearHistory = () => {
    if (confirm('Tem certeza que deseja limpar todo o histórico?')) {
      clearBrowsingHistory();
      alert('Histórico limpo com sucesso');
    }
  };

  const handleClearData = () => {
    if (confirm('Tem certeza? Todos os seus dados locais serão eliminados.')) {
      clearSensitiveData();
      localStorage.removeItem('guardia_anon_id');
      localStorage.removeItem('guardia_pin');
      alert('Dados limpos com sucesso');
      router.push('/');
    }
  };

  const handleToggleCamouflagedMode = () => {
    if (camouflageMode) {
      deactiveCamouflagedMode();
      setCamouflageMode(false);
      setCamouflagedMode(false);
    } else {
      activeCamouflagedMode();
      setCamouflageMode(true);
      setCamouflagedMode(true);
    }
  };

  return (
    <div className="min-h-screen bg-light pb-24">
      <Header title="Segurança e Configurações" onLogout={handleLogout} />

      <main className="p-6">
        <div className="space-y-6">
          {/* PIN Protection */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="text-primary" size={24} />
              <h3 className="text-xl font-bold text-gray-800">Proteção por PIN</h3>
            </div>

            <p className="text-gray-600 text-sm mb-4">
              {isPinSet
                ? 'Seu app está protegido por PIN. Altere ou remova a proteção abaixo.'
                : 'Proteja o app com um PIN de 4 dígitos para melhorar a segurança.'}
            </p>

            <div className="flex gap-2">
              {isPinSet ? (
                <>
                  <button
                    onClick={handlePinVerify}
                    className="flex-1 bg-secondary hover:bg-opacity-80 text-white font-bold py-2 rounded-lg transition bg-opacity-70"
                  >
                    Alterar PIN
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Remover proteção de PIN?')) {
                        localStorage.removeItem('guardia_pin');
                        setIsPinSet(false);
                      }
                    }}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition"
                  >
                    Remover PIN
                  </button>
                </>
              ) : (
                <button
                  onClick={handlePinSetup}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-lg transition"
                >
                  Configurar PIN
                </button>
              )}
            </div>
          </div>

          {/* Camouflaged Mode */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Moon className="text-warning" size={24} />
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Modo Camuflado</h3>
                  <p className="text-gray-600 text-sm">
                    {camouflageMode ? 'Ativado' : 'O app aparecerá de forma discreta'}
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={camouflageMode}
                  onChange={handleToggleCamouflagedMode}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary peer-focus:ring-opacity-50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>

          {/* WhatsApp Setup */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-success">
            <div className="flex items-center gap-3 mb-4">
              <MessageCircle className="text-success" size={24} />
              <h3 className="text-xl font-bold text-gray-800">Testar WhatsApp, SMS e Ligacao</h3>
            </div>

            <p className="text-gray-600 text-sm mb-4">
              O app usa WhatsApp nativo do celular por deep link. Nao precisa QR code nem servidor.
              Use a tela de testes para validar envio com seus contatos.
            </p>

            <button
              onClick={() => router.push('/whatsapp-setup')}
              className="w-full bg-success hover:bg-opacity-80 text-white font-bold py-3 rounded-lg transition bg-opacity-70"
            >
              Abrir Testes de Mensagens
            </button>
          </div>

          {/* Clear History */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="text-info" size={24} />
              <h3 className="text-xl font-bold text-gray-800">Limpar Histórico</h3>
            </div>

            <p className="text-gray-600 text-sm mb-4">
              Limpa o histórico de navegação do seu dispositivo
            </p>

            <button
              onClick={handleClearHistory}
              className="w-full bg-info hover:bg-opacity-80 text-white font-bold py-3 rounded-lg transition bg-opacity-70"
            >
              Limpar Histórico
            </button>
          </div>

          {/* Delete All Data */}
          <div className="bg-white rounded-lg shadow-md p-6 border-2 border-red-200">
            <div className="flex items-center gap-3 mb-4">
              <Trash2 className="text-danger" size={24} />
              <h3 className="text-xl font-bold text-gray-800">Deletar Todos os Dados</h3>
            </div>

            <p className="text-gray-600 text-sm mb-4">
              ⚠️ Esta ação é irreversível. Todos os seus dados locais serão eliminados.
            </p>

            <button
              onClick={handleClearData}
              className="w-full bg-danger hover:bg-red-700 text-white font-bold py-3 rounded-lg transition"
            >
              Deletar Dados
            </button>
          </div>

          {/* Privacy Info */}
          <div className="bg-blue-50 border-l-4 border-info p-4 rounded">
            <h4 className="font-bold text-gray-800 mb-2">🔒 Sua Privacidade é Prioridade</h4>
            <p className="text-sm text-gray-700">
              Todos os dados são armazenados localmente no seu dispositivo. Nada é rastreado ou
              compartilhado sem sua permissão.
            </p>
          </div>
        </div>
      </main>

      {showPinModal && (
        <PinInput onPinVerified={handlePinVerified} onCancel={() => setShowPinModal(false)} mode={pinMode} />
      )}
    </div>
  );
}
