# DizDat: propuesta para la fase 1

Dec 14, 2026 · @luis ortuno

## Resumen

La fase 1 de DizDat funciona sin datos personales. No se pide email, teléfono, nombre ni fecha de nacimiento: cada persona entra con un alias generado y un código de recuperación. Esto simplifica la política de privacidad, el formulario de seguridad de datos de Google Play y el soporte.

A la vez, la propuesta cierra las reglas del juego que estaban abiertas y añade seis mejoras que caben en las 8 a 12 semanas del MVP. Para hacer sitio se quitan de la fase 1 los seguidores, el voto desde la web y las notificaciones complejas. Todo está alineado con los requisitos actuales de Google Play, que se detallan en su propia sección.

## Registro anónimo y datos mínimos

El registro dura menos de 10 segundos y no guarda nada que identifique a la persona.

1. **Primera apertura.** La app crea una cuenta anónima en el dispositivo. El usuario y la clave son aleatorios y se guardan en el almacenamiento seguro del teléfono (expo-secure-store). En Cognito queda solo ese usuario aleatorio, sin email.
2. **Edad.** Pantalla de edad neutral: se pide el año de nacimiento sin sugerir ninguna respuesta, y con menos de 13 años no se puede entrar. Se guarda solo `is13plus = true`, y el año se descarta al momento.
3. **Alias y avatar.** Se generan solos, por ejemplo «Lime Fox 42» con un avatar de formas y colores. El usuario puede pedir otro, pero no escribir uno libre. Así se evitan nombres reales e insultos sin moderar alias.
4. **Código de recuperación.** Tras el quinto voto, la app muestra un código de 12 caracteres para guardar. Es la única forma de recuperar la cuenta al cambiar de teléfono. Si se pierde, se empieza de cero.

**Términos antes de participar.** Antes de la primera publicación o el primer comentario, la persona acepta los términos de uso y las reglas de comunidad con un toque. Google Play lo exige a toda app con contenido de usuarios.

**Borrar la cuenta.** En Ajustes hay «Borrar mi cuenta y mis datos», que se ejecuta al momento. Además, una página web pública en `dizdat.app/borrar` explica cómo borrarla y permite pedirlo con el código de recuperación, porque Google Play exige ese enlace web aunque la cuenta sea anónima.

**Modo incógnito al publicar.** Al crear una publicación hay un interruptor «Publicar sin alias». Los demás ven «Anónimo»; el sistema sí sabe quién la publicó, para poder moderar y bloquear.

**Los votos son siempre privados.** Nadie ve quién votó qué, ni siquiera el creador. Los comentarios muestran el alias y la etiqueta YES o NO.

**Fotos sin rastro.** Las fotos se eligen con el selector de fotos de Android, sin pedir permiso de acceso a la galería. La app quita los metadatos EXIF (ubicación GPS, modelo de teléfono) antes de subir la imagen. Las reglas de comunidad piden no publicar caras de otras personas sin su permiso, y «aparece alguien sin permiso» es un motivo de reporte.

**Fotos.** Decidido: la foto se guarda mientras exista la cuenta del creador y se borra con ella. Se conservan también la pregunta, el resultado y los puntos.

**Lo que sí se guarda:** el ID aleatorio, el alias, `is13plus`, las publicaciones, los votos, los comentarios, los eventos de puntos y un identificador de instalación para frenar abusos. Borrar la cuenta elimina todo eso en el momento; los votos quedan solo como conteos sin dueño.

El anonimato no exime del todo del RGPD (un ID de dispositivo o una IP siguen siendo datos personales), pero reduce la política de privacidad a una página corta.

## Reglas del juego cerradas

La racha cuenta aciertos seguidos, no días, y los puntos solo se confirman al cierre. El voto da una tendencia provisional al momento, y el resultado final llega a Activity.

| Tema | Regla para la fase 1 |
| --- | --- |
| Qué es la racha | Número de aciertos con la mayoría final, contados en el orden en que cierran las votaciones. Se muestra «Streak 6», nunca «6 day streak». |
| Minoría | Suma 1 alerta y no rompe la racha. La racha vuelve a 0 solo al llegar a 3 alertas. |
| Comeback | 3 aciertos seguidos quitan 1 alerta. Un empate no corta la cuenta ni suma. |
| Empate 50/50 | «Split Decision»: sin punto, sin alerta, la racha queda igual. |
| Provisional vs. final | Tras votar se ve el porcentaje actual marcado como «Provisional». Puntos, racha y alertas solo cambian al cierre. Si el final difiere, Activity lo explica: «La tendencia cambió: terminó 58 % NO». |
| Duración | El creador elige 1 h, 6 h o 24 h. Por defecto, 24 h: reúne más votos. |
| Mínimo de votos | 10 durante la beta, 20 después. Con menos votos al cierre, el resultado es «Sin resultado»: no da puntos ni alertas. |
| CANCELLED | Cuando el creador borra la publicación o moderación la retira. Los votos se anulan sin efecto en el juego. |
| Voto del creador | No vota en su publicación. Ve los porcentajes en directo y los comentarios agrupados por YES y NO. |
| Cambiar el voto | No se puede. Un voto por persona y votación, definitivo. |
| Votos válidos para el juego | Solo los de cuentas con al menos 24 h de antigüedad cuentan para la mayoría. Frena cuentas creadas en masa para manipular resultados. |

## Mejoras sustanciales alcanzables en fase 1

Estas seis mejoras usan datos que el MVP ya tiene y no necesitan servicios nuevos.

1. **Daily 5.** Cada día, 5 votaciones abiertas seleccionadas para todos. Al terminarlas se ve «Hoy acertaste 4 de 5» y una tarjeta para compartir. Da un motivo para volver cada día, que es la métrica clave de la beta.
2. **Asistente de pregunta.** Al crear una publicación se ofrecen plantillas («¿Me lo compro?», «¿Debería…?», «¿Tú lo pedirías?») y un aviso si la pregunta no se responde con sí o no, por ejemplo si contiene «cuál» o «o». Evita publicaciones mal planteadas sin usar IA.
3. **Categorías.** Moda, Comida, Compras, Viajes, Diseño y Vida, elegidas al publicar. Sirven para filtrar el feed y para un dato del perfil: «Lees mejor la tendencia en Comida (78 %)».
4. **Activity con sentido.** La pestaña muestra los resultados finales de tus votos y de tus publicaciones a medida que cierran, con puntos y alertas aplicados. Convierte la espera del cierre en un momento de recompensa.
5. **Feed sin seguidores.** Orden fijo y simple: primero las votaciones que aún no llegan al mínimo de votos, luego las que cierran antes, y nunca las ya votadas ni las de cuentas bloqueadas. Toda publicación recibe votos y no hace falta una red social para empezar.
6. **Enlace compartido que solo abre la app.** `dizdat.app/p/8F21K` abre la publicación si DizDat está instalada. Si no, muestra una vista previa con la foto y la pregunta y un botón a Google Play. No hay voto web, así que no hay fraude desde la web.

Además, la app sale en español e inglés desde el primer día con expo-localization. Los botones YES y NO se mantienen como marca en ambos idiomas.

**Protección contra abusos sin datos personales:** Play Integrity API para comprobar que el voto viene de la app real en un teléfono real, un máximo de 3 cuentas por instalación, límites de publicaciones (5 al día) y de comentarios, y moderación con Rekognition para imágenes y una lista de palabras para texto.

## Lo que se recorta del MVP

Se quitan cuatro cosas del plan original para dejar sitio a las mejoras y a la privacidad.

| Recorte | Por qué | Cuándo volvería |
| --- | --- | --- |
| Seguidores (`Follow`) | Crea un grafo social que es dato personal y exige moderar perfiles. El feed funciona sin él. | Fase 2, con círculos privados de amigos |
| Voto desde la web | Abre la puerta a votos falsos sin Play Integrity. | Fase 2, si la beta muestra que el enlace atrae a mucha gente sin la app |
| Notificaciones push variadas | Solo una en fase 1: «Tus resultados están listos», opcional. | Fase 2 |
| Perfil editable (nombre, bio, foto propia) | Cada campo libre es un dato personal y algo más que moderar. | No es necesario |

Se mantienen del plan original los comentarios opcionales, reportar y bloquear, el panel de administración mínimo y el borrado de cuenta. El panel de administración de fase 1 tiene tres cosas: la cola de reportes, ocultar o borrar contenido, y bloquear una instalación.

## Modelo de datos simplificado

De 12 entidades se pasa a 8. Se quitan `UserProfile` y `GameProfile` (sus campos van en `User`), `Follow` (recortado) y `Notification` (Activity se calcula a partir de `ScoreEvent` y `Poll`).

Además, `Post` se fusiona con `Poll` y se añade `Installation` para frenar abusos sin pedir datos personales.

| Entidad | Campos principales |
| --- | --- |
| `User` | id aleatorio, alias, avatarSeed, is13plus, createdAt, trendScore, currentStreak, bestStreak, alerts, comebackCount, totalVotes, majorityPicks |
| `Installation` | installId, userIds (máx. 3), estado de Play Integrity, bloqueada sí/no |
| `Poll` | id, creatorId, anonymous, pregunta, categoría, photoKey, duración, opensAt, closesAt, estado (OPEN, CLOSED, CANCELLED, NO\_RESULT), yesCount, noCount, resultado final |
| `Vote` | clave pollId + userId, choice, createdAt, countsForMajority |
| `Comment` | id, pollId, userId, choice, texto, estado de moderación |
| `Report` | id, tipo de objetivo, objetivo, motivo, estado |
| `Block` | userId, blockedUserId |
| `ScoreEvent` | id, userId, pollId, tipo (MATCH, MINORITY, SPLIT, COMEBACK, STREAK\_RESET, NO\_RESULT), cambio de puntos y alertas, createdAt |

Una Lambda programada cierra las votaciones vencidas, calcula el resultado final y escribe los `ScoreEvent` de cada votante en orden de cierre. Los totales de `User` se actualizan desde esos eventos, así se pueden recalcular si hay un error.

## Requisitos de Google Play

DizDat cumple los requisitos vigentes de Google Play con esta propuesta. Lo que más condiciona el calendario es la prueba cerrada obligatoria: 12 testers durante 14 días seguidos antes de poder publicar.

| Requisito | Qué pide Google Play | Cómo lo cumple DizDat |
| --- | --- | --- |
| Nivel de API | Desde el 31 de agosto de 2026, las apps nuevas deben apuntar a Android 16 (API 36). [Fuente](https://developer.android.com/google/play/requirements/target-sdk?hl=en) | Compilar con `targetSdkVersion 36`. Hay que confirmar que Expo SDK 58 ya lo trae por defecto. |
| Prueba cerrada | Las cuentas personales de desarrollador creadas después del 13/11/2023 necesitan 12 testers durante 14 días seguidos antes de pedir acceso a producción. [Fuente](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) | Reservar 3 semanas en el plan y reunir de 15 a 20 testers. Con una cuenta de organización (requiere número D-U-N-S) no hace falta. |
| Verificación del desarrollador | Google exige verificar la identidad del desarrollador: nombre legal, contacto y, a veces, documento. Se aplica desde el 30/09/2026 en Brasil, Indonesia, Singapur y Tailandia, y a nivel global en 2027. [Fuente](https://thehackernews.com/2026/06/google-sets-sept-30-deadline-for.html?m=0) | Verificar la cuenta al crearla. Para que tus datos no aparezcan en la ficha, usa un email de contacto exclusivo de DizDat. Los APK internos instalados fuera de Play también necesitan desarrollador verificado. |
| Borrado de cuenta | Toda app que permite crear cuentas debe ofrecer borrado dentro de la app y un enlace web, declarado en Seguridad de los datos. [Fuente](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en) | Botón en Ajustes y la página `dizdat.app/borrar`. La cuenta anónima también cuenta como cuenta. |
| Contenido de usuarios | Aceptar términos antes de publicar, moderación continua, reportar contenido y usuarios dentro de la app y bloquear usuarios. [Fuente](https://support.google.com/googleplay/android-developer/answer/9876937?hl=en) | Términos al primer post o comentario, Rekognition y filtro de texto, botón Reportar en publicaciones y comentarios, y Bloquear en cada perfil de alias. |
| Estándares de seguridad infantil | Las apps de la categoría Social deben publicar normas contra el abuso y la explotación sexual infantil, tener un canal de reporte dentro de la app, actuar ante ese material, cumplir la ley y dar un contacto responsable. [Fuente](https://support.google.com/googleplay/android-developer/answer/14747720?hl=en) | Página `dizdat.app/seguridad-infantil`, motivo de reporte «Seguridad infantil» que se revisa primero, reportes a NCMEC y un email de contacto declarado en Play Console. |
| Fotos | Las apps que solo suben fotos de vez en cuando deben usar el selector de fotos del sistema, sin `READ_MEDIA_IMAGES`. [Fuente](https://support.google.com/googleplay/android-developer/answer/14115180) | Selector de fotos de Android (expo-image-picker) y cámara. Sin permisos de galería en el manifest. |
| Edad y público | Público objetivo declarado en Play Console. Algunas leyes estatales de EE. UU. exigen tener en cuenta la edad; la Play Age Signals API ayuda, pero no es obligatoria. [Fuente](https://support.google.com/googleplay/android-developer/answer/16569691?hl=en) | Declarar 13–15, 16–17 y 18+, sin el programa Familias. Integrar Age Signals en fase 1 como apoyo, sin guardar la edad. Conviene una consulta legal breve antes de lanzar en EE. UU. |
| Seguridad de los datos y privacidad | Formulario de Seguridad de los datos y una política de privacidad en una URL pública. | Declarar el ID de usuario, el ID de instalación, las fotos, los comentarios, la actividad en la app, los errores (Sentry) y las métricas (PostHog). Nada se vende ni se comparte con fines publicitarios. |
| Clasificación de contenido | Cuestionario IARC en Play Console. | Responder que hay contenido de usuarios e interacción entre usuarios. Se espera una clasificación Teen o similar. |
| Ficha de la tienda | Icono de 512 × 512, imagen destacada de 1024 × 500, al menos 2 capturas, descripción corta y larga, categoría Social. | Se preparan a partir del mockup de pantallas. |

## Decisiones pendientes para Luis

Las cuatro decisiones están tomadas.

- [x] **Recuperación de cuenta:** decidido, solo el código de 12 caracteres en fase 1.
- [x] **Duración por defecto:** decidido, 24 h, porque reúne más votos. El creador puede elegir 1 h o 6 h.
- [x] **Fotos:** decidido, se guardan mientras exista la cuenta del creador.
- [x] **Cuenta de Google Play:** decidido, personal. Hay que reservar 3 semanas para la prueba cerrada con al menos 12 testers durante 14 días.

El código de `dizdat-mobile/` no está en la carpeta compartida, así que esta propuesta no se ha contrastado con lo ya construido.
