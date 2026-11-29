import { escapar } from '../utils/escapar.js';
import { Etiqueta } from './Etiqueta.js';

export function Detall(incidencia) {
  return `
    <h2>${escapar(incidencia.titol)}</h2>
    <dl class="targeta">
      <dt>ID</dt>
      <dd>${escapar(incidencia.id)}</dd>
      <dt>Descripció</dt>
      <dd>${escapar(incidencia.descripcio)}</dd>
      <dt>Estat</dt>
      <dd>${Etiqueta('estat', incidencia.estat)}</dd>
      <dt>Prioritat</dt>
      <dd>${Etiqueta('prioritat', incidencia.prioritat)}</dd>
      <dt>Assignat a</dt>
      <dd>${escapar(incidencia.assignat)}</dd>
      <dt>Data de creació</dt>
      <dd>${escapar(incidencia.dataCreacio)}</dd>
    </dl>
    <p class="accions">
        <a href="#/incidencies/${escapar(incidencia.id)}/editar">Edita</a>
        <a href="#/incidencies">Torna al llistat</a>
    </p>`;
}