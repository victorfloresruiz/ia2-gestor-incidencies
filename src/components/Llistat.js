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

export function Llistat(incidencies) {
  if (incidencies.length === 0) {
    return `
      <h2>Llistat d'incidències</h2>
      <p class="buit">No hi ha cap incidència.</p>`;
  }

  return `
    <h2>Llistat d'incidències</h2>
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