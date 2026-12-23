# Chat Hogwarts

Aplicación web de chat con personajes de Harry Potter, hecha como Proyecto Integrador 3. Cada personaje responde con su propia personalidad usando la API de Gemini.

## Demo

https://pi-3-chat-harry-potter-md.vercel.app


## Cómo ejecutarlo en tu computadora

1. Clona el repositorio y entra a la carpeta del proyecto.
2. Instala las dependencias:
      bash
   npm install

3. Crea un archivo `.env` a partir de `.env.example` y escribe tu clave de Gemini en `GEMINI_API_KEY`.
4. Inicia el servidor de desarrollo:
     bash
   npm run dev
   
   
## Variables de entorno

| Variable | Obligatoria | Para qué sirve |
|---|---|---|
| `GEMINI_API_KEY` | Sí | Clave de la API de Gemini |
| `GEMINI_MODEL` | No | Modelo a usar. Por defecto es `gemini-3.5-flash-lite` |

- En local van en un archivo `.env`, que no se sube a GitHub porque está en `.gitignore`.
- En Vercel se configuran en **Settings**, luego **Environment Variables**.
- La clave solo se usa en `api/chat.js`, que se ejecuta en el servidor, así que nunca llega al navegador.


## Tests

El proyecto usa [Vitest](https://vitest.dev/). Para ejecutar los tests:

  bash
npm test


Los tests están en `tests/chat.test.js` y cubren `api/chat.js`:

- Rechaza métodos que no son POST (405).
- Rechaza un mensaje vacío (400).
- Rechaza un personaje inválido (400).
- Envía el historial de la conversación a Gemini con los roles `user` y `model`.

No usan internet ni la clave real: la llamada a Gemini se simula.


## Estructura del proyecto

```
api/
  characters.js    Datos de los personajes (id, nombre, descripción)
  chat.js          Serverless Function que consulta a Gemini
  prompts.js       System prompt de cada personaje
src/
  app.js           Navegación de la SPA con History API
  home.js          Tarjetas de personajes en la vista Home
  conversation.js  Lógica del chat y mensajes en memoria
tests/
  chat.test.js     Tests con Vitest
index.html         Estructura de la página
styles.css         Estilos y diseño responsive
vite.config.js     Servidor de desarrollo que ejecuta api/chat.js
vercel.json        Configuración para Vercel
.env.example       Ejemplo de variables de entorno
```


## Despliegue en Vercel

1. Sube el proyecto a GitHub.
2. En Vercel crea un proyecto nuevo e impórtalo desde ese repositorio.
3. En **Settings**, luego **Environment Variables**, agrega `GEMINI_API_KEY`.
4. Cada `git push` a la rama `main` vuelve a desplegar la app automáticamente.

El archivo `vercel.json` redirige todas las rutas al `index.html`, excepto las que empiezan con `/api/`, para que el routing de la SPA funcione al recargar la página.