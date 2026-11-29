import { ESTATS } from '../services/incidenciesService.js';
import { escapar } from '../utils/escapar.js';
import { Etiqueta } from './Etiqueta.js';

function Fila(incidencia) {
  return `
    <tr>
      <td>${escapar(incidencia.titol)}</td>
      <td>${escapar(incidencia.descripcio)}</td>
      <td>${Etiqueta('estat', incidencia.estat)}</td>
      <td>${Etiqueta('prioritat', incidencia.prioritat)}</td>
      <td>${escapar(incidencia.assignat)}</td>
      <td>${escapar(incidencia.dataCreacio)}</td>
      <td class="accions">
        <a href="#/incidencies/${escapar(incidencia.id)}">Consulta</a>
        <a href="#/incidencies/${escapar(incidencia.id)}/editar">Edita</a>
        <button type="button" data-action="eliminar" data-id="${escapar(incidencia.id)}">Elimina</button>
      </td>
    </tr>`;
}

function Filtre(filtre) {
  const opcions = ['tots', ...ESTATS]
    .map((estat) => `<option value="${estat}" ${estat === filtre ? 'selected' : ''}>${estat}</option>`)
    .join('');

  return `
    <div class="filtre">
      <label for="filtre">Filtra per estat</label>
      <select id="filtre" data-action="filtrar">${opcions}</select>
    </div>`;
}

function Taula(incidencies) {
  return `
    <div class="taula-contenidor">
      <table>
        <thead>
          <tr>
            <th scope="col">Títol</th>
            <th scope="col">Descripció</th>
            <th scope="col">Estat</th>
            <th scope="col">Prioritat</th>
            <th scope="col">Assignat a</th>
            <th scope="col">Data</th>
            <th scope="col">Accions</th>
          </tr>
        </thead>
        <tbody>${incidencies.map(Fila).join('')}</tbody>
      </table>
    </div>`;
}

export function Llistat(incidencies, filtre = 'tots') {
  const resultats = incidencies.filter((incidencia) => filtre === 'tots' || incidencia.estat === filtre);

  let contingut = Taula(resultats);
  if (incidencies.length === 0) {
    contingut = '<p class="buit">No hi ha cap incidència.</p>';
  } else if (resultats.length === 0) {
    contingut = '<p class="buit">Cap incidència coincideix amb el filtre.</p>';
  }

  return `
    <h2>Llistat d'incidències</h2>
    ${Filtre(filtre)}
    ${contingut}`;
}