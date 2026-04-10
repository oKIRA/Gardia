import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { BookOpen, Volume2, Download } from 'lucide-react';
import { useRouter } from 'next/router';

interface ContentItem {
  id: string;
  title: string;
  description: string;
  type: 'text' | 'audio' | 'video';
  content: string;
  category: string;
}

export default function ContentPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('inicio');

  const content: ContentItem[] = [
    {
      id: '1',
      title: 'Entendendo a Violência Doméstica',
      description: 'Saiba identificar os sinais de abuso',
      type: 'text',
      content:
        'A violência doméstica pode ser física, emocional, sexual ou financeira. Reconhecer os padrões é o primeiro passo...',
      category: 'inicio'
    },
    {
      id: '2',
      title: 'Seus Direitos como Mulher',
      description: 'Conheça a Lei Maria da Penha',
      type: 'text',
      content:
        'A Lei Maria da Penha oferece proteção especial para mulheres em situação de violência doméstica e familiar...',
      category: 'direitos'
    },
    {
      id: '3',
      title: 'Plano de Segurança',
      description: 'Prepare-se com segurança',
      type: 'text',
      content:
        'Ter um plano de saída é essencial. Identifique lugares seguros, documente abusos e mantenha contatos úteis...',
      category: 'seguranca'
    },
    {
      id: '4',
      title: 'Apoio Psicológico',
      description: 'Cuidar da sua saúde mental',
      type: 'text',
      content:
        'O trauma causado pela violência é real. Procure ajuda profissional e saiba que você não está sozinha...',
      category: 'saude'
    }
  ];

  const categories = [
    { id: 'inicio', label: 'Início', emoji: '📚' },
    { id: 'direitos', label: 'Direitos', emoji: '⚖️' },
    { id: 'seguranca', label: 'Segurança', emoji: '🛡️' },
    { id: 'saude', label: 'Saúde', emoji: '💚' }
  ];

  const filteredContent = content.filter((c) => c.category === selectedCategory);

  const handleLogout = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-light pb-24">
      <Header title="Conteúdo Educativo" onLogout={handleLogout} />

      <main className="p-6">
        {/* Category Filter */}
        <div className="mb-6 overflow-x-auto pb-2">
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content List */}
        <div className="space-y-4">
          {filteredContent.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
              <div className="flex items-start gap-3 mb-3">
                <div className="mt-1">
                  {item.type === 'text' && <BookOpen className="text-primary" size={24} />}
                  {item.type === 'audio' && <Volume2 className="text-primary" size={24} />}
                  {item.type === 'video' && <Download className="text-primary" size={24} />}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 text-lg">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>

              <p className="text-sm text-gray-700 mb-4 leading-relaxed">{item.content}</p>

              <button className="text-primary hover:underline font-semibold text-sm">
                Ler mais →
              </button>
            </div>
          ))}
        </div>

        {filteredContent.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">Nenhum conteúdo disponível nessa categoria</p>
            <button
              onClick={() => setSelectedCategory('inicio')}
              className="text-primary hover:underline font-semibold"
            >
              Voltar aos destaques
            </button>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-8 bg-blue-50 border-l-4 border-info p-4 rounded">
          <h4 className="font-bold text-gray-800 mb-2">📖 Que tal aprender mais?</h4>
          <p className="text-sm text-gray-700">
            Este conteúdo é educativo. Se você está em perigo imediato, chame a polícia (190).
          </p>
        </div>
      </main>
    </div>
  );
}
