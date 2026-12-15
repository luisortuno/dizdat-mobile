# Conectar DizDat con tu cuenta de AWS

Haces esto una sola vez. Tarda unos 20 minutos. Nunca compartas por chat la
clave secreta que crees aquí.

## 1. Crear un usuario para Amplify (en el navegador)

1. Entra en https://console.aws.amazon.com con tu cuenta.
2. Arriba a la derecha, elige la región **US East (N. Virginia) us-east-1**.
3. Busca **IAM** › **Users** › **Create user**.
4. Nombre: `dizdat-amplify`. No marques acceso a la consola. **Next**.
5. **Attach policies directly** › busca y marca `AmplifyBackendDeployFullAccess` › **Next** › **Create user**.
6. Abre el usuario › pestaña **Security credentials** › **Create access key** ›
   **Local code** › marca la casilla › **Create access key**.
7. Deja esa página abierta: necesitas el **Access key** y el **Secret access key** en el paso 2.

## 2. Guardar la clave en tu PC

En PowerShell, dentro de la carpeta del proyecto:

```
cd "$env:USERPROFILE\OneDrive\DizDat\dizdat-mobile"
git pull
npm install
npx ampx configure profile
```

Te pedirá el Access key, el Secret access key y la región: escribe `us-east-1`.
La clave se guarda en tu PC (carpeta `.aws` de tu usuario), no en el proyecto.

## 3. Preparar la cuenta (solo la primera vez)

```
npx ampx sandbox --once
```

La primera vez fallará con un mensaje que dice que la región no está preparada
("bootstrap") y te dará un enlace. Ábrelo, inicia sesión con tu cuenta principal
de AWS y pulsa **Initialize setup now**. Espera unos 5 minutos.

## 4. Crear el servidor

```
npx ampx sandbox
```

Tarda entre 5 y 10 minutos la primera vez. Cuando veas `Deployment completed`,
se habrá creado el archivo `amplify_outputs.json` y la app ya usa el servidor.
Déjalo abierto mientras pruebas: si cambia el código del servidor, se actualiza solo.
Para pararlo, pulsa `Ctrl+C` y responde **N** (no borrar).

## 5. Probar la app

En otra ventana de PowerShell:

```
cd "$env:USERPROFILE\OneDrive\DizDat\dizdat-mobile"
npx expo start
```

## Coste

En la beta, con pocos usuarios, entra en la capa gratuita de AWS o cuesta
céntimos al mes. Conviene crear una alerta de gasto: en la consola, **Billing** ›
**Budgets** › **Create budget** › plantilla **Zero spend budget** o **Monthly cost budget** de 5 USD.
