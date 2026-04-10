import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Phone, Loader } from 'lucide-react';
import { useRouter } from 'next/router';
import { useResources } from '@/lib/hooks';

export default function ResourcesPage() {
  const router = useRouter();
  const [selectedRegion, setSelectedRegion] = useState('br');
  const { resources, isLoading, error } = useResources(selectedRegion);

  const handleLogout = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-light pb-24">
      <Header title="Telefones Úteis" onLogout={handleLogout} />

      <main className="p-6">
        {/* Região Selection */}
        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-3">Selecione sua região:</label>
          <div className="flex gap-2 flex-wrap">
            {[
              { code: 'br', label: '🇧🇷 Brasil' },
              { code: 'sp', label: '🏙️ São Paulo' },
              { code: 'rj', label: '🌊 Rio de Janeiro' },
              { code: 'mg', label: '⛰️ Minas Gerais' }
            ].map((region) => (
              <button
                key={region.code}
                onClick={() => setSelectedRegion(region.code)}
                className={`px-4 py-2 rounded-full font-semibold transition ${
                  selectedRegion === region.code
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                {region.label}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader className="animate-spin text-primary" size={40} />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            ⚠️ Erro ao carregar recursos: {error}
          </div>
        )}

        {/* Services List */}
        {!isLoading && resources.length > 0 && (
          <div className="space-y-4">
            {resources.map((resource: any) => (
              <div key={resource.id} className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg">{resource.name}</h3>
                    <p className="text-sm text-gray-600">{resource.description}</p>
                  </div>
                  {resource.available_24h && (
                    <span className="bg-success bg-opacity-20 text-success text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                      24h
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <a
                    href={`tel:${resource.phone}`}
                    className="flex items-center gap-2 text-primary font-semibold hover:underline"
                  >
                    <Phone size={20} />
                    {resource.phone}
                  </a>
                  <button
                    onClick={() => (window.location.href = `tel:${resource.phone}`)}
                    className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-semibold transition"
                  >
                    Ligar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && resources.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">Nenhum recurso disponível para essa região</p>
            <button
              onClick={() => setSelectedRegion('br')}
              className="text-primary hover:underline font-semibold"
            >
              Ver telefones nacionais
            </button>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border-l-4 border-info p-4 rounded">
          <h4 className="font-bold text-gray-800 mb-2">📞 Importante</h4>
          <p className="text-sm text-gray-700">
            Todos esses números são gratuitos e confidenciais. Você pode ligar sem medo.
          </p>
        </div>
      </main>
    </div>
  );
}
