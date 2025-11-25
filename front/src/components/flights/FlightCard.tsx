import React from 'react';
import { Clock, Users, DollarSign } from 'lucide-react';
import type { FlightCardProps } from '@/types';

export const FlightCard: React.FC<FlightCardProps> = ({
  voo,
  onSelect,
  onComprar,
}) => {
  // Formata hora
  const formatarHora = (dataHora: string) => {
    return new Date(dataHora).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Formata data
  const formatarData = (dataHora: string) => {
    return new Date(dataHora).toLocaleDateString('pt-BR', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  // Calcula duração
  const calcularDuracao = () => {
    const inicio = new Date(voo.dataHoraPartida).getTime();
    const fim = new Date(voo.dataHoraChegada).getTime();
    const minutos = Math.floor((fim - inicio) / 1000 / 60);
    const horas = Math.floor(minutos / 60);
    const mins = minutos % 60;
    return `${horas}h ${mins}m`;
  };

  const statusCores: Record<string, string> = {
    Confirmado: 'bg-green-100 text-green-700',
    Programado: 'bg-blue-100 text-blue-700',
    Atrasado: 'bg-yellow-100 text-yellow-700',
    Cancelado: 'bg-red-100 text-red-700',
    Embarcando: 'bg-purple-100 text-purple-700',
  };

  return (
    <div
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition border-l-4 border-l-sky-500 p-4"
      onClick={() => onSelect?.(voo)}
    >
      {/* Header do Card */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{voo.companhia?.logo || '✈️'}</span>
          <div>
            <p className="font-bold text-gray-800">{voo.companhia?.nome || 'Voo'}</p>
            <p className="text-xs text-gray-500">{voo.codigoVoo}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusCores[voo.statusVoo] || 'bg-gray-100 text-gray-700'}`}>
          {voo.statusVoo}
        </span>
      </div>

      {/* Informações de Voo */}
      <div className="grid grid-cols-3 gap-4 mb-4 border-y border-gray-200 py-4">
        {/* Partida */}
        <div className="text-center">
          <p className="text-2xl font-bold text-sky-600">
            {formatarHora(voo.dataHoraPartida)}
          </p>
          <p className="text-xs text-gray-600">{voo.origem?.codigoIata}</p>
        </div>

        {/* Duração */}
        <div className="flex flex-col items-center justify-center">
          <p className="text-xs text-gray-600 mb-1">
            <Clock size={14} className="inline mr-1" />
            {calcularDuracao()}
          </p>
          <div className="w-full h-px bg-gray-300 mb-1"></div>
          {voo.escalas && voo.escalas > 0 ? (
            <p className="text-xs text-orange-600 font-semibold">
              {voo.escalas} escala{voo.escalas > 1 ? 's' : ''}
            </p>
          ) : (
            <p className="text-xs text-green-600 font-semibold">Direto</p>
          )}
        </div>

        {/* Chegada */}
        <div className="text-center">
          <p className="text-2xl font-bold text-sky-600">
            {formatarHora(voo.dataHoraChegada)}
          </p>
          <p className="text-xs text-gray-600">{voo.destino?.codigoIata}</p>
        </div>
      </div>

      {/* Detalhes Adicionais */}
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <Users size={14} />
          <span>{voo.assentosDisponiveis} assentos disponíveis</span>
        </div>
        {voo.portaoEmbarque && (
          <div className="text-xs text-gray-600">
            Terminal: {voo.terminal} | Portão: {voo.portaoEmbarque}
          </div>
        )}
      </div>

      {/* Rodapé com Preço e Botão */}
      <div className="flex justify-between items-center pt-3 border-t border-gray-200">
        <div className="flex items-center gap-1">
          <DollarSign size={18} className="text-sky-600" />
          <span className="text-xl font-bold text-sky-600">
            R$ {voo.preco.toFixed(2).replace('.', ',')}
          </span>
          <span className="text-xs text-gray-600">/pessoa</span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onComprar?.(voo);
          }}
          className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg font-semibold text-sm transition transform hover:scale-105"
        >
          Selecionar
        </button>
      </div>

      {/* Data */}
      <div className="text-xs text-gray-500 mt-2">
        {formatarData(voo.dataHoraPartida)}
      </div>
    </div>
  );
};
