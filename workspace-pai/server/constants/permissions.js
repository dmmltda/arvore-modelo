/**
 * server/constants/permissions.js
 * Define todas as permissões disponíveis no ecossistema da arvore-modelo.
 * Cada produto derivado pode importar e usar estas constantes para controle de acesso.
 *
 * Padrão de nomenclatura: DOMINIO_ACAO
 * Exemplos: USERS_READ, USERS_WRITE, REPORTS_VIEW
 */

export const PERMISSIONS = {
  // ─── Administração ────────────────────────────────────────────────────────
  /** Acesso total ao sistema */
  ADMIN: 'admin',

  // ─── Usuários ─────────────────────────────────────────────────────────────
  /** Visualizar lista de usuários */
  USERS_READ: 'users:read',
  /** Criar e editar usuários */
  USERS_WRITE: 'users:write',
  /** Remover usuários */
  USERS_DELETE: 'users:delete',
  /** Convidar novos usuários */
  USERS_INVITE: 'users:invite',

  // ─── Memberships / Planos ─────────────────────────────────────────────────
  /** Visualizar memberships */
  MEMBERSHIPS_READ: 'memberships:read',
  /** Gerenciar memberships */
  MEMBERSHIPS_WRITE: 'memberships:write',

  // ─── Permissões Avançadas ─────────────────────────────────────────────────
  /** Gerenciar permissões de features por usuário */
  FEATURE_PERMISSIONS_WRITE: 'feature_permissions:write',

  // ─── Auditoria ────────────────────────────────────────────────────────────
  /** Visualizar logs de auditoria */
  AUDIT_READ: 'audit:read',

  // ─── Relatórios ───────────────────────────────────────────────────────────
  /** Visualizar relatórios */
  REPORTS_READ: 'reports:read',
  /** Exportar relatórios */
  REPORTS_EXPORT: 'reports:export',

  // ─── Dashboard ────────────────────────────────────────────────────────────
  /** Acesso ao dashboard principal */
  DASHBOARD_READ: 'dashboard:read',

  // ─── Configurações ────────────────────────────────────────────────────────
  /** Visualizar configurações do produto */
  SETTINGS_READ: 'settings:read',
  /** Alterar configurações do produto */
  SETTINGS_WRITE: 'settings:write',
};

/**
 * Papéis pré-definidos e suas permissões associadas.
 * Útil para atribuição em massa de permissões a novos usuários.
 */
export const ROLES = {
  admin: Object.values(PERMISSIONS),
  gestor: [
    PERMISSIONS.USERS_READ,
    PERMISSIONS.MEMBERSHIPS_READ,
    PERMISSIONS.AUDIT_READ,
    PERMISSIONS.REPORTS_READ,
    PERMISSIONS.REPORTS_EXPORT,
    PERMISSIONS.DASHBOARD_READ,
    PERMISSIONS.SETTINGS_READ
  ],
  membro: [
    PERMISSIONS.DASHBOARD_READ,
    PERMISSIONS.REPORTS_READ
  ]
};
