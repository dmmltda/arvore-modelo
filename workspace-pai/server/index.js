/**
 * server/index.js
 * Ponto de entrada do servidor Express da arvore-modelo.
 * Configura middlewares globais, rotas base e inicializa o servidor.
 * Cada produto derivado pode estender este arquivo com rotas e middlewares específicos.
 */

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Carrega variáveis de ambiente
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middlewares Globais ───────────────────────────────────────────────────────

// Segurança HTTP headers
app.use(helmet({
  contentSecurityPolicy: false // Desabilitado para permitir scripts inline durante desenvolvimento
}));

// CORS - restringir em produção
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));

// Parser JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Logs de requisições
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Servir arquivos estáticos do frontend
app.use(express.static(path.join(__dirname, '../')));

// ─── Importar Rotas ───────────────────────────────────────────────────────────

// Rotas base (descomente conforme implementação)
// import usersRouter from './routes/users.js';
// import membershipsRouter from './routes/memberships.js';
// import invitesRouter from './routes/invites.js';
// import webhookClerkRouter from './routes/webhook-clerk.js';
// import auditRouter from './routes/audit.js';
// import featurePermissionsRouter from './routes/feature-permissions.js';

// ─── Registrar Rotas ──────────────────────────────────────────────────────────

// app.use('/api/users', usersRouter);
// app.use('/api/memberships', membershipsRouter);
// app.use('/api/invites', invitesRouter);
// app.use('/api/webhooks', webhookClerkRouter);
// app.use('/api/audit', auditRouter);
// app.use('/api/feature-permissions', featurePermissionsRouter);

// ─── Rota de Health Check ──────────────────────────────────────────────────────

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    produto: process.env.PRODUCT_NAME || 'arvore-modelo',
    ambiente: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString()
  });
});

// ─── Fallback SPA ─────────────────────────────────────────────────────────────
// Todas as rotas não-API retornam o index.html (Single Page Application)

app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, '../index.html'));
  } else {
    res.status(404).json({ erro: 'Rota não encontrada' });
  }
});

// ─── Iniciar Servidor ─────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`✅ Servidor rodando na porta ${PORT}`);
  console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🏠 URL: http://localhost:${PORT}`);
});

export default app;
