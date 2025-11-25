import { Request, Response } from 'express';
import bcryptjs from 'bcryptjs';
import { PrismaClient } from '../generated/prisma';
import { LoginRequest, CadastroRequest, AuthResponse } from '../types/index';
import { generateToken } from '../middleware/auth';

const prisma = new PrismaClient();

// ============================================================================
// LOGIN
// ============================================================================
export const login = async (req: Request, res: Response) => {
  try {
    const { email, senha } = req.body as LoginRequest;

    // Validação
    if (!email || !senha) {
      return res.status(400).json({ error: 'Email e senha são obrigatórios' });
    }

    // Buscar usuário
    const usuario = await prisma.viajante.findUnique({
      where: { email },
    });

    if (!usuario) {
      return res.status(401).json({ error: 'Email ou senha inválidos' });
    }

    // Verificar senha
    const senhaCorreta = await bcryptjs.compare(senha, usuario.senha);
    if (!senhaCorreta) {
      return res.status(401).json({ error: 'Email ou senha inválidos' });
    }

    // Gerar token
    const token = generateToken(usuario.id, usuario.email);

    // Remover senha da resposta
    const { senha: _, ...usuarioSemSenha } = usuario;

    const response: AuthResponse = {
      token,
      usuario: usuarioSemSenha as any,
    };

    res.json(response);
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};

// ============================================================================
// CADASTRO
// ============================================================================
export const cadastro = async (req: Request, res: Response) => {
  try {
    const {
      cpf,
      nomeCompleto,
      dataNascimento,
      email,
      telefone,
      endereco,
      senha,
    } = req.body as CadastroRequest;

    // Validação
    if (!cpf || !nomeCompleto || !dataNascimento || !email || !telefone || !endereco || !senha) {
      return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    // Verificar se usuário já existe
    const usuarioExistente = await prisma.viajante.findFirst({
      where: {
        OR: [{ email }, { cpf }],
      },
    });

    if (usuarioExistente) {
      return res.status(400).json({
        error: usuarioExistente.email === email ? 'Email já cadastrado' : 'CPF já cadastrado',
      });
    }

    // Hash da senha
    const senhaHash = await bcryptjs.hash(senha, 10);

    // Criar usuário
    const novoUsuario = await prisma.viajante.create({
      data: {
        cpf,
        nomeCompleto,
        dataNascimento,
        email,
        telefone,
        endereco,
        senha: senhaHash,
      },
    });

    // Gerar token
    const token = generateToken(novoUsuario.id, novoUsuario.email);

    // Remover senha da resposta
    const { senha: _, ...usuarioSemSenha } = novoUsuario;

    const response: AuthResponse = {
      token,
      usuario: usuarioSemSenha as any,
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Erro no cadastro:', error);
    res.status(500).json({ error: 'Erro ao cadastrar usuário' });
  }
};

// ============================================================================
// PERFIL
// ============================================================================
export const perfil = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: 'Usuário não autenticado' });
    }

    const usuario = await prisma.viajante.findUnique({
      where: { id: userId },
    });

    if (!usuario) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    const { senha: _, ...usuarioSemSenha } = usuario;
    res.json(usuarioSemSenha);
  } catch (error) {
    console.error('Erro ao buscar perfil:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};
