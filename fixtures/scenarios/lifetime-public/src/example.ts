import * as Atom from "effect/reactivity/Atom"
const currency = Atom.family((code: string) => Atom.make(code === "USD" ? "Dollar" : code))
