/* LOW BOGOT4 · lógica compartida: carrito, formato, header/footer */
const KEY = 'lowBogotaCarrito';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const cop = n => '$' + Math.round(n).toLocaleString('es-CO');
const byId = id => PRODUCTOS.find(p => p.id === id);

/* ---------- precios ---------- */
function precioDe(p, vi) {
  if (p.variantes && vi != null && p.variantes[vi]) return p.variantes[vi].precio ?? p.precio ?? null;
  return p.precio ?? null;
}
function precioDesde(p) {
  if (p.variantes) {
    const v = p.variantes.map(x => x.precio ?? p.precio).filter(x => x != null);
    if (!v.length) return null;
    return Math.min(...v);
  }
  return p.precio;
}
function htmlPrecio(p) {
  const pr = precioDesde(p);
  if (pr == null) return '<span class="consultar">Consultar precio</span>';
  const varia = p.variantes && new Set(p.variantes.map(x => x.precio ?? p.precio)).size > 1;
  return (varia ? '<small>desde </small>' : '') + cop(pr);
}

/* ---------- carrito ---------- */
function leer() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
}
function guardar(c) {
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
  pintarBadge();
}
function agregar(id, vi, qty) {
  const c = leer();
  const it = c.find(x => x.id === id && x.vi === vi);
  if (it) it.qty += qty; else c.push({ id, vi, qty });
  guardar(c);
}
function totalItems() { return leer().reduce((a, x) => a + x.qty, 0); }
function pintarBadge() {
  const n = totalItems();
  $$('.cart-badge').forEach(b => { b.textContent = n; b.style.display = n ? 'grid' : 'none'; });
}
function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 2200);
}
const img = (s, thumb) => (thumb ? 'thumb/' : 'img/') + s + '.jpg';

/* ---------- header / footer ---------- */
function montarLayout(activo) {
  document.body.insertAdjacentHTML('afterbegin', `
  <div class="topbar">ESTILO CALLEJERO · PIDE TODO POR WHATSAPP</div>
  <header>
    <div class="nav">
      <a href="index.html" class="logo"><img src="img/logo.jpg" alt="Low Bogot4 estilo callejero"></a>
      <nav class="links" id="links">
        <a href="index.html" class="${activo === 'tienda' ? 'on' : ''}">Tienda</a>
        <a href="index.html#catalogo">Catálogo</a>
        <a href="index.html#ubicacion">Ubicación</a>
        <a href="granizados/index.html">Granizados 🧊</a>
      </nav>
      <a href="carrito.html" class="cart-btn" aria-label="Carrito">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
        <span class="cart-badge" style="display:none">0</span>
      </a>
      <button class="hamb" aria-label="Menú" onclick="document.getElementById('links').classList.toggle('abierto')">☰</button>
    </div>
  </header>`);
  document.body.insertAdjacentHTML('beforeend', `
  <footer>
    <img src="img/logo.jpg" alt="Low Bogot4" class="flogo">
    <p>Low Bogot4 · Estilo callejero · Bogotá, Colombia</p>
    <p><a href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a> ·
       <a href="granizados/index.html">Urbann Icee 23 (granizados)</a></p>
  </footer>
  <a class="wa-float" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola Low Bogot4! Quiero información')}" target="_blank" rel="noopener" aria-label="WhatsApp">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5c.1-.1.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2z"/></svg>
  </a>`);
  pintarBadge();
}
