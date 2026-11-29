import { escapar } from '../utils/escapar.js';

export function NoTrobat(missatge) {
  return `
    <h2>No s'ha trobat</h2>
    <p class="buit">${escapar(missatge)}</p>
    <p><a href="#/incidencies">Torna al llistat</a></p>`;
}