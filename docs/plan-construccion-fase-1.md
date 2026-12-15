# DizDat: plan de construcción fase 1

Dec 14, 2026 · @luis ortuno

## Resumen

La fase 1 se construye en 7 hitos, de la base del proyecto a la prueba cerrada en Google Play. Decisiones de Luis del 14 de diciembre de 2026: el código se queda en la carpeta de OneDrive, sin GitHub, y las fotos se guardan mientras exista la cuenta del creador. El hito 1 está hecho.

## Dónde vive el código

La recomendación es guardar el código en `C:\dev\dizdat-mobile`, fuera de OneDrive, con un repositorio privado en GitHub como copia y historial. La carpeta de OneDrive se queda solo con documentos y el README de direcciones.

El problema con OneDrive: `node_modules` tiene decenas de miles de archivos pequeños. OneDrive intenta subirlos todos, bloquea archivos mientras npm los escribe y, con «Archivos a petición», deja algunos solo en la nube. El resultado son instalaciones lentas, errores al compilar y espacio gastado en la nube. OneDrive personal no permite excluir una carpeta concreta por nombre.

| Opción | Ventaja | Inconveniente |
| --- | --- | --- |
| Código en `C:\dev` + GitHub privado (recomendada) | Sin problemas de sincronización, historial de cambios, copia en la nube gratis | Hay que crear una cuenta de GitHub si no la tienes |
| Código en `C:\dev`, copia a mano en OneDrive sin `node_modules` | No necesita GitHub | Sin historial; fácil olvidar la copia |
| Dejarlo en OneDrive y pausar la sincronización al trabajar | Nada que mover | Frágil: un olvido y vuelven los errores |

Con GitHub, Claude puede trabajar en el código desde la nube y abrir cambios para que los revises, aunque tu ordenador esté apagado.

**Elegido: seguir en OneDrive.** Para instalar, se pausa la sincronización 24 horas. Ojo: un enlace de directorio (`mklink /J`) no sirve, porque OneDrive sí sincroniza su contenido. Microsoft empieza a excluir `node_modules` por defecto el 14/12/2026, pero solo en cuentas de trabajo o escuela ([aviso MC1558030](https://mc.merill.net/message/MC1558030)).

## Stack y versiones

Se parte de Expo SDK 58 (React Native 0.88, publicado el 15 de octubre de 2026), la versión estable actual ([changelog](https://expo.dev/changelog/sdk-58)). En el hito 1 se comprueba que compila con `targetSdkVersion 36`; si no viene por defecto, se fija con `expo-build-properties`.

| Pieza | Elección |
| --- | --- |
| App | Expo SDK 58, React Native, TypeScript, Expo Router |
| Estado y datos | TanStack Query sobre el cliente de Amplify |
| Backend | AWS Amplify Gen 2: Cognito (usuario aleatorio sin email), AppSync + DynamoDB, S3 para fotos, Lambda programada para cerrar votaciones |
| Moderación | Rekognition para imágenes, lista de palabras para texto |
| Antiabuso | Play Integrity API, máx. 3 cuentas por instalación |
| Fotos | `expo-image-picker` (selector del sistema, sin permisos de galería) y quitar EXIF antes de subir |
| Idiomas | `expo-localization`, español e inglés |
| Compilación | EAS Build (en la nube de Expo, no hace falta Android Studio) |
| Requisitos | Node.js 22.13 o superior, cuenta gratuita de Expo, cuenta de AWS |

Amplify necesita módulos nativos, así que la app se prueba con una «development build» propia en lugar de Expo Go.

## Hitos de construcción

Cada hito termina con algo que puedes abrir en el móvil o revisar. Las semanas son orientativas y suman unas 10, más 3 de prueba cerrada.

1. **Base del proyecto (semana 1).** Proyecto Expo con TypeScript, navegación de 5 pestañas, tema visual del mockup (colores, Space Grotesk e Inter), textos en español e inglés y pantallas con datos de ejemplo. Sin backend todavía.
2. **Backend y cuenta anónima (semanas 2-3).** Amplify Gen 2 con las 8 entidades, cuenta anónima en `expo-secure-store`, pantalla de edad, alias y avatar generados, código de recuperación.
3. **Publicar y votar (semanas 3-5).** Crear publicación con foto, asistente de pregunta, categorías y modo incógnito. Feed sin seguidores, voto YES/NO y tendencia provisional.
4. **Cierre y juego (semanas 5-6).** Lambda que cierra votaciones, puntos, racha, alertas, Split Decision, Activity y Daily 5.
5. **Seguridad y moderación (semanas 6-8).** Comentarios, reportar, bloquear, Rekognition, filtro de texto, Play Integrity, límites, borrado de cuenta y panel de administración mínimo.
6. **Páginas web y ficha (semanas 8-10).** `dizdat.app/borrar`, privacidad, normas de seguridad infantil, enlace compartido `dizdat.app/p/…`, icono, capturas y textos de la ficha.
7. **Prueba cerrada (semanas 10-13).** Build con EAS, subida a Play Console y 12 o más testers durante 14 días seguidos.

## Cómo probarás la app

No necesitas Android Studio ni emulador. Necesitas un móvil Android y Node.js 22.13 o superior en tu ordenador.

- **Hito 1:** `npx expo start` en tu ordenador y la app se abre en tu móvil escaneando un QR. Si Expo Go aún no soporta SDK 58, se usa una development build.
- **Desde el hito 2:** una development build creada con EAS Build en la nube, que instalas en el móvil una vez. Después los cambios llegan al momento.
- **Hito 7:** build de producción firmada por EAS y subida a la prueba cerrada de Play Console.

Cuentas que harán falta, en orden: GitHub (hito 1, si eliges esa opción), Expo (hito 1), AWS (hito 2) y Google Play Console (hito 7, 25 USD una vez).

## Fuentes

- [Expo SDK 58 changelog](https://expo.dev/changelog/sdk-58)
- [DizDat: propuesta para la fase 1](https://claude.ai/artifact/3RcCyx958wRtXYa5LLEC1p)
- [Mockup de pantallas](https://claude.ai/artifact/9h3wWEmaDV2xfsh9stAZqj)
