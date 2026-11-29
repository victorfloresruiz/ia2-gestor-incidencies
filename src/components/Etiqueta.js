import { escapar } from '../utils/escapar.js';

export function Etiqueta(tipus, valor) {
  const classe = valor === 'en procés' ? 'proces' : valor;
  return `<span class="etiqueta ${tipus}-${escapar(classe)}">${escapar(valor)}</span>`;
}