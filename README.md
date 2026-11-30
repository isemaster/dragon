# dragon — Bestiary No. III (Tableland Foundry)

Статический лендинг (React 19 + Vite 7 + Tailwind 4), собирается в **один** `index.html`
(`vite-plugin-singlefile`: JS, CSS, шрифты и картинки инлайнятся как data-URI).

GitHub Pages отдаёт ветку `main` как есть, поэтому production-бандл лежит в корне:
`index.html` (2.2 МБ, самодостаточный).

## Что где

| Путь | Назначение |
|---|---|
| `index.html` | **собранный** сайт — то, что видит посетитель. Руками не править. |
| `index.source.html` | шаблон Vite-точки входа (то, что раньше лежало в `index.html`) |
| `src/` | исходники: `App.tsx`, `components/`, `data/content.ts`, `assets/img/*.webp`, `assets/fonts/*.woff2` |
| `vite.config.ts` | `base: "/dragon/"` — сайт живёт в подкаталоге Pages |
| `deploy.cmd` | пересборка в один клик |

## Пересборка и публикация

```
deploy.cmd            :: npm ci → vite build → dist/index.html → index.html
git add -A && git commit -m "update" && git push
```

`deploy.cmd` сначала восстанавливает `index.html` из `index.source.html` (иначе Vite
соберёт уже собранный файл и упадёт), затем собирает и кладёт бандл обратно в корень.
Pages обновится через ~1 минуту.

## Шрифты

`src/assets/fonts/*.woff2` — latin-подмножества из установленных `@fontsource*`
пакетов (Fraunces variable, Inter variable, JetBrains Mono 400/500).
Без этих файлов `@font-face` в `src/index.css` даёт 404 и браузер падает на дефолтные
шрифты — поэтому они часть репозитория, а не генерируются на сборке.
