import { Effect } from "effect"
declare const write: Effect.Effect<void, Error>
const background = Effect.forkDetach(write.pipe(Effect.onInterrupt(() => Effect.log("stopped waiting"))))
