export function llegirRuta(hash) {
  if (hash === '' || hash === '#' || hash === '#/') return { vista: 'llistat' };
  if (!hash.startsWith('#/')) return { vista: 'no-trobada' };

  const [seccio, id, ...resta] = hash.slice(2).split('/');

  if (seccio !== 'incidencies' || resta.length > 0) return { vista: 'no-trobada' };
  if (id === undefined) return { vista: 'llistat' };
  if (id === 'nova') return { vista: 'nova' };
  return { vista: 'detall', id };
}

// S'ha de cridar una sola vegada, en arrencar l'aplicació
export function iniciarRouter(mostrar) {
  window.addEventListener('hashchange', mostrar);
  mostrar();
}