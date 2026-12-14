// Public API of the profile feature, safe for the browser. Server-only parts are in ./server.ts.
export { handleProblem, suggestHandle, handleAlternatives, type HandleProblem } from "./handle";
export { buildVCard } from "./vcard";
