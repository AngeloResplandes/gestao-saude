# Gestão & Saúde - Enterprise

![React](https://img.shields.io/badge/-React-45b8d8?style=plastic&logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=plastic&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=plastic&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=plastic&logo=nodedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=plastic&logo=vite&logoColor=white)

## Sobre o Projeto

O **Gestão & Saúde Enterprise** é uma plataforma completa para gerenciamento operacional de unidades de saúde pública, incluindo hospitais, UPAs e UBS. O sistema oferece controle integrado de escalas, ativos, comunicação interna e capacitação de colaboradores.

### Principais Funcionalidades

- **Dashboard em Tempo Real** - KPIs operacionais, alertas críticos e aprovações pendentes
- **Controle de Escalas** - Monitoramento de presença, check-in e alocação de servidores
- **Bolsão de Plantões** - Sistema de trocas de turno e banco de horas
- **Gestão de Ativos** - Inventário de equipamentos médicos e prediais com QR Code
- **Comunicação Integrada** - Chat em tempo real entre equipes
- **Livro de Ocorrências** - Registro e acompanhamento de incidentes
- **Universidade Corporativa** - Treinamentos e validação de protocolos

## Demonstração

### Dashboard Principal
![Dashboard](./src/assets/dashboard-principal.png)

### Controle de Escalas
![Escalas](./src/assets/controle-de-escalas.png)

---

## Instalação

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18+ 
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

### Passos

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/gsc-pro.git

# Entre no diretório
cd gsc-pro

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse: **http://localhost:5173**

### Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build de produção |
| `npm run preview` | Visualiza a build de produção |
| `npm run lint` | Executa o linter ESLint |

---

## Estrutura do Projeto

```
gsc-pro/
├── public/                    # Arquivos estáticos
├── src/
│   ├── components/
│   │   ├── ui/                # Componentes de UI (Design System)
│   │   │   ├── Avatar.tsx
│   │   │   ├── Bar.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── StatusBadge.tsx
│   │   │   └── index.ts
│   │   └── layout/            # Componentes de Layout
│   │       ├── MobileMenu.tsx
│   │       ├── Sidebar.tsx
│   │       └── index.ts
│   ├── modules/               # Módulos/Páginas da Aplicação
│   │   ├── AssetManagement/   # Gestão de Ativos
│   │   ├── Communication/     # Chat/Comunicação
│   │   ├── Dashboard/         # Visão Geral
│   │   ├── Learning/          # Universidade Corporativa
│   │   ├── Occurrences/       # Livro de Ocorrências
│   │   ├── Schedules/         # Controle de Escalas
│   │   ├── ShiftExchange/     # Bolsão de Plantões
│   │   ├── UserProfile/       # Perfil do Usuário
│   │   └── index.ts
│   ├── types/                 # Tipos TypeScript
│   │   └── index.ts
│   ├── styles/
│   │   └── index.css          # Estilos globais + Tailwind
│   ├── App.tsx                # Componente principal
│   └── main.tsx               # Ponto de entrada
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

---

## Módulos

### 1. Dashboard (`/modules/Dashboard`)
Visão geral com KPIs operacionais, gráfico de ocorrências por setor, equipe em plantão e alertas críticos.

### 2. Escalas e RH (`/modules/Schedules`)
Controle em tempo real de presença, check-in de colaboradores, status de cobertura e tabela de escala do dia.

### 3. Trocas de Plantão (`/modules/ShiftExchange`)
Sistema de bolsão para ofertas de plantão, solicitações de troca e gestão de banco de horas.

### 4. Gestão de Ativos (`/modules/AssetManagement`)
Inventário de equipamentos médicos e prediais com status operacional, manutenção e integração com QR Code.

### 5. Comunicação (`/modules/Communication`)
Chat em tempo real entre equipes com histórico de mensagens, status online e anexos.

### 6. Ocorrências (`/modules/Occurrences`)
Registro de incidentes operacionais com categorização, prioridade e fluxo de resolução.

### 7. Universidade Corporativa (`/modules/Learning`)
Plataforma de treinamentos com cursos, progresso individual, gamificação e certificações.

### 8. Perfil do Usuário (`/modules/UserProfile`)
Dados pessoais, histórico de atividades, banco de horas e ID digital com QR Code.

---

## Design System

### Componentes de UI

| Componente | Descrição |
|------------|-----------|
| `Button` | Botão com variantes: primary, secondary, danger, success, ghost |
| `Card` | Container com título, subtítulo e ação opcional |
| `Avatar` | Imagem de perfil com status indicator |
| `StatusBadge` | Badge de status com ícone e cor contextual |
| `Bar` | Barra de gráfico com tooltip |

### Uso dos Componentes

```tsx
import { Button, Card, Avatar, StatusBadge } from './components/ui';

// Botões
<Button variant="primary" icon={Plus}>Novo Item</Button>
<Button variant="secondary">Cancelar</Button>
<Button variant="ghost" icon={Filter}>Filtrar</Button>

// Card com título
<Card title="Título" subtitle="Descrição" action={<Button>Ação</Button>}>
  Conteúdo
</Card>

// Avatar com status
<Avatar src="/foto.jpg" size="lg" status="online" />

// Badge de status
<StatusBadge status="presente" />
<StatusBadge status="critico" />
```