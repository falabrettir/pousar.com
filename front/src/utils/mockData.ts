import type {
  Aeroporto,
  CompanhiaAerea,
  Voo,
  Viajante,
  Passagem,
  Avaliacao,
} from '@/types';

// ============================================================================
// AEROPORTOS BRASILEIROS
// ============================================================================

export const aeroportos: Aeroporto[] = [
  {
    id: 'apt_001',
    nome: 'Aeroporto de Congonhas',
    codigoIata: 'CGH',
    cidade: 'São Paulo',
    pais: 'Brasil',
  },
  {
    id: 'apt_002',
    nome: 'Aeroporto Internacional de Guarulhos',
    codigoIata: 'GRU',
    cidade: 'São Paulo',
    pais: 'Brasil',
  },
  {
    id: 'apt_003',
    nome: 'Aeroporto Santos Dumont',
    codigoIata: 'SDU',
    cidade: 'Rio de Janeiro',
    pais: 'Brasil',
  },
  {
    id: 'apt_004',
    nome: 'Aeroporto Galeão (Tom Jobim)',
    codigoIata: 'GIG',
    cidade: 'Rio de Janeiro',
    pais: 'Brasil',
  },
  {
    id: 'apt_005',
    nome: 'Aeroporto Internacional de Belo Horizonte',
    codigoIata: 'CNF',
    cidade: 'Belo Horizonte',
    pais: 'Brasil',
  },
  {
    id: 'apt_006',
    nome: 'Aeroporto Internacional de Brasília',
    codigoIata: 'BSB',
    cidade: 'Brasília',
    pais: 'Brasil',
  },
  {
    id: 'apt_007',
    nome: 'Aeroporto Internacional de Salvador',
    codigoIata: 'SSA',
    cidade: 'Salvador',
    pais: 'Brasil',
  },
  {
    id: 'apt_008',
    nome: 'Aeroporto Internacional de Fortaleza',
    codigoIata: 'FOR',
    cidade: 'Fortaleza',
    pais: 'Brasil',
  },
  {
    id: 'apt_009',
    nome: 'Aeroporto Internacional de Recife',
    codigoIata: 'REC',
    cidade: 'Recife',
    pais: 'Brasil',
  },
  {
    id: 'apt_010',
    nome: 'Aeroporto Internacional de Manaus',
    codigoIata: 'MAO',
    cidade: 'Manaus',
    pais: 'Brasil',
  },
  {
    id: 'apt_011',
    nome: 'Aeroporto Internacional de Porto Alegre',
    codigoIata: 'POA',
    cidade: 'Porto Alegre',
    pais: 'Brasil',
  },
  {
    id: 'apt_012',
    nome: 'Aeroporto Internacional de Curitiba',
    codigoIata: 'CWB',
    cidade: 'Curitiba',
    pais: 'Brasil',
  },
];

// ============================================================================
// COMPANHIAS AÉREAS
// ============================================================================

export const companhias: CompanhiaAerea[] = [
  {
    id: 'comp_001',
    nome: 'LATAM Airlines',
    codigoIata: 'LA',
    logo: '✈️',
  },
  {
    id: 'comp_002',
    nome: 'Gol Linhas Aéreas',
    codigoIata: 'G3',
    logo: '🦅',
  },
  {
    id: 'comp_003',
    nome: 'Azul Linhas Aéreas',
    codigoIata: 'AD',
    logo: '💙',
  },
  {
    id: 'comp_004',
    nome: 'Passaredo',
    codigoIata: 'PQ',
    logo: '🛫',
  },
  {
    id: 'comp_005',
    nome: 'Voepass',
    codigoIata: 'VP',
    logo: '🌟',
  },
];

// ============================================================================
// VOOS (Dados Mocados)
// ============================================================================

export const voos: Voo[] = [
  // São Paulo -> Rio de Janeiro (CGH -> SDU)
  {
    id: 'voo_001',
    codigoVoo: 'LA4001',
    companhiaId: 'comp_001',
    aeroportoOrigemId: 'apt_001',
    aeroportoDestinoId: 'apt_003',
    dataHoraPartida: '2025-12-15T08:00:00',
    dataHoraChegada: '2025-12-15T09:10:00',
    preco: 450.0,
    portaoEmbarque: 'A12',
    terminal: '2',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 120,
    assentosOcupados: ['1A', '1B', '2A'],
    duracao: '1h 10m',
    escalas: 0,
  },
  {
    id: 'voo_002',
    codigoVoo: 'G33015',
    companhiaId: 'comp_002',
    aeroportoOrigemId: 'apt_001',
    aeroportoDestinoId: 'apt_003',
    dataHoraPartida: '2025-12-15T10:30:00',
    dataHoraChegada: '2025-12-15T11:45:00',
    preco: 380.0,
    portaoEmbarque: 'B05',
    terminal: '1',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 85,
    assentosOcupados: ['1C', '2B', '3A', '3B'],
    duracao: '1h 15m',
    escalas: 0,
  },
  {
    id: 'voo_003',
    codigoVoo: 'AD2840',
    companhiaId: 'comp_003',
    aeroportoOrigemId: 'apt_001',
    aeroportoDestinoId: 'apt_003',
    dataHoraPartida: '2025-12-15T14:20:00',
    dataHoraChegada: '2025-12-15T15:35:00',
    preco: 420.0,
    portaoEmbarque: 'A22',
    terminal: '2',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 45,
    assentosOcupados: [],
    duracao: '1h 15m',
    escalas: 0,
  },

  // São Paulo -> Salvador (CGH -> SSA)
  {
    id: 'voo_004',
    codigoVoo: 'LA4020',
    companhiaId: 'comp_001',
    aeroportoOrigemId: 'apt_001',
    aeroportoDestinoId: 'apt_007',
    dataHoraPartida: '2025-12-15T09:00:00',
    dataHoraChegada: '2025-12-15T11:45:00',
    preco: 520.0,
    portaoEmbarque: 'C15',
    terminal: '3',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 110,
    assentosOcupados: ['5A', '5B', '6A'],
    duracao: '2h 45m',
    escalas: 0,
  },
  {
    id: 'voo_005',
    codigoVoo: 'G33025',
    companhiaId: 'comp_002',
    aeroportoOrigemId: 'apt_001',
    aeroportoDestinoId: 'apt_007',
    dataHoraPartida: '2025-12-15T12:15:00',
    dataHoraChegada: '2025-12-15T15:10:00',
    preco: 480.0,
    portaoEmbarque: 'A08',
    terminal: '1',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 92,
    assentosOcupados: [],
    duracao: '2h 55m',
    escalas: 0,
  },

  // São Paulo -> Fortaleza (CGH -> FOR)
  {
    id: 'voo_006',
    codigoVoo: 'AD2850',
    companhiaId: 'comp_003',
    aeroportoOrigemId: 'apt_001',
    aeroportoDestinoId: 'apt_008',
    dataHoraPartida: '2025-12-15T06:30:00',
    dataHoraChegada: '2025-12-15T09:15:00',
    preco: 550.0,
    portaoEmbarque: 'B10',
    terminal: '2',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 138,
    assentosOcupados: ['1D', '2C'],
    duracao: '2h 45m',
    escalas: 0,
  },
  {
    id: 'voo_007',
    codigoVoo: 'LA4030',
    companhiaId: 'comp_001',
    aeroportoOrigemId: 'apt_001',
    aeroportoDestinoId: 'apt_008',
    dataHoraPartida: '2025-12-15T16:00:00',
    dataHoraChegada: '2025-12-15T18:50:00',
    preco: 480.0,
    portaoEmbarque: 'A18',
    terminal: '3',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 75,
    assentosOcupados: [],
    duracao: '2h 50m',
    escalas: 0,
  },

  // Rio de Janeiro -> Brasília (SDU -> BSB)
  {
    id: 'voo_008',
    codigoVoo: 'G33035',
    companhiaId: 'comp_002',
    aeroportoOrigemId: 'apt_003',
    aeroportoDestinoId: 'apt_006',
    dataHoraPartida: '2025-12-15T07:45:00',
    dataHoraChegada: '2025-12-15T09:20:00',
    preco: 380.0,
    portaoEmbarque: 'C08',
    terminal: '1',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 100,
    assentosOcupados: ['4A', '4B', '5C'],
    duracao: '1h 35m',
    escalas: 0,
  },
  {
    id: 'voo_009',
    codigoVoo: 'AD2860',
    companhiaId: 'comp_003',
    aeroportoOrigemId: 'apt_003',
    aeroportoDestinoId: 'apt_006',
    dataHoraPartida: '2025-12-15T13:30:00',
    dataHoraChegada: '2025-12-15T15:05:00',
    preco: 420.0,
    portaoEmbarque: 'B12',
    terminal: '2',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 118,
    assentosOcupados: [],
    duracao: '1h 35m',
    escalas: 0,
  },

  // Belo Horizonte -> Porto Alegre (CNF -> POA)
  {
    id: 'voo_010',
    codigoVoo: 'LA4040',
    companhiaId: 'comp_001',
    aeroportoOrigemId: 'apt_005',
    aeroportoDestinoId: 'apt_011',
    dataHoraPartida: '2025-12-15T08:45:00',
    dataHoraChegada: '2025-12-15T11:00:00',
    preco: 390.0,
    portaoEmbarque: 'A14',
    terminal: '1',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 95,
    assentosOcupados: ['3C', '3D'],
    duracao: '2h 15m',
    escalas: 0,
  },
  {
    id: 'voo_011',
    codigoVoo: 'G33045',
    companhiaId: 'comp_002',
    aeroportoOrigemId: 'apt_005',
    aeroportoDestinoId: 'apt_011',
    dataHoraPartida: '2025-12-15T15:20:00',
    dataHoraChegada: '2025-12-15T17:35:00',
    preco: 350.0,
    portaoEmbarque: 'C03',
    terminal: '2',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 125,
    assentosOcupados: [],
    duracao: '2h 15m',
    escalas: 0,
  },

  // Recife -> Manaus (REC -> MAO)
  {
    id: 'voo_012',
    codigoVoo: 'AD2870',
    companhiaId: 'comp_003',
    aeroportoOrigemId: 'apt_009',
    aeroportoDestinoId: 'apt_010',
    dataHoraPartida: '2025-12-15T10:00:00',
    dataHoraChegada: '2025-12-15T14:30:00',
    preco: 680.0,
    portaoEmbarque: 'B07',
    terminal: '1',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 65,
    assentosOcupados: ['2D', '3D', '4C'],
    duracao: '4h 30m',
    escalas: 1,
  },

  // Curitiba -> São Paulo (CWB -> CGH)
  {
    id: 'voo_013',
    codigoVoo: 'LA4050',
    companhiaId: 'comp_001',
    aeroportoOrigemId: 'apt_012',
    aeroportoDestinoId: 'apt_001',
    dataHoraPartida: '2025-12-15T11:30:00',
    dataHoraChegada: '2025-12-15T12:40:00',
    preco: 320.0,
    portaoEmbarque: 'A09',
    terminal: '2',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 150,
    assentosOcupados: [],
    duracao: '1h 10m',
    escalas: 0,
  },
  {
    id: 'voo_014',
    codigoVoo: 'G33055',
    companhiaId: 'comp_002',
    aeroportoOrigemId: 'apt_012',
    aeroportoDestinoId: 'apt_001',
    dataHoraPartida: '2025-12-15T14:15:00',
    dataHoraChegada: '2025-12-15T15:30:00',
    preco: 290.0,
    portaoEmbarque: 'C11',
    terminal: '1',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 88,
    assentosOcupados: ['1E', '2E'],
    duracao: '1h 15m',
    escalas: 0,
  },

  // Salvador -> Recife (SSA -> REC)
  {
    id: 'voo_015',
    codigoVoo: 'AD2880',
    companhiaId: 'comp_003',
    aeroportoOrigemId: 'apt_007',
    aeroportoDestinoId: 'apt_009',
    dataHoraPartida: '2025-12-15T09:50:00',
    dataHoraChegada: '2025-12-15T11:05:00',
    preco: 280.0,
    portaoEmbarque: 'B15',
    terminal: '2',
    statusVoo: 'Confirmado',
    assentosDisponiveis: 112,
    assentosOcupados: [],
    duracao: '1h 15m',
    escalas: 0,
  },
];

// ============================================================================
// USUÁRIOS MOCKADOS
// ============================================================================

export const usuariosMock: Viajante[] = [
  {
    id: 'user_001',
    cpf: '12345678901',
    nomeCompleto: 'João Silva Santos',
    dataNascimento: '1995-05-15',
    email: 'joao.silva@email.com',
    telefone: '(11)98765-4321',
    endereco: 'Rua das Flores, 123, São Paulo, SP',
    dataCadastro: '2024-01-10',
  },
  {
    id: 'user_002',
    cpf: '98765432101',
    nomeCompleto: 'Maria Oliveira Costa',
    dataNascimento: '1998-08-22',
    email: 'maria.oliveira@email.com',
    telefone: '(21)99876-5432',
    endereco: 'Av. Paulista, 456, Rio de Janeiro, RJ',
    dataCadastro: '2024-02-14',
  },
  {
    id: 'user_003',
    cpf: '55555555555',
    nomeCompleto: 'Pedro Ferreira Lima',
    dataNascimento: '1992-12-03',
    email: 'pedro.ferreira@email.com',
    telefone: '(31)97654-3210',
    endereco: 'Rua Central, 789, Belo Horizonte, MG',
    dataCadastro: '2024-03-05',
  },
];

// ============================================================================
// PASSAGENS MOCKADAS (Histórico)
// ============================================================================

export const passagensCompradas: Passagem[] = [
  {
    id: 'pass_001',
    vooId: 'voo_001',
    numeroAssento: '12A',
    status: 'Confirmada',
    dataCompra: '2025-11-01',
    classeViagem: 'Econômica',
    bagagemInclusa: true,
    precoTotal: 450.0,
  },
  {
    id: 'pass_002',
    vooId: 'voo_002',
    numeroAssento: '5C',
    status: 'CheckInRealizado',
    dataCompra: '2025-11-05',
    classeViagem: 'Econômica+',
    bagagemInclusa: true,
    precoTotal: 520.0,
  },
  {
    id: 'pass_003',
    vooId: 'voo_004',
    numeroAssento: '8B',
    status: 'Confirmada',
    dataCompra: '2025-11-10',
    classeViagem: 'Executiva',
    bagagemInclusa: true,
    precoTotal: 780.0,
  },
];

// ============================================================================
// AVALIAÇÕES MOCKADAS
// ============================================================================

export const avaliacoesMock: Avaliacao[] = [
  {
    id: 'av_001',
    passagemId: 'pass_001',
    nota: 5,
    comentario: 'Excelente voo! Tripulação muito atenciosa.',
    dataAvaliacao: '2025-11-02',
  },
  {
    id: 'av_002',
    passagemId: 'pass_002',
    nota: 4,
    comentario: 'Bom voo, mas atraso de 15 minutos.',
    dataAvaliacao: '2025-11-06',
  },
];

// ============================================================================
// FUNÇÕES AUXILIARES
// ============================================================================

/**
 * Busca aeroporto por ID
 */
export function obterAeroportoPorId(id: string): Aeroporto | undefined {
  return aeroportos.find((apt) => apt.id === id);
}

/**
 * Busca companhia por ID
 */
export function obterCompanhiaPorId(id: string): CompanhiaAerea | undefined {
  return companhias.find((comp) => comp.id === id);
}

/**
 * Busca voo com dados completos (origem, destino, companhia)
 */
export function obterVooCompleto(id: string): Voo | undefined {
  const voo = voos.find((v) => v.id === id);
  if (!voo) return undefined;

  return {
    ...voo,
    origem: obterAeroportoPorId(voo.aeroportoOrigemId),
    destino: obterAeroportoPorId(voo.aeroportoDestinoId),
    companhia: obterCompanhiaPorId(voo.companhiaId),
  };
}

/**
 * Busca voos com dados completos
 */
export function obterVoosCompletos(): Voo[] {
  return voos.map((v) => obterVooCompleto(v.id)).filter(Boolean) as Voo[];
}

/**
 * Busca voos por origem e destino
 */
export function buscarVoosPorRotaBuscador(
  aeroportoOrigemId: string,
  aeroportoDestinoId: string,
  dataSaida: string
): Voo[] {
  return obterVoosCompletos().filter(
    (voo) =>
      voo.aeroportoOrigemId === aeroportoOrigemId &&
      voo.aeroportoDestinoId === aeroportoDestinoId &&
      voo.dataHoraPartida.split('T')[0] === dataSaida
  );
}
