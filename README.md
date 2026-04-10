# Guardiã - App de Proteção e Apoio

Uma aplicação web segura e discreta para mulheres em situação de violência doméstica.

## 🎯 Visão Geral

Guardiã é um PWA (Progressive Web App) desenvolvido com Next.js e React, oferecendo:

- ✅ **Botão de Emergência** - Alerta rápido para contatos de confiança
- ✅ **Proteção por PIN** - Acesso seguro à aplicação
- ✅ **Modo Camuflado** - Interface discreta
- ✅ **Conteúdo Educativo** - Informações sobre direitos e segurança
- ✅ **Serviços Locais** - Telefones úteis por região
- ✅ **Contatos Confiáveis** - Gerenciamento de emergência
- ✅ **Offline First** - Funciona sem conexão

## 🏗️ Arquitetura

### Stack Tecnológico

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Next.js 14 + React + TypeScript |
| Styling | Tailwind CSS |
| Estado | Zustand |
| Backend | Supabase (PostgreSQL + Auth) |
| Segurança | crypto-js |
| Ícones | Lucide React |

### Estrutura de Pastas

```
guardia/
├── src/
│   ├── pages/           # Páginas da aplicação
│   ├── components/      # Componentes React
│   ├── lib/             # Utilitários e configurações
│   ├── styles/          # CSS global
│   └── utils/           # Funções auxiliares
├── public/              # Arquivos estáticos
├── .env.example         # Template de variáveis de ambiente
├── next.config.js       # Configuração Next.js
├── tailwind.config.js   # Configuração Tailwind
├── tsconfig.json        # Configuração TypeScript
└── package.json         # Dependências
```

## 🚀 Getting Started

### Pré-requisitos

- Node.js 18+ ou superior
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone <seu-repositorio>
cd guardia

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local

# Preencha as variáveis com suas credenciais Supabase
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima
```

### Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
npm run dev

# Abra http://localhost:3000 no navegador
```

### Build para Produção

```bash
# Gere a build otimizada
npm run build

# Inicie o servidor de produção
npm start
```

## 📱 Funcionalidades Principais

### 1. Emergência Rápida
- Botão único e visível na tela inicial
- Envia alerta silencioso para contatos
- Compartilha localização em tempo real
- Notificações para contatos de confiança

### 2. Segurança
- PIN de 4 dígitos obrigatório (opcional)
- Modo camuflado para discreção
- Criptografia AES para dados sensíveis
- Limpeza automática de histórico

### 3. Conteúdo Educativo
- Artigos sobre direitos da mulher
- Orientações sobre violência doméstica
- Dicas de segurança e plano de fuga
- Suporte psicológico

### 4. Rede de Apoio
- Telefones úteis por região
- Delegacias da mulher
- Casas abrigo
- Serviços de atendimento 24h

### 5. Gerenciamento de Contatos
- Adicionar contatos de confiança
- Editar e remover contatos
- Marcar contatos como prioritários
- Salvar localmente (sem servidor)

## 🔒 Segurança e Privacidade

- ✅ **Sem Coleta Obrigatória** - Usuário anônimo permitido
- ✅ **Criptografia E2EE** - Dados criptografados
- ✅ **HTTPS Obrigatório** - Comunicação segura
- ✅ **LGPD Compliant** - Conformidade com LGPD
- ✅ **Sem Rastreamento** - Sem analytics invasivo
- ✅ **Dados Locais** - Armazenamento no dispositivo

## 📊 Banco de Dados (Supabase)

### Tabelas Principais

```sql
-- Usuários
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE,
  is_anonymous BOOLEAN,
  created_at TIMESTAMP
);

-- Alertas de Emergência
CREATE TABLE emergency_alerts (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  location GEOMETRY,
  trusted_contacts TEXT[],
  status VARCHAR,
  created_at TIMESTAMP
);

-- Contatos Confiáveis
CREATE TABLE trusted_contacts (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  name VARCHAR,
  phone VARCHAR,
  is_emergency_contact BOOLEAN,
  created_at TIMESTAMP
);
```

## 🌐 Deploy

### Vercel (Recomendado)

```bash
# Instale o CLI da Vercel
npm install -g vercel

# Faça o deploy
vercel
```

### Outros Provedores

- Netlify
- Railway
- Render.com

## 📚 API Endpoints (Futuro)

```
POST /api/emergency/trigger
POST /api/contacts/add
GET /api/resources/by-region
POST /api/content/fetch
```

## 🧪 Testes

```bash
# Execute os testes
npm test

# Com cobertura
npm test -- --coverage
```

## 📝 Licença

MIT - Veja LICENSE.md para detalhes

## 🤝 Contribuições

Contribuições são bem-vindas! Por favor:

1. Faça fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📞 Suporte

Para dúvidas ou problemas, entre em contato através de:

- Email: suporte@guardia-app.com
- Telefone: 180 (Central de Atendimento à Mulher)

## ⚠️ Aviso Importante

Guardiã é uma ferramenta de apoio. Se você está em perigo imediato, **ligue para a polícia (190)** ou **180** (Central de Atendimento à Mulher).

---

**Guardiã - Acolhimento • Proteção • Vida**
