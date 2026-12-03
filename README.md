# Nutricionista Patrícia de Souza — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Patrícia de Souza** (CRN-2 9815), nutricionista especialista em **menopausa e climatério** em Canoas/RS, com dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (mesma estrutura do site da Dra. Rejane Gobetti, fontes Newsreader + DM Sans), com identidade própria: vinho `#7A2F4D` e rosé sobre off-white, monograma "PS" e hero com retrato em arco.

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Perfil no Google ("Nutricionista Menopausa e climatério - Patrícia de Souza"): nome do perfil e coordenadas.
- Diretório local (localtreino.com), a partir do perfil do Google: endereço, CEP e telefone.
- Doctoralia (perfil "Patrícia de Souza Pereira"): CRN, formação, bio, áreas tratadas, nota 5,0 (29 avaliações) e os depoimentos.
- Foto profissional: foto de perfil publicada no Doctoralia.
- Instagram [@nutripatisouza](https://www.instagram.com/nutripatisouza/) e [Facebook](https://www.facebook.com/nutricoachpatriciadesouza/): links dos perfis.

## Pendências antes da publicação definitiva

- **Fotos e avaliações do Google Maps e do Instagram**: não foram baixadas (a extensão do navegador não estava conectada na sessão). Quando vierem:
  - avaliações do Google → `testimonials` em `src/data/site.ts` com `source: "Google"` e `profile: site.googleProfile`; atualize `site.rating` com a nota e o total do Google;
  - fotos do consultório → `site.gallery` (a galeria da seção "Locais" aparece sozinha quando houver imagens).
- Confirmar com a profissional: e-mail de contato (campo `email`, hoje vazio), dias e horários, se ainda atende na Clínica Multi Saúde Batista e se oferece consulta online.
- Confirmar o domínio próprio (o diretório cita `nutripatriciadesouza.com.br`) e ajustar `site.seo.url`, `astro.config.mjs` e `public/robots.txt`.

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
