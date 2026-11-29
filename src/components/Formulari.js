import { ESTATS, PRIORITATS } from '../services/incidenciesService.js';
import { escapar } from '../utils/escapar.js';

const valorsInicials = {
  titol: '',
  descripcio: '',
  estat: 'obert',
  prioritat: 'mitjana',
  assignat: '',
};

function atributs(nom, errors) {
  const base = `id="${nom}" name="${nom}"`;
  return errors[nom] ? `${base} aria-invalid="true" aria-describedby="error-${nom}"` : base;
}

function Camp(nom, etiqueta, control, errors) {
  return `
    <div class="camp">
      <label for="${nom}">${etiqueta}</label>
      ${control}
      ${errors[nom] ? `<p class="error" id="error-${nom}">${escapar(errors[nom])}</p>` : ''}
    </div>`;
}

function Opcions(llista, seleccionat) {
  return llista
    .map((valor) => `<option value="${valor}" ${valor === seleccionat ? 'selected' : ''}>${valor}</option>`)
    .join('');
}

// Si rep un id, el formulari és d'edició
export function Formulari({ id, valors = valorsInicials, errors = {} } = {}) {
  const tornada = id ? `#/incidencies/${escapar(id)}` : '#/incidencies';

  return `
    <h2>${id ? 'Edita la incidència' : 'Nova incidència'}</h2>
    <form class="targeta" data-action="desar" data-id="${id ? escapar(id) : ''}" novalidate>
      ${Camp('titol', 'Títol', `<input ${atributs('titol', errors)} value="${escapar(valors.titol)}" />`, errors)}
      ${Camp('descripcio', 'Descripció', `<textarea ${atributs('descripcio', errors)} rows="4">\n${escapar(valors.descripcio)}</textarea>`, errors)}
      ${Camp('estat', 'Estat', `<select ${atributs('estat', errors)}>${Opcions(ESTATS, valors.estat)}</select>`, errors)}
      ${Camp('prioritat', 'Prioritat', `<select ${atributs('prioritat', errors)}>${Opcions(PRIORITATS, valors.prioritat)}</select>`, errors)}
      ${Camp('assignat', 'Assignat a', `<input ${atributs('assignat', errors)} value="${escapar(valors.assignat)}" />`, errors)}
      <p class="accions">
        <button type="submit">Desa</button>
        <a href="${tornada}">Cancel·la</a>
      </p>
    </form>`;
}