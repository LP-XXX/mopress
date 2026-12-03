# MoPress Book search reproduction

External integration verification, awaiting upstream merge.

Use an x64 Visual Studio developer shell with MoonBit, Bun, Just, and GNU msgfmt on PATH. Start in an empty directory.

```sh
git -c http.sslBackend=openssl clone --branch round8/book-search https://github.com/LP-XXX/mopress.git mopress
moon -C mopress add LP-XXX/moonmo@0.1.0
bun mopress/scripts/check-book-search.ts
```

Tested on December 3, 2026, with Moon 0.1.20261126, MSVC 19.44.35219, Bun 1.3.14, Just 1.59.0, and GNU gettext-tools 1.0. The three commands completed in 3.80, 4.52, and 35.88 seconds. The registry cache already contained the released dependency; the second command confirmed the existing 0.1.0 declaration.

| Page | Button tooltip | Accessible name | Dialog title |
| --- | --- | --- | --- |
| Chinese baseline | Search | Search | 站内搜索 |
| Chinese migration | 站内搜索 | 站内搜索 | 站内搜索 |
| English baseline | Search | Search | Search |
| English migration | Search | Search | Search |

The English introduction was byte-identical. The Chinese introduction was byte-identical after replacing the two targeted button attribute values, including all body content and navigation links.

Upstream commit: 556917f18a9de972cf54ab92c7cacd63a0c91d19. Migration commit: 493f749b692092137e5a96e0edbb28b0096924d8. The migration has 49 insertions and 10 deletions after excluding the tracked generated file.
