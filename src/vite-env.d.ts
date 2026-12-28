/// <reference types="vite/client" />

// highlight.js ships a single bundled type file; its deep import paths have no
// per-file types, so we declare the two shapes we use (core + language modules).
declare module 'highlight.js/lib/core' {
  import type { HLJSApi } from 'highlight.js'
  const hljs: HLJSApi
  export default hljs
}

declare module 'highlight.js/lib/languages/*' {
  import type { LanguageFn } from 'highlight.js'
  const lang: LanguageFn
  export default lang
}
