// ==========================================================
// conversation.js - Estado y mensajes del chat (en memoria)
// ==========================================================

const API_URL = '/api/chat';
const messagesContainer = document.getElementById('messages');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');

// Vive solo en memoria: se pierde al recargar la página.
let selectedCharacter = null;
let messages = [];

// Guarda el personaje elegido y empieza una conversación nueva
export function startChat(character) {
  selectedCharacter = character;
  messages = [];
}

// Crea el elemento HTML de un mensaje
function createMessageElement(message) {
  const item = document.createElement('div');
  item.className = `message message--${message.role}`;
  item.textContent = message.text;
  return item;
}

// Dibuja todos los mensajes y baja hasta el último
function renderMessages() {
  messagesContainer.innerHTML = '';

  messages.forEach((message) => {
    messagesContainer.appendChild(createMessageElement(message));
  });

  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Agrega un mensaje a la lista y vuelve a dibujar
function addMessage(role, text) {
  messages.push({ role, text });
  renderMessages();
}

// Pide la respuesta del personaje a la Serverless Function
async function requestReply(text) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: text,
      character: selectedCharacter.id,
      history: messages.filter((m) => m.role === 'user' || m.role === 'character').slice(0, -1),
    }),
  });

  if (!response.ok) {
    throw new Error(`Error del servidor (${response.status})`);
  }

  const data = await response.json();
  return data.reply;
}

// Bloquea o libera el formulario mientras esperamos la respuesta
function setSending(isSending) {
  chatInput.disabled = isSending;
  chatForm.querySelector('button').disabled = isSending;

  if (!isSending) {
    chatInput.focus();
  }
}

// Al enviar el formulario
async function handleSubmit(event) {
  event.preventDefault();

  const text = chatInput.value.trim();
  if (!text) return;

  addMessage('user', text);
  chatInput.value = '';

  // Guardamos la lista actual: si el usuario cambia de personaje mientras
  // esperamos, la lista será otra y la respuesta tardía se descarta.
  const conversation = messages;
  setSending(true);
      addMessage('typing', '✨ Invocando respuesta...');

  try {
    const reply = await requestReply(text);
    conversation.pop();
    if (conversation === messages) {
      addMessage('character', reply);
    }
  } catch {
    if (conversation === messages) {
      addMessage('error', 'No pude obtener respuesta. Intenta de nuevo.');
    }
  } finally {
    setSending(false);
  }
}

// Conecta el formulario (se llama una sola vez al iniciar la app)
export function initChat() {
  chatForm.addEventListener('submit', handleSubmit);
}

// Dibuja el nombre y los mensajes en la vista Chat.
// Devuelve false si no hay personaje elegido (para mandar al usuario a /home).
export function renderChat() {
  if (!selectedCharacter) {
    return false;
  }

  document.getElementById('chat-title').textContent = selectedCharacter.name;
   document.body.dataset.theme = selectedCharacter.theme;
  renderMessages();
  return true;
}