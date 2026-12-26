# Chat Hogwarts

Aplicación web de chat con personajes de Harry Potter, hecha como Proyecto Integrador 3. Cada personaje responde con su propia personalidad usando la API de Gemini.

## Demo

https://pi-3-chat-harry-potter-md.vercel.app

## Personajes

| Personaje | Personalidad |
|---|---|
| Harry Potter | Valiente y leal |
| Hermione Granger | Brillante, ama los libros y las reglas |
| Ron Weasley | Divertido y de gran corazón |
| Severus Snape | Serio y sarcástico |
| Albus Dumbledore | Sabio, amable y peculiar |
| Lord Voldemort | Ambicioso, frío y calculador |

## Capturas

![Home](docs/home.png)
![Chat](docs/chat.png)
![About](docs/about.png)
![Vista en celular](docs/movil.png)

## Cómo ejecutarlo en tu computadora

1. Clona el repositorio y entra a la carpeta del proyecto.
2. Instala las dependencias:

```bash
npm install
```

3. Crea un archivo `.env` a partir de `.env.example` y escribe tu clave en `GEMINI_API_KEY`.
4. Inicia el proyecto con Vercel:

```bash
npx vercel dev
```

También puedes usar `npm run dev`, que levanta Vite.

## Variables de entorno

| Variable | Obligatoria | Para qué sirve |
|---|---|---|
| `GEMINI_API_KEY` | Sí | Clave de la API de Gemini |
| `GEMINI_MODEL` | No | Modelo a usar. Por defecto es `gemini-3.5-flash-lite` |

- En local van en `.env`, que no se sube a GitHub porque está en `.gitignore`.
- En Vercel se configuran en **Settings** → **Environment Variables**.
- La clave solo se usa en el servidor y nunca llega al navegador.

## Tests

```bash
npm test
```

Los tests usan Vitest, están en `tests/chat.test.js` y simulan la llamada a Gemini:

- Rechaza métodos que no son POST (405).
- Rechaza un mensaje vacío (400).
- Rechaza un personaje inválido (400).
- Envía el historial a Gemini con los roles `user` y `model`.

## Estructura del proyecto

```
api/
  characters.js    Datos de los personajes
  chat.js          Serverless Function que consulta a Gemini
  prompts.js       System prompt de cada personaje
src/
  app.js           Navegación con History API
  home.js          Tarjetas de personajes
  conversation.js  Lógica del chat y mensajes en memoria
tests/
  chat.test.js     Tests con Vitest
index.html         Estructura de la página
styles.css         Estilos responsive
vite.config.js     Servidor de desarrollo
vercel.json        Configuración de Vercel
```

## Despliegue en Vercel

1. Sube el proyecto a GitHub.
2. En Vercel, importa el repositorio como proyecto nuevo.
3. Agrega `GEMINI_API_KEY` en las variables de entorno.
4. Cada `git push` a `main` vuelve a desplegar la app.

`vercel.json` redirige las rutas a `index.html`, excepto `/api/`, para que se pueda recargar cualquier vista.

## Uso de IA

Utilicé Claude como asistente de desarrollo. Estos son los principales prompts de la etapa final, con la ortografía corregida.

### 1. Corrección de pendientes
> "Hoy me vas a ayudar a evaluar mi proyecto de forma educativa. Te voy a compartir todos los parámetros que me piden, lo voy a realizar paso a paso y me vas a ir diciendo los errores que tengo para entregarlo de manera perfecta.

**Influencia:** se ordenaron los pendientes detectados al revisar el proyecto frente a la consigna.
**Decisión:** completar lo obligatorio antes del diseño visual.

### 2. Indicador de escritura
> "¿Me dijiste que teníamos que cambiar el 'escribiendo'?"

**Influencia:** se propuso un mensaje temporal y excluirlo del historial enviado a Gemini.
**Decisión:** implementarlo y verificarlo en la app desplegada.

### 3. Vista About
> "¿Por qué me envías una modificación de mi HTML?"

**Influencia:** la IA explicó que la consigna exige información del proyecto y los personajes.
**Decisión:** incorporar el contenido propuesto y comprobar la vista.

### 4. Documentación
> "Hagamos el README."

**Influencia:** se propuso la estructura y el contenido del documento.
**Decisión:** revisar el texto y ajustar el registro de uso de IA.