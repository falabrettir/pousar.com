import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { fazerLogin, cadastrarViajante, usuarioLogado } = useTravel();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    cpf: '',
    dataNascimento: '',
    telefone: '',
    endereco: '',
  });
  const [erro, setErro] = useState('');

  // Se já está logado, redirecionar
  if (usuarioLogado) {
    navigate('/');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      if (isLogin) {
        // Login
        if (!formData.email || !formData.password) {
          setErro('Email e senha são obrigatórios');
          setCarregando(false);
          return;
        }
        await fazerLogin(formData.email, formData.password);
      } else {
        // Register
        if (!formData.email || !formData.password || !formData.name || !formData.cpf || !formData.dataNascimento || !formData.telefone || !formData.endereco) {
          setErro('Todos os campos são obrigatórios');
          setCarregando(false);
          return;
        }
        await cadastrarViajante({
          cpf: formData.cpf,
          nomeCompleto: formData.name,
          dataNascimento: formData.dataNascimento,
          email: formData.email,
          telefone: formData.telefone,
          endereco: formData.endereco,
          senha: formData.password,
        } as any);
      }

      // Sucesso
      navigate('/');
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Erro ao processar requisição');
      setCarregando(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-sky-600 mb-2">✈️</h1>
          <h2 className="text-3xl font-bold text-gray-800">Pousar.com</h2>
          <p className="text-gray-600 text-sm mt-2">
            {isLogin ? 'Bem-vindo de volta!' : 'Junte-se a nós para voar melhor'}
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl border-2 border-sky-100 overflow-hidden">
          {/* Tab Buttons */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => {
                setIsLogin(true);
                setErro('');
                setFormData({
                  email: '',
                  password: '',
                  name: '',
                  cpf: '',
                  dataNascimento: '',
                  telefone: '',
                  endereco: '',
                });
              }}
              className={`flex-1 py-4 font-bold transition ${
                isLogin
                  ? 'bg-sky-600 text-white'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              Entrar
            </button>
            <button
              onClick={() => {
                setIsLogin(false);
                setErro('');
                setFormData({
                  email: '',
                  password: '',
                  name: '',
                  cpf: '',
                  dataNascimento: '',
                  telefone: '',
                  endereco: '',
                });
              }}
              className={`w-full py-3 rounded-lg font-semibold transition ${
                !isLogin
                  ? 'bg-sky-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Cadastrar
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Error Message */}
            {erro && (
              <div className="p-3 bg-red-50 border-2 border-red-200 rounded-lg">
                <p className="text-red-700 text-sm font-medium">{erro}</p>
              </div>
            )}

            {/* Name Field (Signup only) */}
            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="João da Silva"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-600 focus:outline-none transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CPF
                    </label>
                    <input
                      type="text"
                      value={formData.cpf}
                      onChange={(e) =>
                        setFormData({ ...formData, cpf: e.target.value })
                      }
                      placeholder="123.456.789-00"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-600 focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Data de Nascimento
                    </label>
                    <input
                      type="date"
                      value={formData.dataNascimento}
                      onChange={(e) =>
                        setFormData({ ...formData, dataNascimento: e.target.value })
                      }
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-600 focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      value={formData.telefone}
                      onChange={(e) =>
                        setFormData({ ...formData, telefone: e.target.value })
                      }
                      placeholder="(11) 99999-9999"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-600 focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Endereço
                    </label>
                    <input
                      type="text"
                      value={formData.endereco}
                      onChange={(e) =>
                        setFormData({ ...formData, endereco: e.target.value })
                      }
                      placeholder="Rua, 123"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-600 focus:outline-none transition"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="seu@email.com"
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-600 focus:outline-none transition"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-600 focus:outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me / Forgot Password */}
            {isLogin && (
              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-sky-600" />
                  <span className="text-gray-600">Lembrar-me</span>
                </label>
                <a href="#" className="text-sky-600 hover:text-sky-700 font-medium">
                  Esqueci a senha
                </a>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={carregando}
              className="w-full mt-6 bg-sky-600 hover:bg-sky-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              {carregando && (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              )}
              {isLogin ? 'Entrar' : 'Criar Conta'}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 border-t border-gray-200" />
              <span className="text-gray-400 text-sm">ou</span>
              <div className="flex-1 border-t border-gray-200" />
            </div>

            {/* Social Login */}
            <button
              type="button"
              className="w-full border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-medium py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <span>🔵</span>
              {isLogin ? 'Entrar com Google' : 'Cadastrar com Google'}
            </button>
          </form>

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-center text-sm text-gray-600">
            {isLogin ? (
              <>
                Não tem conta?{' '}
                <button
                  onClick={() => setIsLogin(false)}
                  className="text-sky-600 hover:text-sky-700 font-bold"
                >
                  Cadastre-se
                </button>
              </>
            ) : (
              <>
                Já tem conta?{' '}
                <button
                  onClick={() => setIsLogin(true)}
                  className="text-sky-600 hover:text-sky-700 font-bold"
                >
                  Faça login
                </button>
              </>
            )}
          </div>
        </div>

        {/* Info */}
        <p className="text-center text-gray-600 text-xs mt-6">
          🔒 Seus dados estão seguros conosco · Política de Privacidade
        </p>
      </div>
    </div>
  );
};
