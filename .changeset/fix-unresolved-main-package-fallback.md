---
"@biomejs/biome": patch
---

Fixed [#13646](https://github.com/biomejs/biome/issues/13646): packages without `exports` or a types entry now resolve their imports through `main`, so [`noUnresolvedImports`](https://biomejs.dev/linter/rules/no-unresolved-imports/) no longer reports them as unresolved.
