import './style.css';
import { Llistat } from './components/Llistat.js';
import { llistarIncidencies } from './services/incidenciesService.js';
import { llegirRuta, iniciarRouter } from './router.js';
import { escapar } from './utils/escapar.js';

const app = document.querySelector('#app');

function mostrar() {
  const ruta = llegirRuta(location.hash);

  if (ruta.vista === 'llistat') {
    app.innerHTML = Llistat(llistarIncidencies());
  } else if (ruta.vista === 'detall') {
    app.innerHTML = `
      <h2>Detall de la incidència ${escapar(ruta.id)}</h2>
      <p><a href="#/incidencies">Torna al llistat</a></p>`;
  } else {
    app.innerHTML = `
      <h2>Pàgina no trobada</h2>
      <p><a href="#/incidencies">Torna al llistat</a></p>`;
  }
}

iniciarRouter(mostrar);