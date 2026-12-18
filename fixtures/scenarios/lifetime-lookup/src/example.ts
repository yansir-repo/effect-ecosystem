import { Effect } from "effect"
declare const submit: (key: string) => Effect.Effect<string, Error>
declare const lookup: (key: string) => Effect.Effect<string, Error>
const reconcile = (key: string) => submit(key).pipe(
  Effect.timeout("1 second"),
  Effect.catch(() => lookup(key).pipe(Effect.retry({ times: 2 })))
)
