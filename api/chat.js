// ==========================================================
// Serverless Function (respuesta de prueba)
// ==========================================================

import { characterPrompts } from './characters.js';

export default function handler(req, res) {
  // Solo aceptamos POST
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const { message, character } = req.body ?? {};

  // Validamos lo que llega del navegador
  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'Falta el mensaje' });
  }

  // buscamos el system prompt por id y validamos el personaje
  const systemPrompt = characterPrompts[character];
  if (!systemPrompt) {
    return res.status(400).json({ error: 'Personaje no válido' });
  }

  // En la etapa 7 aquí llamamos a Gemini usando systemPrompt.
  return res.status(200).json({
    reply: `(${character}) Recibí tu mensaje: "${message}". Mi prompt empieza así: "${systemPrompt.trim().slice(0, 60)}..."`,
  });
}