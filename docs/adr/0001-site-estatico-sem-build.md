# ADR 0001: Site estático, sem framework nem build

- Status: aceito
- Data: 2026-12-06

## Contexto
O portfólio vai crescer com projetos novos o tempo todo e precisa ser publicável de graça em qualquer lugar (GitHub Pages, Netlify, Vercel). O autor quer atualizar adicionando uma linha, sem rodar build.

## Decisão
HTML, CSS e JS puro. Os projetos ficam em `projetos.js` e os cartões são montados no navegador. As imagens são camadas PNG/JPG geradas por IA.

## Consequências
- Bom: zero dependências, abre em qualquer servidor, fácil de manter.
- Ruim: sem SEO por projeto individual e sem páginas internas. Se isso virar necessidade, migrar para Astro ou Next.
