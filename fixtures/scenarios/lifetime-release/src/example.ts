import { Effect } from "effect"
declare const open: Effect.Effect<string, Error>
declare const close: (id: string) => Effect.Effect<void>
const scoped = Effect.scoped(Effect.acquireRelease(open, close).pipe(Effect.asVoid))
