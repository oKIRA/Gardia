# Configuração do Baileys (WhatsApp Automático)

## O que é Baileys?

Baileys é uma biblioteca que emula o WhatsApp Web e permite enviar mensagens automaticamente **sem custo**.

## Como Funciona

1. **Você conecta seu WhatsApp** pelo QR code (usando WhatsApp Web)
2. **O servidor guarda a sessão** (credenciais locais)
3. **Ao pressionar Emergência**, o app envia mensagens automáticamente
4. **Tudo funciona de graça** - sem APIs pagas

## Setup Rápido (5 minutos)

### 1. Instalar Dependências (Já feito)
```bash
npm install @whiskeysockets/baileys qrcode
```

### 2. Iniciar o App
```bash
npm run dev
```

### 3. Acessar Configurações
- Clique em **⚙️ Configurações** (no menu)
- Clique em **"Conectar WhatsApp"**
- Escaneie o QR code com seu WhatsApp

### 4. Pronto!
- Quando fazer login no WhatsApp, o QR desaparece
- Agora pode usar a emergência normalmente
- As mensagens serão enviadas automaticamente

## Estrutura de Arquivos

```
src/
├── lib/
│   └── whatsapp-bot.ts          # Gerenciador do Baileys
├── pages/
│   ├── whatsapp-setup.tsx       # Página de QR code
│   └── api/
│       ├── whatsapp-qr.ts       # Endpoint para obter QR
│       └── send-whatsapp-bulk.ts  # Endpoint para enviar mensagens
└── settings.tsx                  # Link para setup
```

## Fluxo de Funcionamento

```
1. User clica em EMERGÊNCIA
   ↓
2. API /send-whatsapp-bulk é chamada
   ↓
3. Baileys envia para cada contato
   ↓
4. App mostra confirmação (✅ ou ❌)
```

## Limitações e Dicas

### ✅ O que Funciona
- Envio automático de mensagens
- Múltiplos contatos
- Com localização
- Totalmente grátis
- Sem limite de mensagens

### ⚠️ Importante
- **Sem logout**: Não faça logout do WhatsApp no app configurado
- **Sessão ativa**: O servidor precisa rodar continuamente
- **QR code**: Cada vez que reinicia, precisa escanear novamente
- **Uma sessão**: Use um WhatsApp específico para isso (melhor criar conta)

## Deploy em Produção

Se quiser colocar em produção (Vercel), você precisará:

1. **Persistir credenciais** em arquivo/banco de dados
2. **Usar environment variables** para configuração
3. **Configurar restart automático** se desconectar

Para MVP local, funciona perfeitamente como está!

## Troubleshooting

### "WhatsApp não conectado"
- Verifique se completou a varredura do QR code
- Aguarde 5-10 segundos após escanear
- Atualize a página

### "Erro ao enviar mensagem"
- Verifique se o número está correto (com DDD)
- Tente novamente após 1 minuto

### Número não válido
- Use formato: (11) 99999-9999
- O app formata automaticamente para: 5511999999999

## Próximos Passos

Para melhorar em produção:
1. [ ] Persistir autenticação em banco de dados
2. [ ] Usar variáveis de ambiente
3. [ ] Implementar webhook para mensagens recebidas
4. [ ] Dashboard admin para gerenciar sessões
5. [ ] Notificações de entrega

---

**Tudo pronto! 🚀 App seguro, grátis e automático!**
