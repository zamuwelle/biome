/* should not generate diagnostics */

import { act } from "./act";
import * as React from "./act";

export async function awaitImportedOverload(): Promise<void> {
    await act(async () => {});
}

export async function awaitNamespaceImportOverload(): Promise<void> {
    await React.act(async () => {});
}
