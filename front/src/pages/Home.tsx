import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTravel } from '@/context/TravelContext';
import { SearchForm } from '@/components/home/SearchForm';
import type { BuscaVooRequest } from '@/types';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { buscarVoos, carregando } = useTravel();

  const handleSearch = async (busca: BuscaVooRequest) => {
    try {
      await buscarVoos(busca);
      navigate('/busca');
    } catch (err) {
      console.error('Erro ao buscar voos:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-sky-500 via-sky-600 to-blue-600 py-16 md:py-24 overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 opacity-10">
          <svg
            className="absolute top-0 left-0 w-full h-full"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
          >
            <path
              d="M0,300 Q250,200 500,300 T1000,300 L1000,600 L0,600 Z"
              fill="currentColor"
              className="text-sky-400"
            />
          </svg>
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            ✈️ Pronto para Pousar?
          </h1>
          <p className="text-lg md:text-xl text-sky-50 mb-8 drop-shadow">
            Encontre as melhores passagens aéreas com os melhores preços
          </p>

          {/* Plane Animation */}
          <div className="mb-12 animate-bounce">
            <span className="text-6xl inline-block">✈️</span>
          </div>
        </div>
      </div>

      {/* Search Form Section */}
      <div className="max-w-7xl mx-auto px-4 -mt-12 pb-16 relative z-10">
        <SearchForm onSearch={handleSearch} carregando={carregando} />
      </div>

      {/* Info Cards Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
          Por que escolher Pousar?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition transform hover:-translate-y-1">
            <div className="text-5xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Melhores Preços
            </h3>
            <p className="text-gray-600">
              Comparamos todas as companhias aéreas para garantir os preços mais competitivos do mercado.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition transform hover:-translate-y-1">
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Rápido e Fácil
            </h3>
            <p className="text-gray-600">
              Busque, compare e compre passagens em minutos com nossa interface intuitiva.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition transform hover:-translate-y-1">
            <div className="text-5xl mb-4">🛡️</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              100% Seguro
            </h3>
            <p className="text-gray-600">
              Suas transações são protegidas com os mais altos padrões de segurança.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-sky-100 py-16 mt-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-sky-900 mb-4">
            Pronto para sua próxima aventura?
          </h2>
          <p className="text-sky-800 mb-8">
            Milhares de viajantes confiam em Pousar para suas jornadas.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => document.querySelector('form')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-3 rounded-lg font-bold transition transform hover:scale-105"
            >
              Comece Agora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
