import './style.css';
import { Llistat } from './components/Llistat.js';
import { Detall } from './components/Detall.js';
import { Formulari } from './components/Formulari.js';
import { NoTrobat } from './components/NoTrobat.js';
import {
  llistarIncidencies,
  obtenirIncidencia,
  crearIncidencia,
  actualitzarIncidencia,
  eliminarIncidencia,
  inicialitzar,
  ErrorEmmagatzematge,
} from './services/incidenciesService.js';
import { llegirRuta, iniciarRouter } from './router.js';
import { validarIncidencia } from './utils/validacio.js';

const app = document.querySelector('#app');
const avis = document.querySelector('#avis');
let filtre = 'tots';

function mostrarAvis(missatge) {
  avis.textContent = missatge;
  avis.hidden = missatge === '';
}

// Executa una acció i informa si falla l'emmagatzematge
function ambControlErrors(accio) {
  try {
    accio();
  } catch (error) {
    if (!(error instanceof ErrorEmmagatzematge)) throw error;
    mostrarAvis(error.message);
  }
}

function vistaActual() {
  const ruta = llegirRuta(location.hash);

  if (ruta.vista === 'llistat') return Llistat(llistarIncidencies(), filtre);
  if (ruta.vista === 'nova') return Formulari();
  if (ruta.vista === 'no-trobada') return NoTrobat('Aquesta pàgina no existeix.');

  const incidencia = obtenirIncidencia(ruta.id);
  if (!incidencia) return NoTrobat('Aquesta incidència no existeix.');
  if (ruta.vista === 'editar') return Formulari({ id: incidencia.id, valors: incidencia });
  return Detall(incidencia);
}

function mostrar() {
  mostrarAvis('');
  // Si la lectura falla, no es deixa a la pantalla la vista anterior
  app.innerHTML = '<p><a href="#/incidencies">Torna al llistat</a></p>';
  ambControlErrors(() => {
    app.innerHTML = vistaActual();
  });
}

// Delegació: es registra una sola vegada sobre #app
app.addEventListener('submit', (event) => {
  const formulari = event.target.closest('form[data-action="desar"]');
  if (!formulari) return;
  event.preventDefault();

  const { id } = formulari.dataset;
  const valors = Object.fromEntries(new FormData(formulari));
  const errors = validarIncidencia(valors);

  if (Object.keys(errors).length > 0) {
    app.innerHTML = Formulari({ id, valors, errors });
    app.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  // Si el desament falla, el formulari es manté amb els valors escrits
  ambControlErrors(() => {
    const desada = id ? actualitzarIncidencia(id, valors) : crearIncidencia(valors);
    if (!desada) {
      app.innerHTML = NoTrobat('Aquesta incidència no existeix.');
      return;
    }
    location.hash = `#/incidencies/${desada.id}`;
  });
});

app.addEventListener('click', (event) => {
  const boto = event.target.closest('button[data-action="eliminar"]');
  if (!boto) return;

  ambControlErrors(() => {
    const incidencia = obtenirIncidencia(boto.dataset.id);
    if (incidencia && !confirm(`Vols eliminar la incidència "${incidencia.titol}"?`)) return;

    eliminarIncidencia(boto.dataset.id);
    mostrar();
  });
});

app.addEventListener('change', (event) => {
  if (!event.target.matches('select[data-action="filtrar"]')) return;

  filtre = event.target.value;
  mostrar();
  app.querySelector('#filtre')?.focus();
});

iniciarRouter(mostrar);
ambControlErrors(inicialitzar);