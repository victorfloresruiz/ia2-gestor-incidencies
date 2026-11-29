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

// En aquest increment les dades es conserven en memòria
let incidencies = structuredClone(dadesInicials);

export function llistarIncidencies() {
  return structuredClone(incidencies);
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
  incidencies.push(nova);
  return structuredClone(nova);
}


export function actualitzarIncidencia(id, dades) {
  const posicio = incidencies.findIndex((incidencia) => incidencia.id === id);
  if (posicio === -1) return undefined;

  // Es conserven l'ID i la data de creació
  incidencies[posicio] = { ...incidencies[posicio], ...campsEditables(dades) };
  return structuredClone(incidencies[posicio]);
}

export function eliminarIncidencia(id) {
  incidencies = incidencies.filter((incidencia) => incidencia.id !== id);
}