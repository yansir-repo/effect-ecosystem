import { Effect as E } from "effect"
declare const submit: () => E.Effect<string, Error>
const unsafe = submit().pipe(E.timeout("1 second"), E.retry({ times: 2 }))
