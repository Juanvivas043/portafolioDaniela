import { Cormorant_Garamond, Ephesis } from 'next/font/google'

/**
 * Capa tipografica del sitio.
 *
 * ---------------------------------------------------------------------------
 * COMO CAMBIAR A LAS TIPOGRAFIAS REALES (Kamila Script / Camila Delicate Serif)
 * ---------------------------------------------------------------------------
 * Las dos familias del brief son comerciales y no estan en Google Fonts, asi
 * que aqui viven dos equivalentes libres con el mismo caracter:
 *
 *   Kamila Script          -> Ephesis            (script caligrafico delicado)
 *   Camila Delicate Serif  -> Cormorant Garamond (serif de alto contraste)
 *
 * Cuando tengas los archivos reales:
 *   1. Copia los `.woff2` a `public/fonts/`.
 *   2. Sustituye los dos bloques de abajo por `next/font/local`:
 *
 *      import localFont from 'next/font/local'
 *
 *      export const fontScript = localFont({
 *        src: [{ path: '../../public/fonts/KamilaScript.woff2', weight: '400' }],
 *        variable: '--font-script-next',
 *        display: 'swap',
 *        fallback: ['cursive'],
 *      })
 *
 * Ningun otro archivo del proyecto necesita cambios: todo el sitio consume
 * `--font-script` y `--font-serif` a traves de las utilidades `font-script` y
 * `font-serif` de Tailwind.
 */

/** Serif principal: titulares y cuerpo de texto. */
export const fontSerif = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif-next',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: true,
})

/**
 * Script de acento: palabras destacadas dentro de los titulares.
 *
 * `adjustFontFallback` es lo que evita el salto de maquetacion al cargar.
 * Con `display: 'swap'` el navegador pinta primero el fallback y despues
 * cambia; si las metricas de los dos no coinciden, ese cambio reflowea la
 * pagina entera. Next genera aqui un fallback con `size-adjust` y overrides
 * de ascendente/descendente calculados desde la fuente real, de modo que el
 * texto ocupa practicamente lo mismo antes y despues.
 *
 * Importa mas de lo que parece: la script se usa en el titular del hero a
 * `text-display`, donde un error de metricas del 10% mueve cientos de pixeles.
 */
export const fontScript = Ephesis({
  subsets: ['latin', 'latin-ext'],
  weight: ['400'],
  variable: '--font-script-next',
  display: 'swap',
  fallback: ['cursive'],
  adjustFontFallback: true,
})

/** Clase unica que expone ambas variables CSS. Se aplica en `<html>`. */
export const fontVariables = `${fontSerif.variable} ${fontScript.variable}`
