import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, AlertCircle } from 'lucide-react';
import { SeatMap } from '../components/flights/SeatMap';
import { PassengerForm } from '../components/flights/PassengerForm';
import type { PassengerData } from '../components/flights/PassengerForm';
import { useTravel } from '../context/TravelContext';
import { obterAeroportoPorId, obterCompanhiaPorId } from '../utils/mockData';

export const FlightDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { vooSelecionado, adicionarAoCarrinho } = useTravel();
  const [assentosSelecionados, setAssentosSelecionados] = useState<string[]>([]);
  const [passageiros, setPassageiros] = useState<PassengerData[]>([]);
  const [classeViagem, setClasseViagem] = useState<'Econômica' | 'Econômica+' | 'Executiva' | 'Primeira Classe'>('Econômica');
  const [step, setStep] = useState<'assentos' | 'passageiros'>('assentos');
  const [carregando, setCarregando] = useState(false);

  if (!vooSelecionado || vooSelecionado.id !== id) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl p-6 text-center max-w-md">
          <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Voo não encontrado</h2>
          <p className="text-gray-600 mb-4">Por favor, selecione um voo na listagem.</p>
          <button
            onClick={() => navigate('/busca')}
            className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded-lg"
          >
            Voltar à Busca
          </button>
        </div>
      </div>
    );
  }

  const aeroportoOrigem = obterAeroportoPorId(vooSelecionado.aeroportoOrigemId);
  const aeroportoDestino = obterAeroportoPorId(vooSelecionado.aeroportoDestinoId);
  const companhia = obterCompanhiaPorId(vooSelecionado.companhiaId);

  const precoBase = vooSelecionado.preco;
  const acrescimoClasse = {
    'Econômica': 0,
    'Econômica+': 200,
    'Executiva': 800,
    'Primeira Classe': 2000,
  };
  const precoTotal = (precoBase + acrescimoClasse[classeViagem]) * (passageiros.length || 1);

  const handleAssentoSelect = (assento: string) => {
    if (!assentosSelecionados.includes(assento)) {
      setAssentosSelecionados([...assentosSelecionados, assento]);
    }
  };

  const handleAdicionarPassageiro = (data: PassengerData) => {
    if (passageiros.length < assentosSelecionados.length) {
      setPassageiros([...passageiros, data]);
    }
  };

  const handleFinalizarSelecao = async () => {
    if (assentosSelecionados.length === 0) return;
    if (step === 'assentos' && assentosSelecionados.length > 0) {
      setStep('passageiros');
    }
  };

  const handleAdicionarAoCarrinho = async () => {
    if (passageiros.length !== assentosSelecionados.length) return;

    setCarregando(true);
    setTimeout(() => {
      try {
        const item = {
          id: vooSelecionado.id,
          voo: vooSelecionado,
          passageiros: passageiros.map((p, i) => ({
            id: `${vooSelecionado.id}-${i}`,
            nome: p.nome,
            assentoSelecionado: assentosSelecionados[i],
          })),
          classeViagem,
          assentos: assentosSelecionados,
          precoTotal: precoTotal,
          dataAdicionado: new Date().toISOString(),
        };
        adicionarAoCarrinho(item);
        navigate('/checkout');
      } catch (_error) {
        alert('Erro ao adicionar ao carrinho');
      } finally {
        setCarregando(false);
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sky-600 hover:text-sky-700 mb-6 font-medium"
        >
          <ChevronLeft size={20} />
          Voltar
        </button>

        {/* Flight Info Card */}
        <div className="bg-white rounded-xl p-6 border-2 border-gray-200 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {aeroportoOrigem?.codigoIata} <ArrowRight className="inline mx-2" size={24} /> {aeroportoDestino?.codigoIata}
              </h1>
              <p className="text-gray-600 text-sm">
                {aeroportoOrigem?.cidade} → {aeroportoDestino?.cidade}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-sky-600">
                R$ {precoBase.toLocaleString('pt-BR')}
              </div>
              <p className="text-gray-600 text-sm">por pessoa</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center py-4 border-t border-b border-gray-200 my-4">
            <div>
              <p className="text-gray-600 text-sm">Saída</p>
              <p className="font-bold text-gray-800">{vooSelecionado.dataHoraPartida.split(' ')[1]}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Chegada</p>
              <p className="font-bold text-gray-800">{vooSelecionado.dataHoraChegada.split(' ')[1]}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Duração</p>
              <p className="font-bold text-gray-800">2h 45min</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Companhia</p>
              <p className="font-bold text-gray-800">{companhia?.nome}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Disponíveis: {vooSelecionado.assentosDisponiveis}</p>
            </div>
            <div>
              <p className="text-gray-600">Voo: {vooSelecionado.codigoVoo}</p>
              <p className="text-gray-600">Aeronave: Boeing 737</p>
            </div>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${
            step === 'assentos' ? 'bg-sky-600 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            1
          </div>
          <div className="w-8 h-1 bg-gray-300" />
          <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${
            step === 'passageiros' ? 'bg-sky-600 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            2
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side */}
          <div className="lg:col-span-2 space-y-6">
            {step === 'assentos' && (
              <SeatMap
                voo={vooSelecionado}
                assentosSelecionados={assentosSelecionados}
                onAssentoSelect={handleAssentoSelect}
              />
            )}

            {step === 'passageiros' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800">Dados dos Passageiros</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Preencha as informações de cada passageiro para os assentos selecionados.
                </p>

                {assentosSelecionados.map((assento, index) => (
                  <PassengerForm
                    key={`${assento}-${index}`}
                    passengerNumber={index + 1}
                    onSubmit={(data) => handleAdicionarPassageiro(data)}
                  />
                ))}

                {passageiros.length === assentosSelecionados.length && (
                  <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                    <p className="text-green-700 font-medium">✓ Todos os passageiros preenchidos!</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Side - Summary */}
          <div className="space-y-6">
            {/* Class Selection */}
            <div className="bg-white rounded-xl p-4 border-2 border-gray-200">
              <h4 className="font-bold text-gray-800 mb-3">Classe de Viagem</h4>
              <div className="space-y-2">
                {(['Econômica', 'Econômica+', 'Executiva', 'Primeira Classe'] as const).map(classe => (
                  <label key={classe} className="flex items-center gap-2 cursor-pointer p-2 hover:bg-gray-50 rounded">
                    <input
                      type="radio"
                      name="classe"
                      value={classe}
                      checked={classeViagem === classe}
                      onChange={(e) => setClasseViagem(e.target.value as any)}
                      className="w-4 h-4 text-sky-600"
                    />
                    <span className="text-sm text-gray-700">{classe}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-white rounded-xl p-4 border-2 border-gray-200">
              <h4 className="font-bold text-gray-800 mb-3">Resumo</h4>
              <div className="space-y-2 text-sm mb-4 pb-4 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-600">Assentos:</span>
                  <span className="font-medium">{assentosSelecionados.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Classe:</span>
                  <span className="font-medium">{classeViagem}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Passageiros:</span>
                  <span className="font-medium">{passageiros.length}</span>
                </div>
              </div>
              <div className="flex justify-between mb-4">
                <span className="font-bold text-gray-800">Total:</span>
                <span className="text-2xl font-bold text-sky-600">
                  R$ {precoTotal.toLocaleString('pt-BR')}
                </span>
              </div>

              {step === 'assentos' && (
                <button
                  onClick={handleFinalizarSelecao}
                  disabled={assentosSelecionados.length === 0}
                  className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-gray-300 text-white font-bold py-3 rounded-lg transition"
                >
                  Próximo: Dados dos Passageiros
                </button>
              )}

              {step === 'passageiros' && (
                <button
                  onClick={handleAdicionarAoCarrinho}
                  disabled={passageiros.length !== assentosSelecionados.length || carregando}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-bold py-3 rounded-lg transition"
                >
                  {carregando ? 'Processando...' : 'Ir para Checkout'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
