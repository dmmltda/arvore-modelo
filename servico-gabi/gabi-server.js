/**
 * servico-gabi/gabi-server.js
 * Serviço GABI - Assistente de IA integrada ao ecossistema DATI.
 * Responsável por processar mensagens, contextos e respostas da IA GABI.
 *
 * Para ativar no produto, registrar no server/index.js:
 *   import gabiRouter from '../servico-gabi/gabi-server.js';
 *   app.use('/api/gabi', gabiRouter);
 */

import express from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth } from '../workspace-pai/server/middleware/requireAuth.js';

const router = express.Router();
const prisma = new PrismaClient();

// ─── Enviar mensagem para a GABI ───────────────────────────────────────────

router.post('/mensagem', requireAuth, async (req, res) => {
  try {
    const { orgId, id: usuarioId } = req.usuario;
    const { mensagem, contexto = {}, conversaId } = req.body;

    if (!mensagem) {
      return res.status(400).json({ erro: 'Mensagem é obrigatória.' });
    }

    // TODO: Integrar com API de IA (OpenAI, Gemini, etc.)
    // const resposta = await chamarApiIA(mensagem, contexto);

    // Registra a interação no banco
    const interacao = await prisma.gabiInteracao.create({
      data: {
        organizacaoId: orgId,
        usuarioId,
        conversaId,
        mensagemUsuario: mensagem,
        respostaGabi: 'Resposta placeholder da GABI - integração pendente.',
        contexto
      }
    });

    res.json({
      conversaId: interacao.conversaId || interacao.id,
      resposta: interacao.respostaGabi,
      timestamp: interacao.criadoEm
    });
  } catch (erro) {
    console.error('[gabi] Erro ao processar mensagem:', erro);
    res.status(500).json({ erro: 'Erro ao processar mensagem.' });
  }
});

// ─── Buscar histórico de conversa ──────────────────────────────────────────

router.get('/historico/:conversaId', requireAuth, async (req, res) => {
  try {
    const { conversaId } = req.params;
    const { orgId } = req.usuario;

    const historico = await prisma.gabiInteracao.findMany({
      where: { conversaId, organizacaoId: orgId },
      orderBy: { criadoEm: 'asc' }
    });

    res.json({ historico });
  } catch (erro) {
    console.error('[gabi] Erro ao buscar histórico:', erro);
    res.status(500).json({ erro: 'Erro ao buscar histórico.' });
  }
});

export default router;
