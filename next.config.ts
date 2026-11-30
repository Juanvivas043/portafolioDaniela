import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // El repo esta anidado dentro de otro arbol con su propio lockfile; sin esto
  // Turbopack sube demasiado al inferir la raiz del proyecto.
  turbopack: { root: import.meta.dirname },

  // Prioriza salida estatica: todas las rutas de `app/` se prerenderizan en build.
  images: {
    // Solo formatos modernos. Next negocia via `Accept` y sirve AVIF/WebP.
    formats: ['image/avif', 'image/webp'],
    // Anchos alineados con los breakpoints reales del sitio (evita generar variantes muertas).
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Las URLs de imagen llevan una huella del contenido (`?v=...`) para que
    // al cambiar un archivo el navegador vuelva a pedirlo. Next 16 exige
    // declarar que rutas locales pueden llevar query string.
    localPatterns: [{ pathname: "/images/**" }],

    // Next 16 solo sirve las calidades declaradas aqui. 75 es su defecto y
    // basta para texturas y portadas; 90 se reserva a la fotografia real,
    // donde el reencodeo agresivo se ve en la piel y en los tejidos.
    qualities: [75, 90],

    // Los assets locales ya vienen optimizados por `npm run media`.
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },

  experimental: {
    // Tree-shaking dirigido de librerias con muchos named exports.
    optimizePackageImports: ['lucide-react', 'motion'],
  },

  // Cache de un ano para el media de /public.
  //
  // `immutable` solo es honesto porque las URLs llevan la huella del contenido
  // (ver `image()` en src/lib/images.ts): al cambiar un archivo cambia su URL.
  // Sin esa huella esta cabecera era un fallo: los nombres son fijos y el
  // contenido no, asi que el navegador se quedaba un ano con la version vieja.
  async headers() {
    return [
      {
        source: '/:path*.(webp|avif|webm|mp4|woff2)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },

  async redirects() {
    return [
      { source: '/servicios/asesorias-de-imagen', destination: '/works/asesorias-de-imagen', permanent: true },
      { source: '/servicios/creacion-de-contenido', destination: '/works/creacion-de-contenido', permanent: true },
      { source: '/servicios/styling-videoclips', destination: '/works/styling-videoclips', permanent: true },
      { source: '/servicios/styling-para-marcas', destination: '/works/styling-para-marcas', permanent: true },
      { source: '/servicios/styling-desfiles-de-moda', destination: '/works/styling-desfiles-de-moda', permanent: true },
      {
        source: '/media-kit',
        destination: 'https://dajidress.my.canva.site/media-kit-dajidress',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
