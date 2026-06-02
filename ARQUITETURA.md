# Arquitetura SOPE AI - Sistema Operacional para Empresas

## Visão Geral

O SOPE AI funciona como um **Sistema Operacional Digital** para empresas, onde cada departamento está conectado a um **Núcleo Central de IA** compartilhado.

---

## Fluxo Completo

### 1️⃣ Registro da Empresa

O fundador ou administrador cria a conta principal da empresa.

**Componente:** `Register.tsx`

**Dados coletados:**
- Nome da empresa
- Nome do responsável
- Email
- Palavra-passe
- Setor de atividade
- Número de colaboradores

**O que acontece:**
- Empresa é registrada no sistema
- Credenciais são validadas
- Fluxo avança para criação do Núcleo

---

### 2️⃣ Sistema Cria o Núcleo Central

Automaticamente após o registro, o sistema inicializa o **Núcleo Central da Empresa**.

**Componente:** `DepartmentSetup.tsx` (exibe núcleo criado)

**O Núcleo Central contém:**
- ✅ Dados da empresa
- ✅ Base de conhecimento
- ✅ Configurações globais
- ✅ IA central
- ✅ Sistema de permissões
- ✅ Capacidade de integração com departamentos

**Visualização:**
- Núcleo aparece como círculo central com animação
- Indicador de "Criado automaticamente"
- Estado: Pronto para conectar departamentos

---

### 3️⃣ Administrador Cria Departamentos

O administrador seleciona quais departamentos deseja criar.

**Componente:** `DepartmentSetup.tsx`

**Departamentos disponíveis:**
- Direção
- Recursos Humanos
- Financeiro
- Comercial
- Marketing
- Operações
- Jurídico
- TI
- Departamentos personalizados

**Importante:** 
❌ Departamentos NÃO aparecem como utilizadores ativos ainda
✅ São criados como "estruturas vazias" aguardando responsáveis

---

### 4️⃣ Sistema Gera Links de Convite

Ao criar cada departamento, o sistema gera um **link único de convite**.

**Formato dos links:**
```
sope.ai/invite/rh/ABX123
sope.ai/invite/financeiro/KLZ789
sope.ai/invite/comercial/PQR456
```

**Funcionalidades:**
- Link único por departamento
- Token seguro gerado automaticamente
- Botão "Copiar Link" para facilitar envio
- Links válidos até serem utilizados

**O administrador:**
1. Copia o link
2. Envia ao responsável do departamento (email, WhatsApp, etc.)

---

### 5️⃣ Responsável Recebe o Convite

O responsável do departamento abre o link e vê a página de convite.

**Componente:** `InviteAccept.tsx`

**Página exibe:**
- Nome da empresa
- Nome do departamento
- Ícone do departamento
- Formulário de criação de perfil

**Campos do formulário:**
- Nome completo *
- Email *
- Cargo *
- Palavra-passe *
- Confirmar palavra-passe *

**Mensagens informativas:**
- "Bem-vindo ao Departamento de [X] da [Empresa Y]"
- Explicação de que o perfil será automaticamente conectado
- Lista do que acontece ao criar o perfil

---

### 6️⃣ Perfil é Associado Automaticamente

Após preencher o formulário, o perfil é criado e vinculado.

**Estrutura gerada:**
```
Empresa X
 ├── Núcleo Central (IA)
 ├── RH
 │    └── João Silva (Diretor RH)
 ├── Finanças
 │    └── Maria Costa (Diretora Financeira)
 ├── Comercial
 │    └── Pedro Santos (Diretor Comercial)
```

**O que acontece automaticamente:**
- ✅ Perfil criado
- ✅ Associado ao departamento específico
- ✅ Conectado ao Núcleo Central
- ✅ Permissões configuradas
- ✅ Agente IA do departamento ativado
- ✅ Acesso liberado ao dashboard

---

### 7️⃣ IA Específica do Departamento é Ativada

Cada departamento tem seu próprio **Agente IA especializado**.

**Componente:** `DepartmentAIAgent.tsx`

**Quando João (RH) entra:**
> "Olá João, sou o Agente Recursos Humanos. Estou conectado ao Núcleo Central da empresa e tenho acesso a todas as informações do departamento de Recursos Humanos."

**Quando Maria (Financeiro) entra:**
> "Olá Maria, sou o Agente Financeiro. Estou conectado ao Núcleo Central da empresa e tenho acesso a todas as informações do departamento Financeiro."

**Características dos Agentes:**
- 🧠 IA especializada no departamento
- 📊 Acesso a dados do departamento
- 🔗 Conexão ao Núcleo Central
- 🔒 Permissões específicas
- 💬 Perguntas sugeridas contextualizadas
- 📁 Memória do departamento

**Perguntas sugeridas por departamento:**

**RH:**
- Quantos colaboradores temos atualmente?
- Mostrar processos de recrutamento ativos
- Análise de rotatividade de pessoal

**Financeiro:**
- Qual é o saldo atual?
- Relatório de receitas do mês
- Despesas pendentes de aprovação

**Comercial:**
- Leads em aberto
- Taxa de conversão deste mês
- Clientes com renovação próxima

---

### 8️⃣ Diretor do Departamento Pode Convidar Sua Equipa

O responsável do departamento pode adicionar membros à sua equipa.

**Componente:** `DepartmentAIAgent.tsx` (aba "Equipa")

**Fluxo:**
1. Diretor de RH clica em "Convidar Membro"
2. Sistema gera novo link de convite
3. Link é específico para membro da equipa (não responsável)
4. Membro cria perfil através do link
5. Fica automaticamente associado ao departamento

**Exemplo - Estrutura do RH:**
```
RH
 ├── João Silva (Diretor)
 ├── Ana Oliveira (Recrutadora)
 ├── Carlos Mendes (Gestor de Formação)
 └── Sofia Pereira (Técnica de RH)
```

**Permissões diferentes:**
- **Diretor:** Pode convidar, gerir equipa, aceder a tudo
- **Membro:** Acede a dados permitidos, usa IA, colabora

---

## Diferencial da Arquitetura

### ✅ Replica o Mundo Real

```
Empresa → Departamento → Responsável → Equipa → Agente IA
```

Esta estrutura espelha como empresas reais funcionam.

### ✅ Onboarding por Convite

Ninguém "se regista sozinho" num departamento.
Todos entram através de **convite**, mantendo controlo e segurança.

### ✅ Conexão ao Núcleo

Todos os departamentos partilham o mesmo núcleo de conhecimento, mas com:
- Dados separados por departamento
- Permissões específicas
- Agentes especializados
- Visão unificada quando necessário

### ✅ Escalabilidade

```
1 Empresa
  → N Departamentos
    → N Responsáveis
      → N Membros
        → 1 Agente IA por Departamento
          → 1 Núcleo Central Compartilhado
```

---

## Componentes Principais

| Componente | Responsabilidade |
|------------|------------------|
| `Register.tsx` | Registro inicial da empresa |
| `DepartmentSetup.tsx` | Criação de departamentos e geração de links |
| `InviteAccept.tsx` | Página de aceitação de convite |
| `Dashboard.tsx` | Visão geral da empresa (admin) |
| `AICore.tsx` | Núcleo Central de IA |
| `DepartmentAIAgent.tsx` | Agente especializado de cada departamento |
| `Sidebar.tsx` | Navegação entre módulos |

---

## Fluxo de Dados

```
1. Admin cria empresa
   ↓
2. Sistema cria Núcleo Central
   ↓
3. Admin cria departamentos
   ↓
4. Sistema gera links de convite
   ↓
5. Responsável aceita convite
   ↓
6. Perfil associado ao departamento + Núcleo
   ↓
7. Agente IA do departamento ativado
   ↓
8. Responsável convida equipa
   ↓
9. Membros aceita convites
   ↓
10. Estrutura organizacional completa
```

---

## Segurança e Permissões

### Níveis de Acesso

**1. Administrador da Empresa**
- Acesso total
- Cria departamentos
- Gera convites de responsáveis
- Vê relatórios globais
- Configura núcleo central

**2. Responsável de Departamento**
- Acesso total ao seu departamento
- Convida membros da equipa
- Gere dados do departamento
- Usa Agente IA especializado
- Acesso limitado a outros departamentos (via Núcleo)

**3. Membro de Departamento**
- Acesso a dados permitidos
- Usa Agente IA do departamento
- Colabora em tarefas
- Sem permissões de gestão

---

## Tecnologias Utilizadas

- **Frontend:** React + TypeScript
- **Estilização:** Tailwind CSS
- **Ícones:** Lucide React
- **Roteamento:** React Router (preparado)
- **Estado:** React Hooks

---

## Próximos Passos (Backend)

1. **Autenticação JWT**
   - Registro de empresa
   - Login de utilizadores
   - Tokens de convite seguros

2. **Base de Dados (PostgreSQL)**
   - Tabela: empresas
   - Tabela: departamentos
   - Tabela: utilizadores
   - Tabela: convites
   - Relações: empresa → departamentos → utilizadores

3. **IA (OpenAI API)**
   - Núcleo Central com acesso global
   - Agentes especializados por departamento
   - Embeddings para base de conhecimento
   - RAG para consultas contextualizadas

4. **Sistema de Permissões**
   - RBAC (Role-Based Access Control)
   - Isolamento de dados por departamento
   - Compartilhamento controlado via Núcleo

5. **Upload de Documentos**
   - AWS S3 / Cloudflare R2
   - Extração de texto (PDF, DOCX)
   - Geração de embeddings (pgvector)
   - Pesquisa semântica

---

## Conclusão

O SOPE AI não é apenas um software, é uma **organização digital completa** onde:

- Cada pessoa entra através de convite
- Cada departamento tem sua IA especializada
- Todos compartilham o mesmo núcleo de conhecimento
- Permissões são automáticas e baseadas em hierarquia
- Tudo está conectado, mas isolado quando necessário

**Empresa → Departamento → Responsável → Equipa → Agente IA especializado → Núcleo Central**

Esta é a arquitetura mais profissional e realista para um sistema empresarial.
