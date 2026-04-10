# 🔗 INTEGRAÇÃO SUPABASE - GUIA DETALHADO

Este guia mostra como a integração Supabase funciona no App Guardiã.

---

## 📊 Hooks Supabase Disponíveis

O projeto usa **React Hooks** para simplificar operações com Supabase.

### 1️⃣ `useEmergency()`

**Uso**: Gerenciar alertas de emergência

```typescript
import { useEmergency } from '@/lib/hooks';

function MyComponent() {
  const { triggerEmergency, resolveEmergency, isLoading, error } = useEmergency();

  const handleEmergency = async () => {
    const alert = await triggerEmergency({
      latitude: 23.5505,
      longitude: -46.6333
    });
    console.log('Alerta enviado:', alert);
  };

  return <button onClick={handleEmergency}>Emergência</button>;
}
```

**Retorna:**
```typescript
{
  triggerEmergency: (location?) => Promise,  // Envia alerta
  resolveEmergency: (alertId) => Promise,    // Marca como resolvido
  isLoading: boolean,
  error: string | null
}
```

---

### 2️⃣ `useTrustedContacts()`

**Uso**: Gerenciar contatos de confiança

```typescript
import { useTrustedContacts } from '@/lib/hooks';

function MyComponent() {
  const { addContact, deleteContact, isLoading, error } = useTrustedContacts();

  const handleAddContact = async () => {
    await addContact('Maria Silva', '11 99999-9999');
  };

  const handleDeleteContact = async (contactId) => {
    await deleteContact(contactId);
  };

  return (
    <>
      <button onClick={handleAddContact}>Adicionar</button>
      <button onClick={() => handleDeleteContact(id)}>Remover</button>
    </>
  );
}
```

---

### 3️⃣ `useResources(region)`

**Uso**: Buscar telefones e serviços por região

```typescript
import { useResources } from '@/lib/hooks';

function MyComponent() {
  const { resources, isLoading, error } = useResources('sp');  // 'br', 'sp', 'rj', 'mg'

  return (
    <>
      {isLoading && <p>Carregando...</p>}
      {resources.map(resource => (
        <div key={resource.id}>
          <h3>{resource.name}</h3>
          <p>{resource.phone}</p>
        </div>
      ))}
    </>
  );
}
```

---

### 4️⃣ `useEducationalContent(category)`

**Uso**: Carregar conteúdo educativo por categoria

```typescript
import { useEducationalContent } from '@/lib/hooks';

function MyComponent() {
  const { content, isLoading, error } = useEducationalContent('direitos');
  // Categorias: 'inicio', 'direitos', 'seguranca', 'saude'

  return (
    <>
      {content.map(item => (
        <article key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.content}</p>
        </article>
      ))}
    </>
  );
}
```

---

### 5️⃣ `useAuth()`

**Uso**: Autenticação (login, signup, logout)

```typescript
import { useAuth } from '@/lib/hooks';

function MyComponent() {
  const { login, signup, logout, isLoading, error } = useAuth();

  const handleLogin = async () => {
    await login('user@email.com', 'password123');
  };

  const handleSignup = async () => {
    await signup('user@email.com', 'password123');
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <>
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleSignup}>Signup</button>
      <button onClick={handleLogout}>Logout</button>
    </>
  );
}
```

---

## 🔄 Fluxo de Dados

### Emergência

```
Button Click
  ↓
handleEmergency()
  ↓
useEmergency().triggerEmergency()
  ↓
supabase.from('emergency_alerts').insert([...])
  ↓
Database
  ↓
Retorna: { id, user_id, latitude, longitude, status }
  ↓
Log de auditoria criado
  ↓
UI mostra confirmação
```

### Buscar Recursos

```
useResources('sp')
  ↓
useEffect exec no mount
  ↓
supabase.from('resources').select('*').or(`region.eq.sp,region.eq.br`)
  ↓
Database retorna: [{ name, phone, description, ... }]
  ↓
UI renderiza lista
```

---

## 🗄️ Estrutura de Dados

### Usuários
```json
{
  "id": "uuid",
  "email": "user@email.com",
  "phone": "(11) 98765-4321",
  "is_anonymous": false,
  "pin_hash": "sha256_hash_of_pin",
  "created_at": "2024-03-18T10:00:00Z"
}
```

### Alertas de Emergência
```json
{
  "id": "uuid",
  "user_id": "uuid",
  "latitude": 23.5505,
  "longitude": -46.6333,
  "status": "active",
  "created_at": "2024-03-18T10:05:00Z",
  "resolved_at": null
}
```

### Contatos Confiáveis
```json
{
  "id": "uuid",
  "user_id": "uuid",
  "name": "Mãe",
  "phone": "(11) 98765-4321",
  "is_emergency_contact": true,
  "created_at": "2024-03-18T09:00:00Z"
}
```

### Recursos (Telefones)
```json
{
  "id": "uuid",
  "name": "Delegacia da Mulher - SP",
  "phone": "(11) 3108-0301",
  "description": "Registro de boletim de ocorrência",
  "category": "delegacia",
  "region": "sp",
  "available_24h": false,
  "created_at": "2024-03-18T00:00:00Z"
}
```

### Conteúdo Educativo
```json
{
  "id": "uuid",
  "title": "Seus Direitos como Mulher",
  "description": "Conheça a Lei Maria da Penha",
  "content": "A Lei Maria da Penha (Lei 11.340/2006)...",
  "category": "direitos",
  "type": "text",
  "created_at": "2024-03-18T00:00:00Z"
}
```

---

## ✅ TESTES

### Teste: Emergência

1. Abra DevTools (F12)
2. Vá para **Console**
3. Execute:

```javascript
// Simulate emergency
const btn = document.querySelector('button[aria-label="Botão de emergência"]');
btn.click();

// Verifique no Supabase:
// 1. SQL Editor → SELECT * FROM emergency_alerts;
// 2. Deve ter 1 linha com seu alerta
```

### Teste: Contatos

```typescript
// No código:
import { useTrustedContacts } from '@/lib/hooks';

const { addContact } = useTrustedContacts();
await addContact('Joana', '(11) 99999-9999');

// Verifique no Supabase:
// Table Editor → trusted_contacts
// Deve ter novo contato
```

### Teste: Resources

```typescript
// No código:
import { useResources } from '@/lib/hooks';

const { resources } = useResources('sp');
console.log(resources);

// Deve retornar array com telefones de SP
```

---

## 🐛 DEBUGGING

### Ver Queries SQL
```typescript
// Habilite debug logs no Supabase
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(url, key, {
  realtime: { log: 'debug' }
});
```

### Monitorar Banco Real-Time
```typescript
supabase
  .on('INSERT', { schema: 'public', table: 'emergency_alerts' }, (payload) => {
    console.log('Novo alerta:', payload.new);
  })
  .subscribe();
```

### Ver Logs de Auditoria
```sql
-- No Supabase SQL Editor
SELECT * FROM audit_logs WHERE user_id = 'seu-user-id' ORDER BY created_at DESC;
```

---

## 🔒 SEGURANÇA

### RLS (Row Level Security)
Já está configurado no schema.sql:
- ✅ Usuários só veem seus próprios dados
- ✅ Contatos/alertas são privados
- ✅ Recursos/conteúdo são públicos

### Criptografia
```typescript
// Dados sensíveis são criptografados antes de salvar
import { encryptData } from '@/lib/security';

const encryptedPin = encryptData('1234');
const decryptedPin = decryptData(encryptedPin);
```

---

## 📈 MÉTRICAS

Verifique no Supabase Dashboard → Statistics:
- **Queries/mês**: Deve estar ~0 no começo
- **Storage**: Vai crescer com uploads
- **Bandwidth**: Deve estar baixo

---

## 🚀 PRÓXIMAS INTEGRAÇÕES

### SMS (Twilio)
```typescript
// Quando emergência disparada, enviar SMS
const response = await fetch('/api/send-sms', {
  method: 'POST',
  body: JSON.stringify({
    to: contact.phone,
    message: 'Alerta de emergência!',
    location: `${alert.latitude},${alert.longitude}`
  })
});
```

### Push Notifications
```typescript
// Notificar usuária quando contato confirmar
supabase
  .on('UPDATE', { schema: 'public', table: 'emergency_alerts' }, (payload) => {
    if (payload.new.status === 'acknowledged') {
      showNotification('Seu alerta foi recebido!');
    }
  })
  .subscribe();
```

### Email
```typescript
// Confirmar emergência por email
await supabase.functions.invoke('send-email', {
  body: {
    to: user.email,
    subject: 'Alerta de Emergência Registrado',
    template: 'emergency_alert'
  }
});
```

---

## 📚 RECURSOS

- Docs Supabase: https://supabase.com/docs
- Hooks Pattern: https://react.dev/reference/react/hooks
- TypeScript: https://www.typescriptlang.org/docs

---

**Status**: ✅ Integração 100% funcional
