import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Download, MessageSquare, CheckCircle, Clock, XCircle } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { obterAeroportoPorId, obterCompanhiaPorId } from '../utils/mockData';

interface ReviewData {
  passagemId: string;
  nota: number;
  comentario: string;
}

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { passagensCompradas } = useTravel();
  const [reviewingId, setReviewingId] = useState<string | null>(null);
  const [reviews, setReviews] = useState<ReviewData[]>([]);
  const [currentReview, setCurrentReview] = useState<ReviewData>({
    passagemId: '',
    nota: 5,
    comentario: '',
  });

  if (!passagensCompradas || passagensCompradas.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-sky-600 hover:text-sky-700 mb-6 font-medium"
          >
            <ChevronLeft size={20} />
            Voltar ao Início
          </button>

          <div className="bg-white rounded-xl p-8 text-center border-2 border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Nenhuma viagem ainda</h2>
            <p className="text-gray-600 mb-6">Você ainda não realizou nenhuma compra de passagens.</p>
            <button
              onClick={() => navigate('/busca')}
              className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-6 rounded-lg"
            >
              Buscar Voos
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmada':
        return 'bg-green-50 border-green-200';
      case 'CheckInRealizado':
        return 'bg-blue-50 border-blue-200';
      case 'Cancelada':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Confirmada':
        return <Clock size={18} className="text-amber-600" />;
      case 'CheckInRealizado':
        return <CheckCircle size={18} className="text-green-600" />;
      case 'Cancelada':
        return <XCircle size={18} className="text-red-600" />;
      default:
        return <Clock size={18} className="text-gray-600" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'Confirmada':
        return 'Confirmada';
      case 'CheckInRealizado':
        return 'Check-in Realizado';
      case 'Cancelada':
        return 'Cancelada';
      default:
        return status;
    }
  };

  const handleReviewSubmit = (passagemId: string) => {
    if (currentReview.comentario.trim()) {
      setReviews([
        ...reviews,
        {
          passagemId,
          nota: currentReview.nota,
          comentario: currentReview.comentario,
        },
      ]);
      setReviewingId(null);
      setCurrentReview({ passagemId: '', nota: 5, comentario: '' });
    }
  };

  const hasReview = (passagemId: string) => reviews.some((r) => r.passagemId === passagemId);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-sky-600 hover:text-sky-700 mb-4 font-medium"
          >
            <ChevronLeft size={20} />
            Voltar ao Início
          </button>
          <h1 className="text-4xl font-bold text-gray-800">✈️ Minhas Viagens</h1>
          <p className="text-gray-600 mt-2">Histórico de compras e gerenciamento de passagens</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
            <p className="text-gray-600 text-sm">Total de Passagens</p>
            <p className="text-2xl font-bold text-gray-800">{passagensCompradas.length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
            <p className="text-gray-600 text-sm">Confirmadas</p>
            <p className="text-2xl font-bold text-green-600">
              {passagensCompradas.filter((p) => p.status === 'Confirmada').length}
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
            <p className="text-gray-600 text-sm">Check-in Realizado</p>
            <p className="text-2xl font-bold text-blue-600">
              {passagensCompradas.filter((p) => p.status === 'CheckInRealizado').length}
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
            <p className="text-gray-600 text-sm">Avaliadas</p>
            <p className="text-2xl font-bold text-purple-600">{reviews.length}</p>
          </div>
        </div>

        {/* Trips List */}
        <div className="space-y-4">
          {passagensCompradas.map((passagem, index) => {
            const origem = obterAeroportoPorId(passagem.voo?.aeroportoOrigemId || '');
            const destino = obterAeroportoPorId(passagem.voo?.aeroportoDestinoId || '');
            const companhia = obterCompanhiaPorId(passagem.voo?.companhiaId || '');
            const review = reviews.find((r) => r.passagemId === passagem.id);

            return (
              <div
                key={index}
                className={`bg-white rounded-xl p-6 border-2 transition ${getStatusColor(passagem.status)}`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-gray-800">
                        {origem?.codigoIata} → {destino?.codigoIata}
                      </h3>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(passagem.status)}
                        <span className="text-sm font-medium text-gray-700">
                          {getStatusText(passagem.status)}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm">
                      {origem?.cidade} → {destino?.cidade}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-sky-600">
                      R$ {passagem.precoTotal.toLocaleString('pt-BR')}
                    </p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-gray-200 mb-4">
                  <div>
                    <p className="text-gray-600 text-xs">Passageiro</p>
                    <p className="font-bold text-gray-800">{passagem.viajante?.nomeCompleto}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs">Assento</p>
                    <p className="font-bold text-gray-800">{passagem.numeroAssento}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs">Classe</p>
                    <p className="font-bold text-gray-800">{passagem.classeViagem}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs">Data da Compra</p>
                    <p className="font-bold text-gray-800">
                      {new Date(passagem.dataCompra).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-wrap gap-2 mb-4 text-sm text-gray-600">
                  <div>Companhia: {companhia?.nome}</div>
                  <div>•</div>
                  <div>Bagagem: {passagem.bagagemInclusa ? '✓ Inclusa' : '✗ Não inclusa'}</div>
                  <div>•</div>
                  <div>CPF: {passagem.viajante?.cpf}</div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 bg-sky-100 text-sky-700 rounded-lg hover:bg-sky-200 font-medium text-sm transition">
                    <Download size={16} />
                    Baixar Comprovante
                  </button>

                  {passagem.status === 'Confirmada' && (
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 font-medium text-sm transition">
                      <CheckCircle size={16} />
                      Fazer Check-in
                    </button>
                  )}

                  {passagem.status !== 'Cancelada' && !hasReview(passagem.id) && (
                    <button
                      onClick={() => {
                        setReviewingId(passagem.id);
                        setCurrentReview({
                          passagemId: passagem.id,
                          nota: 5,
                          comentario: '',
                        });
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 font-medium text-sm transition"
                    >
                      <MessageSquare size={16} />
                      Avaliar Voo
                    </button>
                  )}

                  {review && (
                    <div className="flex-1 text-right">
                      <span className="text-xs text-purple-600 font-medium">
                        ⭐ Avaliação enviada ({review.nota}/5)
                      </span>
                    </div>
                  )}
                </div>

                {/* Review Form */}
                {reviewingId === passagem.id && (
                  <div className="mt-4 p-4 bg-purple-50 rounded-lg border-2 border-purple-200 space-y-3">
                    <h4 className="font-bold text-gray-800">Avalie seu voo</h4>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sua Nota (1-5 estrelas)
                      </label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() =>
                              setCurrentReview((prev) => ({ ...prev, nota: star }))
                            }
                            className={`text-3xl transition ${
                              star <= currentReview.nota
                                ? 'text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Seu Comentário
                      </label>
                      <textarea
                        value={currentReview.comentario}
                        onChange={(e) =>
                          setCurrentReview((prev) => ({
                            ...prev,
                            comentario: e.target.value,
                          }))
                        }
                        placeholder="Compartilhe sua experiência..."
                        maxLength={500}
                        className="w-full px-3 py-2 border-2 border-purple-300 rounded-lg focus:border-purple-600 focus:outline-none resize-none"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        {currentReview.comentario.length}/500 caracteres
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleReviewSubmit(passagem.id)}
                        className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-lg transition"
                      >
                        Enviar Avaliação
                      </button>
                      <button
                        onClick={() => setReviewingId(null)}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 rounded-lg transition"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
