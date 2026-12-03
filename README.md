# Nutricionista Patrícia de Souza — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Patrícia de Souza** (CRN-2 9815), nutricionista especialista em **menopausa e climatério** em Canoas/RS, com dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (mesma estrutura, classes e fontes Newsreader + DM Sans do site da Dra. Rejane Gobetti), com a paleta da identidade visual dela no Instagram: vermelho carmim `#9B0B14` / `#B01217` sobre creme `#F9F8F4`, com blush `#EAD4C7`.

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Perfil no Google ("Nutricionista Menopausa e climatério - Patrícia de Souza"): endereço, telefone, horários (seg. a sex., 8h às 17h30, presencial e on-line), acessibilidade, formas de pagamento, nota 5,0 (19 avaliações) e os depoimentos.
- Fotos do perfil no Google: hero (jaleco com frutas), formatura (seção "Sobre"), recepção da Clínica Multi Saúde Batista e sala de atendimento.
- Instagram [@nutripatisouza](https://www.instagram.com/nutripatisouza/): identidade visual e bio ("+100 mulheres transformadas", acompanhamento e curso on-line).
- Doctoralia (perfil "Patrícia de Souza Pereira"): CRN, formação, bio e áreas tratadas.

## Imagens que mudam por cliente

São sempre quatro, em `public/assets/images/`:

| Imagem | Arquivo | Tamanho |
| --- | --- | --- |
| Fundo do hero (desktop e celular) | `hero-patricia-de-souza.webp` · `hero-mobile-patricia-de-souza.webp` | 1920×1000 · 800×850 |
| Sobre a profissional (formatura) | `sobre-patricia-de-souza.webp` | 460×600 |
| Clínica | `consultorio-patricia-de-souza.webp` | 580×380 |
| Atendimento | `atendimento-patricia-de-souza.webp` | 580×380 |

## Pendências antes da publicação definitiva

- Foto da Patrícia atendendo uma paciente: o perfil do Google só tem a sala de atendimento vazia, que está no lugar por enquanto.
- Confirmar com a profissional: e-mail de contato (campo `email`, hoje vazio).
- Confirmar o domínio próprio (o perfil do Google cita `nutripatriciadesouza.com.br`) e ajustar `site.seo.url`, `astro.config.mjs` e `public/robots.txt`.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main`.
