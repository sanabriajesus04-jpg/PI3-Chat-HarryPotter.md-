// ==========================================================
// Serverless Function: chat con Gemini
// ==========================================================

import { characterPrompts } from './prompts.js';

// Puedes cambiar el modelo con la variable GEMINI_MODEL (en .env y en Vercel)
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

export default async function handler(req, res) {
  // Solo aceptamos POST
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido' });
  }

    const { message, character, history = [] } = req.body ?? {};

  // Validamos lo que llega del navegador
  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'Falta el mensaje' });
  }

  const systemPrompt = characterPrompts[character];
  if (!systemPrompt) {
    return res.status(400).json({ error: 'Personaje no válido' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Falta GEMINI_API_KEY');
    return res.status(500).json({ error: 'Servidor sin configurar' });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
           contents: [
            ...history.map((m) => ({
              role: m.role === 'user' ? 'user' : 'model',
              parts: [{ text: m.text }],
            })),
            { role: 'user', parts: [{ text: message }] },
          ],
        }),
      }
    );

    if (!response.ok) {
      console.error('Error de Gemini:', response.status, await response.text());
      return res.status(502).json({ error: 'Error al consultar Gemini' });
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply) {
      return res.status(502).json({ error: 'Gemini no devolvió respuesta' });
    }

    return res.status(200).json({ reply });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error interno' });
  }
}