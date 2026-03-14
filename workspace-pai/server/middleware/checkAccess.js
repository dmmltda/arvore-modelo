/**
 * server/middleware/checkAccess.js
 * Middleware de controle de acesso baseado em permissões.
 * Verifica se o usuário autenticado possui a permissão necessária para acessar o recurso.
 * Deve ser usado APÓS o middleware requireAuth.js.
 *
 * Uso:
 *   import { checkAccess } from './middleware/checkAccess.js';
 *   router.get('/rota', requireAuth, checkAccess('PERMISSAO_NECESSARIA'), handler);
 */

import { PERMISSIONS } from '../constants/permissions.js';

/**
 * Retorna um middleware que verifica se o usuário possui uma permissão específica.
 * @param {string} permissaoNecessaria - A permissão que o usuário precisa ter.
 * @returns {Function} Middleware Express
 */
export function checkAccess(permissaoNecessaria) {
  return async (req, res, next) => {
    try {
      // O usuário autenticado é inserido pelo requireAuth.js em req.usuario
      const usuario = req.usuario;

      if (!usuario) {
        return res.status(401).json({
          erro: 'Não autenticado',
          mensagem: 'É necessário estar autenticado para acessar este recurso.'
        });
      }

      // Admins têm acesso irrestrito
      if (usuario.papel === 'admin' || usuario.permissoes?.includes(PERMISSIONS.ADMIN)) {
        return next();
      }

      // Verifica se o usuário possui a permissão específica
      const temPermissao = usuario.permissoes?.includes(permissaoNecessaria);

      if (!temPermissao) {
        return res.status(403).json({
          erro: 'Acesso negado',
          mensagem: `Você não possui permissão para realizar esta ação: ${permissaoNecessaria}`
        });
      }

      next();
    } catch (erro) {
      console.error('[checkAccess] Erro ao verificar permissão:', erro);
      res.status(500).json({ erro: 'Erro interno ao verificar permissões.' });
    }
  };
}

/**
 * Middleware que verifica se o usuário é administrador da organização.
 */
export function checkAdmin(req, res, next) {
  return checkAccess(PERMISSIONS.ADMIN)(req, res, next);
}
