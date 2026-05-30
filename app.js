/* =========================================================
   MI DESTINO VIAJES — PLANNER DE CONTENIDOS
   app.js — Renderizado, edición inline, persistencia local
   ========================================================= */

const STORAGE_KEY = 'midestino_planner_v1';
const LAST_EDIT_KEY = 'midestino_planner_last_edit';

// Carga: localStorage o defaults
let DATA = loadData();

function loadData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.warn('Error leyendo localStorage, usando defaults:', e);
  }
  // Deep clone de los defaults
  return JSON.parse(JSON.stringify(DATA_DEFAULT));
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DATA));
    localStorage.setItem(LAST_EDIT_KEY, new Date().toISOString());
    showSaveIndicator();
    updateLastEdit();
  } catch (e) {
    console.error('Error guardando:', e);
    alert('No se pudo guardar. Posiblemente tu navegador tenga el almacenamiento lleno.');
  }
}

let saveTimer;
function debouncedSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveData, 500);
}

function showSaveIndicator() {
  const el = document.getElementById('saveIndicator');
  el.classList.add('show');
  clearTimeout(showSaveIndicator._t);
  showSaveIndicator._t = setTimeout(() => el.classList.remove('show'), 1500);
}

function updateLastEdit() {
  const el = document.getElementById('lastEdit');
  if (!el) return;
  const iso = localStorage.getItem(LAST_EDIT_KEY);
  if (!iso) { el.textContent = '—'; return; }
  const d = new Date(iso);
  el.textContent = d.toLocaleString('es-AR', { dateStyle: 'medium', timeStyle: 'short' });
}

// ============ TAB NAV ============
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    if (btn.dataset.tab === 'settings') updateLastEdit();
  });
});

// ============ HELPERS ============
function escapeHTML(str) {
  if (str == null) return '';
  return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function findPilar(id) {
  return DATA.pilares.find(p => p.id === id) || { nombre: id, color: '#888' };
}

function findPost(id) {
  return DATA.posts.find(p => p.id === id);
}

function statusClass(estado) {
  return 'estado-' + (estado || 'pendiente');
}

// Editable field helper - creates a textarea that auto-saves on input
function makeEditable(value, onChange, opts = {}) {
  const t = document.createElement('textarea');
  t.className = 'editable' + (opts.copy ? ' copy-area' : '') + (opts.compact ? ' compact' : '');
  t.value = value || '';
  t.rows = opts.rows || (opts.copy ? 5 : 2);
  t.addEventListener('input', () => {
    autoGrow(t);
    onChange(t.value);
    debouncedSave();
  });
  t.addEventListener('focus', () => autoGrow(t));
  // Crece automáticamente
  setTimeout(() => autoGrow(t), 0);
  return t;
}

function autoGrow(t) {
  t.style.height = 'auto';
  t.style.height = (t.scrollHeight + 2) + 'px';
}

// ============ METRICS ============
function renderMetrics() {
  const total = DATA.posts.length;
  const reels = DATA.posts.filter(p => p.formato.toUpperCase().includes('REEL')).length;
  const ads = DATA.posts.filter(p => p.tipo === 'ads').length;
  const publicados = DATA.posts.filter(p => p.estado === 'publicado').length;

  const cont = document.getElementById('metricsRow');
  cont.innerHTML = `
    <div class="metric"><div class="metric-label">Posts totales</div><div class="metric-value">${total}</div></div>
    <div class="metric accent"><div class="metric-label">Reels</div><div class="metric-value">${reels}</div></div>
    <div class="metric teal"><div class="metric-label">Apto para ads</div><div class="metric-value">${ads}</div></div>
    <div class="metric"><div class="metric-label">Publicados</div><div class="metric-value">${publicados}/${total}</div></div>
  `;
}

// ============ CALENDARIO ============
function renderCalendar() {
  const cont = document.getElementById('calendarBody');
  cont.innerHTML = '';

  // Agrupar por semana
  const weeks = {};
  DATA.posts.forEach(p => {
    if (!weeks[p.semana]) weeks[p.semana] = [];
    weeks[p.semana].push(p);
  });

  Object.keys(weeks).sort((a, b) => +a - +b).forEach(weekNum => {
    const group = document.createElement('div');
    group.className = 'week-group';

    const firstDate = new Date(weeks[weekNum][0].fecha);
    const lastDate = new Date(weeks[weekNum][weeks[weekNum].length - 1].fecha);
    const rangeStr = `${firstDate.getDate()}-${lastDate.getDate()} de ${firstDate.toLocaleString('es-AR', {month:'long'})}`;

    group.innerHTML = `
      <div class="week-title">
        <h3>Semana ${weekNum}</h3>
        <span class="count">${rangeStr}</span>
        <span class="count">${weeks[weekNum].length} posts</span>
      </div>
      <div class="posts-grid"></div>
    `;
    const grid = group.querySelector('.posts-grid');
    weeks[weekNum].forEach(post => grid.appendChild(renderPostCard(post)));
    cont.appendChild(group);
  });
}

function renderPostCard(post) {
  const pilar = findPilar(post.pilar);
  const fechaDate = new Date(post.fecha + 'T00:00:00');
  const dayName = fechaDate.toLocaleString('es-AR', { weekday: 'short' });

  const card = document.createElement('div');
  card.className = 'post-card';
  card.dataset.postId = post.id;

  card.innerHTML = `
    <div class="post-date">
      <div class="day">${dayName}</div>
      <div class="num">${fechaDate.getDate()}/${fechaDate.getMonth() + 1}</div>
    </div>
    <div class="post-body">
      <div class="post-meta">
        <span class="badge badge-pilar p-${pilar.id}">${pilar.nombre}</span>
        <span class="badge badge-format">${escapeHTML(post.formato)}</span>
        ${post.tipo === 'ads' ? '<span class="badge badge-ads">Apto Ads</span>' : '<span class="badge badge-organico">Orgánico</span>'}
        ${post.formato.toUpperCase().includes('REEL') ? '<span class="badge badge-reel">REEL</span>' : ''}
      </div>
      <div class="post-title">${escapeHTML(post.titulo)}</div>
      <div class="post-hook">${escapeHTML(post.hook)}</div>
    </div>
    <div class="post-actions">
      <select class="estado-select ${statusClass(post.estado)}" data-action="estado">
        <option value="pendiente" ${post.estado === 'pendiente' ? 'selected' : ''}>📋 Pendiente</option>
        <option value="produccion" ${post.estado === 'produccion' ? 'selected' : ''}>🎬 En producción</option>
        <option value="publicado" ${post.estado === 'publicado' ? 'selected' : ''}>✓ Publicado</option>
      </select>
    </div>
    <div class="post-detail"></div>
  `;

  // Estado select handler (don't expand)
  const select = card.querySelector('.estado-select');
  select.addEventListener('click', e => e.stopPropagation());
  select.addEventListener('change', e => {
    post.estado = e.target.value;
    e.target.className = 'estado-select ' + statusClass(post.estado);
    debouncedSave();
    renderMetrics();
  });

  // Expansion handler
  card.addEventListener('click', e => {
    if (e.target.closest('.estado-select') || e.target.closest('.post-detail')) return;
    if (card.classList.contains('expanded')) {
      card.classList.remove('expanded');
      card.querySelector('.post-detail').innerHTML = '';
    } else {
      // Cerrar otros
      document.querySelectorAll('.post-card.expanded').forEach(c => {
        c.classList.remove('expanded');
        c.querySelector('.post-detail').innerHTML = '';
      });
      card.classList.add('expanded');
      renderPostDetail(card.querySelector('.post-detail'), post);
    }
  });

  return card;
}

function renderPostDetail(container, post) {
  container.innerHTML = '';

  // TÍTULO / ÁNGULO
  addSection(container, 'Título / Ángulo del post', makeEditable(post.titulo, v => post.titulo = v, { rows: 1 }));

  // HOOK
  addSection(container, 'Hook de apertura', makeEditable(post.hook, v => post.hook = v, { compact: true, rows: 2 }));

  // OBJETIVO + TIPO + FORMATO (compactos)
  const meta = document.createElement('div');
  meta.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;';
  meta.appendChild(wrap('Objetivo', makeEditable(post.objetivo, v => post.objetivo = v, { rows: 1, compact: true })));
  meta.appendChild(wrap('Formato', makeEditable(post.formato, v => post.formato = v, { rows: 1, compact: true })));
  meta.appendChild(wrap('Tipo', makeSelect(post.tipo, [['organico','Orgánico'],['ads','Apto Ads']], v => { post.tipo = v; debouncedSave(); renderMetrics(); })));
  meta.appendChild(wrap('Pilar', makeSelect(post.pilar, DATA.pilares.map(p => [p.id, p.nombre]), v => { post.pilar = v; debouncedSave(); renderCalendar(); })));
  container.appendChild(meta);

  // COPY COMPLETO
  addSection(container, 'Copy para el post', makeEditable(post.copy, v => post.copy = v, { copy: true, rows: 7 }));

  // SLIDES (si es carrusel)
  if (post.slides && post.slides.length) {
    const sec = document.createElement('div');
    sec.className = 'detail-section';
    sec.innerHTML = `<div class="detail-label">Slides del carrusel</div>`;
    const list = document.createElement('div');
    list.className = 'slides-list';
    post.slides.forEach((s, idx) => {
      const item = document.createElement('div');
      item.className = 'slide-item';
      item.innerHTML = `<div class="slide-num">${s.num}</div>`;
      const ta = makeEditable(s.texto, v => post.slides[idx].texto = v, { rows: 2 });
      item.appendChild(ta);
      list.appendChild(item);
    });
    sec.appendChild(list);
    container.appendChild(sec);
  }

  // REEL DETAIL (si es reel)
  if (post.reel) {
    const reelBox = document.createElement('div');
    reelBox.className = 'reel-block';
    reelBox.innerHTML = `<div class="detail-label">🎬 Producción del Reel</div>`;

    reelBox.appendChild(wrap('Duración objetivo', makeEditable(post.reel.duracion, v => post.reel.duracion = v, { rows: 1, compact: true })));
    reelBox.appendChild(wrap('Voz en off (guion completo)', makeEditable(post.reel.vozEnOff, v => post.reel.vozEnOff = v, { copy: true, rows: 6 })));

    // B-roll list
    const brollSec = document.createElement('div');
    brollSec.className = 'detail-section';
    brollSec.innerHTML = `<div class="detail-label">B-roll a filmar / conseguir</div>`;
    const brollList = document.createElement('div');
    brollList.className = 'list-area';
    post.reel.broll.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'list-item-input';
      const ta = makeEditable(item, v => post.reel.broll[idx] = v, { rows: 1, compact: true });
      row.appendChild(ta);
      brollList.appendChild(row);
    });
    brollSec.appendChild(brollList);
    reelBox.appendChild(brollSec);

    // Texto en pantalla
    const txtSec = document.createElement('div');
    txtSec.className = 'detail-section';
    txtSec.innerHTML = `<div class="detail-label">Texto en pantalla (timing)</div>`;
    const txtList = document.createElement('div');
    txtList.className = 'list-area';
    post.reel.textoPantalla.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'list-item-input';
      const ta = makeEditable(item, v => post.reel.textoPantalla[idx] = v, { rows: 1, compact: true });
      row.appendChild(ta);
      txtList.appendChild(row);
    });
    txtSec.appendChild(txtList);
    reelBox.appendChild(txtSec);

    reelBox.appendChild(wrap('Música sugerida', makeEditable(post.reel.musica, v => post.reel.musica = v, { rows: 2, compact: true })));
    reelBox.appendChild(wrap('Notas de producción', makeEditable(post.reel.notasProduccion, v => post.reel.notasProduccion = v, { copy: true, rows: 4 })));

    container.appendChild(reelBox);
  }

  // VARIANTES A/B/C (si las hay)
  if (post.variantes && post.variantes.length) {
    const sec = document.createElement('div');
    sec.className = 'detail-section';
    sec.innerHTML = `<div class="detail-label">Variantes A/B/C de copy</div>`;
    const grid = document.createElement('div');
    grid.className = 'variantes-grid';
    post.variantes.forEach((v, idx) => {
      const card = document.createElement('div');
      card.className = 'variante-card';
      card.innerHTML = `<span class="variante-letra">${v.letra}</span><span class="variante-titulo">${escapeHTML(v.titulo)}</span>`;
      const ta = makeEditable(v.copy, val => post.variantes[idx].copy = val, { copy: true, rows: 4 });
      ta.style.marginTop = '10px';
      card.appendChild(ta);
      grid.appendChild(card);
    });
    sec.appendChild(grid);
    container.appendChild(sec);
  }

  // NOTAS GENERALES
  addSection(container, 'Notas para el equipo creativo / producción',
    wrapInDiv(makeEditable(post.notas || '', v => post.notas = v, { copy: true, rows: 3 }), 'notas-block'));
}

function addSection(container, label, ...elements) {
  const s = document.createElement('div');
  s.className = 'detail-section';
  s.innerHTML = `<div class="detail-label">${label}</div>`;
  elements.forEach(el => s.appendChild(el));
  container.appendChild(s);
  return s;
}

function wrap(label, el) {
  const div = document.createElement('div');
  div.className = 'detail-section';
  div.innerHTML = `<div class="detail-label">${label}</div>`;
  div.appendChild(el);
  return div;
}

function wrapInDiv(el, className) {
  const div = document.createElement('div');
  div.className = className;
  div.appendChild(el);
  return div;
}

function makeSelect(value, options, onChange) {
  const s = document.createElement('select');
  s.className = 'estado-select';
  s.style.padding = '8px 12px';
  s.style.fontSize = '13px';
  s.style.fontWeight = '500';
  options.forEach(([v, label]) => {
    const opt = document.createElement('option');
    opt.value = v;
    opt.textContent = label;
    if (v === value) opt.selected = true;
    s.appendChild(opt);
  });
  s.addEventListener('change', e => onChange(e.target.value));
  return s;
}

// ============ REELS TAB ============
function renderReels() {
  const cont = document.getElementById('reelsBody');
  cont.innerHTML = '';
  const reels = DATA.posts.filter(p => p.reel);
  reels.forEach(post => {
    const card = document.createElement('div');
    card.className = 'campaign'; // reuse style
    const pilar = findPilar(post.pilar);
    card.innerHTML = `
      <div class="campaign-header">
        <div>
          <h3>${escapeHTML(post.titulo)}</h3>
          <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <span class="badge badge-pilar p-${pilar.id}">${pilar.nombre}</span>
            <span class="badge badge-format">${escapeHTML(post.dia)}</span>
            <span class="badge badge-reel">REEL</span>
            ${post.tipo === 'ads' ? '<span class="badge badge-ads">Apto Ads</span>' : ''}
          </div>
        </div>
        <a href="#" data-jump="${post.id}" class="campaign-active" style="cursor:pointer;text-decoration:none;">Ver en calendario →</a>
      </div>
      <div class="campaign-meta">
        <div class="campaign-meta-item">
          <label>Duración objetivo</label>
          <div>${escapeHTML(post.reel.duracion)}</div>
        </div>
        <div class="campaign-meta-item">
          <label>Música</label>
          <div style="font-size:13px;color:var(--text-soft);">${escapeHTML(post.reel.musica)}</div>
        </div>
      </div>
      <div style="margin-top:16px;">
        <div class="detail-label" style="margin-bottom:8px;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);font-weight:600;">🎙 Voz en off (guion)</div>
        <div style="background:var(--bg-subtle);border-radius:var(--radius-sm);padding:14px 16px;white-space:pre-wrap;font-size:14px;line-height:1.6;">${escapeHTML(post.reel.vozEnOff)}</div>
      </div>
      <div style="margin-top:16px;display:grid;grid-template-columns:1fr 1fr;gap:16px;">
        <div>
          <div class="detail-label" style="margin-bottom:8px;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);font-weight:600;">🎥 B-roll</div>
          <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--text-soft);line-height:1.7;">
            ${post.reel.broll.map(b => `<li>${escapeHTML(b)}</li>`).join('')}
          </ul>
        </div>
        <div>
          <div class="detail-label" style="margin-bottom:8px;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);font-weight:600;">📝 Texto en pantalla</div>
          <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--text-soft);line-height:1.7;font-family:'Manrope',monospace;">
            ${post.reel.textoPantalla.map(t => `<li>${escapeHTML(t)}</li>`).join('')}
          </ul>
        </div>
      </div>
      <div style="margin-top:16px;" class="notas-block">
        <strong>Notas de producción:</strong> ${escapeHTML(post.reel.notasProduccion)}
      </div>
    `;
    cont.appendChild(card);
  });

  // Jump links
  cont.querySelectorAll('[data-jump]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const id = a.dataset.jump;
      document.querySelector('.nav-btn[data-tab="calendar"]').click();
      setTimeout(() => {
        const card = document.querySelector(`.post-card[data-post-id="${id}"]`);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (!card.classList.contains('expanded')) card.click();
        }
      }, 100);
    });
  });
}

// ============ PILLARS ============
function renderPillars() {
  const cont = document.getElementById('pillarsBody');
  cont.innerHTML = '';
  DATA.pilares.forEach(p => {
    const cardsCount = DATA.posts.filter(post => post.pilar === p.id).length;
    const card = document.createElement('div');
    card.className = 'pillar-card';
    card.style.setProperty('--pilar-color', p.color);
    card.innerHTML = `
      <h3>${escapeHTML(p.nombre)}</h3>
      <p class="desc">${escapeHTML(p.desc)}</p>
      <div class="stat"><strong>${cardsCount}</strong>posts en junio</div>
    `;
    cont.appendChild(card);
  });
}

// ============ ADS ============
function renderAds() {
  const cont = document.getElementById('adsBody');
  cont.innerHTML = '';
  DATA.campanasAds.forEach(c => {
    const camp = document.createElement('div');
    camp.className = 'campaign';
    camp.innerHTML = `
      <div class="campaign-header">
        <h3>${escapeHTML(c.nombre)}</h3>
        ${c.activa ? '<span class="campaign-active">● Activa</span>' : ''}
      </div>
      <div class="campaign-meta">
        <div class="campaign-meta-item">
          <label>Audiencia objetivo</label>
          <div>${escapeHTML(c.audiencia)}</div>
        </div>
        <div class="campaign-meta-item">
          <label>Objetivo de campaña</label>
          <div>${escapeHTML(c.objetivo)}</div>
        </div>
        <div class="campaign-meta-item">
          <label>CTA del botón</label>
          <div><strong>${escapeHTML(c.cta)}</strong></div>
        </div>
        <div class="campaign-meta-item">
          <label>Presupuesto sugerido</label>
          <div>${escapeHTML(c.presupuestoSugerido)}</div>
        </div>
      </div>
      <div class="campaign-pieces">
        <div class="pieces-title">Piezas creativas</div>
        ${c.piezas.map(pz => {
          const post = findPost(pz.postId);
          if (!post) return '';
          return `
            <div class="piece-item">
              <div class="piece-id">#${pz.postId}</div>
              <div>
                <div style="font-weight:500;color:var(--text);">${escapeHTML(post.titulo)}</div>
                <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${escapeHTML(post.dia)} · ${escapeHTML(post.formato)}</div>
              </div>
              <div style="font-size:12px;color:var(--text-soft);text-align:right;">${escapeHTML(pz.rol)}</div>
            </div>
          `;
        }).join('')}
      </div>
      ${c.notas ? `<div class="notas-block" style="margin-top:14px;"><strong>Estrategia:</strong> ${escapeHTML(c.notas)}</div>` : ''}
    `;
    cont.appendChild(camp);
  });
}

// ============ EXPORT / IMPORT / RESET ============
document.getElementById('btnExport').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(DATA, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `mi-destino-planner-${DATA.meta.mes.toLowerCase()}-${DATA.meta.anio}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('btnPrint').addEventListener('click', () => window.print());

document.getElementById('fileImport').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const imported = JSON.parse(ev.target.result);
      if (!imported.posts || !imported.pilares) throw new Error('Formato inválido');
      DATA = imported;
      saveData();
      renderAll();
      alert('Contenido importado correctamente.');
    } catch (err) {
      alert('Error al importar: ' + err.message);
    }
  };
  reader.readAsText(file);
  e.target.value = ''; // reset input
});

document.getElementById('btnReset').addEventListener('click', () => {
  if (!confirm('¿Seguro que querés restaurar todo al contenido por defecto? Vas a perder todos tus cambios.')) return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(LAST_EDIT_KEY);
  DATA = JSON.parse(JSON.stringify(DATA_DEFAULT));
  renderAll();
  alert('Contenido restaurado.');
});

// ============ INIT ============
function renderAll() {
  renderMetrics();
  renderCalendar();
  renderReels();
  renderPillars();
  renderAds();
  updateLastEdit();
}

renderAll();
