# Website preview and publication

GitHub Pages serves main at getgaruda.in. Keep CNAME and .nojekyll unchanged.

## Preview a PR

```sh
git fetch origin
git switch --detach origin/site/interactive-control-plane
node --test experience.test.cjs
python3 -m http.server 8000
```

Open http://localhost:8000 and check homepage, product lab, use cases, architecture, vision, research filters and charts. Check mobile layout, keyboard interactions, reduced-motion preference and contact links. The lab is synthetic and uses no API or authentication. Existing contact settings are in index.html (CALL_URL and WHATSAPP); blank values use existing contact fallbacks.

Do not remove assets or replace the live site from an old zip. Review and merge the PR only after approval; main changes may automatically publish. No DNS or hosting changes are required. Roll back with a reviewed revert PR if necessary.
