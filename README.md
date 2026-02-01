# Guia Android Studio

Aplicação web construída com Next.js que atua como painel interativo para quem vai iniciar um app no Android Studio. O site concentra checklist, fluxos sugeridos, snippet Kotlin e links úteis para acelerar a configuração do ambiente e desenvolvimento.

## Tecnologias

- [Next.js 13 (App Router)](https://nextjs.org/)
- React 18
- CSS modularizado em `app/globals.css`

## Executando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

Para gerar build de produção:

```bash
npm run build
npm start
```

## Deploy

O projeto está preparado para ser implantado na Vercel. Após rodar `npm run build` sem erros, execute:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-38b70809
```

## Estrutura

```
app/
  layout.js        # Layout raiz e metadados
  page.js          # Conteúdo principal em português
  globals.css      # Estilos globais
components/
  InteractiveChecklist.jsx
  ResourceCard.jsx
```

---

Atualize o conteúdo conforme o seu projeto Android evoluir para manter o guia relevante.
