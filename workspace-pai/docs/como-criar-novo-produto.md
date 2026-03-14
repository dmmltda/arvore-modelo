# Como Criar um Novo Produto na Árvore-Modelo

Este guia explica o passo a passo para criar um novo produto SaaS derivado do `workspace-pai`.

---

## 🏗️ Visão Geral da Arquitetura

```
arvore-modelo/
├── workspace-pai/          ← Base obrigatória (autenticação, usuários, multi-tenant)
├── servico-gabi/           ← IA integrada (opcional)
├── servico-whatsapp/       ← Integração WhatsApp (opcional)
├── servico-dashboard/      ← Dashboard avançado (opcional)
├── servico-relatorios/     ← Geração de relatórios (opcional)
└── servico-tabelas/        ← Tabelas interativas (opcional)

meu-produto/                ← Novo repositório derivado
├── workspace-pai/          ← Copiado/linkado da arvore-modelo
├── servico-gabi/           ← Incluído se necessário
└── src/                    ← Código específico do produto
```

---

## 📋 Passo a Passo

### 1. Criar o repositório do novo produto

```bash
# Crie um novo repositório no GitHub (ex: dmmltda/meu-produto)
# Clone localmente
git clone https://github.com/dmmltda/meu-produto.git
cd meu-produto
```

### 2. Copiar a base do workspace-pai

```bash
# Opção A: Copiar diretamente
cp -r /caminho/para/arvore-modelo/workspace-pai ./workspace-pai

# Opção B: Git subtree (recomendado para manter histórico)
git subtree add --prefix=workspace-pai \
  https://github.com/dmmltda/arvore-modelo main \
  --squash
```

### 3. Adicionar os serviços necessários

```bash
# Exemplo: adicionar servico-gabi
cp -r /caminho/para/arvore-modelo/servico-gabi ./servico-gabi

# Ou via subtree
git subtree add --prefix=servico-gabi \
  https://github.com/dmmltda/arvore-modelo main \
  --squash
```

### 4. Configurar o produto

Edite os seguintes arquivos:

**`workspace-pai/config/product-config.json`**
```json
{
  "produto": {
    "nome": "Meu Produto",
    "slug": "meu-produto"
  },
  "servicos_ativos": {
    "gabi": true,
    "dashboard": true
  }
}
```

**`workspace-pai/config/menu.json`**
- Adicione ou remova itens de menu específicos do produto

**`workspace-pai/config/theme.css`**
- Sobrescreva as variáveis de cor para o tema do produto

### 5. Configurar variáveis de ambiente

```bash
cp workspace-pai/.env.example .env
```

Preencha as variáveis no `.env`:
```env
# Banco de dados (Railway PostgreSQL)
DATABASE_URL=postgresql://...

# Clerk (autenticação)
CLERK_SECRET_KEY=sk_...
CLERK_PUBLISHABLE_KEY=pk_...

# Nome do produto
PRODUCT_NAME=Meu Produto
```

### 6. Configurar o banco de dados

```bash
# Instalar dependências
npm install

# Mesclar schemas (workspace-pai + serviços ativos)
cat workspace-pai/prisma/schema.prisma \
    servico-gabi/gabi-schema.prisma \
    > prisma/schema.prisma

# Rodar migrations
npx prisma migrate dev --name init
npx prisma generate
```

### 7. Configurar o Railway

```bash
# Instalar Railway CLI
npm install -g @railway/cli

# Login
railway login

# Criar projeto
railway init

# Configurar variáveis no Railway
railway variables set DATABASE_URL=...
railway variables set CLERK_SECRET_KEY=...
```

Crie o arquivo `railway.json` na raiz:
```json
{
  "build": { "builder": "NIXPACKS" },
  "deploy": {
    "startCommand": "node workspace-pai/server/index.js",
    "healthcheckPath": "/api/health"
  }
}
```

### 8. Configurar o Clerk

1. Acesse [clerk.dev](https://clerk.dev) e crie uma nova aplicação
2. Configure o webhook: `https://seu-dominio.railway.app/api/webhooks/clerk`
3. Habilite organizações nas configurações do Clerk

### 9. Deploy

```bash
# Push para o GitHub (CI/CD automático via GitHub Actions)
git add .
git commit -m "feat: inicialização do meu-produto"
git push origin main
```

---

## 🔄 Receber Atualizações da Árvore-Modelo

```bash
# Atualizar workspace-pai quando houver melhorias na árvore-modelo
git subtree pull --prefix=workspace-pai \
  https://github.com/dmmltda/arvore-modelo main \
  --squash -m "chore: atualizar workspace-pai da arvore-modelo"
```

---

## 📁 Estrutura Recomendada do Produto

```
meu-produto/
├── workspace-pai/          ← NÃO MODIFIQUE (recebe updates automáticos)
├── servico-gabi/           ← NÃO MODIFIQUE (recebe updates automáticos)
├── src/                    ← Código específico do produto
│   ├── js/
│   │   ├── pages/          ← Páginas específicas
│   │   └── app.js          ← Extensão do app base
│   └── css/
│       └── produto.css     ← Estilos específicos
├── server/
│   └── routes/             ← Rotas específicas do produto
├── prisma/
│   └── schema.prisma       ← Schema mesclado (base + serviços)
├── templates/
│   └── emails/             ← Templates customizados
├── index.html              ← HTML principal (customizado)
├── package.json
├── .env
└── railway.json
```

---

## ✅ Checklist de Novo Produto

- [ ] Repositório criado no GitHub
- [ ] `workspace-pai` copiado/linkado
- [ ] Serviços necessários adicionados
- [ ] `product-config.json` configurado
- [ ] `menu.json` customizado
- [ ] `theme.css` com cores do produto
- [ ] `.env` configurado com todas as variáveis
- [ ] Schema Prisma mesclado e migrations rodadas
- [ ] Clerk configurado (app + webhook)
- [ ] Railway configurado (variáveis + deploy)
- [ ] GitHub Actions configurado (secrets: RAILWAY_TOKEN)
- [ ] Deploy testado em produção
- [ ] Health check respondendo: `/api/health`
