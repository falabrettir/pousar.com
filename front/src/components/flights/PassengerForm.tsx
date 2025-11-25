import React, { useState } from 'react';
import { User, Calendar, FileText } from 'lucide-react';

interface PassengerFormProps {
  passengerNumber: number;
  onSubmit: (data: PassengerData) => void;
  onCancel?: () => void;
}

export interface PassengerData {
  nome: string;
  cpf: string;
  dataNascimento: string;
}

export const PassengerForm: React.FC<PassengerFormProps> = ({
  passengerNumber,
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState<PassengerData>({
    nome: '',
    cpf: '',
    dataNascimento: '',
  });

  const [errors, setErrors] = useState<Partial<PassengerData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<PassengerData> = {};

    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório';
    }

    if (!formData.cpf.trim()) {
      newErrors.cpf = 'CPF é obrigatório';
    } else if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$|^\d{11}$/.test(formData.cpf.replace(/\D/g, ''))) {
      newErrors.cpf = 'CPF inválido';
    }

    if (!formData.dataNascimento) {
      newErrors.dataNascimento = 'Data de nascimento é obrigatória';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, '').slice(0, 11);
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}.${numbers.slice(3)}`;
    if (numbers.length <= 9) return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`;
    return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9)}`;
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg border-2 border-gray-200 p-4 space-y-4">
      <h4 className="text-base font-bold text-gray-800">👤 Passageiro {passengerNumber}</h4>

      {/* Name */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
          <User size={16} className="text-sky-600" />
          Nome Completo
        </label>
        <input
          type="text"
          value={formData.nome}
          onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
          placeholder="João da Silva"
          className={`w-full px-3 py-2 border-2 rounded-lg focus:outline-none transition ${
            errors.nome
              ? 'border-red-500 focus:border-red-600 bg-red-50'
              : 'border-gray-300 focus:border-sky-600 bg-white'
          }`}
        />
        {errors.nome && <p className="text-xs text-red-600 mt-1">{errors.nome}</p>}
      </div>

      {/* CPF */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
          <FileText size={16} className="text-sky-600" />
          CPF
        </label>
        <input
          type="text"
          value={formData.cpf}
          onChange={(e) => setFormData({ ...formData, cpf: formatCPF(e.target.value) })}
          placeholder="000.000.000-00"
          maxLength={14}
          className={`w-full px-3 py-2 border-2 rounded-lg focus:outline-none transition ${
            errors.cpf
              ? 'border-red-500 focus:border-red-600 bg-red-50'
              : 'border-gray-300 focus:border-sky-600 bg-white'
          }`}
        />
        {errors.cpf && <p className="text-xs text-red-600 mt-1">{errors.cpf}</p>}
      </div>

      {/* Birth Date */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
          <Calendar size={16} className="text-sky-600" />
          Data de Nascimento
        </label>
        <input
          type="date"
          value={formData.dataNascimento}
          onChange={(e) => setFormData({ ...formData, dataNascimento: e.target.value })}
          className={`w-full px-3 py-2 border-2 rounded-lg focus:outline-none transition ${
            errors.dataNascimento
              ? 'border-red-500 focus:border-red-600 bg-red-50'
              : 'border-gray-300 focus:border-sky-600 bg-white'
          }`}
        />
        {errors.dataNascimento && <p className="text-xs text-red-600 mt-1">{errors.dataNascimento}</p>}
      </div>

      {/* Buttons */}
      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 rounded-lg transition"
        >
          Confirmar
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 rounded-lg transition"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};
