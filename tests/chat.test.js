import { describe, it, expect, vi } from 'vitest';
import handler from '../api/chat.js';

// Respuesta falsa que imita a "res" de Vercel
function createRes() {
  return {
    statusCode: null,
    body: null,
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    },
  };
}

describe('api/chat.js - validaciones', () => {
  it('rechaza métodos que no son POST con 405', async () => {
    const res = createRes();
    await handler({ method: 'GET' }, res);
    expect(res.statusCode).toBe(405);
  });

  it('rechaza un mensaje vacío con 400', async () => {
    const res = createRes();
    await handler({ method: 'POST', body: { message: '  ', character: 'harry' } }, res);
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Falta el mensaje');
  });

  it('rechaza un personaje inválido con 400', async () => {
    const res = createRes();
    await handler({ method: 'POST', body: { message: 'Hola', character: 'inventado' } }, res);
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Personaje no válido');
  });
});


describe('api/chat.js - historial', () => {
  it('envía el historial a Gemini con los roles user y model', async () => {
    process.env.GEMINI_API_KEY = 'clave-falsa';
    const fetchFalso = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: 'Hola Ana' }] } }],
      }),
    });
    vi.stubGlobal('fetch', fetchFalso);

    const res = createRes();
    await handler(
      {
        method: 'POST',
        body: {
          message: '¿Cómo me llamo?',
          character: 'harry',
          history: [
            { role: 'user', text: 'Me llamo Ana' },
            { role: 'character', text: 'Mucho gusto, Ana' },
          ],
        },
      },
      res
    );

    const enviado = JSON.parse(fetchFalso.mock.calls[0][1].body);
    expect(enviado.contents).toEqual([
      { role: 'user', parts: [{ text: 'Me llamo Ana' }] },
      { role: 'model', parts: [{ text: 'Mucho gusto, Ana' }] },
      { role: 'user', parts: [{ text: '¿Cómo me llamo?' }] },
    ]);
    expect(res.statusCode).toBe(200);
    expect(res.body.reply).toBe('Hola Ana');

    vi.unstubAllGlobals();
  });
});