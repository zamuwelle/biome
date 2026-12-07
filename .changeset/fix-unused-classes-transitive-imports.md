---
"@biomejs/biome": patch
---

Fixed [#12884](https://github.com/biomejs/biome/issues/12884): the [`noUnusedClasses`](https://biomejs.dev/linter/rules/no-unused-classes/) rule now recognizes classes used by a file that imports the stylesheet transitively through another JavaScript module.
