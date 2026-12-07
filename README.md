
<div align="center">

# Quadria

Plataforma de mangás, quadrinhos e webtoons para artistas independentes.

![Status](https://img.shields.io/badge/Status-Em%20desenvolvimento-EAB308?style=for-the-badge)
![Architecture](https://img.shields.io/badge/Architecture-Full%20Stack-171717?style=for-the-badge)

[![Stack](https://skillicons.dev/icons?i=react,ts,tailwind,vite,nodejs,express)](https://skillicons.dev)

</div>

---

## Sobre o projeto

O Quadria é uma plataforma digital desenvolvida com o objetivo de conectar artistas independentes e leitores de mangás, quadrinhos e webtoons.

A proposta é oferecer um ambiente moderno, responsivo e intuitivo para descoberta, leitura e publicação de histórias digitais, valorizando a experiência dos leitores e a autonomia dos criadores.

O projeto está em desenvolvimento, evoluindo de uma aplicação frontend para uma arquitetura full-stack.

## Destaques técnicos

- Arquitetura baseada em componentes reutilizáveis.
- Interface responsiva com identidade visual própria.
- Navegação dinâmica com React Router.
- Leitor digital com controles de navegação.
- Importação automatizada de capítulos em ZIP e CBZ.
- Processamento e otimização de imagens com Sharp.
- Ordenação natural das páginas dos capítulos.
- Geração automatizada de metadados.
- Estrutura inicial de uma API REST com Node.js e Express.

## Tecnologias

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React

### Backend

- Node.js
- Express
- Zod

### Processamento de arquivos

- Sharp
- Adm-Zip
- WebP
- JSON

## Funcionalidades implementadas

### Catálogo de histórias

- Página inicial com histórias em destaque.
- Seção de lançamentos.
- Páginas individuais das obras.
- Listagem de capítulos.
- Navegação dinâmica entre histórias.

### Leitor digital

- Exibição sequencial das páginas.
- Navegação entre capítulos.
- Controles por teclado.
- Seletor de capítulos.
- Interface adaptada para dispositivos móveis.
- Reinicialização da posição de leitura ao trocar de capítulo.

### Importação de capítulos

- Suporte aos formatos ZIP e CBZ.
- Processamento de imagens JPG, JPEG, PNG e WebP.
- Conversão e otimização de imagens para WebP.
- Ordenação automática das páginas.
- Geração de metadados dos capítulos.
- Validação de obras e capítulos.
- Proteção contra sobrescrita de arquivos.
- Integração dos capítulos importados ao catálogo.

### Backend

- Estrutura inicial do servidor.
- Configuração da API REST.
- Validação de configurações com Zod.
- Endpoint de verificação de disponibilidade da API.

## Roadmap

### Etapa 1 — Frontend

- [x] Identidade visual.
- [x] Página inicial.
- [x] Catálogo de histórias.
- [x] Páginas individuais das obras.
- [x] Leitor digital responsivo.
- [x] Navegação entre capítulos.

### Etapa 2 — Processamento de conteúdo

- [x] Importador ZIP e CBZ.
- [x] Otimização de imagens.
- [x] Geração de metadados.
- [x] Integração com o catálogo.

### Etapa 3 — Backend

- [x] Estrutura inicial da API.
- [ ] Integração com PostgreSQL.
- [ ] Modelagem de dados com Prisma.
- [ ] API de obras e capítulos.
- [ ] Autenticação e autorização.
- [ ] Gerenciamento de usuários.

### Etapa 4 — Plataforma de publicação

- [ ] Painel do artista.
- [ ] Cadastro e gerenciamento de obras.
- [ ] Upload de capítulos.
- [ ] Sistema de favoritos.
- [ ] Histórico de leitura.
- [ ] Publicação da aplicação.

## Como executar localmente

### Pré-requisitos

- Node.js
- npm
- Git

### Instalação do frontend

Clone o repositório:

```bash
git clone https://github.com/lucassouza-dev13/quadria.git
```

Entre na pasta do frontend:

```bash
cd quadria/frontend
```

Instale as dependências:

```bash
npm install
```

Inicie a aplicação:

```bash
npm run dev
```

Acesse o endereço informado pelo Vite no terminal.

## Status do projeto

O Quadria está em desenvolvimento ativo.

Atualmente, o frontend, o leitor digital e o importador de capítulos estão implementados. O backend está em sua fase inicial de desenvolvimento.

O catálogo utiliza dados locais nesta etapa, enquanto a integração com banco de dados e os recursos de publicação estão previstos no roadmap.

## Desenvolvedor

**Lucas Alves de Souza**

Analista de Sistemas | Desenvolvedor Full-Stack

- [GitHub](https://github.com/lucassouza-dev13)
- [LinkedIn](https://www.linkedin.com/in/lucas-alves-6873712a8)
- [Portfólio](https://meu-portfolio-six-indol.vercel.app/)

---

<div align="center">

**Quadria — Histórias que merecem ser contadas.**

</div>
