# 🌳 Árvore-Modelo — Ecossistema SaaS DATI

> **Base obrigatória de todos os produtos SaaS do ecossistema DATI.**
> Qualquer produto novo deriva desta árvore-modelo, garantindo padronização de autenticação, multi-tenancy, permissões e infraestrutura.

---

## 📦 Estrutura do Repositório

```
arvore-modelo/
├── workspace-pai/          ← Base core (obrigatória em todo produto)
├── servico-gabi/           ← Assistente de IA (opcional)
├── servico-whatsapp/       ← Integração WhatsApp API (opcional)
├── servico-dashboard/      ← Dashboard com analytics (opcional)
├── servico-relatorios/     ← Gerador de relatórios (opcional)
└── servico-tabelas/        ← Tabelas interativas avançadas (opcional)
```

---

## 🏗️ Stack Tecnológica

| Camada | Tecnologia |
|--------|-----------|
| **Backend** | Node.js + Express |
| **ORM** | Prisma |
| **Banco** | PostgreSQL (Railway) |
| **Autenticação** | Clerk |
| **Email** | Resend |
| **Frontend** | Vanilla JS (ESM) |
| **CSS** | Vanilla CSS com variáveis |
| **Deploy** | Railway |
| **CI/CD** | GitHub Actions |

---

## 🚀 O que o workspace-pai oferece?

- ✅ **Autenticação completa** via Clerk (login, logout, SSO)
- ✅ **Multi-tenancy** — múltiplas organizações isoladas
- ✅ **Sistema de permissões** granular por usuário/role
- ✅ **Gestão de membros** — convites, papéis, remoção
- ✅ **Auditoria** — log de todas as ações importantes
- ✅ **Templates de email** — convite, boas-vindas, notificações
- ✅ **CI/CD** pronto — testes e deploy automático no Railway
- ✅ **Schema Prisma** base multi-tenant já modelado
- ✅ **CSS Design System** com variáveis e tema customizável

---

## ⚡ Criando um Novo Produto

Consulte o guia completo:
📄 [`workspace-pai/docs/como-criar-novo-produto.md`](./workspace-pai/docs/como-criar-novo-produto.md)

---

## 🔧 Desenvolvimento Local

```bash
# 1. Clone o repositório do produto (não desta arvore-modelo diretamente)
git clone https://github.com/dmmltda/meu-produto.git
cd meu-produto

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp workspace-pai/.env.example .env
# Edite o .env com suas credenciais

# 4. Configure o banco de dados
npx prisma migrate dev

# 5. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse: `http://localhost:3000`

---

## 📡 Endpoints Base

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/api/health` | Health check do servidor |
| `GET` | `/api/users` | Listar usuários da organização |
| `POST` | `/api/invites` | Convidar novo usuário |
| `GET` | `/api/memberships` | Listar memberships |
| `POST` | `/api/webhooks/clerk` | Webhook de sincronização Clerk |
| `GET` | `/api/audit` | Logs de auditoria |

---

## 🌿 Serviços Disponíveis

### `servico-gabi` — Assistente IA
Integração com modelos de linguagem (OpenAI, Gemini). Conversas, histórico e contexto por organização.

### `servico-whatsapp` — WhatsApp API
Envio e recebimento de mensagens via WhatsApp Business API (Meta).

### `servico-dashboard` — Analytics
Dashboard com KPIs, gráficos e métricas personalizáveis por produto.

### `servico-relatorios` — Relatórios
Geração de relatórios em PDF/Excel com dados da organização.

### `servico-tabelas` — Tabelas Avançadas
Tabelas interativas com filtros, ordenação, paginação e exportação.

---

## 📋 Variáveis de Ambiente Necessárias

Veja [`workspace-pai/.env.example`](./workspace-pai/.env.example) para a lista completa.

Variáveis obrigatórias:
- `DATABASE_URL` — PostgreSQL (Railway)
- `CLERK_SECRET_KEY` — Autenticação servidor
- `CLERK_PUBLISHABLE_KEY` — Autenticação frontend
- `CLERK_WEBHOOK_SECRET` — Sincronização de eventos

---

## 🏢 Organização

Desenvolvido e mantido por **DATI Engenharia de Produto**
© 2024 DATI Ltda. — Todos os direitos reservados.
