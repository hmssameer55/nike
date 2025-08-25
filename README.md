## Nike Landing – Next.js + Tailwind

A modern, responsive Nike-themed landing page built with Next.js (App Router) and Tailwind CSS.

### Tech stack

- **Next.js**: 15 (App Router)
- **React**: 19
- **TypeScript**
- **Tailwind CSS**: 4 (with `@tailwindcss/postcss`)

### Features

- **Responsive layout** with reusable section components
- **Product highlights** and **customer reviews**
- **Optimized assets** under `public/assets`
- **Clean component structure** and utility-first styling

## Getting started

### 1) Install dependencies

```bash
npm install
```

### 2) Run the dev server

```bash
npm run dev
```

Then open `http://localhost:3000`.

### 3) Build and start (production)

```bash
npm run build
npm start
```

### 4) Lint

```bash
npm run lint
```

## Project structure

```text
nike/
  app/
    favicon.ico
    globals.css
    layout.tsx
    page.tsx
  components/
    Button.tsx
    Footer.tsx
    Header.tsx
    PopularProductCard.tsx
    ReviewCard.tsx
    sections/
      CustomerReviews.tsx
      Hero.tsx
      Hero2.tsx
      index.ts
      PopularProducts.tsx
      Services.tsx
      SpecialOffers.tsx
      Subscribe.tsx
      SuperQuality.tsx
    ServiceCard.tsx
    ShoeCard.tsx
  constants/
    index.ts
  public/
    assets/
      icons/ ...
      images/ ...
  next.config.ts
  tsconfig.json
  package.json
  README.md
```

## Key files

- `app/page.tsx`: Home page assembling all sections
- `app/layout.tsx`: Root layout and global wrappers
- `app/globals.css`: Global styles and Tailwind layers
- `components/sections/*`: Page sections (Hero, Products, Reviews, etc.)
- `public/assets/*`: Images and SVG icons

## Styling

Tailwind CSS v4 is used for styling. Utility classes are applied directly in components. PostCSS is configured via `postcss.config.mjs` and Next.js automatically processes styles in the App Router.

## Development notes

- Components are written in TypeScript with React 19 and Next.js 15.
- The homepage composes sections like `Hero`, `PopularProducts`, `SuperQuality`, `Services`, `SpecialOffers`, `CustomerReviews`, and `Subscribe`.
- Update content or copy inside `constants/index.ts` and section components as needed.

## Deployment

The app is production-ready with `npm run build`. You can deploy to any Node.js host or to Vercel.

## License

This project is for educational/demo purposes. Adapt the license to your needs before publishing.
