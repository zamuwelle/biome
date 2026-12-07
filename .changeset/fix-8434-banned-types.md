---
"@biomejs/biome": patch
---

Fixed [#8434](https://github.com/biomejs/biome/issues/8434): the [`noBannedTypes`](https://biomejs.dev/linter/rules/no-banned-types/) rule no longer reports `{}` when it narrows away `null` or `undefined` in a type constraint or an intersection, such as `T extends {} | null`. A non-constrained `{} | null` is still reported, and unions that also include both `null` and `undefined`, such as `{} | null | undefined`, remain reported.
