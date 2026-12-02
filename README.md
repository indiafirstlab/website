# India First Labs website

The site for [India First Labs](https://github.com/indiafirstlab): tools and software made for India.
Built with Vite, React and TypeScript; deployed on Vercel.

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

## Adding a tool

All tools live in `src/data/tools.ts`. Add an entry to the `tools` array and the site does the rest:

- a row on the home page's Tools list,
- a page at `/tools/<slug>` with install command, links, features and code samples.

Not every tool is open source. Set `openSource: true` only when the code is public: it adds an "Open source" tag and a link to the README. For a closed tool, use `openSource: false`, `license: 'Proprietary'`, and leave GitHub out of `links`.

## Design notes

- Colours come from the logo: Neel `#0B1F4B`, Kesari `#FF9933` (`#B85A00` for saffron text on white), Hara `#138808`.
- Fonts: Baloo 2 for headings and Devanagari, Hind for body text, JetBrains Mono for code.
- Each section heading has a small Hindi word above it (`.hindi-mark`, with `lang="hi"`).
- The tricolour wave at the bottom of the home page hero is the one bold element; keep the rest quiet.

## Deploying

`vercel.json` sends every path without a file extension to `index.html`, so `/tools/...` links work on reload.
Import the repo in Vercel (framework preset: Vite) or run `vercel --prod`.
