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