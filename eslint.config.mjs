import coreWebVitals from 'eslint-config-next/core-web-vitals'
import typescript from 'eslint-config-next/typescript'

// eslint-config-next 16 ya publica configuraciones planas: pasarlas por FlatCompat
// las trata como configuraciones antiguas y revienta al serializarlas.
const eslintConfig = [
  ...coreWebVitals,
  ...typescript,
  {
    ignores: ['.next/**', 'node_modules/**', 'scripts/**', 'next-env.d.ts'],
  },
]

export default eslintConfig
