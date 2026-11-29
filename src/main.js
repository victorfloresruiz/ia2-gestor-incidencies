import './style.css';
import { Llistat } from './components/Llistat.js';
import { Detall } from './components/Detall.js';
import { Formulari } from './components/Formulari.js';
import { NoTrobat } from './components/NoTrobat.js';
import { llistarIncidencies, obtenirIncidencia, crearIncidencia } from './services/incidenciesService.js';
import { llegirRuta, iniciarRouter } from './router.js';
import { validarIncidencia } from './utils/validacio.js';

const app = document.querySelector('#app');

function vistaActual() {
  const ruta = llegirRuta(location.hash);

  if (ruta.vista === 'llistat') return Llistat(llistarIncidencies());
  if (ruta.vista === 'nova') return Formulari();
  if (ruta.vista === 'no-trobada') return NoTrobat('Aquesta pàgina no existeix.');

  const incidencia = obtenirIncidencia(ruta.id);
  if (!incidencia) return NoTrobat('Aquesta incidència no existeix.');
  return Detall(incidencia);
}

function mostrar() {
  app.innerHTML = vistaActual();
}

// Delegació: es registra una sola vegada sobre #app
app.addEventListener('submit', (event) => {
  const formulari = event.target.closest('form[data-action="desar"]');
  if (!formulari) return;
  event.preventDefault();

  const valors = Object.fromEntries(new FormData(formulari));
  const errors = validarIncidencia(valors);

  if (Object.keys(errors).length > 0) {
    app.innerHTML = Formulari({ valors, errors });
    app.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const desada = crearIncidencia(valors);
  location.hash = `#/incidencies/${desada.id}`;
});

iniciarRouter(mostrar);