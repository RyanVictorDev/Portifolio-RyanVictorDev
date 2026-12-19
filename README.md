# Portfólio · Ryan Victor

https://portifolio-ryan-three.vercel.app/

Portfólio de desenvolvedor full stack: projetos em destaque com telas reais, experiência, stack e contato.

## Destaques do site

- **Liquid glass de verdade** na barra de navegação, no cartão do topo e no aviso de "e-mail copiado": a borda refrata o que está atrás com filtro SVG e aberração cromática (Chrome, Edge e Chrome Android). No Safari e no Firefox vira vidro fosco. Código em `portifolio-project/src/lib/liquidGlass.ts`.
- **Parede de projetos** no topo, com capturas reais do MarcaInk, do Maré e do O Salão passando atrás do vidro.
- Respeita `prefers-reduced-motion` e `prefers-reduced-transparency`, foco visível no teclado e alvos de toque de 44 px.

## Rodar

```bash
cd portifolio-project
npm install
npm run dev
```

Build de produção: `npm run build` (gera `portifolio-project/dist`).

## Editar o conteúdo

Projetos, experiência e stack ficam todos em `portifolio-project/src/data.ts`. As capturas ficam em `portifolio-project/public/projetos/`.

Stack: Vue 3, TypeScript e Vite, sem framework de UI. Fontes Bricolage Grotesque e Instrument Sans servidas pelo próprio site.
