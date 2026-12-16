# dizdat-mobile

Código de la app Android de DizDat (Expo SDK 58 + React Native 0.88 + TypeScript).

## Direcciones
- Plan de construcción: https://claude.ai/artifact/ApobbLrA1s2dnzjXJPcK8W
- Propuesta fase 1: https://claude.ai/artifact/3RcCyx958wRtXYa5LLEC1p
- Mockup de pantallas: https://claude.ai/artifact/9h3wWEmaDV2xfsh9stAZqj
- Concepto original: [docs/DIZDAT_PROJECT_SUMMARY.md](docs/DIZDAT_PROJECT_SUMMARY.md)
- Copias en el repositorio: [docs/propuesta-fase-1.md](docs/propuesta-fase-1.md),
  [docs/plan-construccion-fase-1.md](docs/plan-construccion-fase-1.md)
  (la versión viva está en los enlaces de Claude)

## Decisiones tomadas
- Registro anónimo: alias generado + código de recuperación (sin email ni teléfono).
- Duración por defecto de una votación: 24 h.
- Cuenta de Google Play: personal (prueba cerrada de 12 testers durante 14 días).
- Objetivo Android 16 (API 36); selector de fotos del sistema, sin permisos de galería.
- Fotos: se guardan mientras exista la cuenta del creador (no se borran a los 7 días).
- El código vive en GitHub (repositorio privado) y en `C:\dev\dizdat-mobile`, fuera de OneDrive.

## Estado
Hito 2: servidor AWS Amplify Gen 2 (carpeta `amplify/`) con cuenta anónima, 8 tablas
y reglas de acceso. La app crea la cuenta con un código de recuperación y la
recupera con él. Sin servidor conectado, la app funciona en modo demo.
Para conectarlo: [docs/conectar-aws.md](docs/conectar-aws.md). Para probarlo en el móvil: [docs/probar-en-movil.md](docs/probar-en-movil.md).

Hito 1 (base del proyecto): pantallas del mockup con datos de ejemplo.
Bienvenida con edad neutral y alias, Inicio con voto YES/NO, resultado provisional,
Crear publicación con asistente de pregunta, Actividad y Perfil. Español e inglés
según el idioma del teléfono.

## Probar en tu móvil
Necesitas Node.js 22.13 o superior (https://nodejs.org), Git (https://git-scm.com)
y la app Expo Go en el móvil.

1. En PowerShell, la primera vez:
   ```
   mkdir C:\dev
   cd C:\dev
   git clone https://github.com/luisortuno/dizdat-mobile.git
   cd dizdat-mobile
   npm install
   ```
2. Para arrancar: `npx expo start` y escanea el QR con Expo Go
   (el móvil y el PC en la misma wifi).
3. Para traer cambios nuevos: `git pull` y, si cambió `package.json`, `npm install`.

Si Expo Go dice que no es compatible con SDK 58, se crea una development build con EAS.

## Estructura
- `src/app/` pantallas (Expo Router): `welcome`, `(tabs)/index` (Inicio), `(tabs)/activity`,
  `(tabs)/profile`, `create` (modal), `result/[id]`.
- `src/components/` piezas de interfaz; `src/theme/` colores y tipografías del mockup.
- `src/i18n/` textos en español e inglés. YES y NO no se traducen.
- `src/lib/` reglas puras: edad, alias, asistente de pregunta, resultado del voto.
- `src/data/mock.ts` datos de ejemplo de publicaciones (se sustituyen en el hito 3).
- `amplify/` servidor: `auth/` (cuenta anónima), `data/resource.ts` (tablas y permisos).
- `docs/` documentación del producto.
