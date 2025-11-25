import React, { useState } from 'react';
import { Check } from 'lucide-react';
import type { SeatMapProps } from '../../types';

const ROWS = 6;
const COLS = ['A', 'B', 'C', 'D', 'E', 'F'];

export const SeatMap: React.FC<SeatMapProps> = ({ 
  voo,
  assentosSelecionados: initialSeats,
  onAssentoSelect 
}) => {
  const [selectedSeats, setSelectedSeats] = useState<string[]>(initialSeats);

  // Simular assentos ocupados baseado no ID do voo
  const totalSeats = ROWS * COLS.length;
  const occupiedCount = totalSeats - voo.assentosDisponiveis;
  
  const getOccupiedSeats = () => {
    const occupied = new Set<string>();
    let count = 0;
    const seed = voo.id.charCodeAt(0);
    
    for (let i = 0; i < totalSeats && count < occupiedCount; i++) {
      if ((i + seed) % 3 === 0) {
        const row = Math.floor(i / COLS.length) + 1;
        const col = COLS[i % COLS.length];
        occupied.add(`${row}${col}`);
        count++;
      }
    }
    return occupied;
  };

  const occupiedSeats = getOccupiedSeats();

  const handleSeatClick = (seatNumber: string) => {
    if (occupiedSeats.has(seatNumber)) {
      return;
    }

    const isSelected = selectedSeats.includes(seatNumber);
    
    if (!isSelected && selectedSeats.length >= voo.assentosDisponiveis) {
      return;
    }

    const updated = isSelected
      ? selectedSeats.filter(s => s !== seatNumber)
      : [...selectedSeats, seatNumber];
    
    setSelectedSeats(updated);
    updated.forEach(seat => onAssentoSelect(seat, true));
  };

  return (
    <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
      <h3 className="text-lg font-bold text-gray-800 mb-4">✈️ Selecione seus Assentos</h3>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-white border-2 border-gray-300 rounded" />
          <span className="text-gray-700">Disponível</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-sky-600 rounded flex items-center justify-center">
            <Check size={14} className="text-white" />
          </div>
          <span className="text-gray-700">Selecionado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-300 border-2 border-gray-400 rounded" />
          <span className="text-gray-700">Ocupado</span>
        </div>
      </div>

      {/* Seats Grid */}
      <div className="bg-gray-50 rounded-lg p-6 overflow-x-auto">
        <div className="inline-block">
          {/* Column headers */}
          <div className="flex gap-2 mb-3 pl-12">
            {COLS.map(col => (
              <div key={col} className="w-10 text-center font-bold text-gray-600 text-sm">
                {col}
              </div>
            ))}
          </div>

          {/* Seats rows */}
          <div className="space-y-2">
            {Array.from({ length: ROWS }).map((_, rowIndex) => (
              <div key={rowIndex} className="flex items-center gap-2">
                <div className="w-8 text-center font-bold text-gray-600 text-sm">
                  {rowIndex + 1}
                </div>
                <div className="flex gap-2">
                  {COLS.map(col => {
                    const seatNumber = `${rowIndex + 1}${col}`;
                    const isOccupied = occupiedSeats.has(seatNumber);
                    const isSelected = selectedSeats.includes(seatNumber);

                    return (
                      <button
                        key={seatNumber}
                        onClick={() => handleSeatClick(seatNumber)}
                        disabled={isOccupied}
                        className={`
                          w-10 h-10 rounded text-xs font-bold transition-all duration-200
                          ${isSelected 
                            ? 'bg-sky-600 text-white border-2 border-sky-700 shadow-md' 
                            : isOccupied
                            ? 'bg-gray-300 text-gray-500 border-2 border-gray-400 cursor-not-allowed'
                            : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-sky-400 hover:bg-sky-50 cursor-pointer'
                          }
                        `}
                        title={isOccupied ? 'Assento ocupado' : `Assento ${seatNumber}`}
                      >
                        {isSelected ? <Check size={16} /> : col}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-gray-700">
          <span className="font-bold text-sky-600">{selectedSeats.length}</span> assento(s) selecionado(s)
          {selectedSeats.length > 0 && (
            <span className="block mt-1 text-xs">
              {selectedSeats.sort().join(', ')}
            </span>
          )}
        </p>
      </div>
    </div>
  );
};
