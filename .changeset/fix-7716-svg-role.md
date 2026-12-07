---
"@biomejs/biome": patch
---

Fixed [#7716](https://github.com/biomejs/biome/issues/7716): the [`noInteractiveElementToNoninteractiveRole`](https://biomejs.dev/linter/rules/no-interactive-element-to-noninteractive-role/) rule no longer reports non-interactive elements, such as most SVG descendants, that are assigned a non-interactive role.
