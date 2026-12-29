// Servidor simulado: responde a /api/* dentro del navegador, con datos ficticios.
(() => {
  const real = window.fetch.bind(window);
  const K = 'vtg-demo';
  const leer = () => { try { return JSON.parse(sessionStorage.getItem(K)) || {}; } catch { return {}; } };
  const guardar = (s) => sessionStorage.setItem(K, JSON.stringify(s));
  const RUTAS = { AIESEC: 'aiesec', CLUBIN: 'clubin', CLUBMERC: 'clubmerc', GPG: 'gpg', NEXOS: 'nexos', NOVA: 'nova', OE: 'oe', PARTNERS: 'partners', SERES: 'seres', SPIE: 'spie', TUTORES: 'tutores', TVU: 'tvu', 'UN SOCIETY': 'unsociety' };
  const TABLA = { clubin: 'club_in', clubmerc: 'club_merc', unsociety: 'un' };
  const GRUPOS = { nova: 64, aiesec: 58, club_in: 51, tutores: 47, nexos: 44, oe: 39, partners: 36, seres: 33, gpg: 31, tvu: 28, spie: 22, club_merc: 20, un: 17 };
  const DIAS = [['2026-07-21', 38], ['2026-07-22', 74], ['2026-07-23', 91], ['2026-07-24', 57], ['2026-07-27', 42], ['2026-07-28', 18]];
  const HORAS = [[8, 14], [9, 31], [10, 46], [11, 52], [12, 38], [13, 33], [14, 41], [15, 36], [16, 21], [17, 8]];
  const SEM = [[1, 118], [2, 63], [3, 47], [4, 34], [5, 24], [6, 16], [7, 10], [8, 5], [9, 3]];
  const PRE = { 'Ingeniería de Sistemas': 52, 'Administración de Negocios': 47, 'Negocios Internacionales': 39, 'Mercadeo': 34, 'Finanzas': 29, 'Ingeniería de Producción': 26, 'Comunicación Social': 23, 'Ingeniería Mecánica': 19, 'Psicología': 16, 'Diseño Interactivo': 14, 'Derecho': 12, 'Economía': 9 };
  const TOTAL = 320;
  const grupos = (s) => { const g = { ...GRUPOS }; (s.inscrito || []).forEach((x) => { g[TABLA[x] || x] += 1; }); return Object.entries(g).map(([grupo, cantidad]) => ({ grupo, cantidad })).sort((a, b) => b.cantidad - a.cantidad); };
  const aviso = (type, message) => ({ notification: { type, message } });

  function responder(ruta, d, metodo) {
    const s = leer(); const ok = (b) => [200, b];
    if (ruta === '/api/cookieCheck') return s.correo ? ok({ message: 'Token válido' }) : [401, { message: 'Unauthorized' }];
    if (ruta === '/api/Data-Email') {
      const correo = String(d.email || '').trim().toLowerCase();
      if (!/@eafit\.edu\.co$/.test(correo)) return [400, aviso('error', 'El correo debe ser del dominio @eafit.edu.co.')];
      if (s.correo === correo) return ok({ ...aviso('info', 'Ya estás registrado. Bienvenido de nuevo.'), redirectUrl: s.nombre && s.pregrado ? '/groupslist' : s.nombre ? '/academic' : '/home' });
      guardar({ correo, inscrito: [] });
      return ok({ ...aviso('success', 'Información guardada con éxito.'), redirectUrl: '/home' });
    }
    if (ruta === '/api/Data-Personal') { guardar({ ...s, nombre: `${d.name} ${d.secondName}` }); return ok({ message: 'Información guardada con éxito.' }); }
    if (ruta === '/api/Data-Academic') { guardar({ ...s, pregrado: d.programs, segundo: d.secondaryPrograms, semestre: parseInt(d.semester ?? d.semestre, 10) || null }); return ok({ message: 'Información guardada con éxito.' }); }
    if (ruta === '/api/redirecting') {
      const g = RUTAS[Object.values(d).find((v) => RUTAS[v])];
      if (!g) return [400, aviso('error', 'Grupo no válido.')];
      if ((s.inscrito || []).includes(g)) return [400, aviso('error', 'Ya estás registrado/a en este grupo.')];
      return ok({ redirectUrl: `/groups/${g}` });
    }
    if (ruta.startsWith('/api/forms/')) {
      if (metodo === 'GET') return ok({ data: [{ day_of_week: 'Jueves', start_time: '10:00', capacity: 18 }, { day_of_week: 'Viernes', start_time: '14:00', capacity: 9 }] });
      let g = ruta.split('/').pop(); if (g === 'un') g = 'unsociety';
      const lista = s.inscrito || [];
      if (lista.includes(g)) return [400, { message: 'Ya estás registrado en este grupo.' }];
      guardar({ ...s, inscrito: [...lista, g] });
      return ok({ message: 'Formulario enviado con éxito.', ...aviso('success', 'Formulario enviado con éxito.') });
    }
    const yo = s.pregrado ? 1 : 0;
    switch (ruta.replace('/api/analytics/', '')) {
      case 'totalpersons': return ok({ total: TOTAL + yo });
      case 'groups': return ok(grupos(s));
      case 'top-group': return ok(grupos(s)[0]);
      case 'days': return ok(DIAS.map(([f, c], i) => ({ fecha: `${f}T05:00:00.000Z`, cantidad: c + (i === DIAS.length - 1 ? yo : 0) })));
      case 'hours': return ok(HORAS.map(([hora, c]) => ({ hora, cantidad: c + (hora === 11 ? yo : 0) })));
      case 'semester': return ok(SEM.map(([semestre, c]) => ({ semestre, cantidad: c + (semestre === s.semestre ? yo : 0) })));
      case 'undergrad': { const p = { ...PRE }; if (yo) p[s.pregrado] = (p[s.pregrado] || 0) + 1; return ok(Object.entries(p).map(([pregrado, cantidad]) => ({ pregrado, cantidad })).sort((a, b) => b.cantidad - a.cantidad)); }
    }
    return [404, { message: 'No disponible en la demo.' }];
  }

  window.fetch = async (url, opt = {}) => {
    const ruta = typeof url === 'string' ? url : url.url || String(url);
    if (!ruta.startsWith('/api/')) return real(url, opt);
    const [status, cuerpo] = responder(ruta, opt.body ? JSON.parse(opt.body) : {}, opt.method || 'GET');
    await new Promise((r) => setTimeout(r, 180));
    return new Response(JSON.stringify(cuerpo), { status, headers: { 'Content-Type': 'application/json' } });
  };
})();

// La franja de la demo no debe tapar el encabezado de estadísticas.
document.head.insertAdjacentHTML("beforeend", "<style>body > .bg-gradient-to-br { padding-top: 48px; }</style>");
