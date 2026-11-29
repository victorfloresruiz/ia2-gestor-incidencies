import './style.css';
import { Llistat } from './components/Llistat.js';
import { Detall } from './components/Detall.js';
import { NoTrobat } from './components/NoTrobat.js';
import { llistarIncidencies, obtenirIncidencia } from './services/incidenciesService.js';
import { llegirRuta, iniciarRouter } from './router.js';

const app = document.querySelector('#app');

function vistaActual() {
  const ruta = llegirRuta(location.hash);

  if (ruta.vista === 'llistat') return Llistat(llistarIncidencies());
  if (ruta.vista === 'no-trobada') return NoTrobat('Aquesta pàgina no existeix.');

  const incidencia = obtenirIncidencia(ruta.id);
  if (!incidencia) return NoTrobat('Aquesta incidència no existeix.');
  return Detall(incidencia);
}

function mostrar() {
  app.innerHTML = vistaActual();
}

iniciarRouter(mostrar);