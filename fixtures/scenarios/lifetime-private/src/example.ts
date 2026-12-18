import { Atom as A } from "effect/reactivity"
declare const readCurrentUserDocument: (id: string) => string
const documents = A.family((id: string) => A.keepAlive(A.make(readCurrentUserDocument(id))))
