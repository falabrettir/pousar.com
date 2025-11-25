// ============================================================================
// TIPOS E INTERFACES
// ============================================================================

export interface Viajante {
  id: string;
  cpf: string;
  nomeCompleto: string;
  dataNascimento: string;
  email: string;
  telefone: string;
  endereco: string;
  dataCadastro: Date;
}

export interface ViajanteSemSenha extends Viajante {}

export interface AuthPayload {
  id: string;
  email: string;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface CadastroRequest {
  cpf: string;
  nomeCompleto: string;
  dataNascimento: string;
  email: string;
  telefone: string;
  endereco: string;
  senha: string;
}

export interface AuthResponse {
  token: string;
  usuario: ViajanteSemSenha;
}
