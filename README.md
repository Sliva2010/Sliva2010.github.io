# sliva2010.github.io

Сайт-портфолио Вячеслава Маркешкина — [sliva2010.github.io](https://sliva2010.github.io).

Astro 7, статическая сборка, деплой на GitHub Pages через Actions. Шрифты Unbounded, Onest и JetBrains Mono подключены локально (Fontsource). Изображения оптимизируются при сборке (`astro:assets`, WebP).

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # dist/
```

Контент кейсов — `src/data/cases.ts`, контакты — `src/data/site.ts`.
