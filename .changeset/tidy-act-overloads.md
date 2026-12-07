---
"@biomejs/biome": patch
---

Fixed [#13354](https://github.com/biomejs/biome/issues/13354): [`useAwaitThenable`](https://biomejs.dev/linter/rules/use-await-thenable/) no longer reports `await` on calls that select a Promise-returning function overload declared inside a namespace, such as React's `act`:

```ts
import { act } from "react";

async function run() {
    // The Promise-returning `act` overload is selected for the async callback.
    await act(async () => {});
}
```
