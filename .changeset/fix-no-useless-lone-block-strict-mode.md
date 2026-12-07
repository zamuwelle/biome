---
"@biomejs/biome": patch
---

Fixed [#11935](https://github.com/biomejs/biome/issues/11935): [`noUselessLoneBlockStatements`](https://biomejs.dev/linter/rules/no-useless-lone-block-statements/) no longer reports or unwraps blocks containing function declarations in strict scripts and class bodies, where those functions are block-scoped.
