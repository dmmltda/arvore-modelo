/**
 * services/sample-tasks/tasks-server.js
 * Serviço de exemplo: Tarefas (Tasks).
 * Demonstra como criar um serviço reutilizável na arvore-modelo.
 * Cada serviço real (servico-gabi, servico-dashboard, etc.) segue este padrão.
 *
 * Para usar em um produto:
 *   1. Copie este arquivo para o produto
 *   2. Adapte o schema Prisma (tasks-schema.prisma)
 *   3. Registre as rotas no server/index.js do produto
 */

import express from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth } from '../../server/middleware/requireAuth.js';

const router = express.Router();
const prisma = new PrismaClient();

// ─── Listar Tarefas ────────────────────────────────────────────────────────

router.get('/', requireAuth, async (req, res) => {
  try {
    const { orgId } = req.usuario;

    const tarefas = await prisma.tarefa.findMany({
      where: { organizacaoId: orgId },
      orderBy: { criadoEm: 'desc' }
    });

    res.json({ tarefas });
  } catch (erro) {
    console.error('[tasks] Erro ao listar tarefas:', erro);
    res.status(500).json({ erro: 'Erro ao buscar tarefas.' });
  }
});

// ─── Criar Tarefa ──────────────────────────────────────────────────────────

router.post('/', requireAuth, async (req, res) => {
  try {
    const { orgId, id: usuarioId } = req.usuario;
    const { titulo, descricao, prioridade = 'media', responsavelId } = req.body;

    if (!titulo) {
      return res.status(400).json({ erro: 'Título é obrigatório.' });
    }

    const tarefa = await prisma.tarefa.create({
      data: {
        titulo,
        descricao,
        prioridade,
        responsavelId,
        organizacaoId: orgId,
        criadoPorId: usuarioId
      }
    });

    res.status(201).json({ tarefa });
  } catch (erro) {
    console.error('[tasks] Erro ao criar tarefa:', erro);
    res.status(500).json({ erro: 'Erro ao criar tarefa.' });
  }
});

// ─── Atualizar Tarefa ─────────────────────────────────────────────────────

router.patch('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const { orgId } = req.usuario;
    const dados = req.body;

    const tarefa = await prisma.tarefa.updateMany({
      where: { id, organizacaoId: orgId },
      data: { ...dados, atualizadoEm: new Date() }
    });

    if (tarefa.count === 0) {
      return res.status(404).json({ erro: 'Tarefa não encontrada.' });
    }

    res.json({ sucesso: true });
  } catch (erro) {
    console.error('[tasks] Erro ao atualizar tarefa:', erro);
    res.status(500).json({ erro: 'Erro ao atualizar tarefa.' });
  }
});

// ─── Deletar Tarefa ───────────────────────────────────────────────────────

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const { orgId } = req.usuario;

    await prisma.tarefa.deleteMany({
      where: { id, organizacaoId: orgId }
    });

    res.json({ sucesso: true });
  } catch (erro) {
    console.error('[tasks] Erro ao deletar tarefa:', erro);
    res.status(500).json({ erro: 'Erro ao deletar tarefa.' });
  }
});

export default router;
