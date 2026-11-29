import { ESTATS, PRIORITATS } from '../services/incidenciesService.js';

export function validarIncidencia(dades) {
  const errors = {};

  if (!dades.titol.trim()) errors.titol = 'El títol és obligatori.';
  if (!dades.descripcio.trim()) errors.descripcio = 'La descripció és obligatòria.';
  if (!dades.assignat.trim()) errors.assignat = 'La persona assignada és obligatòria.';
  if (!ESTATS.includes(dades.estat)) errors.estat = "Tria un estat vàlid.";
  if (!PRIORITATS.includes(dades.prioritat)) errors.prioritat = 'Tria una prioritat vàlida.';

  return errors;
}