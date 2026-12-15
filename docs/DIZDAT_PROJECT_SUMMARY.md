# DizDat - Resumen del concepto, producto y juego

## 1. Visión general

**DizDat** es una aplicación social móvil para publicar algo y conocer rápidamente la opinión de otras personas. Una publicación puede contener una foto, una idea, un diseño, un producto, una situación o una decisión personal.

El usuario formula una pregunta sencilla y la comunidad responde con **YES** o **NO**. Después de votar, la aplicación revela la tendencia y muestra si la decisión del usuario coincidió con la mayoría.

DizDat no se plantea solamente como una aplicación de encuestas. Su diferenciador es convertir cada voto en un pequeño juego social de predicción:

> **Pick a side. Read the crowd. Keep your streak.**

El nombre **DizDat** funciona como un juego fonético inspirado en **“this or that”**.

## 2. Principios del producto

La experiencia debe ser:

- Simple y rápida.
- Fresca, visual y juvenil.
- Fácil de utilizar para personas de cualquier edad.
- Diseñada primero para teléfonos móviles y para usarse con una mano.
- Comprensible sin instrucciones extensas.
- Divertida desde el primer voto.
- Social, pero sin convertir la opinión minoritaria en algo negativo.

La secuencia principal es:

> **Ver → decidir → descubrir → progresar → comentar → continuar**

## 3. Tipos de publicación

### 3.1 YES / NO

Una foto o idea acompañada de una pregunta que pueda responderse claramente con YES o NO.

Ejemplos:

- “Should I wear the white pair tonight?”
- “Would you buy this product?”
- “Should I cut my hair like this?”
- “Is this worth a weekend trip?”
- “Would you order this for brunch?”

La pregunta debe ser coherente con los botones. Por ejemplo, **“Which pair should I wear?”** no funciona con YES/NO porque requiere escoger entre dos alternativas.

### 3.2 THIS / THAT - evolución futura

Para comparar directamente dos opciones, DizDat podría ofrecer posteriormente el formato **THIS / THAT**.

Ejemplos:

- Zapatos blancos vs. zapatos negros.
- Diseño A vs. diseño B.
- Playa vs. montaña.

Esta modalidad conecta directamente con el nombre de la aplicación, pero no es indispensable para el primer MVP.

## 4. Experiencia de votación

La pantalla principal muestra:

- Nombre y avatar del creador.
- Foto grande.
- Pregunta corta.
- Botón grande **YES**.
- Botón grande **NO**.
- Navegación inferior simple.

Los porcentajes permanecen ocultos antes del voto. Esto evita que el usuario sea influenciado por la mayoría.

Después de votar se muestran:

- Porcentaje de YES.
- Porcentaje de NO.
- Opción mayoritaria.
- Respuesta seleccionada por el usuario.
- Resultado del juego: coincidencia o minoría.
- Puntos, racha y alertas.
- Campo opcional para comentar.

## 5. Comentarios

El comentario es opcional y aparece después de votar para no hacer más lento el flujo principal.

Texto sugerido:

> **Want to say why?**  
> Add an optional comment…

Cada comentario queda asociado con la selección del usuario:

- **YES** - “The design looks modern.”
- **NO** - “I don't like the color.”

El creador puede desactivar comentarios en una publicación. Los usuarios deben poder reportar comentarios y bloquear cuentas.

## 6. Mecánica del juego

### 6.1 Trend Point

Cuando el voto coincide con la mayoría final:

- El usuario obtiene **+1 Trend Point**.
- Aumenta su racha actual.
- Mejora su porcentaje de coincidencia.

Ejemplo:

> You matched the majority!  
> +1 Trend Point  
> 6 day streak

### 6.2 Opinión minoritaria

Cuando el usuario no coincide con la mayoría:

- Recibe una alerta.
- Su racha de coincidencias se interrumpe o queda en riesgo según la regla definida.
- La aplicación lo presenta como **Independent Pick**, no como una opinión incorrecta.

La mayoría representa una tendencia social, no la verdad.

### 6.3 Alertas

Sistema inicial propuesto:

- Cada voto que no coincide con la mayoría agrega **1 alerta**.
- El máximo es **3 alertas**.
- Al llegar a 3 alertas, termina la racha actual.
- Los puntos acumulados y las estadísticas históricas no se eliminan.

Ejemplo:

> Minority pick!  
> This time you didn't match the trend.  
> Alert 2 of 3

### 6.4 Recuperación o Comeback

El usuario puede eliminar alertas mediante buenos resultados:

- **3 coincidencias consecutivas** eliminan una alerta activa.

Ejemplo:

> Comeback!  
> You matched 3 trends in a row.  
> One alert was removed: 2/3 → 1/3

### 6.5 Empates

Cuando el resultado termina 50/50:

- No se gana un Trend Point.
- No se genera una alerta.
- Se registra como **Split Decision**.

## 7. Resultado provisional y resultado final

La mayoría puede cambiar mientras una votación continúa abierta. Por eso se distinguen dos resultados:

### Tendencia provisional

Se muestra inmediatamente después de votar para conservar el momento de descubrimiento.

### Resultado final

Se calcula cuando termina la votación. Este resultado confirma definitivamente los puntos, alertas y rachas.

Cada encuesta debería tener:

- Fecha y hora de apertura.
- Fecha y hora de cierre.
- Estado: `OPEN`, `CLOSED` o `CANCELLED`.
- Mínimo de votos para producir un resultado válido.
- Resultado final inmutable.

Una configuración inicial razonable sería cerrar después de 24 horas y requerir un mínimo de 20 votos. Estos valores deben validarse durante la beta.

## 8. Perfil del jugador

El perfil puede mostrar:

- **Trend Score:** puntos acumulados.
- **Trend Accuracy:** porcentaje de coincidencia con la mayoría.
- **Current Streak:** racha actual.
- **Best Streak:** mejor racha histórica.
- **Alerts:** alertas activas.
- **Total Decisions:** cantidad total de votos.
- **Majority Picks:** veces que coincidió con la mayoría.
- **Independent Picks:** veces que estuvo en la minoría.

Identidades o badges posibles:

- **Trend Reader:** suele anticipar la mayoría.
- **Independent Mind:** frecuentemente piensa diferente.
- **Perfectly Balanced:** equilibrio entre mayoría y minoría.
- **Wild Card:** decisiones difíciles de predecir.

## 9. Funciones de crecimiento futuras

- Desafío diario de 5 o 10 decisiones.
- Ranking semanal de Trend Readers.
- Competencias entre amigos.
- Comparación de afinidad con amigos.
- Estadísticas por categoría.
- Encuestas privadas.
- Círculos de amigos.
- Formato THIS / THAT.
- Publicaciones con video corto.
- Cuentas verificadas de creadores.
- Encuestas patrocinadas.

Estas funciones no deben entrar todas en la primera versión.

## 10. Pantallas iniciales

El prototipo y MVP deberían incluir:

1. Bienvenida e inicio de sesión.
2. Feed vertical de votaciones.
3. Resultado y tendencia.
4. Comentario opcional.
5. Crear publicación.
6. Perfil del jugador.
7. Estado de rachas, puntos y alertas.
8. Reportar y bloquear.
9. Configuración y eliminación de cuenta.

La navegación inferior puede comenzar con:

- **Home**
- **Create (+)**
- **Activity**
- **Profile**

## 11. Diseño visual

Dirección visual propuesta:

- Fondo blanco o gris muy claro.
- Tipografía oscura de alto contraste.
- Fotografías grandes.
- YES en verde lima fresco.
- NO en coral suave.
- Lavanda como color secundario.
- Botones grandes al alcance del pulgar.
- Bordes redondeados.
- Animaciones cortas al revelar el resultado.
- Poca información en cada pantalla.

La experiencia no debe sentirse corporativa ni como un formulario de encuestas tradicional.

## 12. Distribución de la aplicación

DizDat se desarrollará primero como una **aplicación móvil Android real**.

### Distribución inicial

- Expo Go para desarrollo rápido.
- APK interno para instalar directamente en teléfonos de prueba.
- Google Play Internal Testing para la beta.

### Distribución oficial

- Google Play Store mediante un Android App Bundle (`.aab`).
- Apple App Store en una etapa posterior.

### Enlaces compartidos

Cada publicación podrá generar un enlace como:

```text
dizdat.app/p/8F21K
```

El enlace podrá compartirse por WhatsApp, Instagram, TikTok, Snapchat, SMS, correo o código QR.

Comportamiento esperado:

- Si DizDat está instalada, el enlace abre directamente la publicación.
- Si no está instalada, abre una página web limitada para votar.
- Después de votar se invita a instalar DizDat para guardar el punto y comenzar una racha.

La web compartible es una extensión futura. La experiencia principal sigue siendo móvil.

## 13. Diferenciación en el mercado

Existen aplicaciones de encuestas y votación social como PalQs, TinyPolls, HICH, Zoplo y Poll For All. También existen funciones de encuestas en Instagram, TikTok, WhatsApp e iMessage.

Por eso, DizDat no debe posicionarse solamente como “una aplicación para crear encuestas”.

Su propuesta diferencial es:

> **DizDat is a social trend-prediction game where every opinion tests how well you understand the crowd.**

Las funciones que sostienen esa diferencia son:

- Resultados ocultos antes del voto.
- Predicción de la mayoría.
- Trend Score.
- Trend Accuracy.
- Rachas.
- Alertas.
- Recuperación de alertas.
- Desafíos y rankings.

## 14. Alcance recomendado para el MVP Android

### Incluir

- Registro e inicio de sesión.
- Perfil básico.
- Publicación de una foto y pregunta YES/NO.
- Feed vertical.
- Un voto por usuario y encuesta.
- Resultados ocultos hasta votar.
- Tendencia provisional.
- Cierre y resultado final.
- Trend Points, rachas y alertas.
- Comentarios opcionales.
- Compartir mediante enlace.
- Reportar publicaciones o comentarios.
- Bloquear usuarios.
- Panel administrativo mínimo.
- Moderación de imágenes y texto.

### No incluir todavía

- Video.
- Mensajería privada.
- Transmisiones en vivo.
- Pagos o premios en efectivo.
- Inteligencia artificial generativa.
- Grupos complejos.
- Marketplace.

## 15. Tecnología recomendada

### Aplicación móvil

- React Native.
- Expo.
- TypeScript.

Una sola base permitirá desarrollar Android primero y reutilizar gran parte del código para iPhone posteriormente.

### AWS

- AWS Amplify Gen 2 para configuración inicial.
- Amazon Cognito para usuarios y autenticación.
- AWS AppSync GraphQL para la API.
- DynamoDB para publicaciones, votos, comentarios y juego.
- S3 para fotografías.
- CloudFront para distribución de imágenes.
- Lambda para cierres, puntuación y procesos del juego.
- SQS y EventBridge para tareas asíncronas.
- Amazon Rekognition para moderación visual.
- CloudWatch para monitoreo del backend.

### Herramientas complementarias

- Figma para diseño.
- GitHub para código y versiones.
- Sentry para errores móviles.
- PostHog o Amplitude para métricas de producto.
- Jest y Maestro para pruebas.

## 16. Entidades principales de datos

- `User`
- `UserProfile`
- `Post`
- `Poll`
- `Vote`
- `Comment`
- `Follow`
- `Report`
- `Block`
- `GameProfile`
- `ScoreEvent`
- `Notification`

Cada voto debe ser único por usuario y encuesta. Una clave lógica sería:

```text
poll_id + user_id
```

Los cambios de puntuación deben guardarse como eventos auditables en `ScoreEvent`, además de actualizar los totales del perfil.

## 17. Moderación y seguridad

Como DizDat maneja contenido generado por usuarios, debe incorporar desde el MVP:

- Moderación automática de imágenes.
- Filtros para preguntas y comentarios.
- Reportar contenido.
- Bloquear usuarios.
- Revisión humana de contenido dudoso.
- Eliminación de cuenta y datos.
- Política de privacidad.
- Términos de uso.
- Reglas de comunidad.
- Protección contra múltiples votos y cuentas falsas.

Se recomienda comenzar con una audiencia de **13 años o más**. Diseñar específicamente para menores de 13 años agregaría requisitos legales y de privacidad considerablemente más complejos.

## 18. Métricas para validar el producto

Durante la beta se deben observar principalmente:

- Porcentaje de invitados que abren el enlace.
- Porcentaje que realiza el primer voto.
- Cantidad de votos por sesión.
- Usuarios que completan al menos 10 decisiones.
- Usuarios que crean una publicación.
- Usuarios que comparten una publicación.
- Retención al día siguiente.
- Retención a 7 días.
- Comentarios por publicación.
- Reportes y bloqueos.
- Tiempo promedio hasta la primera acción.

La señal más importante es si una persona desea continuar después de las primeras diez decisiones y regresar al día siguiente.

## 19. Plan de entrega estimado

### Prototipo visual

- 3 a 5 días.
- Pantallas y navegación simulada.

### Prototipo móvil interactivo

- 1 a 2 semanas.
- Instalación de prueba, votos simulados y mecánica del juego local.

### MVP privado

- 8 a 12 semanas con desarrollo dedicado.
- Usuarios reales, AWS, fotografías, votos, comentarios y moderación.

### Beta pública

- 12 a 16 semanas acumuladas.
- Google Play, enlaces compartidos, analytics, seguridad y administración.

## 20. Estado actual del proyecto

Se inició una base móvil Android en:

```text
dizdat-mobile/
```

La primera base utiliza:

- Expo SDK 58.
- React Native.
- TypeScript.
- Identificador Android provisional: `com.dizdat.app`.

La versión inicial implementa localmente:

- Feed de votación.
- YES/NO.
- Revelado de tendencia.
- Trend Points.
- Rachas y alertas.
- Comentario opcional.
- Perfil de jugador.
- Creación de una publicación local con foto.
- Configuración para generar APK de prueba y AAB de Google Play.

La siguiente etapa técnica será validar esta base en un teléfono Android y después conectar autenticación, datos compartidos y moderación en AWS.

## 21. Mensaje central

> **Post it. Pick a side. Read the crowd. Keep your streak.**

En español:

> **Publícalo. Elige. Descubre la tendencia. Mantén tu racha.**

