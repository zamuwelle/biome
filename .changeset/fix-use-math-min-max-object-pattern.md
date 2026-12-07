---
"@biomejs/biome": patch
---

Fixed [#12948](https://github.com/biomejs/biome/issues/12948): the [`useMathMinMax`](https://biomejs.dev/linter/rules/use-math-min-max/) rule now checks the property type when an operand is destructured from an object or accessed through a member expression. `Date` properties are no longer reported, and destructured `number` parameters are reported consistently with other numeric operands.
