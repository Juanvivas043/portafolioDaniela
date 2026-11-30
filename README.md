# Portafolio Daniela

Necesito crear un portafolio web para una creadora de contenido, creadora de
contenido no es influencer sino que trabaja como creadora de contenido para una
empresa de marketing, este portafolio debe mostrar su trabajo, a ella, lo que
hace, su trayectoria, donde trabajo, sus redes sociales, sus datos de contacto,
y algunas cosas mas que ya se hablaran.

# Stack

- Next.js (16)
- TypeScript
- Tailwind CSS

# Tipografia y colores

Para las tipografias juega con estas dos, la kamila script puede ser para
titulos y dar mas importancia y la otra para textos y que sea mas legible y
"elegante".

- Kamila Script
- Camila Delicate Serif

Para los colores usaremos esta paleta

- #000000ff
- #ffffffff
- #540863
- #92487A
- #E49BA6
- #FFD3D5

# Estructura

No tengo muy claro como hacer la estructura no tengo mucha info, para el sitio
web basicos son:

- Inicio
- Sobre mi
- Servicios
- Portfolio
- Contacto

Realmente nose si este sea el mejor orden o la mejor division, puedes jugar con
eso

# Requisitos

- Formulario reusable, y seccion de contacto que sea rehusable que use este
  formulario, de forma que el formulario se puede implementar el formulario solo
  o la seccion si lo quieres asi
- Diseño responsive, verifica que sea esteticamente agradable en movil, tablet y
  escritorio.
- Header, footer y el header mobile que sea un menu de hamburguesa que despliege
  un sidebar lateral con overlay y que entre con animacion de entrada y salga
  con una de salida.
- El sitio web debe estar priorizando el static side rendering para la carga de
  la pagina.
- Las imagenes o videos a usar deben estar en formato webm o webp, si no estas
  las transformas tu, y siempre verifica que se optimicen adicional las imagenes
  y videos, busca reducir el peso y la mejor calidad posible
- Implementa estrategias para la carga de imagenes con next que ya trae algunas
  comodidades para esto
- El sitio me gustaria que tambien se enfocara en las animaciones parallax y que
  se sienta que con el scroll la pagina va armandose o apareciendo y
  desaparecinedo el contenido de forma fluida
- para el formulario usaremos nodemailer, puedes desarcarglo y se usara la
  contrase;a de aplicaciones de google, coloca uno de prueba que no funcionara.
- recuerda que la web esta orientada a una creadora de contenido del area de
  marketing, debe ser un dise;o creativo y que no sea traidicional y que se vea
  generico y generado por IA, manteniendo los requisitos que te plasmo o el
  contrato plasmado
- Busca tambien el bajo acoplamiento y la alta cohesion al crear el sitio web
- para los iconos si hace falta puedes usar lucide react
- usa los recursos de next js 16 para mejorar el rendimiento de la aplicacion

---

# Puesta en marcha

```bash
npm install
cp .env.example .env.local   # ya existe; ajusta las credenciales cuando las tengas
npm run dev                  # http://localhost:3000
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo (Turbopack). |
| `npm run build` | Compilación de producción. |
| `npm start` | Sirve la compilación de producción. |
| `npm run typecheck` | TypeScript en modo estricto, sin emitir. |
| `npm run lint` | ESLint. |
| `npm run media` | Regenera y optimiza todo el material gráfico. Ver [scripts/README.md](scripts/README.md). |

# Qué hay que sustituir antes de publicar

Todo el contenido es **provisional** y está aislado en `src/content/`. Ningún
componente tiene texto de negocio incrustado, así que cambiar el contenido no
toca ni una línea de maquetación. Busca `TODO(daniela)` para encontrarlos todos.

| Archivo | Qué contiene |
| --- | --- |
| `src/content/site.ts` | Nombre, rol, claim, correo, teléfono, ubicación, disponibilidad. |
| `src/content/about.ts` | Biografía, cifras, proceso de trabajo, firma. |
| `src/content/services.ts` | Los 5 servicios con sus entregables. |
| `src/content/projects.ts` | Los 6 proyectos del portafolio. |
| `src/content/testimonials.ts` | Los testimonios de `/works` (hoy, texto de relleno). |
| `src/content/experience.ts` | La trayectoria profesional. |
| `src/content/socials.ts` | Redes sociales y enlaces. |
| `src/content/categories.ts` | Las 5 disciplinas del portafolio y a dónde enlazan. |
| `src/content/navigation.ts` | Orden de las secciones. Reordenar aquí reordena el sitio entero. |

# Estructura de rutas

| Ruta | Qué es |
| --- | --- |
| `/` | La home larga: inicio, sobre mí, servicios, trayectoria y contacto. |
| `/works` | Catálogo de las cinco categorías de trabajos. |
| `/works/[slug]` | Galerías de trabajos; Asesorías de Imagen incluye los testimonios. |
| `/servicios/your-signature-formula` | Programa insignia de styling. |
| `/servicios` | Redirige al programa insignia. |
| `/contacto` | Página de contacto. Reutiliza la misma sección `<Contact />` de la home. |
| `/en-construccion` | Marcador temporal. |
| `/proyectos/[slug]` | Ficha de cada proyecto. Hoy no hay enlaces hacia ellas: las listará cada página de disciplina cuando exista. |

# Color

El sitio es claro. Cada sección declara un **tono** (`light`, `paper`, `blush`,
`plum`) y `globals.css` redefine ahí seis roles: `surface`, `fg`, `fg-muted`,
`fg-faint`, `accent`, `decor` y `rule`.

Los componentes usan **solo los roles** (`text-fg-muted`, `border-rule`…), nunca
un color crudo. Cambiar la temperatura del sitio entero es reescribir los bloques
`[data-tone]` de `globals.css`, no doscientas clases.

Regla de contraste: sobre fondo claro, `rose` **nunca** es color de texto (2,1:1).
Es decoración: filetes, puntos y halos.

## Tipografías

Kamila Script y Camila Delicate Serif son comerciales y no están en Google
Fonts. Mientras tanto el sitio usa dos equivalentes libres con el mismo
carácter: **Ephesis** (script) y **Cormorant Garamond** (serif).

Para poner las reales basta con editar **un solo archivo**,
[`src/lib/fonts.ts`](src/lib/fonts.ts): copia los `.woff2` a `public/fonts/` y
cambia `next/font/google` por `next/font/local`. Las instrucciones exactas están
en el comentario de cabecera de ese archivo. Ningún otro archivo cambia: todo el
sitio consume las utilidades `font-serif` y `font-script`.

## Imágenes

No había material real, así que las 22 imágenes de `public/images/` son
marcadores de posición generados (1,0 MB en total). Deja los originales en
`assets/raw/` y ejecuta `npm run media`: se convierten a WebP, se optimizan y se
regeneran las miniaturas borrosas de la carga progresiva.

## Formulario de contacto

Usa **nodemailer** con una contraseña de aplicación de Google. Los valores de
`.env.local` son de prueba y **no funcionan**, tal y como se pidió: el formulario
valida, responde y falla de forma limpia con un mensaje útil.

Para activarlo de verdad:

1. Activa la verificación en dos pasos en la cuenta de Google de Daniela.
2. Crea una contraseña de aplicación en https://myaccount.google.com/apppasswords
3. Pega los 16 caracteres en `SMTP_PASSWORD` y ajusta `SMTP_USER` y `CONTACT_TO`.

El formulario es reutilizable por separado de su sección:

```tsx
import { ContactForm } from '@/components/forms/ContactForm'
import { Contact } from '@/components/sections/Contact'

<ContactForm />                  // solo el formulario, sin marco ni fondo
<ContactForm compact />          // versión estrecha, para un pie de página
<Contact />                      // la sección completa, que compone el anterior
```
