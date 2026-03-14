/**
 * server/middleware/requireAuth.js
 * Middleware de autenticação via Clerk.
 * Verifica o token JWT da sessão do Clerk e popula req.usuario com os dados do usuário autenticado.
 * Deve ser usado em todas as rotas protegidas.
 *
 * Uso:
 *   import { requireAuth } from './middleware/requireAuth.js';
 *   router.get('/rota-protegida', requireAuth, handler);
 */

import { clerkClient } from '@clerk/clerk-sdk-node';

/**
 * Middleware que verifica a autenticação do usuário via Clerk.
 * Popula req.usuario com:
 *   - id: ID do usuário no Clerk
 *   - orgId: ID da organização atual
 *   - orgRole: Papel na organização (admin | member)
 *   - permissoes: Array de permissões do usuário
 */
export async function requireAuth(req, res, next) {
  try {
    // Extrai o token do header Authorization
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        erro: 'Não autenticado',
        mensagem: 'Token de autenticação não fornecido.'
      });
    }

    const token = authHeader.split(' ')[1];

    // Verifica e decodifica o token via Clerk
    const sessao = await clerkClient.sessions.verifyToken(token);

    if (!sessao) {
      return res.status(401).json({
        erro: 'Token inválido',
        mensagem: 'Sessão expirada ou token inválido. Faça login novamente.'
      });
    }

    // Busca metadados de permissão do usuário
    const usuario = await clerkClient.users.getUser(sessao.sub);
    const permissoes = usuario.publicMetadata?.permissoes || [];
    const papel = sessao.org_role || 'member';

    // Popula req.usuario para uso nos próximos middlewares e handlers
    req.usuario = {
      id: sessao.sub,
      orgId: sessao.org_id,
      orgRole: papel,
      papel: papel === 'org:admin' ? 'admin' : 'member',
      permissoes,
      email: usuario.emailAddresses?.[0]?.emailAddress,
      nome: `${usuario.firstName || ''} ${usuario.lastName || ''}`.trim()
    };

    next();
  } catch (erro) {
    console.error('[requireAuth] Erro de autenticação:', erro.message);

    if (erro.message?.includes('expired')) {
      return res.status(401).json({
        erro: 'Sessão expirada',
        mensagem: 'Sua sessão expirou. Faça login novamente.'
      });
    }

    res.status(401).json({
      erro: 'Falha na autenticação',
      mensagem: 'Não foi possível verificar sua identidade.'
    });
  }
}
