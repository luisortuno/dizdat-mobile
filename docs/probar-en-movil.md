# Probar DizDat en tu móvil Android

Amplify usa código nativo que Expo Go no trae, así que se instala una versión
de desarrollo propia de DizDat (una sola vez; se rehace solo si cambian
librerías nativas).

## 1. Cuenta de Expo (gratis)
Crea una cuenta en https://expo.dev/signup.

## 2. Crear la app de desarrollo (en la nube de Expo)
En PowerShell, en la carpeta del proyecto:
```
npx eas-cli login
npx eas-cli build --platform android --profile development
```
- Si pregunta si crear un proyecto EAS, responde **Y**.
- Si pregunta por el Android application id, acepta `com.dizdat.app`.
- Si pregunta por un keystore, responde **Y** (lo genera Expo).

Tarda 10–20 minutos. Al final muestra un enlace y un QR.

## 3. Instalarla en el móvil
Abre el enlace o escanea el QR con el móvil, descarga el APK e instálalo
(Android pedirá permitir instalar desde el navegador).

## 4. Usarla
Con el servidor desplegado (`npx ampx sandbox`), arranca la app en el PC:
```
npx expo start
```
Abre la app **DizDat** del móvil y escanea el QR (móvil y PC en la misma wifi).
