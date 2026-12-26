// ==========================================================
// app.js - Routing SPA con History API
// ==========================================================

import { renderCharacterCards } from './home.js';
import { startChat, renderChat, initChat } from './conversation.js';

// 1. Tabla de rutas: URL -> id de la vista en index.html
const routes = {
  '/home': 'view-home',
  '/chat': 'view-chat',
  '/about': 'view-about',
};

const DEFAULT_ROUTE = '/home';

const views = document.querySelectorAll('.view');

// 2. Muestra solo la vista que corresponde a la ruta
function showView(path) {
  const viewId = routes[path];

  views.forEach((view) => {
    view.hidden = view.id !== viewId;
  });
}

// 3. Devuelve la ruta actual, o la ruta por defecto si no existe
function getCurrentPath() {
  const path = window.location.pathname;
  return routes[path] ? path : DEFAULT_ROUTE;
}

// 4. Lee la URL y muestra la vista correcta
function renderRoute() {
  let path = getCurrentPath();

  // Sin personaje elegido, /chat manda de vuelta a /home (Opción A)
  if (path === '/chat' && !renderChat()) {
    path = DEFAULT_ROUTE;
  }

  if (path !== window.location.pathname) {
    history.replaceState(null, '', path);
  }

  showView(path);
    document.body.classList.toggle('is-home', path === '/home');

  
  if (path !== '/chat') {
    delete document.body.dataset.theme;
  }
}

// 5. Cambia la URL sin recargar y muestra la nueva vista
export function navigate(path) {
  history.pushState(null, '', path);
  renderRoute();
}

// 6. Cuando el usuario toca "Chatear" en una tarjeta
function handleCharacterChosen(character) {
  startChat(character);
  navigate('/chat');
}

// 7. Intercepta los clics en enlaces con data-link
function handleLinkClick(event) {
  const link = event.target.closest('[data-link]');

  if (!link) return;

  event.preventDefault();
  navigate(link.getAttribute('href'));
}

// 8. Inicialización
function init() {
  document.addEventListener('click', handleLinkClick);
  window.addEventListener('popstate', renderRoute); // back / forward
  renderRoute();
    renderCharacterCards(handleCharacterChosen);
  initChat();
}

init();