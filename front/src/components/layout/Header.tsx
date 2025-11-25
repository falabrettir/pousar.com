import React from 'react';
import { useTravel } from '@/context/TravelContext';
import { useNavigate } from 'react-router-dom';

export const Header: React.FC = () => {
  const { usuarioLogado, fazerLogout } = useTravel();
  const navigate = useNavigate();

  return (
    <header className="bg-sky-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <span className="text-3xl">✈️</span>
            <span className="text-2xl font-bold">Pousar</span>
          </div>

          {/* Navegação */}
          <nav className="hidden md:flex space-x-6">
            <button
              onClick={() => navigate('/')}
              className="hover:text-sky-100 transition"
            >
              Início
            </button>
            {usuarioLogado && (
              <button
                onClick={() => navigate('/minhas-viagens')}
                className="hover:text-sky-100 transition"
              >
                Minhas Viagens
              </button>
            )}
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {usuarioLogado ? (
              <>
                <span className="text-sm">
                  Olá, <strong>{usuarioLogado.nomeCompleto.split(' ')[0]}</strong>
                </span>
                <button
                  onClick={() => {
                    fazerLogout();
                    navigate('/');
                  }}
                  className="bg-sky-700 hover:bg-sky-800 px-4 py-2 rounded-lg transition"
                >
                  Sair
                </button>
              </>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="bg-white text-sky-600 font-semibold px-4 py-2 rounded-lg hover:bg-sky-50 transition"
              >
                Entrar
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
