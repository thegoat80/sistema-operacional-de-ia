**PROMPT PARA DESENVOLVIMENTO DO MVP DO SOPE AI**

Cria uma plataforma SaaS chamada **SOPE AI (Sistema Operacional para Empresas)**. O objetivo da plataforma é funcionar como um núcleo central de inteligência empresarial, onde todos os departamentos de uma empresa estão conectados à mesma base de conhecimento e ao mesmo sistema de IA.

A plataforma deve ser moderna, responsiva, profissional e preparada para crescimento futuro.

---

# CONCEITO CENTRAL

O SOPE AI não é apenas um chatbot empresarial.

É um Sistema Operacional Inteligente para Empresas.

Cada empresa possui um **Núcleo Central de IA**, que funciona como o cérebro da organização.

Todos os departamentos estão ligados a esse núcleo e partilham conhecimento, documentos, processos e informações, respeitando as permissões de acesso.

A IA deve ser capaz de responder a perguntas utilizando informações provenientes de todos os departamentos da empresa.

Exemplo:

* RH adiciona colaboradores.
* Comercial adiciona clientes.
* Financeiro adiciona receitas e despesas.
* Operações adiciona projetos.

O Núcleo Central consegue cruzar todas essas informações para responder perguntas estratégicas da direção.

---

# ARQUITETURA MULTI-TENANT

A plataforma deve suportar múltiplas empresas.

Cada empresa deve estar completamente isolada das outras.

Estrutura:

Empresa
→ Núcleo Central
→ Departamentos
→ Utilizadores
→ Dados

Nenhuma empresa pode visualizar informações de outra empresa.

---

# FLUXO DE REGISTO DA EMPRESA

Criar uma página de registo empresarial.

Campos:

* Nome da empresa
* Nome do responsável
* Email
* Palavra-passe
* Confirmar palavra-passe
* Setor de atividade
* Número de colaboradores

Após o registo:

O sistema cria automaticamente:

* Empresa
* Núcleo Central de IA
* Workspace da empresa
* Base de conhecimento
* Estrutura organizacional inicial

---

# PORTAL DA EMPRESA

Após o registo, gerar automaticamente um subdomínio:

empresa.sope.ai

Exemplos:

* agrogrid.sope.ai
* construtoraabc.sope.ai
* lojax.sope.ai

Esse portal será o ponto de entrada de todos os colaboradores.

---

# SISTEMA DE CONVITES

Após concluir o onboarding, o administrador deve poder convidar departamentos.

Departamentos padrão:

* Direção
* RH
* Financeiro
* Comercial
* Marketing
* Operações
* Jurídico
* TI

O administrador pode criar departamentos personalizados.

Ao convidar um responsável, o sistema gera um convite seguro.

O utilizador recebe:

* Email
* Link exclusivo
* Papel definido

Exemplo:

Diretor Financeiro

Ao abrir o convite:

* Cria a sua conta
* Fica automaticamente associado ao núcleo da empresa
* Recebe permissões do seu cargo

---

# HIERARQUIA DE UTILIZADORES

## Administrador Geral

Permissões:

* Acesso total
* Criar departamentos
* Convidar utilizadores
* Configurar IA
* Ver relatórios globais

---

## Gestor de Departamento

Permissões:

* Gerir equipa
* Gerir documentos
* Consultar relatórios do departamento
* Utilizar IA

---

## Colaborador

Permissões:

* Consultar informações autorizadas
* Utilizar IA
* Interagir com documentos

---

# DASHBOARD PRINCIPAL

Ao entrar na plataforma, apresentar:

Indicadores:

* Total de colaboradores
* Total de documentos
* Total de departamentos
* Utilizadores ativos
* Atividade recente

Painel central:

Botão principal:

"Conversar com o Núcleo SOPE"

---

# NÚCLEO CENTRAL DE IA

Este é o principal diferencial do sistema.

A IA deve responder perguntas empresariais utilizando informações autorizadas de todos os departamentos.

Exemplos:

* Qual foi a receita deste mês?
* Quantos colaboradores foram contratados este ano?
* Quais projetos estão atrasados?
* Quais clientes possuem pagamentos pendentes?
* Quais departamentos apresentam maior crescimento?

O sistema deve citar as fontes utilizadas para cada resposta.

---

# MÓDULO RH

Funcionalidades:

* Gestão de colaboradores
* Recrutamento
* Formação
* Avaliações

A IA deve responder perguntas relacionadas a recursos humanos.

---

# MÓDULO FINANCEIRO

Funcionalidades:

* Receitas
* Despesas
* Fluxo de caixa
* Relatórios financeiros

A IA deve responder perguntas financeiras.

---

# MÓDULO COMERCIAL

Funcionalidades:

* Leads
* Clientes
* Propostas
* Contratos

A IA deve analisar oportunidades e desempenho comercial.

---

# MÓDULO OPERAÇÕES

Funcionalidades:

* Projetos
* Tarefas
* Equipas
* Indicadores operacionais

A IA deve monitorizar execução e produtividade.

---

# MÓDULO MARKETING

Funcionalidades:

* Campanhas
* Conteúdo
* Leads gerados
* Métricas

A IA deve analisar resultados e sugerir melhorias.

---

# GESTÃO DE DOCUMENTOS

Permitir upload de:

* PDF
* DOCX
* XLSX
* PPTX

Funcionalidades:

* Upload
* Pesquisa
* Organização
* Permissões

Ao carregar documentos:

* Extrair texto
* Gerar embeddings
* Armazenar no núcleo de conhecimento

---

# BASE DE CONHECIMENTO

Criar um sistema interno de conhecimento.

Categorias:

* RH
* Financeiro
* Comercial
* Marketing
* Operações
* Jurídico

Permitir:

* Criar artigos
* Editar artigos
* Pesquisar artigos
* Organizar por etiquetas

---

# AGENTES ESPECIALIZADOS

Criar agentes especializados ligados ao Núcleo Central:

* RH AI
* Finance AI
* Sales AI
* Marketing AI
* Operations AI

Todos os agentes devem partilhar o mesmo conhecimento central.

---

# AUTOMAÇÕES

Criar automações simples:

* Resumo diário de atividades
* Relatório semanal
* Classificação automática de documentos
* Notificações internas

Permitir ativar e desativar automações.

---

# RELATÓRIOS

Criar relatórios sobre:

* Utilização da IA
* Documentos processados
* Atividade por departamento
* Produtividade
* Crescimento organizacional

Exportação:

* PDF
* Excel

---

# REQUISITOS TÉCNICOS

Frontend:

* Next.js
* TypeScript
* Tailwind CSS
* Shadcn UI

Backend:

* NestJS

Base de Dados:

* PostgreSQL

Pesquisa Semântica:

* pgvector

IA:

* OpenAI API

Armazenamento:

* AWS S3 ou Cloudflare R2

Autenticação:

* JWT
* OAuth Google

Infraestrutura:

* Docker
* Vercel
* Railway ou Render

---

# OBJETIVO FINAL

Construir um produto onde qualquer colaborador possa perguntar algo sobre a empresa e receber respostas inteligentes baseadas nos dados reais da organização.

O SOPE AI deve tornar-se a memória, inteligência e sistema operacional central de toda a empresa.
