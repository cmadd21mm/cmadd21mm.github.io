# Open tools

[Explore ten open-source tools](https://cmadd21mm.github.io/) for code, documents, AI and macOS.

The six interactive pages include the bundled tools from their linked repositories. You can also download each standalone HTML release to run locally. No third-party analytics are embedded.

Run `python3 -m http.server 8080 --bind 127.0.0.1` from this folder to preview the static site. For changes to a tool, see its individual source repository.

[MIT license](LICENSE)

## Refresh the browser tools

Clone the six browser repositories next to this checkout using their GitHub names. Run `npm ci && npm test && npm run build` in each. Run `node sync.mjs` here to copy the standalone builds with site navigation and the existing page metadata. A second run with unchanged builds should produce no diff.
