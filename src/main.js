import './style.css';
import { Llistat } from './components/Llistat.js';
import { llistarIncidencies } from './services/incidenciesService.js';

const app = document.querySelector('#app');

app.innerHTML = Llistat(llistarIncidencies());