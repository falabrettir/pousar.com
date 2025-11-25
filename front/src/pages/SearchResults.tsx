import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTravel } from '@/context/TravelContext';
import { FlightCard } from '@/components/flights/FlightCard';
import { SearchForm } from '@/components/home/SearchForm';
import type { BuscaVooRequest, Voo } from '@/types';

export const SearchResults: React.FC = () => {
  const navigate = useNavigate();
  const {
    buscaAtiva,
    resultadosVoos,
    carregando,
    erro,
    buscarVoos,
    selecionarVoo,
  } = useTravel();

  if (!buscaAtiva || !resultadosVoos) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Nenhuma busca realizada
          </h1>
          <button
            onClick={() => navigate('/')}
            className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-lg font-bold transition"
          >
            Voltar para Início
          </button>
        </div>
      </div>
    );
  }

  const handleSearch = async (busca: BuscaVooRequest) => {
    try {
      await buscarVoos(busca);
    } catch (err) {
      console.error('Erro ao buscar voos:', err);
    }
  };

  const handleComprar = (voo: Voo) => {
    selecionarVoo(voo);
    navigate(`/voo/${voo.id}`);
  };

  // Agrupar voos por tipo (ida/volta)
  const hasIda = resultadosVoos.ida && resultadosVoos.ida.length > 0;
  const hasVolta = resultadosVoos.volta && resultadosVoos.volta.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Formulário de Nova Busca */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Refinar Busca</h2>
          <SearchForm onSearch={handleSearch} carregando={carregando} />
        </div>

        {/* Status */}
        {carregando && (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600"></div>
            </div>
            <p className="text-gray-600 mt-4">Buscando voos...</p>
          </div>
        )}

        {erro && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-8">
            {erro}
          </div>
        )}

        {!carregando && !erro && resultadosVoos.totalResultados === 0 && (
          <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded-lg text-center">
            <p className="text-lg font-semibold mb-2">Nenhum voo encontrado</p>
            <p>Tente alterar seus critérios de busca</p>
          </div>
        )}

        {!carregando && resultadosVoos.totalResultados > 0 && (
          <>
            {/* Voos de Ida */}
            {hasIda && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  ✈️ Voos de Ida ({resultadosVoos.ida?.length || 0})
                </h2>
                <div className="space-y-4">
                  {resultadosVoos.ida?.map((voo) => (
                    <FlightCard
                      key={voo.id}
                      voo={voo}
                      onSelect={() => selecionarVoo(voo)}
                      onComprar={handleComprar}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Voos de Volta */}
            {hasVolta && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  🔄 Voos de Retorno ({resultadosVoos.volta?.length || 0})
                </h2>
                <div className="space-y-4">
                  {resultadosVoos.volta?.map((voo) => (
                    <FlightCard
                      key={voo.id}
                      voo={voo}
                      onSelect={() => selecionarVoo(voo)}
                      onComprar={handleComprar}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
