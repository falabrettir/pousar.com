import React, { createContext, useContext, useState, useCallback } from 'react';
import type {
  TravelContextType,
  BuscaVooRequest,
  BuscaVooResponse,
  Voo,
  ItemCarrinho,
  Passagem,
  Avaliacao,
  Viajante,
} from '@/types';
import {
  buscarVoosPorRotaBuscador,
  obterVooCompleto,
} from '@/utils/mockData';

// ============================================================================
// CONFIGURAÇÃO DA API
// ============================================================================
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Salvar token no localStorage
const saveToken = (token: string) => {
  localStorage.setItem('authToken', token);
};

// Obter token do localStorage
const getToken = () => {
  return localStorage.getItem('authToken');
};

// Remover token do localStorage
const removeToken = () => {
  localStorage.removeItem('authToken');
};

// Requisição genérica para a API
const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const token = getToken();
  const headers = new Headers({
    'Content-Type': 'application/json',
  });

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Erro na requisição');
  }

  return response.json();
};

// Criar contexto
const TravelContext = createContext<TravelContextType | undefined>(undefined);

// Provider
export const TravelProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [buscaAtiva, setBuscaAtiva] = useState<BuscaVooRequest | null>(null);
  const [resultadosVoos, setResultadosVoos] = useState<BuscaVooResponse | null>(
    null
  );
  const [vooSelecionado, setVooSelecionado] = useState<Voo | null>(null);
  const [carrinhoItems, setCarrinhoItems] = useState<ItemCarrinho[]>([]);
  const [passagensCompradas, setPassagensCompradas] = useState<Passagem[]>([]);
  const [avaliacoes, setAvaliacoes] = useState<Avaliacao[]>([]);
  const [usuarioLogado, setUsuarioLogado] = useState<Viajante | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  // Restaurar usuário logado ao carregar
  React.useEffect(() => {
    const token = getToken();
    if (token) {
      // Tentar restaurar o perfil com timeout
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000); // 5 segundos de timeout

      apiCall('/auth/perfil')
        .then((usuario) => {
          clearTimeout(timeout);
          setUsuarioLogado(usuario);
        })
        .catch(() => {
          clearTimeout(timeout);
          removeToken();
        });
    }
  }, []);

  // ========================================================================
  // AUTENTICAÇÃO
  // ========================================================================

  const fazerLogin = useCallback(
    async (email: string, senha: string): Promise<void> => {
      setCarregando(true);
      setErro(null);
      try {
        const data = await apiCall('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, senha }),
        });

        saveToken(data.token);
        setUsuarioLogado(data.usuario);
      } catch (err) {
        setErro(err instanceof Error ? err.message : 'Erro ao fazer login');
        throw err;
      } finally {
        setCarregando(false);
      }
    },
    []
  );

  const fazerLogout = useCallback(() => {
    removeToken();
    setUsuarioLogado(null);
    setCarrinhoItems([]);
    setBuscaAtiva(null);
  }, []);

  const cadastrarViajante = useCallback(async (dados: any): Promise<void> => {
    setCarregando(true);
    setErro(null);
    try {
      const data = await apiCall('/auth/cadastro', {
        method: 'POST',
        body: JSON.stringify(dados),
      });

      saveToken(data.token);
      setUsuarioLogado(data.usuario);
    } catch (err) {
      setErro(
        err instanceof Error ? err.message : 'Erro ao cadastrar viajante'
      );
      throw err;
    } finally {
      setCarregando(false);
    }
  }, []);

  // ========================================================================
  // BUSCA
  // ========================================================================

  const buscarVoos = useCallback(async (busca: BuscaVooRequest): Promise<void> => {
    setCarregando(true);
    setErro(null);
    try {
      // Simula delay de API
      await new Promise((resolve) => setTimeout(resolve, 500));

      setBuscaAtiva(busca);

      // Busca voos na data de saída
      const voosIda = buscarVoosPorRotaBuscador(
        busca.aeroportoOrigemId,
        busca.aeroportoDestinoId,
        busca.dataSaida
      );

      // Se houver data de retorno, busca voos de volta
      let voosVolta: Voo[] = [];
      if (busca.dataRetorno) {
        voosVolta = buscarVoosPorRotaBuscador(
          busca.aeroportoDestinoId,
          busca.aeroportoOrigemId,
          busca.dataRetorno
        );
      }

      setResultadosVoos({
        ida: voosIda,
        volta: voosVolta.length > 0 ? voosVolta : undefined,
        totalResultados: voosIda.length + voosVolta.length,
      });
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Erro ao buscar voos');
      throw err;
    } finally {
      setCarregando(false);
    }
  }, []);

  const selecionarVoo = useCallback((voo: Voo) => {
    const vooCompleto = obterVooCompleto(voo.id);
    setVooSelecionado(vooCompleto || voo);
  }, []);

  const limparBusca = useCallback(() => {
    setBuscaAtiva(null);
    setResultadosVoos(null);
    setVooSelecionado(null);
  }, []);

  // ========================================================================
  // CARRINHO
  // ========================================================================

  const adicionarAoCarrinho = useCallback((item: ItemCarrinho) => {
    setCarrinhoItems((prev) => [...prev, item]);
  }, []);

  const removerDoCarrinho = useCallback((itemId: string) => {
    setCarrinhoItems((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const limparCarrinho = useCallback(() => {
    setCarrinhoItems([]);
  }, []);

  // ========================================================================
  // COMPRA
  // ========================================================================

  const finalizarCompra = useCallback(async (passagens: Passagem[]): Promise<void> => {
    setCarregando(true);
    setErro(null);
    try {
      // Simula processamento de pagamento
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setPassagensCompradas((prev) => [...prev, ...passagens]);
      setCarrinhoItems([]);

      // Aqui entraria integração com gateway de pagamento
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Erro ao finalizar compra');
      throw err;
    } finally {
      setCarregando(false);
    }
  }, []);

  // ========================================================================
  // AVALIAÇÃO
  // ========================================================================

  const avaliarVoo = useCallback(async (_passagemId: string, avaliacao: Avaliacao): Promise<void> => {
    setCarregando(true);
    setErro(null);
    try {
      // Simula envio de avaliação
      await new Promise((resolve) => setTimeout(resolve, 600));

      setAvaliacoes((prev) => [...prev, avaliacao]);
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Erro ao avaliar voo');
      throw err;
    } finally {
      setCarregando(false);
    }
  }, []);

  // ========================================================================
  // QUERIES
  // ========================================================================

  const obterHistoricoViagens = useCallback((): Passagem[] => {
    return passagensCompradas.filter(
      (p) => !usuarioLogado || p.id // Em um app real, filtraria pelo usuário
    );
  }, [passagensCompradas, usuarioLogado]);

  const obterAvaliacoes = useCallback((): Avaliacao[] => {
    return avaliacoes;
  }, [avaliacoes]);

  // ========================================================================
  // VALOR DO CONTEXTO
  // ========================================================================

  const value: TravelContextType = {
    // Estado
    buscaAtiva,
    resultadosVoos,
    vooSelecionado,
    carrinhoItems,
    passagensCompradas,
    avaliacoes,
    usuarioLogado,
    carregando,
    erro,

    // Autenticação
    fazerLogin,
    fazerLogout,
    cadastrarViajante,

    // Busca
    buscarVoos,
    selecionarVoo,
    limparBusca,

    // Carrinho
    adicionarAoCarrinho,
    removerDoCarrinho,
    limparCarrinho,

    // Compra
    finalizarCompra,

    // Avaliação
    avaliarVoo,

    // Queries
    obterHistoricoViagens,
    obterAvaliacoes,
  };

  return (
    <TravelContext.Provider value={value}>{children}</TravelContext.Provider>
  );
};

// Hook para usar o contexto
export const useTravel = (): TravelContextType => {
  const context = useContext(TravelContext);
  if (!context) {
    throw new Error('useTravel deve ser usado dentro de TravelProvider');
  }
  return context;
};
