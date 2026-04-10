-- ============================================
-- GUARDIÃ DATABASE SCHEMA
-- SQL para Supabase
-- ============================================

-- 1. TABELA DE USUÁRIOS
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(20),
  is_anonymous BOOLEAN DEFAULT true,
  pin_hash VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. TABELA DE ALERTAS DE EMERGÊNCIA
CREATE TABLE emergency_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  description TEXT,
  status VARCHAR(50) DEFAULT 'active', -- active, resolved, cancelled
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resolved_at TIMESTAMP
);

-- 3. TABELA DE CONTATOS CONFIÁVEIS
CREATE TABLE trusted_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  is_emergency_contact BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. TABELA DE RECURSOS (TELEFONES ÚTEIS)
CREATE TABLE resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  description TEXT,
  category VARCHAR(100), -- delegacia, abrigo, atendimento
  region VARCHAR(2), -- UF ou 'br' para Brasil
  available_24h BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. TABELA DE CONTEÚDO EDUCATIVO
CREATE TABLE educational_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  content TEXT NOT NULL,
  category VARCHAR(100), -- direitos, seguranca, saude
  type VARCHAR(50), -- text, audio, video
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. TABELA DE LOG DE AUDITORIA (SEGURANÇA)
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action VARCHAR(100),
  details JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- INDEXES PARA PERFORMANCE
-- ============================================

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_emergency_alerts_user_id ON emergency_alerts(user_id);
CREATE INDEX idx_emergency_alerts_created_at ON emergency_alerts(created_at);
CREATE INDEX idx_trusted_contacts_user_id ON trusted_contacts(user_id);
CREATE INDEX idx_resources_region ON resources(region);
CREATE INDEX idx_resources_category ON resources(category);
CREATE INDEX idx_educational_content_category ON educational_content(category);

-- ============================================
-- DADOS INICIAIS - RECURSOS
-- ============================================

-- Telefones Nacionais
INSERT INTO resources (name, phone, description, category, region, available_24h) VALUES
('Central de Atendimento à Mulher', '180', 'Orientação e encaminhamento para mulheres em violência', 'atendimento', 'br', true),
('Polícia Militar', '190', 'Emergências e segurança pública', 'seguranca', 'br', true),
('SAMU - Ambulância', '192', 'Emergências médicas', 'saude', 'br', true),
('Polícia Federal', '194', 'Crimes federais e tráfico', 'seguranca', 'br', true);

-- São Paulo
INSERT INTO resources (name, phone, description, category, region, available_24h) VALUES
('Delegacia da Mulher - SP', '(11) 3108-0301', 'Registro de boletim de ocorrência', 'delegacia', 'sp', false),
('Casa Abrigo São Paulo', '(11) 3367-8700', 'Abrigo seguro para mulheres em risco', 'abrigo', 'sp', true),
('CRAM - Centro de Referência da Mulher', '(11) 2971-1800', 'Atendimento psicossocial e jurídico', 'atendimento', 'sp', false),
('Disque Denúncia', '(11) 3253-1177', 'Denúncias de violência doméstica', 'seguranca', 'sp', true);

-- Rio de Janeiro
INSERT INTO resources (name, phone, description, category, region, available_24h) VALUES
('Delegacia de Atendimento à Mulher - RJ', '(21) 2332-3126', 'Registro de boletim de ocorrência', 'delegacia', 'rj', false),
('Centro de Referência da Mulher - RJ', '(21) 2131-3233', 'Atendimento psicossocial', 'atendimento', 'rj', false);

-- Minas Gerais
INSERT INTO resources (name, phone, description, category, region, available_24h) VALUES
('Delegacia de Atendimento à Mulher - MG', '(31) 3261-6800', 'Registro de boletim de ocorrência', 'delegacia', 'mg', false),
('DAVAM - Delegacia de Atendimento à Vítima de Violência', '(31) 3261-6800', 'Atendimento especializado', 'delegacia', 'mg', false);

-- ============================================
-- CONTEÚDO EDUCATIVO INICIAL
-- ============================================

INSERT INTO educational_content (title, description, content, category, type) VALUES
('Entendendo a Violência Doméstica', 'Saiba identificar os sinais de abuso', 'A violência doméstica pode ser física, emocional, sexual ou financeira. Reconhecer os padrões é o primeiro passo para se proteger. Algunos tipos de violência incluem: agressão física, insultos degradantes, isolamento social, controle financeiro e ameaças.', 'inicio', 'text'),
('Seus Direitos como Mulher', 'Conheça a Lei Maria da Penha', 'A Lei Maria da Penha (Lei 11.340/2006) oferece proteção especial para mulheres em situação de violência doméstica e familiar. Ela permite medidas protetivas de urgência, como afastamento do agressor de sua casa, e responsabiliza penalmente o agressor.', 'direitos', 'text'),
('Plano de Segurança', 'Prepare-se com segurança', 'Ter um plano de saída é essencial para sua segurança. Identifique lugares seguros, documente abusos, mantenha contatos úteis, prepare documentos importantes e tenha uma mala pronta. Compartilhe seu plano com pessoa de confiança.', 'seguranca', 'text'),
('Apoio Psicológico', 'Cuidar da sua saúde mental', 'O trauma causado pela violência é real. Procure ajuda profissional, converse com pessoas de confiança e saiba que você não está sozinha. Existem serviços gratuitos de saúde mental disponíveis.', 'saude', 'text'),
('Como Documentar Abusos', 'Deixe evidências seguras', 'Documente datas, horários, lesões com fotos e testemunhas. Guarde mensagens de ameaça, guarde cópias de boletins de ocorrência. Esses registros podem ser importantes para processos legais e medidas protetivas.', 'direitos', 'text');

-- ============================================
-- POLÍTICAS DE RLS (ROW LEVEL SECURITY)
-- ============================================

-- Habilitar RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergency_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE trusted_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Políticas para usuários só verem seus próprios dados
CREATE POLICY "Users can view their own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can emergency alerts only their own" ON emergency_alerts
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can trusted_contacts only their own" ON trusted_contacts
  FOR ALL USING (auth.uid() = user_id);

-- Recursos e conteúdo podem ser lidos por todos
ALTER TABLE resources DISABLE ROW LEVEL SECURITY;
ALTER TABLE educational_content DISABLE ROW LEVEL SECURITY;
