# ✅ SETUP SUPABASE - GUIA COMPLETO

## 🎯 O que vamos fazer:
1. Criar projeto Supabase
2. Executar schema SQL
3. Gerar credenciais
4. Configurar variáveis de ambiente

---

## 📋 PASSO 1: Criar Projeto Supabase

### Acesse https://supabase.com

1. Clique em **"Start your project"**
2. Faça login com GitHub ou Google
3. Clique em **"New Project"**
4. Preencha:
   - **Name**: `guardia-app`
   - **Database Password**: Gere uma senha forte (guarde!)
   - **Region**: São Paulo (sa-east-1) - **Importante para LGPD!**
   - **Pricing Plan**: Free (gratuito)
5. Clique em **"Create new project"** e aguarde ~5 min

---

## 📊 PASSO 2: Executar Schema SQL

### No Supabase Dashboard:

1. Vá para **SQL Editor** (lado esquerdo)
2. Clique em **"New Query"**
3. Cole TODO o conteúdo de `supabase/schema.sql`
4. Clique em **"Run"** (ícone play azul)
5. ✅ Aguarde mensagem "Success"

**Isso vai criar:**
- ✅ 6 tabelas (users, alerts, contacts, resources, content, logs)
- ✅ Índices para performance
- ✅ Dados iniciais (telefones + conteúdo)
- ✅ Policies de segurança

---

## 🔑 PASSO 3: Pegar Credenciais

### No Supabase Dashboard:

1. Clique em **"Settings"** (engrenagem, lado inferior esquerdo)
2. Clique em **"API"**
3. Copie os valores abaixo:

```
NEXT_PUBLIC_SUPABASE_URL = [URL do Projeto]
NEXT_PUBLIC_SUPABASE_ANON_KEY = [Chave Anônima]
SUPABASE_SERVICE_ROLE_KEY = [Chave de Serviço] ← Mantenha segura!
```

---

## 🔐 PASSO 4: Configurar Variáveis Locais

### Na raiz do projeto, edite `.env.local`:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...seu-token...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...seu-token-seguro...

# App Settings
NEXT_PUBLIC_APP_NAME=Guardiã
NEXT_PUBLIC_APP_VERSION=0.1.0

# Security
NEXT_PUBLIC_ENCRYPTION_KEY=sua-chave-criptografia-forte

# Feature Flags
NEXT_PUBLIC_ENABLE_OFFLINE_MODE=true
NEXT_PUBLIC_ENABLE_ANALYTICS=false
```

---

## ✅ PASSO 5: Testar Conexão

### Execute localmente:

```bash
npm install
npm run dev
```

### Vá para http://localhost:3000

**Testes a fazer:**

1. ✅ Clique em "Acessar Anonimamente" → Deve ir para Home
2. ✅ Clique em "Emergência" → Deve enviar alerta
3. ✅ Vá para "Contatos" → Adicione um contato
4. ✅ Vá para "Segurança" → Configure PIN
5. ✅ Vá para "Telefones" → Deve listar recursos do banco

---

## 🗄️ ESTRUTURA DO BANCO

### Tabelas Criadas:

```
users (id, email, phone, pin_hash, is_anonymous, created_at)
  ↓
emergency_alerts (id, user_id, latitude, longitude, status, created_at)
  ↓
trusted_contacts (id, user_id, name, phone, is_emergency_contact)
  ↓
resources (id, name, phone, description, category, region, available_24h)
  ↓
educational_content (id, title, content, category, type)
  ↓
audit_logs (id, user_id, action, details, created_at)
```

---

## 🔒 SEGURANÇA RLS (Row Level Security)

**Já está configurado automaticamente:**

- ✅ Usuários só veem seus próprios dados
- ✅ Contatos/alertas privados por usuário
- ✅ Recursos e conteúdo públicos
- ✅ Logs de auditoria para rastreabilidade

---

## 📍 REGIÕES DISPONÍVEIS

**Telefones cadastrados por região:**

| UF | Status | Telefones |
|----|--------|-----------|
| 🇧🇷 BR | ✅ Nacional | 180, 190, 192, 194 |
| 🏙️ SP | ✅ São Paulo | Delegacia, Casa Abrigo, CRAM |
| 🌊 RJ | ✅ Rio de Janeiro | Delegacia, Centro Referência |
| ⛰️ MG | ✅ Minas Gerais | Delegacia, DAVAM |

**Adicione mais regiões via Supabase Dashboard → Table Editor**

---

## 🐛 TROUBLESHOOTING

### "Connection refused"
- Verifique URL e chaves em `.env.local`
- Restart `npm run dev`

### "Invalid API key"
- Copie ANON_KEY, não SERVICE_ROLE_KEY
- Revoke e gere nova chave

### "Table not found"
- Execute schema.sql novamente
- Verifique se rodou sem erros

### "CORS Error"
- Supabase: Settings → API → CORS
- Adicione URL local: `http://localhost:3000`

---

## 🚀 PRÓXIMAS FASES

### Fase 2 (Integração Real):
- [ ] SMS com Twilio
- [ ] Push notifications
- [ ] Email alerts
- [ ] Chat com IA

### Fase 3 (Escalabilidade):
- [ ] Integração com 190/Polícia
- [ ] Geolocalização em tempo real
- [ ] Histórico de alertas
- [ ] Dashboard admin

---

## 📧 SUPORTE

Se tiver dúvidas:
- 📖 Docs: https://supabase.com/docs
- 💬 Community: https://discord.supabase.io
- 🔧 Seu projeto: https://app.supabase.com

---

**Status**: ✅ Pronto para rodar!
