export function llegirRuta(hash) {
  if (hash === '' || hash === '#' || hash === '#/') return { vista: 'llistat' };
  if (!hash.startsWith('#/')) return { vista: 'no-trobada' };

  const [seccio, id, ...resta] = hash.slice(2).split('/');

  if (seccio !== 'incidencies' || resta.length > 1) return { vista: 'no-trobada' };
  if (resta.length === 1 && (resta[0] !== 'editar' || id === 'nova')) return { vista: 'no-trobada' };
  if (id === undefined) return { vista: 'llistat' };
  // "nova" es comprova abans d'interpretar el segment com un ID
  if (id === 'nova') return { vista: 'nova' };
  if (resta[0] === 'editar') return { vista: 'editar', id };
  return { vista: 'detall', id };
}

// S'ha de cridar una sola vegada, en arrencar l'aplicació
export function iniciarRouter(mostrar) {
  window.addEventListener('hashchange', mostrar);
  mostrar();
}