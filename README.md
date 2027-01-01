# Embedded cards editor

The Next.js editor uses CodeMirror for Markdown.

[When does a link preview expire?](https://danlikendy.github.io/embedded-cards-platform-project/) · [Implementation](app/lib/metadata/cache.ts)

## Local development

```sh
cd app
npm install
npm run dev
```

Use the URL printed by Next.js. Run npm run lint and npm run build in app before release. Use plain sample Markdown during local testing.

## Replay a cache trace

The Markdown editor keeps up to 512 metadata records in memory. Reading a preview moves it to the back of the eviction queue, but its original deadline stays fixed.

Open the [interactive example](https://danlikendy.github.io/embedded-cards-platform-project/) with its default inputs. At hour 23 the read protects paper from eviction. Inserting demo into the full cache displaces notes. One hour later paper expires anyway. Replace the read with a write to start another 24 hours.

The size includes expired keys until a lookup or eviction removes them. This trace runs the cache with a simulated clock in one tab. Separate server processes have separate maps.
