# MegaEmbed API

Plataforma de gerenciamento de catálogo e distribuição de embeds para conteúdo audiovisual autorizado.

## Stack
- Next.js 15 / React 19 / TypeScript
- Tailwind CSS 4
- Prisma ORM + PostgreSQL
- Zod para validação
- Deploy preparado para Vercel

## Começar
1. Instale Node.js 20.9+.
2. Copie `.env.example` para `.env` e configure as variáveis.
3. Execute `npm install`.
4. Execute `npx prisma generate`.
5. Com PostgreSQL configurado, execute `npx prisma migrate dev --name init`.
6. Execute `npm run dev`.

## Segurança e direitos
A plataforma gerencia somente fontes, metadados e URLs de reprodução que você tenha autorização para distribuir. A integração TMDB é destinada a metadados; não fornece direitos nem streams de vídeo.

## API
A primeira versão inclui endpoints REST versionados para catálogo, fontes autorizadas e geração de URLs de embed protegidas por chave de API. Consulte `/api/docs` durante a execução.

## Estado
Base inicial do projeto. Configure banco, autenticação e provedores autorizados antes de produção.
