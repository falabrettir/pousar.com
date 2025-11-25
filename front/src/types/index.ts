// ============================================================================
// ENTIDADES PRINCIPAIS
// ============================================================================

/**
 * Viajante: Identifica os dados cadastrais de um passageiro/cliente
 */
export interface Viajante {
  id: string;
  cpf: string;
  nomeCompleto: string;
  dataNascimento: string;
  email: string;
  telefone: string;
  endereco: string;
  senha?: string;
  dataCadastro?: string;
}

/**
 * Companhia Aérea: Armazena as informações da companhia aérea
 */
export interface CompanhiaAerea {
  id: string;
  nome: string;
  codigoIata: string;
  logo?: string;
}

/**
 * Aeroporto: Descreve os aeroportos de origem e destino
 */
export interface Aeroporto {
  id: string;
  nome: string;
  codigoIata: string;
  cidade: string;
  pais: string;
}

/**
 * Voo: Contém os detalhes específicos de cada voo operado
 */
export interface Voo {
  id: string;
  codigoVoo: string;
  companhiaId: string;
  companhia?: CompanhiaAerea;
  aeroportoOrigemId: string;
  aeroportoDestinoId: string;
  origem?: Aeroporto;
  destino?: Aeroporto;
  dataHoraPartida: string;
  dataHoraChegada: string;
  preco: number;
  portaoEmbarque?: string;
  terminal?: string;
  statusVoo: 'Programado' | 'Confirmado' | 'Atrasado' | 'Cancelado' | 'Embarcando';
  assentosDisponiveis: number;
  assentosOcupados?: string[];
  duracao?: string;
  escalas?: number;
}

/**
 * Passagem: Representa o bilhete aéreo adquirido por um viajante
 */
export interface Passagem {
  id: string;
  vooId: string;
  viajante?: Viajante;
  voo?: Voo;
  numeroAssento: string;
  status: 'Confirmada' | 'Cancelada' | 'CheckInRealizado';
  dataCompra: string;
  classeViagem: 'Econômica' | 'Econômica+' | 'Executiva' | 'Primeira Classe';
  bagagemInclusa: boolean;
  precoTotal: number;
}

/**
 * Avaliação: Permite que o viajante avalie um voo realizado
 */
export interface Avaliacao {
  id: string;
  passagemId: string;
  viajante?: Viajante;
  nota: 1 | 2 | 3 | 4 | 5;
  comentario?: string;
  dataAvaliacao: string;
}

// ============================================================================
// TIPOS DE REQUISIÇÃO/RESPOSTA
// ============================================================================

/**
 * BuscaVooRequest: Parâmetros de busca de voos
 */
export interface BuscaVooRequest {
  aeroportoOrigemId: string;
  aeroportoDestinoId: string;
  dataSaida: string;
  dataRetorno?: string;
  passageiros: number;
  classeViagem?: 'Econômica' | 'Econômica+' | 'Executiva' | 'Primeira Classe';
}

/**
 * Resultado de busca
 */
export interface BuscaVooResponse {
  ida: Voo[];
  volta?: Voo[];
  totalResultados: number;
}

// ============================================================================
// CARRINHO E CONTEXTO
// ============================================================================

/**
 * ItemCarrinho: Representa um item no carrinho de compras
 */
export interface ItemCarrinho {
  id: string;
  voo: Voo;
  passageiros: {
    id: string;
    nome: string;
    assentoSelecionado?: string;
  }[];
  classeViagem: 'Econômica' | 'Econômica+' | 'Executiva' | 'Primeira Classe';
  assentos: string[];
  precoTotal: number;
  dataAdicionado: string;
}

/**
 * Contexto global de viagem
 */
export interface TravelContextType {
  // Estado
  buscaAtiva: BuscaVooRequest | null;
  resultadosVoos: BuscaVooResponse | null;
  vooSelecionado: Voo | null;
  carrinhoItems: ItemCarrinho[];
  passagensCompradas: Passagem[];
  avaliacoes: Avaliacao[];
  usuarioLogado: Viajante | null;
  carregando: boolean;
  erro: string | null;

  // Actions - Autenticação
  fazerLogin: (email: string, senha: string) => Promise<void>;
  fazerLogout: () => void;
  cadastrarViajante: (dados: Viajante) => Promise<void>;

  // Actions - Busca
  buscarVoos: (busca: BuscaVooRequest) => Promise<void>;
  selecionarVoo: (voo: Voo) => void;
  limparBusca: () => void;

  // Actions - Carrinho
  adicionarAoCarrinho: (item: ItemCarrinho) => void;
  removerDoCarrinho: (itemId: string) => void;
  limparCarrinho: () => void;

  // Actions - Compra
  finalizarCompra: (passagens: Passagem[]) => Promise<void>;

  // Actions - Avaliação
  avaliarVoo: (passagemId: string, avaliacao: Avaliacao) => Promise<void>;

  // Queries
  obterHistoricoViagens: () => Passagem[];
  obterAvaliacoes: () => Avaliacao[];
}

// ============================================================================
// COMPONENTES
// ============================================================================

export interface SearchFormProps {
  onSearch: (busca: BuscaVooRequest) => void;
  carregando?: boolean;
}

export interface FlightCardProps {
  voo: Voo;
  onSelect?: (voo: Voo) => void;
  onComprar?: (voo: Voo) => void;
}

export interface SeatMapProps {
  voo: Voo;
  assentosSelecionados: string[];
  onAssentoSelect: (assento: string, selecionado: boolean) => void;
}

export interface CheckoutSummaryProps {
  carrinho: ItemCarrinho | null;
  onFinalize?: () => void;
}

export interface TripCardProps {
  passagem: Passagem;
  onAvaliar?: (passagem: Passagem) => void;
}
