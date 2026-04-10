# 🚀 CHECKLIST - SETUP INICIAL DO APP GUARDIÃ

Siga esses passos para começar a usar o app localmente.

## ✅ ANTES DE COMEÇAR

- [ ] Node.js 18+ instalado: `node --version`
- [ ] npm ou yarn: `npm --version`
- [ ] Git: `git --version`
- [ ] Conta no GitHub (para possível deploy)

---

## 🎯 PASSO 1: Preparação Local (5 min)

- [ ] Clone o repositório
  ```bash
  git clone <seu-repo>
  cd guardia
  ```

- [ ] Instale dependências
  ```bash
  npm install
  ```

- [ ] Copie arquivo de ambiente
  ```bash
  cp .env.example .env.local
  ```

---

## 🔑 PASSO 2: Setup Supabase (10 min)

- [ ] Acesse https://supabase.com
- [ ] Crie projeto gratuito
- [ ] **IMPORTANTE**: Escolha região **São Paulo (sa-east-1)**
- [ ] Aguarde projeto ser criado (~5 min)

### Executar SQL Schema

- [ ] Vá para **SQL Editor**
- [ ] Clique **"New Query"**
- [ ] Cole conteúdo de `supabase/schema.sql` (todo)
- [ ] Clique **"Run"** (ícone play)
- [ ] Aguarde mensagem **"Success"** ✅

### Copiar Credenciais

- [ ] Vá para **Settings → API**
- [ ] Copie **Project URL**:
  ```
  NEXT_PUBLIC_SUPABASE_URL=
  ```

- [ ] Copie **Anon Public Key**:
  ```
  NEXT_PUBLIC_SUPABASE_ANON_KEY=
  ```

- [ ] ⚠️ **GUARDE**: Service Role Key (não compartilhe!)

---

## ⚙️ PASSO 3: Configurar .env.local (2 min)

Edite arquivo `.env.local` na raiz do projeto:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# App Settings
NEXT_PUBLIC_APP_NAME=Guardiã
NEXT_PUBLIC_APP_VERSION=0.1.0

# Security
NEXT_PUBLIC_ENCRYPTION_KEY=seu-segredo-super-seguro-123

# Features
NEXT_PUBLIC_ENABLE_OFFLINE_MODE=true
NEXT_PUBLIC_ENABLE_ANALYTICS=false
```

---

## 🏃 PASSO 4: Rodar Localmente (1 min)

```bash
npm run dev
```

**Acesse**: http://localhost:3000

---

## ✨ PASSO 5: Testar Funcionalidades

### Home & Login
- [ ] Página carrega
- [ ] Clique "Acessar Anonimamente"
- [ ] Deve ir para Home

### Emergência
- [ ] Clique botão **EMERGÊNCIA** (grande)
- [ ] Solicita localização (permita)
- [ ] Mostra confirmação
- [ ] Deve ir para página de emergência

### Contatos
- [ ] Vá para **"Meus Contatos"**
- [ ] Clique **"Adicionar Contato"**
- [ ] Preencha nome e telefone
- [ ] Clique **"Adicionar"**
- [ ] Contato aparece na lista

### Telefones Úteis
- [ ] Vá para **"Telefones Úteis"**
- [ ] Selecione região (Brasil, SP, etc)
- [ ] Telefones aparecem
- [ ] Clique **"Ligar"** (deve abrir tel:)

### Conteúdo
- [ ] Vá para **"Conteúdo"**
- [ ] Veja categorias (Início, Direitos, Segurança, Saúde)
- [ ] Clique categoria
- [ ] Conteúdo carrega do banco

### Segurança
- [ ] Vá para **"Segurança"**
- [ ] Configure PIN (4 dígitos)
- [ ] Clique "Ativar Modo Camuflado"
- [ ] Interface fica cinza (modo ativado)
- [ ] Abra "Limpar Histórico"

---

## 🔍 TROUBLESHOOTING

### Erro: "Connection refused"
```bash
# Verifique credenciais em .env.local
# Restart o servidor:
npm run dev
```

### Erro: "Invalid API key"
- [ ] Cópia correta? (ANON, não SERVICE)
- [ ] Copie novamente do Supabase
- [ ] Reinicie servidor

### Erro: "Table not found"
- [ ] Executou schema.sql?
- [ ] Rodou sem erros?
- [ ] Tente novamente no SQL Editor

### Localização não funciona
- [ ] Está em localhost:3000 (não http, mas permite)?
- [ ] Browser pediu permissão?
- [ ] HTTPS em produção (obrigatório)

### PIN não funciona
- [ ] localStorage habilitado?
- [ ] DevTools → Application → Local Storage
- [ ] Deve ter `guardia_pin`

---

## 📚 PRÓXIMOS PASSOS

### Desenvolvimento
- [ ] Customizar cores/logo
- [ ] Adicionar mais regiões
- [ ] Criar conteúdo adicional
- [ ] Integrar SMS (Twilio)

### Deploy
- [ ] Fazer push para GitHub
- [ ] Deploy no Vercel
- [ ] Configurar domínio

### Segurança
- [ ] Testar no celular real
- [ ] Testar offline
- [ ] Testar com VPN
- [ ] Audit de segurança

---

## 🆘 SUPORTE

- 📖 Docs: https://supabase.com/docs
- 💬 Discord: https://discord.supabase.io
- 📧 Email: seu-suporte@email.com

---

## 📋 CHECKLIST FINAL

- [ ] ✅ Node.js + npm instalados
- [ ] ✅ Projeto Supabase criado
- [ ] ✅ Schema SQL executado
- [ ] ✅ .env.local preenchido
- [ ] ✅ `npm install` rodado
- [ ] ✅ `npm run dev` rodando
- [ ] ✅ Todos os testes passando
- [ ] ✅ Contatos funcionando
- [ ] ✅ Emergência enviando

**🎉 Se tudo ok, você está pronto!**

```bash
npm run build  # Verifica build
npm start      # Simula produção
```

---

*Guardiã - Acolhimento • Proteção • Vida*
