# Embedded cards editor

The Next.js editor uses CodeMirror for Markdown. This example explores responsive sizing for embedded content.

[Interactive example](https://danlikendy.github.io/embedded-cards-platform-project/) · [Code reference](app/package.json)

## Local development

```sh
cd app
npm install
npm run dev
```

Use the URL printed by Next.js. Run npm run lint and npm run build in app before release. Use plain sample Markdown during local testing.

## Example

The available width includes the gaps between cards. Add one gap to the available width and divide by the minimum card width plus one gap. Round down to get the count. The example runs entirely in the browser and uses synthetic inputs.
