import React, { useState } from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';
import type { BuscaVooRequest, SearchFormProps } from '@/types';
import { aeroportos } from '@/utils/mockData';

export const SearchForm: React.FC<SearchFormProps> = ({ onSearch, carregando }) => {
  const [formData, setFormData] = useState<BuscaVooRequest>({
    aeroportoOrigemId: 'apt_001',
    aeroportoDestinoId: 'apt_003',
    dataSaida: new Date(2025, 11, 15).toISOString().split('T')[0],
    dataRetorno: undefined,
    passageiros: 1,
  });

  const [modoViagem, setModoViagem] = useState<'idavolta' | 'soida'>('soida');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(formData);
  };

  const handleInputChange = (field: keyof BuscaVooRequest, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-xl p-6 max-w-5xl mx-auto"
    >
      {/* Modo de Viagem */}
      <div className="mb-6 flex gap-4">
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            value="soida"
            checked={modoViagem === 'soida'}
            onChange={(e) => {
              setModoViagem(e.target.value as 'idavolta' | 'soida');
              handleInputChange('dataRetorno', undefined);
            }}
            className="mr-2"
          />
          <span className="text-gray-700 font-medium">Só Ida</span>
        </label>
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            value="idavolta"
            checked={modoViagem === 'idavolta'}
            onChange={(e) => setModoViagem(e.target.value as 'idavolta' | 'soida')}
            className="mr-2"
          />
          <span className="text-gray-700 font-medium">Ida e Volta</span>
        </label>
      </div>

      {/* Grid de Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Origem */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            <MapPin size={18} /> De
          </label>
          <select
            value={formData.aeroportoOrigemId}
            onChange={(e) => handleInputChange('aeroportoOrigemId', e.target.value)}
            className="border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-sky-500 transition"
          >
            {aeroportos.map((apt) => (
              <option key={apt.id} value={apt.id}>
                {apt.codigoIata} - {apt.cidade}
              </option>
            ))}
          </select>
        </div>

        {/* Destino */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            <MapPin size={18} /> Para
          </label>
          <select
            value={formData.aeroportoDestinoId}
            onChange={(e) => handleInputChange('aeroportoDestinoId', e.target.value)}
            className="border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-sky-500 transition"
          >
            {aeroportos.map((apt) => (
              <option key={apt.id} value={apt.id}>
                {apt.codigoIata} - {apt.cidade}
              </option>
            ))}
          </select>
        </div>

        {/* Data de Saída */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            <Calendar size={18} /> Saída
          </label>
          <input
            type="date"
            value={formData.dataSaida}
            onChange={(e) => handleInputChange('dataSaida', e.target.value)}
            className="border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-sky-500 transition"
          />
        </div>

        {/* Data de Retorno (condicional) */}
        {modoViagem === 'idavolta' && (
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
              <Calendar size={18} /> Retorno
            </label>
            <input
              type="date"
              value={formData.dataRetorno || ''}
              onChange={(e) => handleInputChange('dataRetorno', e.target.value)}
              className="border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-sky-500 transition"
            />
          </div>
        )}

        {/* Passageiros */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
            <Users size={18} /> Passageiros
          </label>
          <select
            value={formData.passageiros}
            onChange={(e) => handleInputChange('passageiros', parseInt(e.target.value))}
            className="border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-sky-500 transition"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Passageiro' : 'Passageiros'}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Botão de Busca */}
      <button
        type="submit"
        disabled={carregando}
        className="w-full mt-6 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 rounded-lg transition transform hover:scale-105 disabled:scale-100"
      >
        {carregando ? 'Buscando...' : '🔍 Buscar Voos'}
      </button>
    </form>
  );
};
