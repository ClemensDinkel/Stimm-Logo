/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

/**
 * Bilder, die über vite-imagetools mit `?as=img` importiert werden.
 * `srcset` fehlt, wenn nur eine einzige Breite angefordert wurde.
 */
declare module '*&as=img' {
  const source: { src: string; w: number; h: number; srcset?: string }
  export default source
}
