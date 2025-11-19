# HypeX - Análise de Tendências do YouTube

Dashboard completo para análise de hype e tendências de vídeos do YouTube, com análise de sentimento de comentários e métricas avançadas de engajamento.

## Funcionalidades

- **Dashboard Principal**: Visão geral com métricas de hype e tendências
- **Análise de Vídeos**: Grid com todos os vídeos e suas métricas detalhadas
- **Análise de Canais**: Visualização de todos os canais monitorados
- **Análise de Comentários**: Análise de sentimento e palavras-chave dos comentários
- **Métricas Avançadas**: Cálculo de hype score baseado em múltiplos fatores

## Tecnologias

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS v4** - Estilização
- **Supabase** - Banco de dados PostgreSQL
- **shadcn/ui** - Componentes UI
- **Recharts** - Visualização de dados

## Instalação Local

### Pré-requisitos

- Node.js 18+ instalado
- Conta no Supabase
- Git

### Passo a Passo

1. **Clone o repositório**

\`\`\`bash
git clone https://github.com/seu-usuario/hypex-prototipo.git
cd hypex-prototipo
\`\`\`

2. **Instale as dependências**

\`\`\`bash
npm install
# ou
pnpm install
# ou
yarn install
\`\`\`

3. **Configure as variáveis de ambiente**

Copie o arquivo `.env.example` para `.env.local`:

\`\`\`bash
cp .env.example .env.local
\`\`\`

Edite o arquivo `.env.local` e adicione suas credenciais do Supabase:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anon_aqui
\`\`\`

**Onde encontrar essas informações:**

1. Acesse [supabase.com/dashboard](https://supabase.com/dashboard)
2. Selecione seu projeto
3. Vá em Settings → API
4. Copie:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. **Execute o servidor de desenvolvimento**

\`\`\`bash
npm run dev
# ou
pnpm dev
# ou
yarn dev
\`\`\`

5. **Abra no navegador**

Acesse [http://localhost:3000](http://localhost:3000)

## Estrutura do Banco de Dados

O projeto espera as seguintes tabelas no Supabase:

- `youtube_videos` - Informações dos vídeos
- `youtube_canais` - Informações dos canais
- `youtube_comentarios` - Comentários dos vídeos
- `miniatura_videos` - Thumbnails dos vídeos
- `miniatura_canal` - Thumbnails dos canais
- `hype_metrics` - Métricas calculadas de hype

## Scripts Disponíveis

\`\`\`bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Cria build de produção
npm run start    # Inicia servidor de produção
npm run lint     # Executa linter
\`\`\`

## Deploy

### Deploy no Vercel (Recomendado)

1. Faça push do código para o GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Importe o repositório
4. Adicione as variáveis de ambiente
5. Deploy automático

### Deploy Manual

\`\`\`bash
npm run build
npm run start
\`\`\`

## Suporte

Para problemas ou dúvidas, abra uma issue no GitHub.

## Licença

MIT
\`\`\`

```json file="" isHidden
