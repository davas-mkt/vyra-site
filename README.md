# Vyra Benefícios · site

Site institucional da Vyra Benefícios (antiga Itacard), feito pela DAVAS.

React + Vite + Tailwind CSS + Motion.

## Rodar no computador

```bash
npm install
npm run dev
```

Abre em http://localhost:3000.

## Publicar

- `npm run build` gera a pasta `dist/` (é o que a Vercel usa).
- `npm run build:single` gera um arquivo único em `dist-single/index.html`, útil para mandar o site por anexo.

Na Vercel: Framework **Vite**, Build Command `npm run build`, Output Directory `dist`.

## Onde mexer

- Seções: `src/components/`
- Ordem das seções: `src/App.tsx`
- Cartões (artes finais, frente e verso): `src/assets/cards/` e `src/data/cards.ts`
- Textos dos cartões e FAQ: `src/data/brandData.ts`
- Contatos e mapa: `src/components/ContactSection.tsx`
