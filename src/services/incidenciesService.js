export const ESTATS = ['obert', 'en procés', 'tancat'];
export const PRIORITATS = ['baixa', 'mitjana', 'alta'];

const dadesInicials = [
  {
    id: 'inc-1',
    titol: "Error d'inici de sessió",
    descripcio: 'Els usuaris no poden iniciar sessió al sistema',
    estat: 'obert',
    prioritat: 'alta',
    dataCreacio: '2026-10-21',
    assignat: 'Joan García',
  },
  {
    id: 'inc-2',
    titol: 'Problema amb la impressora',
    descripcio: 'No imprimeix els documents de la segona planta',
    estat: 'en procés',
    prioritat: 'mitjana',
    dataCreacio: '2026-10-22',
    assignat: 'Maria López',
  },
  {
    id: 'inc-3',
    titol: 'Actualització de programari',
    descripcio: "Cal actualitzar l'antivirus",
    estat: 'tancat',
    prioritat: 'baixa',
    dataCreacio: '2026-10-23',
    assignat: 'Pere Martínez',
  },
];

const CLAU = 'ia2-incidencies';

export class ErrorEmmagatzematge extends Error {}

function esTextValid(valor) {
  return typeof valor === 'string' && valor.trim() !== '';
}

function sonDadesValides(dades) {
  if (!Array.isArray(dades)) return false;

  const correctes = dades.every(
    (item) =>
      item !== null &&
      typeof item === 'object' &&
      ['id', 'titol', 'descripcio', 'assignat', 'dataCreacio'].every((camp) => esTextValid(item[camp])) &&
      ESTATS.includes(item.estat) &&
      PRIORITATS.includes(item.prioritat),
  );

  return correctes && new Set(dades.map((item) => item.id)).size === dades.length;
}

function llegirText() {
  try {
    return localStorage.getItem(CLAU);
  } catch {
    throw new ErrorEmmagatzematge(
      "No s'han pogut llegir les dades. Revisa que el navegador permeti l'emmagatzematge local.",
    );
  }
}

function desar(incidencies) {
  try {
    localStorage.setItem(CLAU, JSON.stringify(incidencies));
  } catch {
    throw new ErrorEmmagatzematge(
      "No s'han pogut desar els canvis. Revisa l'espai disponible i els permisos del navegador.",
    );
  }
}

// Les dades de mostra només es desen si la clau no existeix
export function inicialitzar() {
  if (llegirText() === null) desar(dadesInicials);
}

export function llistarIncidencies() {
  const text = llegirText();
  if (text === null) return structuredClone(dadesInicials);

  let dades;
  try {
    dades = JSON.parse(text);
  } catch {
    dades = undefined;
  }

  // Si les dades estan malmeses no se sobreescriuen
  if (!sonDadesValides(dades)) {
    throw new ErrorEmmagatzematge(
      `Les dades desades estan malmeses i no s'han modificat. Revisa la clau "${CLAU}" del localStorage.`,
    );
  }
  return dades;
}

export function obtenirIncidencia(id) {
  return llistarIncidencies().find((incidencia) => incidencia.id === id);
}

function dataAvui() {
  const avui = new Date();
  const mes = String(avui.getMonth() + 1).padStart(2, '0');
  const dia = String(avui.getDate()).padStart(2, '0');
  return `${avui.getFullYear()}-${mes}-${dia}`;
}

// Només s'agafen els camps que es poden modificar
function campsEditables(dades) {
  return {
    titol: dades.titol.trim(),
    descripcio: dades.descripcio.trim(),
    estat: dades.estat,
    prioritat: dades.prioritat,
    assignat: dades.assignat.trim(),
  };
}

export function crearIncidencia(dades) {
  const nova = {
    id: crypto.randomUUID(),
    ...campsEditables(dades),
    dataCreacio: dataAvui(),
  };
  desar([...llistarIncidencies(), nova]);
  return nova;
}

export function actualitzarIncidencia(id, dades) {
  const incidencies = llistarIncidencies();
  const posicio = incidencies.findIndex((incidencia) => incidencia.id === id);
  if (posicio === -1) return undefined;

  // Es conserven l'ID i la data de creació
  incidencies[posicio] = { ...incidencies[posicio], ...campsEditables(dades) };
  desar(incidencies);
  return incidencies[posicio];
}

export function eliminarIncidencia(id) {
  desar(llistarIncidencies().filter((incidencia) => incidencia.id !== id));
}