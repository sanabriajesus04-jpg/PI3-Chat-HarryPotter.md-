// ==========================================================
// home.js - Tarjetas de personajes en la vista Home
// ==========================================================

import { characters } from '../api/characters.js';

const characterList = document.getElementById('character-list');

// Crea el elemento HTML de la tarjeta de un personaje
function createCharacterCard(character, onSelect) {
  const card = document.createElement('article');
  card.className = 'character-card';

  card.innerHTML = `
    <img class="character-card__image" src="${character.image}" alt="${character.name}">
    <h3 class="character-card__name">${character.name}</h3>
    <p class="character-card__description">${character.description}</p>
    <button class="character-card__button" type="button">Chatear</button>
  `;

  const button = card.querySelector('.character-card__button');
  button.addEventListener('click', () => onSelect(character));

  return card;
}

// Dibuja una tarjeta por cada personaje de la lista
export function renderCharacterCards(onSelect) {
  characters.forEach((character) => {
    characterList.appendChild(createCharacterCard(character, onSelect));
  });
}