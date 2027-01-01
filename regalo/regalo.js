/* Plantilla «Regalo» de Fat Click. Construye la página entera con los datos del objeto NEGOCIO
   que cada regalo define en su index.html. Aquí no hay datos de ningún negocio.
   El marco (cabecera, títulos, botones, pie) es de Fat Click y usa assets/estilos.css.
   La marca del negocio solo aparece dentro de las maquetas.

   Claves opcionales de NEGOCIO (si falta el dato, el bloque no sale). Ejemplo completo: regalo/prueba-gimnasio/
   - tipo: 'peluqueria' (por defecto), 'gimnasio', 'clinica', 'taller' o 'bar'. Cambia los textos de reserva,
     el escaparate de la fachada, el símbolo y las seis aplicaciones. Cada texto se puede pisar en NEGOCIO.textos
     con la misma clave que tiene en TIPOS (reservar, reservarCorto, paraReservar, elige, vinilo, calle…).
   - marcaPropia: true quita el bloque «Tu marca» (fachada, logotipo y aplicaciones) cuando el negocio ya tiene la suya.
   - esEjemplo: true pone «Es un ejemplo con un negocio inventado.»; sin él sale el aviso de propuesta
     y el rótulo «Maqueta» sobre Instagram, Google y la web.
   - fotos: fotos reales del negocio, de su propia web (local, sala, web y las que usen las piezas de tipo «foto» y el reel).
   - simbolo: nombre de un dibujo de D (o simboloSVG con uno propio). aplicaciones: lista de seis (ver APS).
   - reserva.horas: ['10:00', …] o [['18:30', 'Fuerza'], …] cuando cada hora lleva su clase.
   - mensajes[i].icono, historia.pie, web.tituloServicios.
   - visto, cuentas y propuesta: los tres bloques nuevos. La propuesta sustituye al cierre. */
(function(){
'use strict';
var N = NEGOCIO, T_ = N.textos || {};
var W = '../../';                         // raíz de la web, vista desde regalo/<negocio>/
var IMG = W + 'assets/img/';
var $ = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var tel = N.telefono || '';
var REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var UID = 0;
var EJ = N.esEjemplo === true;            // negocio inventado: sale el aviso de ejemplo y no los rótulos de «Maqueta»
var MP = N.marcaPropia === true;
var V2 = N.acabado === 2;               // acabado con más detalle en las piezas: rótulo de oficio y ciudad, texto de apoyo, teléfono al pie y aros finos          // el negocio ya tiene su marca: no se le propone otra (sin fachada, logotipo ni aplicaciones)

/* ---------- Tipo de negocio ---------- */
// Lo que cambia de un oficio a otro. Cada regalo puede pisar cualquiera de estos textos en NEGOCIO.textos
// (misma clave) y elegir sus seis aplicaciones en NEGOCIO.aplicaciones.
var TIPOS = {
  peluqueria: {clientes: 'clientes', reservar: 'Pedir cita', reservarCorto: 'Pedir cita', paraReservar: 'pedir cita', elige: 'día y hora',
    pasoHora: 'Elige la hora', pasoHoraSub: 'Horas libres', enWeb: 'Citas en', vinilo: 'Con cita', calle: 'Del rótulo a la bolsa',
    historiaPie: 'Una historia con los huecos de la semana.', gfServicios: 'Servicios', webServicios: 'Qué hacemos',
    simbolo: 'peine', aplicaciones: ['tarjeta', 'cita', 'vinilo', 'bolsa', 'cartel', 'vale']},
  gimnasio: {clientes: 'socios', reservar: 'Reservar clase de prueba', reservarCorto: 'Reservar', paraReservar: 'reservar una clase de prueba', elige: 'día y clase',
    pasoHora: 'Elige la clase y la hora', pasoHoraSub: 'Clases con plaza', enWeb: 'Reservas en', vinilo: 'Ven a probar una clase', calle: 'Del rótulo a la camiseta',
    historiaPie: 'Una historia con las clases de la semana.', gfServicios: 'Servicios', webServicios: 'Qué hacemos',
    simbolo: 'pesa', aplicaciones: ['tarjeta', 'bono', 'vinilo', 'camiseta', 'cartel', 'pase']},
  clinica: {hablan: 'tus servicios, cómo se pide cita y dónde estás', clientes: 'pacientes', reservar: 'Pedir cita', reservarCorto: 'Pedir cita', paraReservar: 'pedir cita', elige: 'día y hora',
    pasoHora: 'Elige la hora', pasoHoraSub: 'Horas libres', enWeb: 'Citas en', vinilo: 'Con cita previa', calle: 'Del rótulo a la tarjeta de cita',
    historiaPie: 'Una historia con los huecos de la semana.', gfServicios: 'Servicios', webServicios: 'Qué hacemos',
    simbolo: 'cruz', aplicaciones: ['tarjeta', 'cita', 'vinilo', 'camiseta', 'cartel', 'bono']},
  taller: {clientes: 'clientes', reservar: 'Pedir cita', reservarCorto: 'Pedir cita', paraReservar: 'pedir cita', elige: 'día y hora',
    pasoHora: 'Elige la hora', pasoHoraSub: 'Horas libres', enWeb: 'Citas en', vinilo: 'Con cita previa', calle: 'Del rótulo a la ropa de trabajo',
    historiaPie: 'Una historia con los huecos de la semana.', gfServicios: 'Servicios', webServicios: 'Qué hacemos',
    simbolo: 'llave', aplicaciones: ['tarjeta', 'cita', 'vinilo', 'camiseta', 'cartel', 'hoja']},
  bar: {clientes: 'clientes', reservar: 'Reservar mesa', reservarCorto: 'Reservar', paraReservar: 'reservar mesa', elige: 'día y hora',
    pasoHora: 'Elige la hora', pasoHoraSub: 'Horas con mesa', enWeb: 'Reservas en', vinilo: 'Reserva tu mesa', calle: 'Del rótulo al posavasos',
    historiaPie: 'Una historia con lo que hay esta semana.', gfServicios: 'Carta', webServicios: 'Qué hay',
    simbolo: 'cubiertos', aplicaciones: ['tarjeta', 'posavasos', 'vinilo', 'camiseta', 'cartel', 'hoja']}
};
var TIPO = TIPOS[N.tipo] ? N.tipo : 'peluqueria', TP = TIPOS[TIPO];
function tx(k){ return T_[k] != null ? T_[k] : TP[k]; }
// Números escritos, para los títulos que cuentan cosas
var NUMS = ['cero', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
function num(n){ return NUMS[n] || String(n); }
function Num(n){ var t = num(n); return t.charAt(0).toUpperCase() + t.slice(1); }

// Escapa el texto y evita que el teléfono se parta en dos líneas
function esc(t){
  var h = String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; });
  return tel ? h.split(tel).join(tel.replace(/ /g, '&nbsp;')) : h;
}
function may(t){ return String(t).toLocaleUpperCase('es'); }
function slug(t){ return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

/* ---------- Colores y letras de la marca del negocio ---------- */
var cs = getComputedStyle(document.documentElement);
var C = [null, 1, 2, 3, 4].map(function(i){ return i ? cs.getPropertyValue('--marca-' + i).trim() : null; });
var FM = cs.getPropertyValue('--marca-letra').trim().replace(/"/g, "'");
var FT = (cs.getPropertyValue('--marca-texto').trim() || 'Figtree, sans-serif').replace(/"/g, "'");
function rgb(h){ h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map(function(i){ return parseInt(h.substr(i, 2), 16); }); }
function mix(a, b, t){ var A = rgb(a), B = rgb(b); return '#' + A.map(function(v, i){ return ('0' + Math.round(v + (B[i] - v) * t).toString(16)).slice(-2); }).join(''); }
function lum(h){ var c = rgb(h).map(function(v){ v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
// Con los colores suavizados, el acento no puede perderse sobre un fondo claro: se oscurece hacia --marca-1 hasta que se lee (contraste 3)
function contraste(a, b){ var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
function legible(c, bg){ if (!N.coloresSuavizados) return c; for (var t = 0; t < 1; t += .1){ var k = mix(c, C[1], t); if (contraste(k, bg) >= 3) return k; } return C[1]; }
if (N.coloresSuavizados) document.documentElement.style.setProperty('--marca-2c', legible(C[2], C[4]));
var NEGRO = '#000000', BLANCO = '#ffffff';

// La letra del negocio, si viene en archivo, se declara aquí (y luego viaja dentro de los PNG)
var FUENTES = [{f: 'Figtree', u: W + 'assets/fonts/figtree.woff2', w: '300 900', s: 'normal'}];
(function(){
  var L = (N.letras || [])[0] || {}, css = '';
  if (L.archivo) FUENTES.push({f: L.nombre, u: L.archivo, w: L.pesos || '400', s: 'normal'});
  if (L.cursiva) FUENTES.push({f: L.nombre, u: L.cursiva, w: L.pesos || '400', s: 'italic'});
  FUENTES.slice(1).forEach(function(x){
    css += "@font-face{font-family:'" + x.f + "';src:url(" + x.u + ") format('woff2');font-weight:" + x.w + ";font-style:" + x.s + ";font-display:swap}";
  });
  if (css){ var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); }
})();

/* ---------- Dibujos ---------- */
// Dibujos de 100 × 100 que usan currentColor, todos con el mismo trazo. Sirven para las historias destacadas
// (destacadas[i].dibujo) y, si el negocio no trae símbolo propio (simboloSVG), como símbolo de la marca (simbolo: 'pesa').
var TR = ' fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"';
var D = {
  peine: '<rect x="14" y="30" width="72" height="14" rx="4" fill="currentColor"/><g fill="currentColor"><rect x="18" y="44" width="4" height="28"/><rect x="27" y="44" width="4" height="28"/><rect x="36" y="44" width="4" height="28"/><rect x="45" y="44" width="4" height="28"/><rect x="54" y="44" width="4" height="28"/><rect x="63" y="44" width="4" height="28"/><rect x="72" y="44" width="4" height="28"/><rect x="81" y="44" width="4" height="28"/></g>',
  gota: '<path d="M50 10C50 10 22 44 22 62a28 28 0 0 0 56 0C78 44 50 10 50 10Z" fill="currentColor"/>',
  agenda: '<rect x="16" y="22" width="68" height="62" rx="8" fill="none" stroke="currentColor" stroke-width="7"/><path d="M16 42h68M34 12v18M66 12v18" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><circle cx="60" cy="62" r="7" fill="currentColor"/>',
  reloj: '<circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" stroke-width="7"/><path d="M50 30v21l14 9" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>',
  pin: '<path d="M50 90S22 62 22 40a28 28 0 0 1 56 0c0 22-28 50-28 50z" fill="none" stroke="currentColor" stroke-width="7"/><circle cx="50" cy="40" r="9" fill="currentColor"/>',
  pesa: '<path d="M31 50h38"' + TR + '/><rect x="19" y="27" width="13" height="46" rx="5" fill="currentColor"/><rect x="68" y="27" width="13" height="46" rx="5" fill="currentColor"/><rect x="7" y="37" width="9" height="26" rx="4" fill="currentColor"/><rect x="84" y="37" width="9" height="26" rx="4" fill="currentColor"/>',
  pulso: '<path d="M8 54h19l9-24 14 44 10-30 6 10h26"' + TR + '/>',
  corazon: '<path d="M50 85S15 63 15 38a18.5 18.5 0 0 1 35-8 18.5 18.5 0 0 1 35 8c0 25-35 47-35 47z"' + TR + '/>',
  llave: '<g transform="translate(4 4) scale(3.84)" fill="none" stroke="currentColor" stroke-width="1.82" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></g>',
  cubiertos: '<path d="M26 12v22a13 13 0 0 0 26 0V12M39 12v76M74 88V12c-10 8-14 22-14 40h14"' + TR + '/>',
  cruz: '<path d="M38 13h24v25h25v24H62v25H38V62H13V38h25z"' + TR + '/>',
  calendario: '<rect x="16" y="22" width="68" height="62" rx="8"' + TR + '/><path d="M16 42h68M34 12v18M66 12v18"' + TR + '/><g fill="currentColor"><circle cx="34" cy="57" r="4.5"/><circle cx="50" cy="57" r="4.5"/><circle cx="66" cy="57" r="4.5"/><circle cx="34" cy="71" r="4.5"/><circle cx="50" cy="71" r="4.5"/></g>',
  grupo: '<circle cx="50" cy="33" r="12"' + TR + '/><path d="M27 84c0-15 10-24 23-24s23 9 23 24"' + TR + '/><circle cx="19" cy="45" r="8"' + TR + '/><path d="M6 78c0-9 5-15 12-17"' + TR + '/><circle cx="81" cy="45" r="8"' + TR + '/><path d="M94 78c0-9-5-15-12-17"' + TR + '/>'
};
// Símbolo de la marca: el SVG propio del negocio; si no lo trae, un dibujo de la lista (simbolo) o el de su tipo
var SIMBOLO = N.simboloSVG || D[N.simbolo] || D[TP.simbolo];
D.simbolo = SIMBOLO;

/* ---------- Piezas pequeñas de dibujo ---------- */
// Texto en SVG. o: x, y, s (tamaño), f (color), l (línea o líneas), a (anclaje), i (cursiva), w (peso),
// t (true = letra de texto), ff (familia a mano), lh (interlínea), mw (ancho máximo), ls (espaciado), op (opacidad)
function T(o){
  var l = [].concat(o.l), lh = o.lh || 1.06;
  return '<text x="' + o.x + '" y="' + o.y + '" font-family="' + (o.ff || (o.t ? FT : FM)) + '" font-size="' + o.s + '" fill="' + o.f + '"' +
    (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.i ? ' font-style="italic"' : '') + ' font-weight="' + (o.w || (o.t ? 500 : 400)) + '"' +
    (o.ls ? ' letter-spacing="' + o.ls + '"' : '') + (o.op ? ' opacity="' + o.op + '"' : '') + (o.mw ? ' data-w="' + o.mw + '"' : '') + (V2 ? ' style="font-feature-settings:\'lnum\' 1"' : '') + '>' +
    l.map(function(t, k){ return '<tspan x="' + o.x + '"' + (k ? ' dy="' + lh + 'em"' : '') + '>' + esc(t) + '</tspan>'; }).join('') + '</text>';
}
// Símbolo de la marca colocado dentro de otro SVG
function sim(x, y, t, color){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + (t / 100) + ')" color="' + color + '">' + SIMBOLO + '</g>'; }
function simSVG(){ return '<svg viewBox="0 0 100 100" aria-hidden="true">' + SIMBOLO + '</svg>'; }
// Logotipo en HTML: vertical por defecto, «h» en horizontal
function logo(cls){ return '<span class="rg-lg' + (cls ? ' ' + cls : '') + '">' + simSVG() + '<span class="t"><b>' + esc(N.nombreCorto) + '</b><small>' + esc(N.oficio) + '</small></span></span>'; }

var I = {
  mas: '<path d="M12 5v14M5 12h14"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  rejilla: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 9.3h16M4 14.7h16M9.3 4v16M14.7 4v16"/>',
  reels: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M10 9v6l5-3z" fill="currentColor"/>',
  persona: '<circle cx="12" cy="9" r="3.5"/><path d="M5 20c1-4 4-5.5 7-5.5s6 1.5 7 5.5"/>',
  casa: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
  lupa: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  plus: '<rect x="4" y="4" width="16" height="16" rx="5"/><path d="M12 8.5v7M8.5 12h7"/>',
  corazon: '<path d="M12 20s-7-4.4-7-9.6A4 4 0 0 1 12 8a4 4 0 0 1 7 2.4C19 15.6 12 20 12 20z"/>',
  comentario: '<path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.2A8 8 0 1 1 20 11.5z"/>',
  avion: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  enlace: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  candado: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  tel: '<path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>',
  ruta: '<path d="M12 2.5l9.5 9.5-9.5 9.5L2.5 12z"/><path d="M9 14.5v-3.5h5.5M12.5 8.5L15 11l-2.5 2.5"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  globo: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  izq: '<path d="M14.5 5l-7 7 7 7"/>',
  der: '<path d="M9.5 5l7 7-7 7"/>',
  copiar: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  bajar: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  rayo: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
  micro: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  atras: '<path d="M15 5l-7 7 7 7"/>',
  pesa: '<path d="M8 12h8M5.5 7.5v9M18.5 7.5v9M2.5 10v4M21.5 10v4"/>',
  grupo: '<circle cx="9" cy="8.5" r="3"/><path d="M3 19c.6-3.4 3-5 6-5s5.4 1.6 6 5M16 5.8a3 3 0 0 1 0 5.6M18 14.4c1.7.7 2.7 2.3 3 4.6"/>',
  vuelve: '<path d="M2 5v6h6"/><path d="M4.5 15a8.5 8.5 0 1 0 2-8.8L2 11"/>',
  puntos: '<circle cx="12" cy="5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/>'
};
function ic(n, cls){ return '<svg class="rg-ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + '</svg>'; }
var ESTADO = '<svg viewBox="0 0 18 12" width="18" height="12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>' +
  '<svg viewBox="0 0 16 12" width="16" height="12" aria-hidden="true"><path d="M8 12l2.3-2.8a3.4 3.4 0 0 0-4.6 0zM3.3 6.8l1.5 1.8a5 5 0 0 1 6.4 0l1.5-1.8a7.4 7.4 0 0 0-9.4 0zM0.5 3.5L2 5.3a9.4 9.4 0 0 1 12 0l1.5-1.8a11.8 11.8 0 0 0-15 0z"/></svg>' +
  '<svg viewBox="0 0 26 12" width="26" height="12" aria-hidden="true"><rect x="0.5" y="0.5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="19" height="8" rx="2"/><rect x="23.5" y="4" width="2" height="4" rx="1" opacity=".5"/></svg>';
function estado(){ return '<div class="fono-estado"><b>9:41</b><span>' + ESTADO + '</span></div>'; }

function dib(n){ return '<svg viewBox="0 0 100 100" aria-hidden="true">' + (D[n] || SIMBOLO) + '</svg>'; }

/* ---------- Las piezas de Instagram (SVG de 1080 × 1350, las que se descargan) ---------- */
function esq(f){
  if (f === 1) return {bg: C[1], fg: C[4], ac: C[2], su: C[3]};
  if (f === 2) return {bg: C[2], fg: C[1], ac: C[4], su: C[1]};
  if (f === 3) return {bg: C[3], fg: C[1], ac: legible(mix(C[2], C[1], .38), C[3]), su: C[1]};
  return {bg: C[4], fg: C[1], ac: legible(C[2], C[4]), su: C[1]};
}
function piePieza(e){
  return '<path d="M80 1212H1000" stroke="' + e.fg + '" stroke-width="2" opacity=".3"/>' + sim(80, 1236, 58, e.ac) +
    T({x: 154, y: 1284, s: 46, f: e.fg, l: N.nombreCorto, mw: 420}) +
    T({x: 1000, y: 1280, s: 30, f: e.fg, l: '@' + N.usuario, a: 'end', t: 1, op: .78, mw: 400});
}
// Fotos reales del negocio, sacadas de su propia web: N.fotos = {clave: 'fotos/archivo.jpg'}.
// Claves con uso fijo: local (ficha de Google), sala (galería de Google) y web (portada de la web). Las demás, para las piezas.
var FOT = N.fotos || {}, NF = 0;
function rutaFoto(k){ return k ? (FOT[k] || (/[.\/]/.test(k) ? k : '')) : ''; }
function fotoReal(k){ return '<img class="rg-fr" src="' + esc(FOT[k]) + '" alt="Foto de ' + esc(N.nombre) + '" loading="lazy">'; }
// Una foto a sangre con un velo del color oscuro de la marca, para que el texto se lea encima
function fotoFondo(src, an, al, enc){
  var id = 'rgv' + (++NF);
  return '<image href="' + esc(src) + '" x="0" y="0" width="' + an + '" height="' + al + '" preserveAspectRatio="' + (enc || 'xMidYMid') + ' slice"/>' +
    '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + C[1] + '" stop-opacity=".62"/><stop offset=".26" stop-color="' + C[1] + '" stop-opacity=".2"/>' +
    '<stop offset=".5" stop-color="' + C[1] + '" stop-opacity=".42"/><stop offset=".78" stop-color="' + C[1] + '" stop-opacity=".9"/><stop offset="1" stop-color="' + C[1] + '" stop-opacity=".97"/></linearGradient></defs>' +
    '<rect width="' + an + '" height="' + al + '" fill="url(#' + id + ')"/>';
}
var PLANTILLAS = {
  // Una foto real del negocio con el titular encima (p.foto: clave de N.fotos; p.encuadre: xMidYMin, xMidYMax…)
  foto: function(p, e){
    var n = p.lineas.length, s = 168, yb = (p.sub ? 1004 : 1092) - (n - 1) * s * 1.04;
    return fotoFondo(rutaFoto(p.foto), 1080, 1350, p.encuadre) + sim(80, 84, 92, e.ac) +
      T({x: 76, y: yb, s: s, f: e.fg, l: p.lineas, lh: 1.04, mw: 930}) +
      (p.sub ? '<rect x="80" y="1062" width="110" height="6" fill="' + e.ac + '"/>' + T({x: 80, y: 1140, s: 44, f: e.fg, l: p.sub, t: 1, op: .92, mw: 900}) : '');
  },
  // Tipografía grande, con un aro de fondo
  titular: function(p, e){
    var n = p.lineas.length, s = 176, yb = (p.sub ? 1000 : 1090) - (n - 1) * s * 1.04;
    return '<circle cx="870" cy="250" r="330" fill="none" stroke="' + mix(e.bg, e.fg, .1) + '" stroke-width="92"/>' + sim(80, 84, 92, e.ac) +
      T({x: 76, y: yb, s: s, f: e.fg, l: p.lineas, lh: 1.04, mw: 930}) +
      (p.sub ? '<rect x="80" y="1062" width="110" height="6" fill="' + e.ac + '"/>' + T({x: 80, y: 1140, s: 44, f: e.fg, l: p.sub, t: 1, op: .9, mw: 900}) : '');
  },
  // Un signo de interrogación enorme y la pregunta en cursiva
  pregunta: function(p, e){
    return T({x: 1090, y: 1150, s: 1340, f: mix(e.bg, e.fg, .1), l: '?', a: 'end', i: 1}) + sim(80, 84, 92, e.ac) +
      T({x: 80, y: 470, s: 134, f: e.fg, l: p.lineas, i: 1, lh: 1.12, mw: 900}) +
      (p.sub ? T({x: 80, y: 1120, s: 44, f: e.fg, l: p.sub, t: 1, op: .9, mw: 900}) : '');
  },
  // Un número que llena la pieza
  dato: function(p, e){
    return T({x: 60, y: 660, s: 640, f: e.ac, l: p.numero, w: 500, ls: '-0.03em', mw: 940}) +
      T({x: 84, y: 812, s: 128, f: e.fg, l: p.unidad, i: 1, mw: 900}) +
      '<rect x="84" y="868" width="110" height="6" fill="' + e.fg + '"/>' +
      T({x: 84, y: 990, s: 82, f: e.fg, l: p.lineas, lh: 1.14, mw: 900});
  },
  // Una cita entre comillas y su remate en letra de texto
  cita: function(p, e){
    return T({x: 60, y: 372, s: 470, f: e.ac, l: '«'}) +
      T({x: 80, y: 560, s: 156, f: e.fg, l: p.lineas, i: 1, lh: 1.08, mw: 920}) +
      '<rect x="80" y="800" width="110" height="6" fill="' + e.ac + '"/>' +
      T({x: 80, y: 900, s: 58, f: e.fg, l: p.remate || [], t: 1, lh: 1.34, mw: 900});
  },
  // El símbolo de la marca, enorme y cortado por el borde
  simbolo: function(p, e){
    return '<svg x="0" y="0" width="1080" height="1200" viewBox="0 0 1080 1200" overflow="hidden">' + sim(330, 330, 1000, e.bg === C[1] ? mix(C[1], C[2], .9) : mix(e.bg, e.fg, .14)) + '</svg>' +
      T({x: 76, y: 262, s: 176, f: e.fg, l: p.lineas, lh: 1.04, mw: 930}) +
      (p.sub ? T({x: 80, y: 262 + (p.lineas.length - 1) * 183 + 96, s: 44, f: e.fg, l: p.sub, t: 1, op: .9, mw: 620}) : '');
  },
  // Titular y pasos numerados
  lista: function(p, e){
    var o = T({x: 78, y: 236, s: 120, f: e.fg, l: p.lineas, lh: 1.08, mw: 930}), y0 = 506;
    (p.pasos || []).forEach(function(t, i){
      var y = y0 + i * 170;
      o += '<path d="M80 ' + y + 'H1000" stroke="' + e.fg + '" stroke-width="2" opacity=".3"/>' +
        T({x: 84, y: y + 116, s: 108, f: e.ac, l: String(i + 1), i: 1}) +
        T({x: 220, y: y + 104, s: 56, f: e.fg, l: t, t: 1, w: 600, mw: 780});
    });
    return o;
  },
  // Titular y una tabla de dos columnas
  tabla: function(p, e){
    var o = sim(80, 84, 92, e.ac) + T({x: 76, y: 400, s: 160, f: e.fg, l: p.lineas, lh: 1.04, mw: 930}), y0 = 650;
    (p.filas || []).forEach(function(f, i){
      var y = y0 + i * 170;
      o += '<path d="M80 ' + y + 'H1000" stroke="' + e.fg + '" stroke-width="2" opacity=".3"/>' +
        T({x: 80, y: y + 112, s: 92, f: e.fg, l: f[0], i: 1, mw: 520}) +
        T({x: 1000, y: y + 104, s: 44, f: e.fg, l: f[1], a: 'end', t: 1, w: 600, mw: 380});
    });
    o += '<path d="M80 ' + (y0 + (p.filas || []).length * 170) + 'H1000" stroke="' + e.fg + '" stroke-width="2" opacity=".3"/>';
    if (p.sub) o += T({x: 80, y: 1120, s: 42, f: e.fg, l: p.sub, t: 1, op: .9, mw: 900});
    return o;
  },
  // Un arco con el titular dentro
  arco: function(p, e){
    var dentro = lum(e.fg) < .3 ? C[4] : C[1], sub = [].concat(p.sub || []);
    return '<path d="M170 1140V540a370 370 0 0 1 740 0v600z" fill="' + e.fg + '"/>' +
      '<path d="M206 1140V540a334 334 0 0 1 668 0v600" fill="none" stroke="' + e.bg + '" stroke-width="3" opacity=".7"/>' +
      sim(480, 330, 120, e.bg) +
      T({x: 540, y: 660, s: 128, f: dentro, l: p.lineas, a: 'middle', lh: 1.08, mw: 590}) +
      (sub.length ? T({x: 540, y: 920, s: 44, f: dentro, l: sub, a: 'middle', t: 1, lh: 1.32, op: .9, mw: 560}) : '');
  },
  // La pieza del centro de la cuadrícula: el logotipo
  logo: function(p, e){
    return '<rect x="46" y="46" width="988" height="1258" fill="none" stroke="' + C[2] + '" stroke-width="2.5" opacity=".8"/>' +
      sim(410, 330, 260, C[2]) + T({x: 540, y: 850, s: 230, f: C[4], l: N.nombreCorto, a: 'middle', mw: 860}) +
      T({x: 548, y: 950, s: 42, f: C[3], l: may(N.oficio), a: 'middle', t: 1, w: 600, ls: '0.34em', mw: 800});
  }
};

/* ---------- Acabado 2: las mismas piezas, con más detalle (NEGOCIO.acabado: 2) ---------- */
// Cada pieza lleva arriba el oficio y la ciudad, abajo el teléfono y el usuario, aros finos en vez de un aro grueso
// y un texto de apoyo: el que traiga (pieza.detalle) o las primeras frases de su pie de foto que quepan. pieza.detalle: false lo quita.
var ROT = N.rotulo || (String(N.oficio || '').charAt(0).toLocaleUpperCase('es') + String(N.oficio || '').slice(1));
var LIENZO = document.createElement('canvas').getContext('2d');
var ABREV = /^(c|dra?|avda|pza|sra?|n|núm|tel|aprox|pág|etc)\.$/i;
function oraciones(txt){
  var o = [], a = '';
  String(txt).split(/\s+/).forEach(function(w){
    if (!w) return;
    a = a ? a + ' ' + w : w;
    if (/[.!?]["»”)]?$/.test(w) && !ABREV.test(w)){ o.push(a); a = ''; }
  });
  if (a) o.push(a);
  return o;
}
function partir(txt, s, ancho){
  LIENZO.font = '500 ' + s + 'px ' + FT;
  // Un teléfono, un precio o un «n.º 6» no se parten entre dos líneas
  txt = String(txt).replace(/(\d) (?=\d)/g, '$1\u00a0').replace(/(\d) €/g, '$1\u00a0€').replace(/n\.º /g, 'n.º\u00a0').replace(/(^|[ (])(C|Dra?|Avda|Pza)\. /g, '$1$2.\u00a0');
  function corta(w){
    var pal = txt.split(/[ \n\t]+/), ls = [], l = '';
    pal.forEach(function(x){ var k = l ? l + ' ' + x : x; if (l && LIENZO.measureText(k).width * 1.04 > w){ ls.push(l); l = x; } else l = k; });
    if (l) ls.push(l);
    return ls;
  }
  var ls = corta(ancho);
  // Que la última línea no se quede en una palabra suelta: se estrecha un poco la caja mientras no añada líneas
  for (var k = 1; k <= 4 && ls.length > 1 && ls[ls.length - 1].length < 12; k++){
    var otra = corta(ancho * (1 - k * .07));
    if (otra.length !== ls.length) break;
    ls = otra;
  }
  return ls;
}
function apoyo(p, s, ancho, max, sinPregunta){
  if (p.detalle === false || max < 1) return [];
  if (p.detalle) return typeof p.detalle === 'string' ? partir(p.detalle, s, ancho) : p.detalle;
  var fr = oraciones(p.det || ''), t = '', ls = [];
  if (sinPregunta && fr.length > 1 && /\?["»”]?$/.test(fr[0])) fr.shift();
  for (var i = 0; i < fr.length; i++){
    var k = partir(t ? t + ' ' + fr[i] : fr[i], s, ancho);
    if (k.length > max) break;
    t = t ? t + ' ' + fr[i] : fr[i]; ls = k;
  }
  return ls;
}
function ondas(cx, cy, r0, n, paso, col, op){
  for (var i = 0, o = ''; i < n; i++) o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r0 + i * paso) + '" fill="none" stroke="' + col + '" stroke-width="2.5" opacity="' + (op * (1 - i / (n + .6))).toFixed(3) + '"/>';
  return o;
}
function raya(x, y, col){ return '<rect x="' + x + '" y="' + y + '" width="110" height="6" fill="' + col + '"/>'; }
// Marcas de corte en las esquinas y un foco de luz: la pieza deja de ser un color plano
function fondo2(e, tipo){
  var m = '<path d="M40 70V40H70M1010 40H1040V70M1040 1280V1310H1010M70 1310H40V1280" fill="none" stroke="' + (tipo === 'foto' ? '#fff' : e.fg) + '" stroke-width="2.5" opacity="' + (tipo === 'foto' ? '.6' : '.36') + '"/>';
  if (tipo === 'foto') return m;
  var id = 'rgl' + (++NF);
  return '<defs><radialGradient id="' + id + '" cx="0" cy="1" r=".78"><stop offset="0" stop-color="' + e.ac + '" stop-opacity=".3"/><stop offset="1" stop-color="' + e.ac + '" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="1080" height="1350" fill="url(#' + id + ')"/>' + m;
}
// Sello redondo de la marca, con el oficio y la ciudad alrededor
function sello(cx, cy, r, col, ang){
  var id = 'rgs' + (++NF), rt = r - 35, ri = r - 54, ts = ri * 1.22,
      txt = [ROT, N.ciudad || N.nombreCorto].map(may).join('  \u00b7  ') + '  \u00b7  ';
  return '<g transform="rotate(' + (ang || 0) + ' ' + cx + ' ' + cy + ')"><defs><path id="' + id + '" d="M' + cx + ' ' + (cy - rt) + 'a' + rt + ' ' + rt + ' 0 1 1 0 ' + (2 * rt) + 'a' + rt + ' ' + rt + ' 0 1 1 0 ' + (-2 * rt) + '"/></defs>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="3"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + ri + '" fill="none" stroke="' + col + '" stroke-width="1.8" opacity=".6"/>' +
    '<text font-family="' + FT + '" font-size="' + (r * .19).toFixed(1) + '" font-weight="700" fill="' + col + '" letter-spacing="3" data-circ="' + (2 * Math.PI * rt).toFixed(1) + '"><textPath href="#' + id + '">' + esc(txt) + '</textPath></text>' +
    sim(cx - ts / 2, cy - ts / 2, ts, col) + '</g>';
}
// Icono del tema de la publicación (horario, dónde, teléfono, cita), dentro de un aro
function tema(p){
  var t = [].concat(p.lineas || []).join(' ').toLowerCase(), tf = (p.filas || []).map(function(f){ return f.join(' '); }).join(' ');
  if (/horario|abrimos|abierto|lunes|martes|viernes|s\u00e1bado|\d:\d\d/.test(t) || /\d:\d\d/.test(tf)) return 'reloj';
  if (/d\u00f3nde|plaza|calle|paseo|avda|avenida|centros|parking|aparca|coche|llegar/.test(t)) return 'pin';
  if (/tel\u00e9fono|ll\u00e1ma|llama|whatsapp/.test(t)) return 'tel';
  if (/\bcita\b|reserva/.test(t)) return 'cal';
  return '';
}
function aro(cx, cy, k, e){
  return '<circle cx="' + cx + '" cy="' + cy + '" r="62" fill="none" stroke="' + e.fg + '" stroke-width="2.5" opacity=".45"/>' +
    '<g transform="translate(' + (cx - 33.6) + ' ' + (cy - 33.6) + ') scale(2.8)" fill="none" stroke="' + e.ac + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + I[k] + '</g>';
}
function anchoTexto(ls, fuente){
  LIENZO.font = fuente;
  return Math.max.apply(null, [0].concat([].concat(ls || []).map(function(t){ return LIENZO.measureText(t).width; }))) * 1.08;
}
function cabeza(e, sinSim){
  return (sinSim ? '' : sim(80, 84, 92, e.ac)) +
    T({x: 1000, y: 124, s: 30, f: e.fg, l: ROT, a: 'end', t: 1, w: 700, mw: 520}) +
    (N.ciudad ? T({x: 1000, y: 164, s: 30, f: e.fg, l: N.ciudad, a: 'end', t: 1, op: .72, mw: 520}) : '');
}
function piePieza2(e){
  return '<path d="M80 1212H1000" stroke="' + e.fg + '" stroke-width="2" opacity=".3"/>' + sim(80, 1236, 58, e.ac) +
    T({x: 154, y: 1284, s: 46, f: e.fg, l: N.nombreCorto, mw: 400}) +
    (tel ? T({x: 1000, y: 1264, s: 32, f: e.fg, l: tel, a: 'end', t: 1, w: 700, mw: 400}) + T({x: 1000, y: 1302, s: 26, f: e.fg, l: '@' + N.usuario, a: 'end', t: 1, op: .72, mw: 420})
         : T({x: 1000, y: 1280, s: 30, f: e.fg, l: '@' + N.usuario, a: 'end', t: 1, op: .78, mw: 400}));
}
// Titular abajo a la izquierda, con su dato y su texto de apoyo: sirve para «titular» y para «foto»
function titularBajo(p, e, conIcono){
  var n = p.lineas.length, s = 168, d = apoyo(p, 38, 880, 3), o = '', y = 1150, arriba = 0;
  if (d.length){ y -= (d.length - 1) * 52; o += T({x: 80, y: y, s: 38, f: e.fg, l: d, t: 1, lh: 1.37, op: .86, mw: 900}); arriba = y; y -= 82; }
  if (p.sub){ if (!d.length) y = 1140; o += T({x: 80, y: y, s: 46, f: e.fg, l: p.sub, t: 1, w: 700, mw: 900}); arriba = y; }
  if (arriba){ o += raya(80, arriba - 84, e.ac); y = arriba - 146; } else y = 1090;
  var yt = y - (n - 1) * s * 1.04, ic = conIcono ? tema(p) : '', yi = yt - s * .8 - 96;
  if (ic && yi - 62 >= 236) o += aro(142, yi, ic, e);
  return T({x: 76, y: yt, s: s, f: e.fg, l: p.lineas, lh: 1.04, mw: 930}) + o;
}
var PL2 = {
  foto: function(p, e){
    var id = 'rgt' + (++NF);
    return fotoFondo(rutaFoto(p.foto), 1080, 1350, p.encuadre) + '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + C[1] + '" stop-opacity=".78"/><stop offset="1" stop-color="' + C[1] + '" stop-opacity="0"/></linearGradient></defs>' +
      '<rect width="1080" height="340" fill="url(#' + id + ')"/>' + cabeza(e) + titularBajo(p, e);
  },
  titular: function(p, e){
    return '<circle cx="870" cy="250" r="330" fill="none" stroke="' + mix(e.bg, e.fg, .09) + '" stroke-width="92"/>' + ondas(870, 250, 416, 5, 44, e.fg, .2) + cabeza(e) + titularBajo(p, e, true);
  },
  pregunta: function(p, e){
    var n = p.lineas.length, yq = 450, yl = yq + (n - 1) * 150, max = Math.min(6, Math.floor((1150 - (yl + 166)) / 58) + 1), d = apoyo(p, 42, 880, max, true);
    return T({x: 1090, y: 1150, s: 1340, f: mix(e.bg, e.fg, .08), l: '?', a: 'end', i: 1}) + cabeza(e) +
      T({x: 80, y: yq, s: 134, f: e.fg, l: p.lineas, i: 1, lh: 1.12, mw: 900}) +
      (d.length ? raya(80, yl + 64, e.ac) + T({x: 80, y: yl + 166, s: 42, f: e.fg, l: d, t: 1, lh: 1.38, op: .92, mw: 900})
                : (p.sub ? T({x: 80, y: 1120, s: 44, f: e.fg, l: p.sub, t: 1, op: .9, mw: 900}) : ''));
  },
  dato: function(p, e){
    var d = apoyo(p, 36, 880, 3), y = 590, o = ondas(1010, 240, 150, 7, 50, e.fg, .2) + cabeza(e);
    o += T({x: 64, y: y, s: 500, f: e.ac, l: p.numero, w: 500, ls: '-0.03em', mw: 930});
    if (p.unidad){ y += 132; o += T({x: 84, y: y, s: 112, f: e.fg, l: p.unidad, i: 1, mw: 900}); }
    y += 46; o += raya(84, y, e.fg);
    y += 104; o += T({x: 84, y: y, s: 72, f: e.fg, l: p.lineas, lh: 1.14, mw: 900});
    if (d.length) o += T({x: 84, y: 1150 - (d.length - 1) * 50, s: 36, f: e.fg, l: d, t: 1, lh: 1.39, op: .88, mw: 900});
    var ys = p.unidad ? 930 : 850, wl = Math.max(anchoTexto(p.lineas, '400 72px ' + FM), p.unidad ? anchoTexto(p.unidad, 'italic 400 112px ' + FM) : 0);
    if (wl < 560 && ys + 128 < 1150 - d.length * 50 - 16) o += sello(850, ys, 128, e.fg, -10);
    return o;
  },
  cita: function(p, e){
    var hay = anchoTexto(p.remate, '500 58px ' + FT) < 560;
    return (hay ? ondas(850, 1000, 172, 6, 46, e.fg, .2) + sello(850, 1000, 128, e.fg, 8) : ondas(1010, 1010, 130, 7, 50, e.fg, .18)) + cabeza(e, true) + T({x: 60, y: 372, s: 470, f: e.ac, l: '«'}) +
      T({x: 80, y: 560, s: 156, f: e.fg, l: p.lineas, i: 1, lh: 1.08, mw: 920}) + raya(80, 800, e.ac) +
      T({x: 80, y: 900, s: 58, f: e.fg, l: p.remate || [], t: 1, lh: 1.34, mw: 900});
  },
  simbolo: function(p, e){
    var ys = 262 + (p.lineas.length - 1) * 183 + 96, d = apoyo(p, 36, 420, 5);
    return '<svg x="0" y="0" width="1080" height="1200" viewBox="0 0 1080 1200" overflow="hidden">' + sim(430, 480, 1000, e.bg === C[1] ? mix(C[1], C[2], .9) : mix(e.bg, e.fg, .14)) + '</svg>' +
      T({x: 76, y: 262, s: 176, f: e.fg, l: p.lineas, lh: 1.04, mw: 930}) +
      (p.sub ? T({x: 80, y: ys, s: 46, f: e.fg, l: p.sub, t: 1, w: 700, mw: 620}) : '') +
      (d.length ? raya(80, ys + 44, e.fg) + T({x: 80, y: ys + 126, s: 36, f: e.fg, l: d, t: 1, lh: 1.39, op: .92, mw: 440}) : '');
  },
  lista: function(p, e){
    var o = cabeza(e), y0 = 540;
    if (76 + anchoTexto(p.lineas[0], '400 110px ' + FM) < 850) o = ondas(938, 300, 100, 5, 46, e.fg, .17) + o + aro(938, 300, tema(p) || 'check', e);
    o += T({x: 78, y: 330, s: 110, f: e.fg, l: p.lineas, lh: 1.08, mw: 930});
    (p.pasos || []).forEach(function(t, i){
      var y = y0 + i * 152;
      o += '<path d="M80 ' + y + 'H1000" stroke="' + e.fg + '" stroke-width="2" opacity=".3"/>' +
        T({x: 84, y: y + 106, s: 98, f: e.ac, l: String(i + 1), i: 1}) +
        T({x: 220, y: y + 96, s: 54, f: e.fg, l: t, t: 1, w: 600, mw: 780});
    });
    return o + '<path d="M80 ' + (y0 + (p.pasos || []).length * 152) + 'H1000" stroke="' + e.fg + '" stroke-width="2" opacity=".3"/>';
  },
  tabla: function(p, e){
    var f = p.filas || [], ic = 76 + anchoTexto(p.lineas[0], '400 150px ' + FM) < 850 ? tema(p) : '',
        o = (ic ? ondas(938, 340, 100, 6, 46, e.fg, .17) : ondas(1010, 240, 150, 6, 50, e.fg, .16)) + cabeza(e) + (ic ? aro(938, 340, ic, e) : '') +
            T({x: 76, y: 384, s: 150, f: e.fg, l: p.lineas, lh: 1.04, mw: 930}), y0 = 610, fin = y0 + f.length * 150;
    f.forEach(function(x, i){
      var y = y0 + i * 150;
      o += '<path d="M80 ' + y + 'H1000" stroke="' + e.fg + '" stroke-width="2" opacity=".3"/>' +
        T({x: 80, y: y + 100, s: 86, f: e.fg, l: x[0], i: 1, mw: 520}) +
        T({x: 1000, y: y + 93, s: 44, f: e.fg, l: x[1], a: 'end', t: 1, w: 600, mw: 380});
    });
    o += '<path d="M80 ' + fin + 'H1000" stroke="' + e.fg + '" stroke-width="2" opacity=".3"/>';
    var d = apoyo(p, 36, 880, Math.floor((1156 - (fin + 76)) / 50) + 1);
    if (d.length) o += T({x: 80, y: fin + 76, s: 36, f: e.fg, l: d, t: 1, lh: 1.39, op: .88, mw: 900});
    else if (p.sub) o += T({x: 80, y: 1120, s: 42, f: e.fg, l: p.sub, t: 1, op: .9, mw: 900});
    return o;
  },
  arco: function(p, e){
    var dentro = lum(e.fg) < .3 ? C[4] : C[1], sub = [].concat(p.sub || []);
    return '<path d="M134 1140V540a406 406 0 0 1 812 0v600" fill="none" stroke="' + e.fg + '" stroke-width="2.5" opacity=".38"/>' +
      '<path d="M98 1140V540a442 442 0 0 1 884 0v600" fill="none" stroke="' + e.fg + '" stroke-width="2.5" opacity=".2"/>' +
      '<path d="M170 1140V540a370 370 0 0 1 740 0v600z" fill="' + e.fg + '"/>' +
      '<path d="M206 1140V540a334 334 0 0 1 668 0v600" fill="none" stroke="' + e.bg + '" stroke-width="3" opacity=".7"/>' +
      sim(480, 330, 120, e.bg) +
      T({x: 540, y: 660, s: 128, f: dentro, l: p.lineas, a: 'middle', lh: 1.08, mw: 590}) +
      (sub.length ? '<rect x="485" y="' + (660 + (p.lineas.length - 1) * 138 + 74) + '" width="110" height="5" fill="' + e.bg + '"/>' +
        T({x: 540, y: 660 + (p.lineas.length - 1) * 138 + 176, s: 46, f: dentro, l: sub, a: 'middle', t: 1, w: 600, lh: 1.32, mw: 560}) : '');
  },
  logo: function(p, e){
    return '<rect x="46" y="46" width="988" height="1258" fill="none" stroke="' + C[2] + '" stroke-width="2.5" opacity=".8"/>' +
      '<rect x="64" y="64" width="952" height="1222" fill="none" stroke="' + C[2] + '" stroke-width="1.5" opacity=".4"/>' +
      ondas(540, 460, 196, 5, 40, C[2], .34) +
      sim(410, 330, 260, C[2]) + T({x: 540, y: 850, s: 230, f: C[4], l: N.nombreCorto, a: 'middle', mw: 860}) +
      T({x: 548, y: 950, s: 42, f: C[3], l: may(N.oficio), a: 'middle', t: 1, w: 600, ls: '0.34em', mw: 800}) +
      (N.ciudad ? '<path d="M500 1150H580" stroke="' + C[2] + '" stroke-width="2.5"/>' + T({x: 540, y: 1216, s: 50, f: C[4], l: N.ciudad, a: 'middle', i: 1, op: .92, mw: 700}) : '');
  }
};
function pieza(p, cls){
  var e = esq(p.fondo || 1), tipo = PLANTILLAS[p.tipo] ? p.tipo : 'titular';
  if (tipo === 'foto'){ if (rutaFoto(p.foto)) e = esq(1); else tipo = 'titular'; }
  var alt = tipo === 'logo' ? 'Logotipo de ' + N.nombre : 'Imagen: ' + [].concat(p.numero || [], p.unidad || [], p.lineas || []).join(' ');
  return '<svg class="rg-pz' + (cls ? ' ' + cls : '') + '" viewBox="0 0 1080 1350" role="img" aria-label="' + esc(alt) + '">' +
    '<rect width="1080" height="1350" fill="' + e.bg + '"/>' + (V2 && tipo !== 'logo' && tipo !== 'foto' ? fondo2(e, tipo) : '') + (V2 && PL2[tipo] ? PL2[tipo] : PLANTILLAS[tipo])(p, e) +
    (V2 && tipo === 'foto' ? fondo2(e, tipo) : '') + (tipo === 'logo' ? '' : (V2 ? piePieza2(e) : piePieza(e))) + '</svg>';
}
var P = N.publicaciones;
if (V2) P.forEach(function(x){ if (x.pieza && x.pieza.det == null) x.pieza.det = x.texto || ''; });
var PORTADA = {tipo: 'logo', fondo: 1};

// Historia y portada de reel (SVG de 1080 × 1920)
function historia1(){
  var h = N.historia, o = '<svg class="rg-pz" viewBox="0 0 1080 1920" role="img" aria-label="Historia: ' + esc(h.lineas.join(' ')) + '">' +
    '<rect width="1080" height="1920" fill="' + C[3] + '"/><circle cx="930" cy="560" r="330" fill="none" stroke="' + mix(C[3], C[1], .1) + '" stroke-width="92"/>';
  if (V2){
    o += ondas(930, 560, 416, 5, 44, C[1], .2) + '<svg x="0" y="1180" width="1080" height="740" viewBox="0 1180 1080 740" overflow="hidden">' + sim(520, 1230, 800, mix(C[3], C[1], .07)) + '</svg>';
    if (N.ciudad){
      LIENZO.font = '700 44px ' + FT;
      var wc = Math.round(LIENZO.measureText(N.ciudad).width * 1.04) + 126;
      o += '<g transform="rotate(-3 200 330)"><rect x="80" y="286" width="' + wc + '" height="88" rx="44" fill="' + C[1] + '"/><g transform="translate(106 306) scale(.48)" color="' + C[2] + '">' + D.pin + '</g>' +
        T({x: 168, y: 346, s: 44, f: C[4], l: N.ciudad, t: 1, w: 700}) + '</g>';
    }
  }
  o += hBarras(0);
  o += '<circle cx="96" cy="150" r="46" fill="' + C[1] + '"/>' + sim(68, 122, 56, C[2]) + T({x: 164, y: 164, s: 40, f: C[1], l: N.usuario, t: 1, w: 700, mw: 600});
  o += T({x: 76, y: 640, s: 190, f: C[1], l: h.lineas, lh: 1.04, mw: 930});
  var y0 = 940;
  h.filas.forEach(function(f, i){
    var y = y0 + i * 190;
    o += '<path d="M80 ' + y + 'H1000" stroke="' + C[1] + '" stroke-width="2.5" opacity=".35"/>' +
      T({x: 80, y: y + 124, s: 104, f: C[1], l: f[0], i: 1, mw: 540}) + T({x: 1000, y: y + 116, s: 48, f: C[1], l: f[1], a: 'end', t: 1, w: 600, mw: 380});
  });
  o += '<path d="M80 ' + (y0 + h.filas.length * 190) + 'H1000" stroke="' + C[1] + '" stroke-width="2.5" opacity=".35"/>';
  o += '<g transform="rotate(-4 540 1520)"><rect x="300" y="1464" width="480" height="116" rx="26" fill="#fff"/><g transform="translate(340 1498) scale(2)" fill="none" stroke="' + C[1] + '" stroke-width="2.2" stroke-linecap="round">' + I.enlace + '</g>' +
    T({x: 412, y: 1540, s: 50, f: C[1], l: h.boton, t: 1, w: 800, mw: 330}) + '</g>';
  o += '<rect x="40" y="1760" width="800" height="104" rx="52" fill="none" stroke="' + C[1] + '" stroke-width="3" opacity=".6"/>' + T({x: 90, y: 1826, s: 40, f: C[1], l: 'Enviar mensaje', t: 1, op: .75}) +
    '<g transform="translate(900 1770) scale(3.4)" fill="none" stroke="' + C[1] + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + I.corazon + '</g>';
  return o + '</svg>';
}
// Piezas comunes de las pantallas de la historia
function hBarras(k){
  for (var i = 0, o = ''; i < 3; i++) o += '<rect x="' + (36 + i * 342) + '" y="60" width="' + (i < 2 ? 330 : 324) + '" height="7" rx="3.5" fill="#fff"' + (i > k ? ' opacity=".45"' : '') + '/>';
  return o;
}
function hCabeza(oscuro){
  return '<circle cx="96" cy="150" r="46" fill="' + (oscuro ? C[4] : C[1]) + '"/>' + sim(68, 122, 56, oscuro ? C[1] : C[2]) + T({x: 164, y: 164, s: 40, f: oscuro ? C[4] : C[1], l: N.usuario, t: 1, w: 700, mw: 600});
}
function hPie(col){
  return '<rect x="40" y="1760" width="800" height="104" rx="52" fill="none" stroke="' + col + '" stroke-width="3" opacity=".6"/>' + T({x: 90, y: 1826, s: 40, f: col, l: 'Enviar mensaje', t: 1, op: .75}) +
    '<g transform="translate(900 1770) scale(3.4)" fill="none" stroke="' + col + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + I.corazon + '</g>';
}
function hEnlace(txt, y, ang){
  return '<g transform="rotate(' + ang + ' 540 ' + (y + 58) + ')"><rect x="300" y="' + y + '" width="480" height="116" rx="26" fill="#fff"/><g transform="translate(340 ' + (y + 34) + ') scale(2)" fill="none" stroke="' + C[1] + '" stroke-width="2.2" stroke-linecap="round">' + I.enlace + '</g>' +
    T({x: 412, y: y + 76, s: 50, f: C[1], l: txt, t: 1, w: 800, mw: 330}) + '</g>';
}
// Plano dibujado con los colores de la marca
function plano(x, y, w, h){
  var id = 'rgp' + (++NF), k = w / 300, calle = mix(C[3], '#ffffff', .8);
  return '<defs><clipPath id="' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="36"/></clipPath></defs>' +
    '<g clip-path="url(#' + id + ')"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + mix(C[3], C[1], .1) + '"/>' +
    '<g transform="translate(' + x + ' ' + y + ') scale(' + k.toFixed(3) + ')">' +
    '<path d="M-10 52L310 30M-10 142L310 112M66 -10L92 210M214 -10L232 210" stroke="' + calle + '" stroke-width="17"/><path d="M-10 98L310 80M150 -10L160 210" stroke="' + calle + '" stroke-width="7"/>' +
    '<path d="M101 58l40-3.5 2.6 28-40 4z" fill="' + mix(C[3], C[2], .45) + '"/><path d="M243 124l70-7v60l-66 6z" fill="' + mix(C[3], C[1], .2) + '"/>' +
    '<g transform="translate(20 -30)"><path d="M150 66c-20 0-34 15-34 33 0 24 34 58 34 58s34-34 34-58c0-18-14-33-34-33z" fill="' + C[1] + '" stroke="#fff" stroke-width="3"/><g transform="translate(135 82) scale(.3)" color="' + C[2] + '">' + SIMBOLO + '</g></g>' +
    '</g></g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="36" fill="none" stroke="' + C[1] + '" stroke-width="2.5" opacity=".3"/>';
}
function historia2(){
  var dir = (N.direccion || N.ciudad || '').replace(/ ([A-ZÁÉÍÓÚÑ]), (\d)/g, '\u00a0$1,\u00a0$2'), lugar = N.localidad || N.ciudad, s = 54, dl = dir ? partir(dir, s, 900) : [];
  if (dl.length > 2){ s = 44; dl = partir(dir, s, 900).slice(0, 3); }
  var o = '<svg class="rg-pz" viewBox="0 0 1080 1920" role="img" aria-label="Historia: dónde estamos, ' + esc(dir) + '">' +
    '<rect width="1080" height="1920" fill="' + C[3] + '"/><circle cx="130" cy="1690" r="330" fill="none" stroke="' + mix(C[3], C[1], .1) + '" stroke-width="92"/>' + ondas(130, 1690, 416, 5, 44, C[1], .2) +
    hBarras(1) + hCabeza() + T({x: 76, y: 480, s: 190, f: C[1], l: ['Dónde', 'estamos'], lh: 1.04, mw: 930}) + plano(80, 790, 920, 520);
  if (lugar){
    LIENZO.font = '700 44px ' + FT;
    var wc = Math.round(LIENZO.measureText(lugar).width * 1.04) + 126;
    o += '<g transform="rotate(-4 200 800)"><rect x="110" y="748" width="' + wc + '" height="88" rx="44" fill="' + C[1] + '"/><g transform="translate(136 768) scale(.48)" color="' + C[2] + '">' + D.pin + '</g>' +
      T({x: 198, y: 808, s: 44, f: C[4], l: lugar, t: 1, w: 700}) + '</g>';
  }
  o += T({x: 80, y: 1408, s: s, f: C[1], l: dl, t: 1, w: 600, lh: 1.3, mw: 920}) + hEnlace('Cómo llegar', 1584, 3) + hPie(C[1]);
  return o + '</svg>';
}
function historia3(){
  var h = N.historia, bt = h.boton || 'Pedir cita', c = bt.indexOf(' '), bl = c > 0 ? [bt.slice(0, c), bt.slice(c + 1)] : [bt];
  var o = '<svg class="rg-pz" viewBox="0 0 1080 1920" role="img" aria-label="Historia: ' + esc(bt) + (tel ? ', ' + esc(tel) : '') + '">' +
    '<rect width="1080" height="1920" fill="' + C[1] + '"/><svg x="0" y="1040" width="1080" height="880" viewBox="0 1040 1080 880" overflow="hidden">' + sim(330, 1120, 980, mix(C[1], C[2], .14)) + '</svg>' +
    hBarras(2) + hCabeza(true) + sello(872, 392, 128, C[2], 12) + T({x: 76, y: 720, s: 200, f: C[4], l: bl, lh: 1.04, mw: 930});
  var y = 720 + (bl.length - 1) * 208;
  if (tel) o += raya(80, y + 76, C[2]) + T({x: 76, y: y + 250, s: 150, f: C[2], l: tel, w: 500, mw: 930});
  o += '<g transform="rotate(-2 540 1400)"><rect x="150" y="1262" width="780" height="290" rx="40" fill="#fff"/>' +
    T({x: 540, y: 1350, s: 56, f: C[1], l: '¿Alguna duda?', a: 'middle', t: 1, w: 800, mw: 680}) +
    '<rect x="200" y="1392" width="680" height="112" rx="24" fill="#EEEEF1"/>' + T({x: 540, y: 1462, s: 42, f: '#85858F', l: 'Escribe algo…', a: 'middle', t: 1, mw: 600}) + '</g>' +
    hEnlace(bt, 1604, 3) + hPie(C[4]);
  return o + '</svg>';
}
function historia(){
  if (!V2) return historia1();
  return '<div class="rg-hs" data-k="0" role="button" tabindex="0" aria-label="Historia de tres pantallas. Toca para ver la siguiente." style="display:grid;cursor:pointer">' +
    [historia1(), historia2(), historia3()].map(function(f, k){ return f.replace('<svg class="rg-pz"', '<svg class="rg-pz" style="grid-area:1/1;transition:opacity .3s' + (k ? ';opacity:0' : '') + '"'); }).join('') + '</div>';
}
function reel(){
  var r = N.reel, o = '<svg class="rg-pz" viewBox="0 0 1080 1920" role="img" aria-label="Portada del reel: ' + esc(r.lineas.join(' ')) + '">' +
    '<rect width="1080" height="1920" fill="' + C[1] + '"/>' + (rutaFoto(r.foto) ? fotoFondo(rutaFoto(r.foto), 1080, 1920, r.encuadre) :
    '<svg x="0" y="0" width="1080" height="1920" viewBox="0 0 1080 1920" overflow="hidden">' + sim(420, 700, 1100, mix(C[1], C[2], .9)) + '</svg>');
  o += T({x: 76, y: 420, s: 180, f: C[4], l: r.lineas, lh: 1.06, mw: 930});
  o += '<circle cx="180" cy="1180" r="98" fill="none" stroke="' + C[4] + '" stroke-width="6"/><path d="M152 1128v104l88-52z" fill="' + C[4] + '"/>';
  if (V2 && rutaFoto(r.foto)){ var idr = 'rgt' + (++NF); o = o.replace(/<text/, '<defs><linearGradient id="' + idr + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + C[1] + '" stop-opacity=".82"/><stop offset=".7" stop-color="' + C[1] + '" stop-opacity=".5"/><stop offset="1" stop-color="' + C[1] + '" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="760" fill="url(#' + idr + ')"/><text'); }
  if (V2) o += T({x: 80, y: 170, s: 38, f: C[4], l: ROT, t: 1, w: 700, mw: 700}) + (N.ciudad ? T({x: 80, y: 220, s: 38, f: C[4], l: N.ciudad, t: 1, op: .75, mw: 700}) : '') +
    '<circle cx="180" cy="1180" r="134" fill="none" stroke="' + C[4] + '" stroke-width="2.5" opacity=".42"/><circle cx="180" cy="1180" r="172" fill="none" stroke="' + C[4] + '" stroke-width="2.5" opacity=".22"/>' +
    '<rect x="40" y="1868" width="1000" height="6" rx="3" fill="#fff" opacity=".3"/><rect x="40" y="1868" width="300" height="6" rx="3" fill="#fff"/>';
  // interfaz del reel
  var lado = [['corazon', 1250], ['comentario', 1400], ['avion', 1550]];
  lado.forEach(function(x){ o += '<g transform="translate(948 ' + x[1] + ') scale(3.4)" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + I[x[0]] + '</g>'; });
  o += '<circle cx="96" cy="1690" r="44" fill="' + C[4] + '"/>' + sim(70, 1664, 52, C[1]) + T({x: 160, y: V2 && N.ciudad ? 1690 : 1704, s: 38, f: '#fff', l: N.usuario, t: 1, w: 700, mw: 560});
  if (V2){
    o += sello(912, 178, 96, C[4], 10) +
      (N.ciudad ? '<g transform="translate(158 1716) scale(1.3)" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity=".85">' + I.pin + '</g>' + T({x: 196, y: 1741, s: 30, f: '#fff', l: N.ciudad, t: 1, op: .85, mw: 500}) : '') +
      T({x: 60, y: 1794, s: 36, f: '#fff', l: r.pie, t: 1, op: .92, mw: 840}) +
      '<g transform="translate(58 1812) scale(1.3)" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity=".8"><circle cx="7" cy="18" r="2.5"/><circle cx="17" cy="16" r="2.5"/><path d="M9.5 18V6l10-2v12"/></g>' +
      T({x: 100, y: 1840, s: 28, f: '#fff', l: 'Audio original · ' + N.usuario, t: 1, op: .8, mw: 760});
  } else o += T({x: 60, y: 1800, s: 36, f: '#fff', l: r.pie, t: 1, op: .92, mw: 840});
  return o + '</svg>';
}

/* ---------- La fachada del local, antes y después ---------- */
// Lo que se ve por el escaparate cuando el local ya tiene su marca (268 × 278, el suelo empieza en 216)
function interior(){
  var A = mix(C[1], BLANCO, .14), B = mix(C[1], BLANCO, .06), V = '#C6D3CF', S = '#1d1d1d';
  if (TIPO === 'gimnasio') return '<rect x="154" y="64" width="9" height="152" fill="' + A + '"/><rect x="222" y="64" width="9" height="152" fill="' + A + '"/><rect x="144" y="212" width="98" height="8" rx="3" fill="' + A + '"/>' +
    '<rect x="124" y="114" width="136" height="7" rx="3.5" fill="' + V + '"/><rect x="134" y="92" width="12" height="50" rx="4" fill="' + C[2] + '"/><rect x="238" y="92" width="12" height="50" rx="4" fill="' + C[2] + '"/><rect x="124" y="102" width="8" height="30" rx="3" fill="' + B + '"/><rect x="252" y="102" width="8" height="30" rx="3" fill="' + B + '"/>' +
    '<ellipse cx="76" cy="236" rx="34" ry="6" fill="' + S + '"/><path d="M60 190a16 16 0 0 1 32 0" fill="none" stroke="' + B + '" stroke-width="8"/><circle cx="76" cy="208" r="24" fill="' + B + '"/><circle cx="68" cy="200" r="6" fill="#fff" opacity=".14"/>';
  if (TIPO === 'clinica') return '<rect x="170" y="60" width="72" height="72" rx="8" fill="#F1F4F3"/><path d="M198 76h16v14h14v16h-14v14h-16v-14h-14V90h14z" fill="' + C[1] + '"/>' +
    '<ellipse cx="112" cy="236" rx="86" ry="6" fill="' + S + '"/><path d="M52 182v46M172 182v46" stroke="' + A + '" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M30 170l-12-30h34l14 30z" fill="#E9EEF0"/><rect x="28" y="166" width="162" height="17" rx="8" fill="#E9EEF0"/><rect x="28" y="179" width="162" height="4" rx="2" fill="#000" opacity=".12"/>';
  if (TIPO === 'taller') return '<rect x="30" y="60" width="10" height="158" fill="' + A + '"/><rect x="228" y="60" width="10" height="158" fill="' + A + '"/>' +
    '<ellipse cx="134" cy="238" rx="92" ry="6" fill="' + S + '"/><rect x="72" y="206" width="26" height="30" rx="5" fill="' + S + '"/><rect x="170" y="206" width="26" height="30" rx="5" fill="' + S + '"/>' +
    '<path d="M62 220v-42l20-44h104l20 44v42z" fill="' + B + '"/><path d="M90 140h88l14 32H76z" fill="' + V + '" opacity=".85"/><rect x="62" y="196" width="144" height="6" fill="' + A + '"/>' +
    '<circle cx="84" cy="188" r="9" fill="#FFEBC0"/><circle cx="184" cy="188" r="9" fill="#FFEBC0"/><rect x="112" y="184" width="44" height="10" rx="3" fill="' + A + '"/>';
  if (TIPO === 'bar') return '<rect x="134" y="92" width="120" height="5" fill="' + A + '"/><rect x="144" y="62" width="12" height="30" rx="4" fill="' + C[2] + '"/><rect x="164" y="54" width="12" height="38" rx="4" fill="' + V + '"/><rect x="184" y="66" width="12" height="26" rx="4" fill="' + C[4] + '"/><rect x="204" y="58" width="12" height="34" rx="4" fill="' + C[2] + '"/><rect x="224" y="64" width="12" height="28" rx="4" fill="' + V + '"/>' +
    '<rect x="14" y="146" width="240" height="72" fill="' + B + '"/><rect x="8" y="138" width="252" height="11" rx="3" fill="' + C[2] + '"/>' +
    [64, 134, 204].map(function(x){ return '<rect x="' + (x - 3) + '" y="182" width="6" height="52" fill="' + S + '"/><rect x="' + (x - 18) + '" y="174" width="36" height="10" rx="5" fill="' + C[4] + '"/><rect x="' + (x - 12) + '" y="212" width="24" height="4" fill="' + S + '"/>'; }).join('');
  return '<path d="M160 216V104a44 44 0 0 1 88 0v112z" fill="#C6D3CF" stroke="' + C[2] + '" stroke-width="5"/><path d="M176 190l44-62M192 204l40-56" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>' +
    '<rect x="46" y="130" width="58" height="62" rx="16" fill="' + mix(C[1], BLANCO, .06) + '"/><rect x="38" y="184" width="76" height="20" rx="9" fill="' + mix(C[1], BLANCO, .14) + '"/><rect x="72" y="204" width="8" height="30" fill="#1d1d1d"/><ellipse cx="76" cy="238" rx="30" ry="6" fill="#1d1d1d"/>';
}
function fachada(des){
  var u = 'rgf' + (++UID);
  var M = des ? C[1] : '#AEB3B8', Mo = mix(M, NEGRO, .3), Mc = mix(M, BLANCO, .16);
  var o = '<svg class="rg-fach" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + (des ? 'La fachada con el rótulo nuevo' : 'La fachada con el rótulo de antes') + '">';
  o += '<defs><linearGradient id="' + u + 'c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + (des ? '#22302d' : '#5d666d') + '"/><stop offset="1" stop-color="' + (des ? '#101917' : '#454d54') + '"/></linearGradient>' +
    '<linearGradient id="' + u + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".26"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="' + u + 'l" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE7B0" stop-opacity=".6"/><stop offset="1" stop-color="#FFE7B0" stop-opacity="0"/></radialGradient></defs>';
  var cr = 'url(#' + u + 'c)';
  // pared de piedra, con sus hiladas
  o += '<rect width="1200" height="724" fill="' + (des ? '#E9E0D1' : '#E2DCD1') + '"/>';
  var j = '', k = 0;
  for (var y = 62; y < 650; y += 58){ j += 'M0 ' + y + 'H1200'; for (var x = (k % 2 ? 80 : 5); x < 1200; x += 150) j += 'M' + x + ' ' + y + 'v58'; k++; }
  o += '<path d="' + j + '" stroke="#D6CAB6" stroke-width="2" fill="none"/>';
  o += '<rect y="650" width="1200" height="74" fill="#CDC2AF"/><path d="M0 650H1200" stroke="#BDB19C" stroke-width="3"/>';
  // piso de arriba: dos balcones
  [445, 755].forEach(function(cx){
    o += '<rect x="' + (cx - 66) + '" y="-10" width="132" height="184" fill="#2B3236"/><rect x="' + (cx - 66) + '" y="-10" width="60" height="184" fill="#F4EEE3" opacity=".55"/>' +
      '<rect x="' + (cx - 71) + '" y="-10" width="142" height="189" fill="none" stroke="#F4EEE3" stroke-width="10"/><path d="M' + cx + ' -10V176" stroke="#F4EEE3" stroke-width="6"/>' +
      '<rect x="' + (cx - 96) + '" y="176" width="192" height="13" rx="2" fill="#B9AE9A"/>';
    var b = '';
    for (var i = 0; i <= 11; i++) b += 'M' + (cx - 88 + i * 16) + ' 92V176';
    o += '<path d="' + b + 'M' + (cx - 92) + ' 92H' + (cx + 92) + 'M' + (cx - 92) + ' 108H' + (cx + 92) + '" stroke="#23282b" stroke-width="3.5" fill="none"/>';
  });
  o += '<rect y="196" width="1200" height="14" fill="#F4EEE3"/><rect y="210" width="1200" height="6" fill="#000" opacity=".08"/>';
  // lado izquierdo: placa de la calle y ventana con reja
  if (N.calle) o += '<rect x="62" y="262" width="176" height="60" rx="5" fill="#F7F3EA" stroke="#2E4C86" stroke-width="4"/><rect x="70" y="270" width="160" height="44" rx="2" fill="none" stroke="#2E4C86" stroke-width="1.5"/>' +
    T({x: 150, y: 300, s: 21, f: '#2E4C86', l: N.calle, a: 'middle', ff: "Georgia,'Times New Roman',serif", w: 700, mw: 146});
  o += '<rect x="80" y="392" width="140" height="212" fill="#2B3236"/><rect x="75" y="387" width="150" height="222" fill="none" stroke="#F4EEE3" stroke-width="10"/><path d="M150 392V604M80 498H220" stroke="#F4EEE3" stroke-width="6"/>' +
    '<path d="M98 392V604M116 392V604M134 392V604M166 392V604M184 392V604M202 392V604" stroke="#23282b" stroke-width="3"/><rect x="66" y="609" width="168" height="12" fill="#B9AE9A"/>';
  // lado derecho: el portal de los vecinos
  o += '<path d="M984 724V420a86 86 0 0 1 172 0v304z" fill="#D8CCB8"/><path d="M996 724V420a74 74 0 0 1 148 0v304z" fill="#5E4334"/><path d="M1070 348V724" stroke="#48311f" stroke-width="4"/>' +
    '<path d="M1010 470h46v96h-46zM1084 470h46v96h-46zM1010 590h46v110h-46zM1084 590h46v110h-46z" fill="none" stroke="#48311f" stroke-width="3"/><circle cx="1060" cy="580" r="5" fill="#C9A45A"/>';
  // === el local ===
  o += '<rect x="290" y="222" width="620" height="502" fill="' + M + '"/>';
  // rótulo
  o += '<rect x="280" y="214" width="640" height="12" rx="2" fill="' + Mc + '"/><rect x="290" y="226" width="620" height="6" fill="' + Mo + '" opacity=".7"/><rect x="290" y="326" width="620" height="8" fill="' + Mo + '"/>';
  if (des){
    o += '<ellipse cx="600" cy="278" rx="260" ry="50" fill="url(#' + u + 'l)" opacity=".5"/>' +
      T({x: 602.5, y: 306, s: 78, f: mix(M, NEGRO, .55), l: N.nombreCorto, a: 'middle', w: 500, mw: 400}) + T({x: 600, y: 303, s: 78, f: C[2], l: N.nombreCorto, a: 'middle', w: 500, mw: 400}) +
      sim(318, 256, 46, C[2]) + sim(836, 256, 46, C[2]) +
      '<path d="M470 214v-12q0-14 14-14h10M730 214v-12q0-14-14-14h-10" fill="none" stroke="' + C[2] + '" stroke-width="4"/><rect x="492" y="181" width="26" height="11" rx="3" fill="' + C[2] + '"/><rect x="682" y="181" width="26" height="11" rx="3" fill="' + C[2] + '"/>';
  } else {
    o += '<rect x="300" y="232" width="600" height="92" fill="#ECEAE2" stroke="#8D9399" stroke-width="5"/><rect x="300" y="296" width="600" height="28" fill="#000" opacity=".05"/>' +
      T({x: 600, y: 299, s: 56, f: '#6F7C99', l: N.rotuloAntes, a: 'middle', ff: 'Arial,Helvetica,sans-serif', w: 700, ls: '5', mw: 540});
  }
  // escaparate
  o += '<rect x="338" y="348" width="268" height="278" fill="' + cr + '"/><svg x="338" y="348" width="268" height="278" viewBox="0 0 268 278" overflow="hidden">';
  if (des){
    o += '<rect width="268" height="278" fill="' + mix(C[3], NEGRO, .34) + '"/><rect y="216" width="268" height="62" fill="' + mix(C[1], NEGRO, .5) + '"/>' +
      '<circle cx="74" cy="60" r="84" fill="url(#' + u + 'l)"/><path d="M74 0v42" stroke="' + C[2] + '" stroke-width="2"/><circle cx="74" cy="56" r="15" fill="#FFEBC0"/>' + interior();
  } else {
    var p = '';
    for (var yy = 6; yy < 150; yy += 12) p += 'M0 ' + yy + 'H268';
    o += '<rect width="268" height="278" fill="#6A737A"/><path d="' + p + '" stroke="#C9CED2" stroke-width="6"/><path d="M250 0V200" stroke="#E6E8EA" stroke-width="2"/>' +
      '<g transform="rotate(4 90 220)"><rect x="40" y="186" width="104" height="62" fill="#EFE7A8"/><path d="M52 204h80M52 218h80M52 232h50" stroke="#8a8460" stroke-width="3"/></g>';
  }
  o += '</svg><path d="M338 348h92l-74 278h-18z" fill="#fff" opacity=".08"/><path d="M476 348h44l-74 278h-44z" fill="#fff" opacity=".05"/>';
  if (des) o += '<path d="M430 574h84" stroke="' + C[2] + '" stroke-width="1.5"/>' + T({x: 472, y: 606, s: 27, f: C[4], l: N.nombreCorto, a: 'middle', op: .95, mw: 200});
  o += '<rect x="324" y="334" width="296" height="306" fill="none" stroke="' + M + '" stroke-width="28"/>';
  if (des) o += '<rect x="342" y="656" width="260" height="50" fill="none" stroke="' + Mo + '" stroke-width="2.5"/><rect x="298" y="350" width="18" height="356" fill="none" stroke="' + Mo + '" stroke-width="2"/><rect x="628" y="350" width="18" height="356" fill="none" stroke="' + Mo + '" stroke-width="2"/><rect x="884" y="350" width="18" height="356" fill="none" stroke="' + Mo + '" stroke-width="2"/>';
  // puerta
  o += '<rect x="654" y="334" width="222" height="390" fill="' + Mo + '"/><rect x="666" y="346" width="198" height="42" fill="' + cr + '"/><rect x="666" y="396" width="198" height="328" fill="' + M + '"/><rect x="666" y="396" width="198" height="328" fill="none" stroke="' + Mc + '" stroke-width="1.5" opacity=".7"/>' +
    '<rect x="684" y="414" width="162" height="200" fill="' + cr + '"/><path d="M684 414h56l-56 160z" fill="#fff" opacity=".08"/>';
  if (des){
    if (N.numero) o += T({x: 765, y: 377, s: 26, f: C[2], l: N.numero, a: 'middle', w: 500});
    o += sim(752, 434, 26, C[4]) + '<path d="M738 472h54" stroke="' + C[2] + '" stroke-width="1.5"/>' +
      T({x: 765, y: 494, s: 12.5, f: C[4], l: [N.horario.split(',')[0], (N.horario.split(',')[1] || '').trim()], a: 'middle', t: 1, lh: 1.4, mw: 140}) +
      '<rect x="684" y="632" width="162" height="74" fill="none" stroke="' + Mo + '" stroke-width="2.5"/><rect x="700" y="486" width="3" height="98" fill="#000" opacity=".25"/><rect x="692" y="484" width="8" height="98" rx="4" fill="' + C[2] + '"/>';
  } else {
    o += '<g transform="rotate(-3 765 500)"><rect x="728" y="450" width="76" height="98" fill="#fff"/><path d="M738 468h56M738 484h56M738 500h40M738 516h56M738 532h30" stroke="#9aa0a6" stroke-width="3"/></g><rect x="684" y="560" width="162" height="9" fill="#7D848A"/>';
  }
  o += '<rect x="646" y="714" width="238" height="10" fill="#B9B1A2"/>';
  if (des){
    // banderola y macetas
    o += '<rect x="234" y="258" width="58" height="5" fill="#23282b"/><path d="M250 263v14" stroke="#23282b" stroke-width="3"/><circle cx="252" cy="317" r="38" fill="#000" opacity=".1"/><circle cx="250" cy="314" r="38" fill="' + M + '" stroke="' + C[2] + '" stroke-width="3"/>' + sim(229, 293, 42, C[2]);
    [637, 893].forEach(function(cx){
      o += '<path d="M' + (cx - 18) + ' 684h36l-5 40h-26z" fill="' + C[4] + '"/><path d="M' + (cx - 18) + ' 684h36v6h-36z" fill="' + mix(C[4], NEGRO, .12) + '"/><circle cx="' + cx + '" cy="664" r="26" fill="#4B6A47"/><circle cx="' + (cx - 8) + '" cy="655" r="11" fill="#6C8C63" opacity=".8"/>';
    });
  }
  // acera
  o += '<rect y="724" width="1200" height="76" fill="' + (des ? '#C9C3B7' : '#C2BEB6') + '"/><rect y="724" width="1200" height="26" fill="url(#' + u + 's)"/><path d="M0 764H1200M90 724v76M330 724v76M570 724v76M810 724v76M1050 724v76" stroke="#B3AC9F" stroke-width="2" fill="none"/>';
  if (des) o += '<ellipse cx="472" cy="738" rx="160" ry="14" fill="#FFE7B0" opacity=".22"/>';
  return o + '</svg>';
}

/* ---------- Otras aplicaciones de la marca ---------- */
function puerta(){
  var u = 'rgp' + (++UID), H = N.horarioDias || [], o = '<svg class="rg-ap" viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="El horario en vinilo sobre el cristal de la puerta">';
  o += '<defs><radialGradient id="' + u + '"><stop offset="0" stop-color="#FFE7B0" stop-opacity=".5"/><stop offset="1" stop-color="#FFE7B0" stop-opacity="0"/></radialGradient></defs>';
  o += '<rect width="600" height="720" fill="' + mix(C[1], NEGRO, .58) + '"/><rect x="330" y="150" width="270" height="420" fill="' + mix(C[3], NEGRO, .55) + '" opacity=".7"/><circle cx="450" cy="170" r="190" fill="url(#' + u + ')"/><circle cx="170" cy="110" r="120" fill="url(#' + u + ')" opacity=".6"/><rect y="590" width="600" height="130" fill="#000" opacity=".25"/>';
  o += sim(294, 84, 72, C[4]) + T({x: 330, y: 240, s: 66, f: C[4], l: N.nombreCorto, a: 'middle', mw: 360}) + T({x: 334, y: 278, s: 15, f: C[4], l: may(N.oficio), a: 'middle', t: 1, w: 600, ls: '0.34em', op: .85}) +
    '<path d="M220 312h220" stroke="' + C[2] + '" stroke-width="2"/>';
  H.forEach(function(f, i){
    var y = 362 + i * 62;
    o += T({x: 330, y: y, s: 22, f: C[4], l: f[0], a: 'middle', t: 1, w: 700, mw: 330}) + T({x: 330, y: y + 28, s: 22, f: C[4], l: f[1], a: 'middle', t: 1, op: .82, mw: 330});
  });
  var yf = 362 + H.length * 62;
  o += '<path d="M220 ' + (yf - 8) + 'h220" stroke="' + C[2] + '" stroke-width="2"/>' + T({x: 330, y: yf + 42, s: 32, f: C[4], l: tx('vinilo'), a: 'middle', i: 1, mw: tx('vinilo').length > 9 ? 340 : 0}) + T({x: 330, y: yf + 82, s: 25, f: C[2], l: tel, a: 'middle', t: 1, w: 700});
  // reflejos, marco y tirador
  o += '<path d="M72 40h170L72 560z" fill="#fff" opacity=".06"/><path d="M400 40h90L250 720h-90z" fill="#fff" opacity=".04"/>' +
    '<rect width="600" height="42" fill="' + C[1] + '"/><rect width="72" height="720" fill="' + C[1] + '"/><rect x="540" width="60" height="720" fill="' + C[1] + '"/><rect x="68" y="42" width="4" height="678" fill="' + mix(C[1], BLANCO, .2) + '"/><rect x="540" y="42" width="3" height="678" fill="' + mix(C[1], NEGRO, .4) + '"/><rect x="72" y="42" width="468" height="4" fill="' + mix(C[1], NEGRO, .4) + '"/>' +
    '<rect x="122" y="262" width="5" height="236" fill="#000" opacity=".3"/><rect x="88" y="282" width="20" height="10" fill="' + mix(C[2], NEGRO, .25) + '"/><rect x="88" y="462" width="20" height="10" fill="' + mix(C[2], NEGRO, .25) + '"/><rect x="104" y="258" width="16" height="238" rx="8" fill="' + C[2] + '"/><rect x="107" y="262" width="4" height="230" rx="2" fill="#fff" opacity=".35"/>';
  return o + '</svg>';
}
function bolsa(){
  var o = '<svg class="rg-ap" viewBox="0 0 520 600" role="img" aria-label="La bolsa con el logotipo">';
  o += '<ellipse cx="266" cy="562" rx="196" ry="15" fill="#000" opacity=".16"/><path d="M186 212C186 84 334 84 334 212" fill="none" stroke="' + mix(C[1], BLANCO, .3) + '" stroke-width="7"/>' +
    '<path d="M410 200l36 16 8 326-34 12z" fill="' + mix(C[1], NEGRO, .34) + '"/><path d="M428 208l12 338" stroke="' + mix(C[1], NEGRO, .5) + '" stroke-width="2"/>' +
    '<path d="M110 200H410L420 554H100Z" fill="' + C[1] + '"/><path d="M110 200h300l.6 20H109.4z" fill="' + mix(C[1], BLANCO, .1) + '"/><path d="M110 200h96L166 554h-66z" fill="#fff" opacity=".05"/>' +
    '<circle cx="186" cy="226" r="7" fill="' + C[2] + '"/><circle cx="334" cy="226" r="7" fill="' + C[2] + '"/><path d="M186 226C186 104 334 104 334 226" fill="none" stroke="' + C[4] + '" stroke-width="7" stroke-linecap="round"/>' +
    sim(222, 286, 76, C[2]) + T({x: 260, y: 442, s: 70, f: C[4], l: N.nombreCorto, a: 'middle', mw: 250}) + T({x: 264, y: 478, s: 14.5, f: C[3], l: may(N.oficio), a: 'middle', t: 1, w: 600, ls: '0.34em'});
  return (o + '</svg>');
}
function cartel(){
  var lin = T_.cartel || [N.horario], o = '<svg class="rg-ap" viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="El cartel de la acera">';
  o += '<rect width="600" height="480" fill="#E9E0D1"/><path d="M0 120H600M0 240H600M0 360H600M140 120v120M420 0v120M300 240v120M520 240v120" stroke="#D6CAB6" stroke-width="2.5" fill="none"/><rect y="392" width="600" height="88" fill="#CDC2AF"/>' +
    '<rect width="120" height="480" fill="' + C[1] + '"/><rect x="24" y="40" width="72" height="330" fill="none" stroke="' + mix(C[1], NEGRO, .3) + '" stroke-width="3"/><rect x="118" width="4" height="480" fill="' + mix(C[1], NEGRO, .4) + '"/>' +
    '<rect y="480" width="600" height="240" fill="#C9C3B7"/><rect y="480" width="600" height="30" fill="#000" opacity=".1"/><path d="M0 580H600M200 480v240M470 480v240" stroke="#B3AC9F" stroke-width="2.5" fill="none"/>' +
    '<ellipse cx="350" cy="652" rx="190" ry="20" fill="#000" opacity=".2"/><path d="M262 650L290 166M470 650L414 166" stroke="' + mix(C[1], NEGRO, .5) + '" stroke-width="13" stroke-linecap="round"/>' +
    '<path d="M206 624L246 150H446L486 624Z" fill="' + mix(C[1], BLANCO, .14) + '"/><path d="M226 606L262 168H430L466 606Z" fill="' + mix(C[1], NEGRO, .12) + '"/>' +
    '<rect x="208" y="622" width="16" height="30" fill="' + mix(C[1], NEGRO, .4) + '"/><rect x="468" y="622" width="16" height="30" fill="' + mix(C[1], NEGRO, .4) + '"/><rect x="312" y="140" width="68" height="14" rx="5" fill="' + C[2] + '"/>' +
    sim(316, 196, 60, C[2]) + T({x: 346, y: 340, s: 37, f: C[4], l: lin, a: 'middle', i: 1, lh: 1.28, mw: 176}) +
    '<path d="M310 430h72" stroke="' + C[2] + '" stroke-width="2"/>' + T({x: 346, y: 500, s: 46, f: C[2], l: N.nombreCorto, a: 'middle', mw: 180}) + T({x: 346, y: 548, s: 19, f: C[4], l: tel, a: 'middle', t: 1, w: 700});
  return o + '</svg>';
}
function camiseta(){
  var o = '<svg class="rg-ap" viewBox="0 0 520 600" role="img" aria-label="La camiseta con el logotipo">';
  o += '<ellipse cx="260" cy="566" rx="170" ry="13" fill="#000" opacity=".14"/>' +
    '<path d="M186 74C214 108 306 108 334 74L436 112 506 226 436 276 404 240V528a16 16 0 0 1-16 16H132a16 16 0 0 1-16-16V240L84 276 14 226 84 112Z" fill="' + C[1] + '"/>' +
    '<path d="M116 240L84 276 14 226 84 112 150 88Z" fill="#000" opacity=".12"/><path d="M404 240l32 36 70-50-70-114-66-24Z" fill="#000" opacity=".12"/>' +
    '<path d="M186 74C214 108 306 108 334 74" fill="none" stroke="' + mix(C[1], BLANCO, .22) + '" stroke-width="12" stroke-linecap="round"/><path d="M116 260v268M404 260v268" stroke="#fff" stroke-width="2" opacity=".06"/>' +
    '<path d="M150 150h60L170 544h-38a16 16 0 0 1-16-16V240z" fill="#fff" opacity=".04"/>' +
    sim(222, 196, 76, C[2]) + T({x: 260, y: 352, s: 68, f: C[4], l: N.nombreCorto, a: 'middle', mw: 236}) + T({x: 264, y: 388, s: 14.5, f: C[3], l: may(N.oficio), a: 'middle', t: 1, w: 600, ls: '0.34em', mw: 236});
  return o + '</svg>';
}
function toalla(){
  var o = '<svg class="rg-ap" viewBox="0 0 520 600" role="img" aria-label="La toalla con el logotipo">';
  o += '<rect x="60" y="70" width="400" height="14" rx="7" fill="#9aa0a6"/><circle cx="60" cy="77" r="13" fill="#7d848a"/><circle cx="460" cy="77" r="13" fill="#7d848a"/>' +
    '<ellipse cx="260" cy="566" rx="150" ry="11" fill="#000" opacity=".12"/>' +
    '<path d="M132 78h256v452a12 12 0 0 1-12 12H144a12 12 0 0 1-12-12z" fill="' + C[1] + '"/><path d="M132 78h256v36H132z" fill="#000" opacity=".2"/>' +
    '<path d="M132 78h70L176 542h-32a12 12 0 0 1-12-12z" fill="#fff" opacity=".05"/>' +
    '<rect x="132" y="452" width="256" height="12" fill="' + C[2] + '"/><rect x="132" y="476" width="256" height="5" fill="' + C[2] + '"/>' +
    sim(222, 190, 76, C[2]) + T({x: 260, y: 346, s: 64, f: C[4], l: N.nombreCorto, a: 'middle', mw: 220}) + T({x: 264, y: 380, s: 14, f: C[3], l: may(N.oficio), a: 'middle', t: 1, w: 600, ls: '0.34em', mw: 220});
  return o + '</svg>';
}
function posavasos(){
  var o = '<svg class="rg-ap" viewBox="0 0 520 600" role="img" aria-label="Los posavasos con el logotipo">';
  o += '<ellipse cx="206" cy="372" rx="150" ry="14" fill="#000" opacity=".12"/><circle cx="200" cy="214" r="152" fill="' + C[4] + '"/><circle cx="200" cy="214" r="136" fill="none" stroke="' + C[1] + '" stroke-width="2" opacity=".5"/>' +
    sim(128, 142, 144, C[1]) +
    '<ellipse cx="326" cy="556" rx="150" ry="14" fill="#000" opacity=".16"/><circle cx="320" cy="396" r="152" fill="' + C[1] + '"/><circle cx="320" cy="396" r="136" fill="none" stroke="' + C[2] + '" stroke-width="2.5"/>' +
    sim(294, 286, 52, C[2]) + T({x: 320, y: 420, s: 66, f: C[4], l: N.nombreCorto, a: 'middle', mw: 220}) + T({x: 323, y: 454, s: 13, f: C[3], l: may(N.oficio), a: 'middle', t: 1, w: 600, ls: '0.34em', mw: 200});
  return o + '</svg>';
}
function mapa(){
  return '<svg class="rg-ap" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="300" fill="#E8EEF1"/>' +
    '<path d="M-10 70L310 40M-10 190L310 150M70 -10L100 310M210 -10L230 310" stroke="#fff" stroke-width="18"/><path d="M-10 250L310 230M150 -10L160 310" stroke="#fff" stroke-width="9"/>' +
    '<path d="M112 84l86-8 6 60-88 10z" fill="#CFE5CF"/><path d="M240 170l70-8v70l-66 6z" fill="#F4E8C8"/>' +
    '<path d="M150 66c-20 0-34 15-34 33 0 24 34 58 34 58s34-34 34-58c0-18-14-33-34-33z" fill="' + C[1] + '" stroke="#fff" stroke-width="3"/><g transform="translate(135 82) scale(.3)" color="' + C[2] + '">' + SIMBOLO + '</g></svg>';
}

/* ---------- Calendario ---------- */
var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
var MES = N.mes, mesTxt = MESES[MES.numero - 1], diasMes = new Date(MES.anio, MES.numero, 0).getDate();
var FECHAS = [];  // día del mes de cada publicación
(function(){
  for (var d = MES.desde || 1; d <= diasMes && FECHAS.length < P.length; d++){
    var w = new Date(MES.anio, MES.numero - 1, d).getDay();
    if (w === 2 || w === 5) FECHAS.push(d);
  }
})();
function fechaPub(i){ var d = FECHAS[i]; return d ? {d: d, dia: DIAS[new Date(MES.anio, MES.numero - 1, d).getDay()]} : {d: '', dia: ''}; }

/* ====================================================================
   LA PÁGINA
   ==================================================================== */
var BLOQUES = [];
// id, nombre en la barra, nombre en el índice de la portada
if (N.visto) BLOQUES.push(['visto', 'Lo que hemos visto', 'Lo que hemos visto']);
if (N.cuentas) BLOQUES.push(['cuentas', 'Las cuentas', 'Las cuentas']);
if (!MP) BLOQUES.push(['marca', 'Marca', 'Tu marca']);
BLOQUES.push(
  ['instagram', 'Instagram', 'Tu Instagram'],
  ['google', 'Google', 'Tu ficha de Google'],
  ['web', 'Web', 'Tu web'],
  ['mensajes', 'Mensajes', 'Tus mensajes'],
  ['publicaciones', 'Publicaciones', Num(P.length) + ' publicaciones'],
  ['plan', 'Primeros pasos', 'Por dónde empezar']
);
// El último bloque: la propuesta con su precio, si el regalo la trae; si no, el cierre de siempre
var FIN = N.propuesta ? ['propuesta', 'Nuestra propuesta'] : ['cierre', '¿Te gusta?'];
// Lo que se avisa en la portada y antes del pie
var NOTA = EJ ? '<p class="rg-ej">Es un ejemplo con un negocio inventado.</p>' :
  '<p class="rg-ej">Propuesta preparada por Fat Click para ' + esc(N.nombre) + '. No es su web ni sus perfiles oficiales.</p>';
// Rótulo de las maquetas cuando el negocio es real
var MAQ = EJ ? '' : '<span class="rg-maq">Maqueta</span>';
// Titulares: cada línea va entera, y el salto cae donde se ha decidido (coma, punto o grupo de sentido)
function L(){ return Array.prototype.map.call(arguments, function(l){ return '<span class="rg-l">' + l + '</span>'; }).join(''); }
var masc = function(n, alt, cls){ return '<img class="rg-masc' + (cls ? ' ' + cls : '') + '" src="' + IMG + n + '.webp" alt="' + (alt || '') + '"' + (alt ? '' : ' aria-hidden="true"') + ' loading="lazy" width="900" height="880">'; };
var H = '';

/* --- cabecera: la de la web, tal cual --- */
var MENU = [['index.html', 'Inicio'], ['servicios.html', 'Servicios'], ['como-trabajamos.html', 'Cómo trabajamos'], ['precios.html', 'Packs'], ['demo.html', 'Demo en vivo']];
H += '<a class="skip" href="#contenido">Saltar al contenido</a>' +
  '<header class="top"><div class="wrap"><a class="logo" href="' + W + 'index.html" aria-label="Fat Click, inicio"><img src="' + IMG + 'fatclick-azul-y-rosa.webp" width="800" height="280" alt="Fat Click"></a>' +
  '<nav class="menu" aria-label="Principal">' + MENU.map(function(m){ return '<a href="' + W + m[0] + '">' + m[1] + '</a>'; }).join('') + '<a class="btn sm" href="' + W + 'contacto.html">Contacto</a></nav>' +
  '<button class="hamb" aria-expanded="false" aria-controls="movil" aria-label="Abrir menú"><span></span><span></span><span></span></button></div>' +
  '<nav class="movil" id="movil" aria-label="Menú móvil">' + MENU.map(function(m){ return '<a href="' + W + m[0] + '">' + m[1] + '</a>'; }).join('') + '<a href="' + W + 'contacto.html" class="btn">Contacto</a></nav></header>' +
  // índice del regalo: barra flotante abajo, con el bloque en el que estás
  '<nav class="rg-nav' + (BLOQUES.length > 7 ? ' muchos' : '') + '" aria-label="Índice del regalo"><button type="button" class="rg-nav-b" aria-expanded="false" aria-controls="rg-nav-l"><i aria-hidden="true">' + ic('menu') + '</i><span><b>Índice</b><small></small></span></button>' +
  '<ol id="rg-nav-l">' + BLOQUES.map(function(b){ return '<li><a href="#' + b[0] + '" data-ir="' + b[0] + '">' + b[1] + '</a></li>'; }).join('') + '<li><a href="#' + FIN[0] + '" data-ir="' + FIN[0] + '">' + FIN[1] + '</a></li></ol><u class="rg-nav-p" aria-hidden="true"></u></nav><main id="contenido">';

/* --- portada --- */
H += '<section class="hero rg-hero"><div class="wrap"><div>' +
  '<h1>' + L('Tu regalo,', '<span class="am">' + esc(N.nombre) + '</span>') + '</h1>' +
  '<p class="sub">Esto es lo que haría un equipo que te lo lleva todo: ' + (MP ? '' : 'tu marca, ') + 'tu Instagram, tu ficha de Google, tu web y las publicaciones de un mes. Es gratis y es tuyo. Puedes usarlo aunque no nos contrates.</p>' +
  '<ul class="rg-indice" aria-label="Qué hay dentro">' + BLOQUES.map(function(b){ return '<li><a href="#' + b[0] + '">' + b[2] + '</a></li>'; }).join('') + (N.propuesta ? '<li><a href="#propuesta">Nuestra propuesta</a></li>' : '') + '</ul>' +
  NOTA + '</div>' +
  '<div class="rg-escena" aria-hidden="true"><div class="rg-carta c1">' + pieza(P[1].pieza) + '</div><div class="rg-carta c2">' + pieza(PORTADA) + '</div><div class="rg-carta c3">' + pieza(P[2].pieza) + '</div>' +
  '<div class="rg-tj rg-tj-a rg-escena-tj">' + logo() + '</div><i class="rg-conf a"></i><i class="rg-conf b"></i><i class="rg-conf c"></i>' +
  '<img class="rg-escena-m" src="' + IMG + 'amarilla-salta-contorno.webp" alt="" width="900" height="962" fetchpriority="high"></div>' +
  '</div></section>';

/* --- Lo que hemos visto (solo si el regalo trae NEGOCIO.visto) --- */
var V = N.visto;
if (V) H += '<section id="visto" class="fondo rg-visto" data-bloque="visto"><div class="wrap"><div class="rg-cab3"><div><h2>' + L('Tu negocio,', 'visto como lo ve', 'un cliente nuevo.') + '</h2>' +
  (V.intro ? '<p class="intro">' + esc(V.intro) + '</p>' : '') + '</div><img class="rg-masc rg-vis-m" src="' + IMG + 'amarilla-cabeza.webp" alt="" aria-hidden="true" loading="lazy" width="600" height="787"></div>' +
  '<div class="rg-vis">' +
  ((V.bien || []).length ? '<div class="card rg-bien"><h3>Lo que ya haces bien</h3><ul class="lista corta">' + V.bien.map(function(b){ return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></div>' : '') +
  ((V.escapa || []).length ? '<div class="rg-esc"><h3>Por dónde se te escapa gente</h3><div class="rg-fugas">' + V.escapa.map(function(f){
    return '<article class="card rg-fuga"><h4>' + esc(f.titulo) + '</h4><p>' + esc(f.hecho) + '</p>' + (f.arreglo ? '<p class="rg-arr">' + ic('check') + '<span>' + esc(f.arreglo) + '</span></p>' : '') + '</article>';
  }).join('') + '</div></div>' : '') + '</div>' +
  (V.fecha ? '<p class="aviso-demo rg-mirado">Mirado el ' + esc(V.fecha) + ' en ' + esc(V.donde || 'tu ficha de Google, tu web y tu Instagram') + '.</p>' : '') + '</div></section>';

/* --- Las cuentas (solo si el regalo trae NEGOCIO.cuentas). Los números vienen escritos: aquí solo se pintan --- */
var Q = N.cuentas;
if (Q) H += '<section id="cuentas" class="rg-tinta rg-cuentas" data-bloque="cuentas"><div class="wrap"><h2>' + L('Las cuentas,', 'a la vista.') + '</h2>' +
  (Q.intro ? '<p class="intro">' + esc(Q.intro) + '</p>' : '') +
  '<div class="rg-cts">' + (Q.tarjetas || []).map(function(t){
    return '<article class="card rg-ct"><h3>' + esc(t.titulo) + '</h3><table class="rg-suma"><tbody>' + (t.filas || []).map(function(f){
      return '<tr><th scope="row">' + esc(f[0]) + '</th><td>' + (f[2] ? '<i>' + esc(f[2]) + '</i>' : '') + esc(f[1]) + '</td></tr>';
    }).join('') + '</tbody>' + (t.total ? '<tfoot><tr><th scope="row">' + esc(t.total[0]) + '</th><td>' + esc(t.total[1]) + '</td></tr></tfoot>' : '') + '</table>' +
      (t.nota ? '<p class="rg-ct-n">' + esc(t.nota) + '</p>' : '') + '</article>';
  }).join('') + '</div>' +
  (Q.aviso ? '<p class="rg-ct-a">' + esc(Q.aviso) + '</p>' : '') + '</div></section>';

/* --- 1. Tu marca, renovada --- */
if (!MP) H += '<section id="marca" data-bloque="marca"><div class="wrap"><h2>' + L('Tu marca,', 'renovada.') + '</h2>' +
  '<p class="intro">El nombre es el mismo. Lo que cambia es que el rótulo, la tarjeta y el perfil se reconocen como del mismo sitio. Arrastra la barra y compáralo.</p>' +
  '<div class="rg-comp" style="--p:50%"><div class="rg-comp-d">' + fachada(true) + '</div><div class="rg-comp-a">' + fachada(false) + '</div>' +
  '<span class="rg-comp-et a">Antes</span><span class="rg-comp-et d">Después</span><span class="rg-comp-tir" aria-hidden="true"><i>' + ic('izq') + ic('der') + '</i></span>' +
  '<input type="range" min="0" max="100" value="50" step="1" aria-label="Comparar la fachada de antes con la de después" aria-valuetext="Mitad antes, mitad después"></div>' +
  '<p class="aviso-demo">Con el dedo, con el ratón o con las flechas del teclado.</p></div></section>';

// logotipo, colores y letras
var VERS = [
  ['Principal', 'La de la tarjeta, la bolsa y la web.', 'v0', logo()],
  ['Sobre claro', 'En horizontal y a una tinta, para el sello, las facturas y los sitios estrechos.', 'v1', logo('h')],
  ['Sobre oscuro', 'La del rótulo y los fondos oscuros.', 'v2', logo()],
  ['Solo el símbolo', 'Para la foto de perfil. Se distingue también en pequeño, que es como se ve casi siempre.', 'v3', '<span class="rg-av g">' + simSVG() + '</span><span class="rg-av m">' + simSVG() + '</span><span class="rg-av p">' + simSVG() + '</span>']
];
if (!MP) H += '<section class="fondo rg-id" data-bloque="marca"><div class="wrap">' +
  '<div class="card rg-logos"><div class="rg-logos-t"><h3>El logotipo, <span class="nw">en sus cuatro versiones</span></h3><p>Una para cada sitio, y así nadie tiene que estirarlo ni recortarlo. Toca cada una para verla en grande.</p>' +
  '<div class="rg-vers" role="tablist" aria-label="Versiones del logotipo">' + VERS.map(function(v, i){
    return '<button type="button" role="tab" id="rg-vt' + i + '" aria-controls="rg-lienzo" aria-selected="' + (i ? 'false' : 'true') + '"' + (i ? ' tabindex="-1"' : '') + ' data-ver="' + i + '"><span class="rg-mini ' + v[2] + '">' + v[3] + '</span><b>' + v[0] + '</b></button>';
  }).join('') + '</div></div>' +
  '<div class="rg-lienzo-c"><div class="rg-lienzo" id="rg-lienzo" role="tabpanel" aria-labelledby="rg-vt0">' + VERS.map(function(v, i){ return '<div class="rg-ver ' + v[2] + (i ? '' : ' on') + '">' + v[3] + '</div>'; }).join('') + '</div>' +
  '<p class="rg-ver-nota" aria-live="polite">' + esc(VERS[0][1]) + '</p></div></div>' +
  '<div class="rg-id2"><div class="card"><h3>Cuatro colores</h3><p>Toca uno y se copia su código. Es lo que te va a pedir la imprenta.</p><ul class="rg-paleta">' +
  N.colores.map(function(c, i){
    var hex = C[i + 1].toUpperCase(), claro = lum(C[i + 1]) > .4;
    return '<li><button type="button" class="rg-color' + (claro ? ' cl' : '') + '" style="background:' + hex + '" data-copia="' + hex + '" data-hecho="Copiado" aria-label="Copiar el código de ' + esc(c.nombre) + ', ' + hex + '"><b>' + esc(c.nombre) + '</b><span>' + esc(c.uso || '') + '</span><code>' + hex + '</code><i data-rot>' + ic('copiar') + '<u>Copiar</u></i></button></li>';
  }).join('') + '</ul></div>' +
  '<div class="card"><h3>Dos letras</h3><p>Una con carácter para lo que se lee de lejos y otra clara para los datos.</p>' +
  (N.letras || []).map(function(l, i){
    return '<div class="rg-letra' + (i ? ' t' : '') + '"><span class="aa" aria-hidden="true">Aa</span><div><b>' + esc(l.nombre) + '</b><p class="abc" aria-hidden="true"><span>ABCDEFGHIJKLMN</span><span>ÑOPQRSTUVWXYZ</span><br><span>abcdefghijklmnñopqrstuvwxyz</span> <span>0123456789</span></p><p class="uso">' + esc(l.uso) + '</p></div></div>';
  }).join('') + '</div></div></div></section>';

// aplicaciones
var H2 = N.horarioDias || [];
var EST = (N.google && N.google.estado && N.google.estado[0]) ? N.google.estado : null;   // sin horario publicado no se inventa «Abierto»
var Wb = N.web;
var R = N.reserva;
var tarjetas = '<div class="rg-tjs"><div class="rg-tj rg-tj-r"><div class="n"><b>' + esc(N.nombreCorto) + '</b><small>' + esc(N.oficio) + '</small></div><p>' + esc(N.direccion) + '<br>' + esc(tel) + '<br>' + esc(N.horario) + '<br>@' + esc(N.usuario) + '</p><span class="rg-bd">' + simSVG() + '</span></div><div class="rg-tj rg-tj-a">' + logo() + '</div></div>';
// Tarjeta de la próxima cita (o de la próxima revisión). a.titulo, a.campos [[rótulo, valor]…] y a.aviso la cambian
function apCita(a){
  var campos = a.campos || [['Día', (R.diasLargos[R.dia] || '').toLowerCase()], ['Hora', R.hora], ['Para', R.servicio.toLowerCase()]];
  return '<div class="rg-citas"><div class="rg-cita atras"></div><div class="rg-cita">' + simSVG() + '<b>' + esc(a.titulo || (TIPO === 'taller' ? 'Tu próxima revisión' : 'Tu próxima cita')) + '</b><dl>' +
    campos.map(function(c){ return '<div><dt>' + esc(c[0]) + '</dt><dd>' + esc(c[1]) + '</dd></div>'; }).join('') + '</dl><p>' + esc(a.aviso || 'Si no puedes venir, avísanos:') + '<br><strong>' + esc(tel) + '</strong></p></div></div>';
}
// Vale con su sobre: sirve para el vale regalo y para el pase de prueba. a.etiqueta, a.titulo y a.campos lo cambian
function apVale(a, d){
  return '<div class="rg-vales"><div class="rg-sobre"><i></i></div><div class="rg-vale"><span class="arr">' + simSVG() + '<em>' + esc(a.etiqueta || d.etiqueta) + '</em></span><b>' + esc(a.titulo || d.titulo) + '</b><dl>' +
    (a.campos || d.campos).map(function(c){ return '<div><dt>' + esc(c) + '</dt><dd></dd></div>'; }).join('') + '</dl><span class="fir">' + esc(N.nombreCorto) + '</span></div></div>';
}
// Bono de sellos: a.titulo, a.casillas (cuántas), a.selladas (cuántas llevan ya el sello) y a.nota
function apBono(a, d){
  var n = a.casillas || d.casillas, hechas = a.selladas == null ? 3 : a.selladas, c = '';
  for (var i = 0; i < n; i++) c += '<li' + (i < hechas ? ' class="on">' + simSVG() : '>') + '</li>';
  return '<div class="rg-bonos"><div class="rg-bono atras"></div><div class="rg-bono"><div class="c">' + simSVG() + '<span><b>' + esc(a.titulo || d.titulo) + '</b><small>' + esc(N.nombreCorto) + '</small></span></div><ol style="--n:' + (n > 6 ? Math.ceil(n / 2) : n) + '">' + c + '</ol><p>' + esc(a.nota || d.nota) + '</p></div></div>';
}
// Hoja con membrete: a.titulo y a.filas [[nombre, texto]…]. Sirve de carta, de presupuesto o de informe
function apHoja(a, d){
  var filas = a.filas || (Wb.servicios || []);
  return '<div class="rg-hojas"><div class="rg-hoja-s"><i></i></div><div class="rg-hoja"><div class="m">' + logo('h') + '<span>' + esc(tel) + '</span></div><b>' + esc(a.titulo || d.titulo) + '</b><dl>' +
    filas.map(function(f){ return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1] || '') + '</dd></div>'; }).join('') + '</dl><p>' + esc(N.direccion) + '</p></div></div>';
}
// Cada aplicación devuelve [clases de la losa, dibujo, pie]. El pie se puede pisar con a.pie
var APS = {
  tarjeta: function(){ return ['l-tj', tarjetas, 'La tarjeta, por las dos caras.']; },
  cita: function(a){ return ['l-ci', apCita(a), TIPO === 'taller' ? 'La tarjeta de la próxima revisión.' : 'La tarjeta de la próxima cita.']; },
  vinilo: function(){ return ['sangre', puerta(), 'El horario, en vinilo sobre la puerta.']; },
  bolsa: function(){ return ['l-bo', bolsa(), 'La bolsa.']; },
  cartel: function(){ return ['sangre', cartel(), 'El cartel de la acera.']; },
  vale: function(a){ return ['l-va', apVale(a, {etiqueta: 'Vale regalo', titulo: T_.vale || 'Vale regalo', campos: ['Para', 'De parte de']}), 'El vale regalo, con su sobre.']; },
  pase: function(a){ return ['l-va', apVale(a, {etiqueta: 'Pase de prueba', titulo: TIPO === 'gimnasio' ? 'Vale por una clase' : 'Vale por una visita', campos: ['Para', 'Día']}), 'El pase de prueba, con su sobre.']; },
  bono: function(a){ var g = TIPO === 'gimnasio'; return ['l-bn', apBono(a, g ? {titulo: 'Bono de 10 clases', casillas: 10, nota: 'Un sello por clase.'} : {titulo: 'Bono de 5 sesiones', casillas: 5, nota: 'Un sello por sesión.'}), g ? 'El bono de clases.' : 'El bono de sesiones.']; },
  camiseta: function(){ return ['l-bo', camiseta(), {gimnasio: 'La camiseta.', clinica: 'El uniforme.', taller: 'La ropa de trabajo.', bar: 'La camiseta del equipo.'}[TIPO] || 'La camiseta.']; },
  toalla: function(){ return ['l-bo', toalla(), 'La toalla.']; },
  posavasos: function(){ return ['l-ps', posavasos(), 'Los posavasos.']; },
  hoja: function(a){ var d = {bar: ['Carta', 'La carta.'], taller: ['Presupuesto', 'El presupuesto, con tu membrete.'], clinica: ['Qué tratamos', 'La hoja de servicios, con tu membrete.']}[TIPO] || ['Servicios', 'La hoja de servicios, con tu membrete.']; return ['l-ho', apHoja(a, {titulo: d[0]}), d[1]]; }
};
var LOSAS = (N.aplicaciones || TP.aplicaciones).map(function(a, i){
  a = typeof a === 'string' ? {tipo: a} : a;
  if (!APS[a.tipo]) return null;
  var l = APS[a.tipo](a);
  return [(i === 0 || i === 5 ? 't2 ' : '') + l[0], l[1], a.pie || l[2]];
}).filter(Boolean);
if (!MP) H += '<section class="rg-azul" data-bloque="marca"><div class="wrap"><h2>' + L('En la calle,', 'todo a juego.') + '</h2>' +
  '<p class="intro">' + esc(tx('calle')) + ': así se ve la marca en lo que tus ' + esc(tx('clientes')) + ' tocan y en lo que ven al pasar por delante.</p>' +
  '<div class="rg-carr" data-carr><div class="rg-losas rg-pista" tabindex="0" role="group" aria-label="Aplicaciones de la marca">' + LOSAS.map(function(l){
    return '<figure class="rg-losa ' + l[0] + '"><div class="rg-losa-d">' + l[1] + '</div><figcaption>' + l[2] + '</figcaption></figure>';
  }).join('') + '<div class="rg-losa-m"><p class="rg-globo">Los archivos van listos para la imprenta y para el rotulista.</p>' + masc('amarilla-senala-contorno') + '</div></div>' + ctlCarr('aplicación') + '</div></div></section>';
function ctlCarr(que){ return '<div class="rg-ctl"><button type="button" class="rg-fl" data-carr-ant aria-label="Anterior ' + que + '">' + ic('izq') + '</button><span class="rg-cuenta" aria-live="polite"></span><button type="button" class="rg-fl" data-carr-sig aria-label="Siguiente ' + que + '">' + ic('der') + '</button></div>'; }

/* --- 2. Instagram --- */
var orden = [0, 1, 2, 3, 'p', 4, 5, 6, 7];
var perfil = '<div class="fono rg-fono"><span class="fono-isla"></span><div class="fono-pant rg-ig">' + estado() +
  '<div class="ig-top"><b>' + esc(N.usuario) + '</b><span>' + ic('plus') + ic('menu') + '</span></div>' +
  '<div class="ig-quien"><span class="rg-av">' + simSVG() + '</span><ul><li><b>' + orden.length + '</b>publicaciones</li><li><i></i>seguidores</li><li><i></i>seguidos</li></ul></div>' +
  '<div class="ig-bio"><b>' + esc(N.nombre) + '</b><span class="cat">' + esc(N.categoria) + '</span>' + N.bio.map(function(l){ return '<span>' + esc(l) + '</span>'; }).join('') + '<span class="url">' + ic('enlace') + esc(N.dominio) + '</span></div>' +
  '<div class="ig-bots"><span class="p">Seguir</span><span>Mensaje</span><span>' + esc(tx('reservarCorto')) + '</span></div>' +
  '<ul class="ig-dest">' + N.destacadas.map(function(d){ return '<li><i>' + dib(d.dibujo) + '</i>' + esc(d.nombre) + '</li>'; }).join('') + '</ul>' +
  '<div class="ig-tabs">' + ic('rejilla', 'on') + ic('reels') + ic('persona') + '</div>' +
  '<div class="ig-rej">' + orden.map(function(i){ return i === 'p' ? '<span>' + pieza(PORTADA) + '</span>' : '<a href="#pub-' + (i + 1) + '" data-pub="' + i + '" aria-label="Ver la publicación ' + (i + 1) + '">' + pieza(P[i].pieza) + '</a>'; }).join('') + '</div>' +
  '<div class="ig-nav">' + ic('casa') + ic('lupa') + ic('plus') + ic('reels') + '<span class="rg-av">' + simSVG() + '</span></div></div></div>';
H += '<section id="instagram" class="rg-am" data-bloque="instagram"><div class="wrap"><div class="rg-cab2"><h2>' + L('Tu Instagram,', 'tal como quedaría.') + '</h2>' +
  '<p class="intro">Quien entra al perfil ve de un vistazo qué haces, dónde estás y cómo ' + esc(tx('paraReservar')) + '. ' + (MP ? 'Las nueve publicaciones llevan tu marca y hablan de lo tuyo: ' + esc(tx('hablan') || 'tus horarios, tus precios y cómo trabajas') + '.' + (N.coloresSuavizados ? ' Hemos suavizado tus colores; si prefieres los de siempre, se quedan los de siempre.' : '') : 'Las nueve publicaciones llevan tus colores y tu letra, y se nota que son tuyas sin leer el nombre.') + '</p></div>' +
  '<div class="tabs rg-tabs" role="tablist" aria-label="Qué ver de Instagram">' + [['perfil', 'El perfil'], ['historia', 'Una historia'], ['reel', 'Un reel']].map(function(t, i){
    return '<button type="button" role="tab" aria-selected="' + (i ? 'false' : 'true') + '" data-ig="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
  '<div class="rg-igs" data-ver="perfil"><figure class="rg-igv" data-v="historia">' + MAQ + '<div class="fono rg-fono ch"><div class="fono-pant">' + historia() + '</div></div><figcaption>' + esc(N.historia.pie || tx('historiaPie')) + (V2 ? ' Son tres pantallas: tócala para pasarlas. El plano es un dibujo.' : '') + '</figcaption></figure>' +
  '<figure class="rg-igv" data-v="perfil">' + MAQ + perfil + '<figcaption>El perfil. Toca una publicación para verla en grande.' + (N.notaPerfil ? ' ' + esc(N.notaPerfil) : '') + '</figcaption></figure>' +
  '<figure class="rg-igv" data-v="reel">' + MAQ + '<div class="fono rg-fono ch"><div class="fono-pant">' + reel() + '</div></div><figcaption>La portada de un reel.</figcaption></figure></div></div></section>';

/* --- 3. Ficha de Google --- */
var G = N.google;
var gBot = function(i, t, p){ return '<span class="' + (p ? 'p' : '') + '"><i>' + ic(i) + '</i>' + t + '</span>'; };
var ficha = '<div class="rg-gf" role="group" aria-label="Maqueta de la ficha de Google">' +
  '<div class="gf-busca"><img src="' + IMG + 'logos/google-g.svg" width="22" height="22" alt="Google"><span>' + esc(G.busqueda) + '</span>' + ic('lupa') + '</div>' +
  '<div class="gf-fotos"><div class="a">' + (FOT.local ? fotoReal('local') : fachada(true)) + '</div><div class="b">' + mapa() + '</div><div class="c">' + pieza(PORTADA) + '</div></div>' +
  '<div class="gf-cab"><b class="gf-n">' + esc(N.nombre) + '</b><p>' + esc(G.categoria) + '</p>' + (EST ? '<p><strong>' + esc(EST[0]) + '</strong> ' + esc(EST[1] || '') + '</p>' : '') + '</div>' +
  '<div class="gf-bots">' + gBot('tel', 'Llamar', 1) + gBot('ruta', 'Cómo llegar') + gBot('cal', 'Reservar') + gBot('globo', 'Web') + '</div>' +
  '<div class="gf-tabs" role="tablist" aria-label="Apartados de la ficha">' + ['Resumen', tx('gfServicios'), 'Fotos'].map(function(t, i){ return '<button type="button" role="tab" aria-selected="' + (i ? 'false' : 'true') + '" data-gf="' + i + '">' + t + '</button>'; }).join('') + '</div>' +
  '<div class="gf-p" data-p="0"><ul class="gf-datos"><li>' + ic('pin') + '<span>' + esc(N.direccion) + '</span></li>' +
  '<li>' + ic('reloj') + '<span>' + (EST ? '<strong>' + esc(EST[0]) + '</strong> ' + esc(EST[1] || '') : esc(N.horario)) + (H2.length ? '<table>' + H2.map(function(f){ return '<tr><td>' + esc(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join('') + '</table>' : '') + '</span></li>' +
  '<li>' + ic('tel') + '<span>' + esc(tel) + '</span></li><li>' + ic('cal') + '<span>' + esc(tx('enWeb')) + ' <u>' + esc(N.dominio) + '</u></span></li></ul>' +
  '<div class="gf-desc"><b>De ' + esc(N.nombre) + '</b><p>' + esc(G.descripcion) + '</p></div>' +
  '<div class="gf-nov"><b>Novedades</b><div class="gf-nov-l">' + [6, 0, 5].map(function(i){ return '<div class="gf-post">' + pieza(P[i].pieza) + '<p>' + esc(P[i].texto.slice(0, 74).replace(/\s+\S*$/, '')) + '…</p><span>Reservar</span></div>'; }).join('') + '</div></div></div>' +
  '<div class="gf-p" data-p="1" hidden><ul class="gf-serv">' + G.servicios.map(function(s){ return '<li><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></li>'; }).join('') + '</ul><p class="gf-pie">Con cada servicio, un botón para reservar.</p></div>' +
  '<div class="gf-p" data-p="2" hidden><div class="gf-gal"><div class="g1">' + (FOT.local ? fotoReal('local') : fachada(true)) + '</div><div>' + (FOT.sala ? fotoReal('sala') : puerta()) + '</div><div>' + pieza(P[0].pieza) + '</div><div>' + pieza(P[3].pieza) + '</div><div>' + cartel() + '</div></div></div></div>';
H += '<section id="google" class="fondo" data-bloque="google"><div class="wrap dos rg-g"><div class="txt"><h2>' + L('Tu ficha de Google,', 'al día.') + '</h2>' +
  '<p class="intro">' + esc(T_.google || 'Es lo primero que ve quien te busca en Google. Así la dejaríamos.') + '</p>' +
  '<div class="card rg-cambia"><h3>Qué cambia</h3><ul class="lista corta">' + G.cambios.map(function(c){ return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' + masc('amarilla-saluda', '', 'rg-g-m') + '</div>' +
  '<div>' + MAQ + ficha + '<p class="aviso-demo">Maqueta de cómo quedaría. Toca «' + esc(tx('gfServicios')) + '» y «Fotos».</p></div></div></section>';

/* --- 4. Web --- */
var conClase = R.horas.some(function(h){ return [].concat(h)[1]; });   // en un gimnasio cada hora lleva su clase: ['18:30', 'Fuerza']
var webInicio = '<div class="fono rg-fono"><span class="fono-isla"></span><div class="fono-pant rg-w">' + estado() + '<div class="fono-url">' + ic('candado') + esc(N.dominio) + '</div>' +
  '<div class="w-cab">' + logo('h') + ic('menu') + '</div>' +
  '<div class="w-hero"><p class="w-h">' + Wb.titular.map(esc).join('<br>') + '</p><p class="w-s">' + esc(Wb.sub) + '</p><button type="button" class="w-btn" data-cita>' + esc(tx('reservar')) + '</button><span class="w-tel">o llama al ' + esc(tel) + '</span></div>' +
  '<div class="w-foto">' + (FOT.web || FOT.local ? fotoReal(FOT.web ? 'web' : 'local') : fachada(true)) + '</div>' +
  '<div class="w-serv"><b>' + esc(Wb.tituloServicios || tx('webServicios')) + '</b>' + Wb.servicios.map(function(s){ return '<div><strong>' + esc(s[0]) + '</strong><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div>' +
  '<div class="w-donde"><div><b>Horario</b>' + H2.map(function(f){ return '<span>' + esc(f[0]) + ': <i>' + esc(f[1].toLowerCase()) + '</i></span>'; }).join('') + '</div><div><b>Dónde</b><span>' + esc(N.direccion) + '</span></div></div>' +
  '<div class="w-fijo"><button type="button" class="w-btn" data-cita>' + esc(tx('reservar')) + '</button></div></div></div>';
var pasos = '<ol class="rg-rps">' +
  '<li class="rg-rp" id="rg-rp1"><div class="rg-rp-c"><b class="n">1</b><h3>Elige el día</h3></div><div class="rg-rp-ui"><p class="rp-t">¿Qué día te viene bien?</p><div class="rp-dias">' + R.dias.map(function(d, i){ return '<button type="button" data-dia="' + i + '" aria-pressed="' + (i === R.dia) + '"><small>' + esc(d[0]) + '</small><b>' + esc(d[1]) + '</b></button>'; }).join('') + '</div></div></li>' +
  '<li class="rg-rp" id="rg-rp2"><div class="rg-rp-c"><b class="n">2</b><h3>' + esc(tx('pasoHora')) + '</h3></div><div class="rg-rp-ui"><p class="rp-t">' + esc(tx('pasoHoraSub')) + '</p><div class="rp-horas' + (conClase ? ' rp-con' : '') + '">' + R.horas.map(function(h){
    var hh = [].concat(h), oc = (R.ocupadas || []).indexOf(hh[0]) > -1;
    return '<button type="button" data-hora="' + hh[0] + '"' + (hh[1] ? ' data-clase="' + esc(hh[1]) + '"' : '') + (oc ? ' disabled' : '') + ' aria-pressed="' + (hh[0] === R.hora && (!R.clase || hh[1] === R.clase)) + '">' + (hh[1] ? '<b>' + hh[0] + '</b><small>' + esc(hh[1]) + '</small>' : hh[0]) + '</button>';
  }).join('') + '</div></div></li>' +
  '<li class="rg-rp" id="rg-rp3"><div class="rg-rp-c"><b class="n">3</b><h3>Confirmado</h3></div><div class="rg-rp-ui fin"><span class="rp-ok">' + ic('check') + '</span><p class="rp-t" id="rg-res" aria-live="polite"></p><p class="rp-s">' + esc(R.servicio) + ', en ' + esc(N.nombre) + '</p></div></li></ol>';
H += '<section id="web" class="rg-azul" data-bloque="web"><div class="wrap rg-web"><div class="rg-web-t"><h2>' + L('Tu web,', 'en una pantalla.') + '</h2>' +
  '<p class="intro">Una sola página, hecha para el móvil. Arriba, qué haces y dónde estás. Y un botón para ' + esc(tx('paraReservar')) + ' que funciona a cualquier hora, también con el local cerrado.</p>' +
  '<p class="rg-prueba">Pruébalo: toca «' + esc(tx('reservar')) + '» y elige <span class="nw">' + esc(tx('elige')) + '.</span></p>' + masc('amarilla-movil-contorno', '', 'rg-web-m') + '</div>' + (MAQ ? '<div class="rg-web-f">' + MAQ + webInicio + '</div>' : webInicio) + pasos + '</div></section>';

/* --- 5. Mensajes --- */
var M = N.mensajes, icoM = ['reloj', 'cal', 'rayo'];
var hilo = M.map(function(m, i){
  return '<p class="ch-dia">' + esc(m.cuando) + '</p>' + (m.cliente ? '<p class="ch-b cli"><span class="vh">Cliente: </span>' + esc(m.cliente) + '<time>' + esc(m.hora) + '</time></p>' : '') +
    '<div class="ch-b neg" id="rg-m' + i + '"><span class="ch-auto">' + ic('rayo') + esc(m.titulo) + '</span><p><span class="vh">' + esc(N.nombre) + ': </span>' + esc(m.respuesta) + '</p><time>' + esc(m.hora) + ' <span>✓✓</span></time></div>';
}).join('');
var chat = '<div class="fono rg-fono"><span class="fono-isla"></span><div class="fono-pant rg-ch">' + estado() +
  '<div class="ch-cab">' + ic('atras') + '<span class="rg-av">' + simSVG() + '</span><div><b>' + esc(N.nombre) + '</b><small>Mensajes automáticos activados</small></div>' + ic('puntos') + '</div>' +
  '<div class="ch-hilo">' + hilo + '</div><div class="ch-pie"><span>Mensaje</span>' + ic('micro') + '</div></div></div>';
H += '<section id="mensajes" data-bloque="mensajes"><div class="wrap dos rg-m"><div class="txt"><h2>' + L('Cómo contestarías', 'sin estar pendiente', 'del móvil.') + '</h2>' +
  '<p class="intro">' + esc(N.fraseMensajes || 'Tres mensajes que salen solos. Se escriben una vez, con tu forma de hablar.') + '</p>' +
  '<div class="rg-msgs">' + M.map(function(m, i){
    return '<article class="card rg-msg"><div class="rg-msg-c"><div class="ico">' + ic(I[m.icono] ? m.icono : icoM[i % 3]) + '</div><div><h3>' + esc(m.titulo) + '</h3><p>' + esc(m.sale) + '</p></div></div><div class="rg-bots"><button type="button" class="btn" data-copia-msg="' + i + '" data-hecho="Mensaje copiado">' + ic('copiar') + '<span data-rot>Copiar el mensaje</span></button><button type="button" class="btn lin" data-ver-msg="' + i + '">Verlo en el chat</button></div></article>';
  }).join('') + '</div>' +
  '<div class="rg-frase">' + masc('amarilla-movil', '') + '<p><span>Si trabajas solo, <i>es como</i> tener a alguien que contesta por ti.</span> <span>Si sois varios, todos contestáis igual.</span></p></div></div>' +
  '<div>' + chat + '</div></div></section>';

/* --- 6. Publicaciones --- */
var cal = '', pri = (new Date(MES.anio, MES.numero - 1, 1).getDay() + 6) % 7;
for (var v = 0; v < pri; v++) cal += '<span class="vacio"></span>';
for (var d = 1; d <= diasMes; d++){
  var ip = FECHAS.indexOf(d);
  cal += ip > -1 ? '<a class="pub" style="--c:' + esq(P[ip].pieza.fondo).bg + ';--t:' + esq(P[ip].pieza.fondo).fg + '" href="#pub-' + (ip + 1) + '" data-pub="' + ip + '" aria-label="' + fechaPub(ip).dia + ' ' + d + ': ' + esc([].concat(P[ip].pieza.lineas).join(' ')) + '"><span>' + d + '</span>' + pieza(P[ip].pieza) + '</a>' : '<span><span>' + d + '</span></span>';
}
var pubs = P.map(function(p, i){
  var f = fechaPub(i);
  return '<article class="rg-pub card" id="pub-' + (i + 1) + '"><div class="rg-pub-pz">' + pieza(p.pieza) + '</div><div class="rg-pub-c"><p class="rg-pub-d"><span><b>' + f.dia + ' ' + f.d + '</b> de ' + mesTxt + '</span><small>' + (i + 1) + ' de ' + P.length + '</small></p><p class="rg-pub-t">' + esc(p.texto) + '</p>' +
    '<div class="rg-pub-b"><button type="button" class="btn" data-copia-pub="' + i + '" data-hecho="Texto copiado">' + ic('copiar') + '<span data-rot>Copiar el texto</span></button><button type="button" class="btn lin" data-png="' + i + '">' + ic('bajar') + '<span data-rot>Descargar la imagen</span></button></div></div></article>';
}).join('');
var nSem = Math.ceil(P.length / 2), sem = '';
for (var s = 0; s < nSem; s++) sem += '<button type="button" aria-pressed="' + (s ? 'false' : 'true') + '" data-sem="' + s + '" aria-label="Semana ' + (s + 1) + '">' + (s + 1) + '</button>';
H += '<section id="publicaciones" class="fondo" data-bloque="publicaciones"><div class="wrap"><div class="rg-cab3"><div><h2>' + L(Num(P.length) + ' publicaciones', 'para un mes.') + '</h2>' +
  '<p class="intro">Dos por semana, martes y viernes. El texto está escrito y la imagen, hecha: copias, descargas y publicas.</p></div>' + masc('amarilla-salta', '', 'rg-pub-m') + '</div>' +
  '<div class="card rg-cal"><div class="rg-cal-c"><h3>' + esc(MES.nombre) + ' de ' + MES.anio + '</h3><p>Toca un día para ver su publicación.</p></div>' +
  '<div class="rg-cal-s" aria-hidden="true"><span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span></div><div class="rg-cal-r">' + cal + '</div></div>' +
  '<div class="rg-carr" data-carr="pubs"><div class="rg-carr-top"><div class="tabs rg-sems" role="group" aria-label="Ir a una semana"><span aria-hidden="true">Semana</span>' + sem + '</div>' + ctlCarr('publicación') + '</div>' +
  '<div class="rg-pubs rg-pista" tabindex="0" role="group" aria-label="Las ' + num(P.length) + ' publicaciones">' + pubs + '</div></div>' +
  '<p class="vh" id="rg-aviso" role="status" aria-live="polite"></p></div></section>';

/* --- 7. Por dónde empezaríamos --- */
H += '<section id="plan" data-bloque="plan"><div class="wrap"><h2>' + L('Por dónde', 'empezaríamos.') + '</h2><p class="intro">' + Num(N.mejoras.length) + ' cosas, en este orden. Cada una queda terminada antes de pasar a la siguiente.</p>' +
  '<ol class="pasos rg-plan">' + N.mejoras.map(function(m){ return '<li class="paso"><b class="n"></b><div><h3>' + esc(m[0]) + '</h3><p>' + esc(m[1]) + '</p></div></li>'; }).join('') +
  '<li class="rg-plan-m" aria-hidden="true">' + masc('amarilla-senala') + '</li></ol></div></section>';

/* --- 8. Cierre (o la propuesta con su precio, si el regalo trae NEGOCIO.propuesta) y pie, como los de la web --- */
var PR = N.propuesta;
function boton(b, cls){ return b && b.texto ? '<a class="btn ' + cls + '" href="' + esc(b.enlace || W + 'contacto.html') + '">' + esc(b.texto) + '</a>' : ''; }
if (PR){
  // Los tres packs, tal como están en precios.html (sin lo que aún está en preparación).
  // El que se propone al negocio (PR.pack) usa sus propios datos y sale destacado. PR.packs: false deja solo ese.
  var PACKS = PR.packs === false ? [] : (PR.packs || [
    {nombre: 'Básico', cuota: '149 €/mes', alta: '490 €', altaAntes: '700 €', porque: 'Una web a medida suele costar unos 1.000 €. Aquí va dentro del alta, con tu ficha de Google al día. Se paga una vez y todo es tuyo.', incluye: ['Web de hasta 3 páginas, pensada para el móvil', 'Ficha de Google al día', '4 publicaciones al mes en 1 red', 'Informe mensual']},
    {nombre: 'Pro', cuota: '299 €/mes', alta: '790 €', altaAntes: '1.100 €', porque: 'Una web a medida suele costar unos 1.000 €. Aquí va dentro del alta, con las reservas. Se paga una vez y todo es tuyo.', incluye: ['Web de hasta 6 páginas, con reservas', 'Ficha de Google y posicionamiento en tu zona', '12 publicaciones al mes en 2 redes, 4 de ellas vídeos', 'Reservas 24 h', 'Panel de citas, clientes y solicitudes', 'Estrategia e informe mensual']},
    {nombre: 'Premium', cuota: '499 €/mes', alta: '1.190 €', altaAntes: '1.700 €', porque: 'Una web a medida suele costar unos 1.000 €. Aquí va dentro del alta, con las reservas y tu Atención 24 h ya probada. Se paga una vez y todo es tuyo.', incluye: ['Web de hasta 10 páginas, con reservas', 'Posicionamiento completo: una página por servicio', '20 publicaciones al mes en 2 o 3 redes, 8 de ellas vídeos', 'Todo lo del Pro', 'Atención 24 h incluida', 'Aviso para que vuelvan tus clientes', 'Estrategia, informe y reunión mensual']}
  ]);
  var deSerie = PACKS.filter(function(p){ return p.nombre === PR.pack; })[0] || {};
  var propio = {nombre: PR.pack, cuota: PR.cuota, alta: PR.alta, altaAntes: PR.altaAntes, incluye: PR.incluye, porque: PR.porque || deSerie.porque};
  if (!PACKS.some(function(p){ return p.nombre === PR.pack; }) || !PR.alta) PACKS = [propio];
  var VARIOS = PACKS.length > 1;
  // Por qué hay un alta y qué se paga con ella: los mismos textos y cifras que precios.html
  var altaQue = function(){
    var filas = PR.altaFilas || [
      ['Tu web a medida', 'Pensada para el móvil, con tus fotos, tus servicios y tus precios. De 3 a 10 páginas, según el pack.', 'de 500 a 2.000 €'],
      ['Tu ficha de Google al día', 'Horarios, servicios, fotos y categorías, para que te encuentren en tu zona.', 'de 99 a 600 €'],
      ['Reservas por la web', 'Conectadas a tu agenda. En el Pro y el Premium.', 'desde 2.000 € la web con reservas'],
      ['Tu Atención 24 h', 'Preparada con tus horarios y tus servicios, y probada con llamadas antes de ponerla en marcha. En el Premium, o añadida al Pro por 149 € de alta y 99 €/mes más.', 'hasta 1.250 € de instalación'],
      ['El análisis de tu negocio', 'Cómo te ve un cliente nuevo en Google, en tu web y en tus redes, con capturas.', 'incluido'],
      ['Tus redes arregladas', 'El perfil en orden y las primeras publicaciones listas.', 'incluido'],
      ['Todo funcionando', 'Lo dejamos montado y probado. Tú no instalas ni aprendes nada.', 'incluido']
    ];
    var altas = PACKS.map(function(p){ return p.nombre === PR.pack ? PR.alta : p.alta; }), fin = altas.pop();
    return '<div class="card rg-alta-q" id="por-que-alta"><div><h3>' + L('Por qué hay un alta', 'y qué pagas con ella') + '</h3>' +
      '<p>Casi todo el trabajo está al principio. El primer mes montamos todo lo de la tabla y lo cobramos una sola vez. Después solo pagas el trabajo de cada mes, y por eso la cuota es baja.</p>' +
      '<p class="rg-alta-r"><strong>Solo la web y la ficha de Google, encargadas por separado, ya cuestan entre 600 y 2.600 €.</strong> Una web a medida suele rondar los 1.000 €: con eso ya has recuperado el alta del Básico o del Pro.</p>' +
      '<ul class="lista corta"><li>Se paga una sola vez. No vuelve a aparecer en ningún recibo.</li><li>Todo lo que montamos es tuyo: la web, el dominio, la ficha de Google y las redes. Si un día te vas, te lo llevas.</li>' +
      '<li>No hay permanencia. Si no te convence, te das de baja avisando con 30 días.</li><li>Si te viene mejor, la pagas en tres meses.</li></ul></div>' +
      '<div><table class="vale"><thead><tr><th>Lo que hacemos el primer mes</th><th>Si lo encargas suelto</th></tr></thead><tbody>' +
      filas.map(function(x){ return '<tr><td><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</td><td>' + esc(x[2]).replace(/ €/g, '&nbsp;€') + '</td></tr>'; }).join('') +
      '</tbody><tfoot><tr><td><b>Tu alta, con&nbsp;todo&nbsp;lo&nbsp;de&nbsp;tu&nbsp;pack</b>' + (PR.hasta ? 'Hasta el ' + esc(PR.hasta) + '.' : '') + '</td><td>' + esc(altas.join(', ') + ' o ' + fin).replace(/ €/g, '&nbsp;€') + '</td></tr></tfoot></table>' +
      '<p class="nota">Lo de la derecha son precios orientativos publicados en guías y tarifas de España, consultados en diciembre de 2026.</p></div></div>';
  };
  var tarjeta = function(p){
    var rec = p.nombre === PR.pack, d = rec ? propio : p, cuota = String(d.cuota || '').split('/');
    return '<div class="rg-pack-c' + (rec ? ' rec' : '') + '">' + (rec ? '<img class="rg-pack-m" src="' + IMG + 'amarilla-saluda-contorno.webp" width="900" height="883" alt="" aria-hidden="true" loading="lazy">' : '') +
      '<div class="pack rg-pack' + (rec && VARIOS ? ' rec' : '') + '">' + (rec && VARIOS ? '<span class="rec">El que te proponemos</span>' : '') + (d.nombre ? '<h3>Pack ' + esc(d.nombre) + '</h3>' : '') +
      (d.cuota ? '<div class="precio">' + esc(cuota[0].trim()) + (cuota[1] ? ' <small>/' + esc(cuota[1].trim()) + '</small>' : '') + '</div>' : '') +
      (d.alta ? '<p class="alta2"><b>Alta ' + esc(d.alta) + '</b>' + (d.altaAntes ? ' <s>' + esc(d.altaAntes) + '</s>' : '') + (PR.hasta ? ' <span>hasta el ' + esc(PR.hasta) + '</span>' : '') + '</p>' + (d.porque ? '<p class="porque">' + esc(d.porque) + '</p>' : '') + '<p class="rg-iva">Precios sin IVA.</p>' : '') +
      ((d.incluye || []).length ? '<ul>' + d.incluye.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="acciones">' + (rec ? boton(PR.boton, 'am') + (VARIOS ? '' : boton(PR.boton2, 'lin')) : boton({texto: 'Quiero el ' + d.nombre, enlace: (PR.boton || {}).enlace}, 'lin')) + '</div></div></div>';
  };
  H += '<section id="propuesta" class="hero rg-cierre rg-prop' + (VARIOS ? ' tres' : '') + '" data-bloque="propuesta"><div class="wrap"><div class="rg-prop-t"><h2>' + (Array.isArray(PR.titulo) ? L.apply(null, PR.titulo.map(esc)) : esc(PR.titulo || 'Nuestra propuesta')) + '</h2>' +
    '<div>' + (PR.texto ? '<p class="sub">' + esc(PR.texto) + '</p>' : '') +
    ((PR.garantias || []).length ? '<ul class="rg-gar">' + PR.garantias.map(function(g){ return '<li>' + ic('check') + esc(g) + '</li>'; }).join('') + '</ul>' : '') + '</div></div>' +
    '<div class="rg-packs">' + PACKS.map(tarjeta).join('') + '</div>' +
    (VARIOS ? altaQue() : '') + NOTA + '</div></section></main>';
} else {
H += '<section id="cierre" class="hero rg-cierre" data-bloque="cierre"><div class="wrap"><div><h2>' + L('¿Te gusta', 'cómo queda?') + '</h2>' +
  '<p class="sub">Esto es la muestra de un mes. Si quieres, lo hacemos nosotros todos los meses y tú te dedicas a tu negocio.</p>' +
  '<div class="acciones"><a class="btn am" href="' + W + 'contacto.html">Quiero que me lo llevéis</a><a class="btn bl" href="' + W + 'precios.html">Ver packs y precios</a></div>' +
  NOTA + '</div>' +
  '<img class="mascota" src="' + IMG + 'amarilla-saluda-contorno.webp" width="900" height="883" alt="Mascota de Fat Click saludando" loading="lazy"></div></section></main>';
}
H += '<footer><div class="wrap cols"><div><img class="logo" src="' + IMG + 'fatclick-blanco-y-amarillo.webp" width="800" height="280" alt="Fat Click" loading="lazy"><p>Marketing, automatización y tiendas online para tu negocio.</p></div>' +
  '<div><b>Páginas</b><ul><li><a href="' + W + 'servicios.html">Servicios</a></li><li><a href="' + W + 'como-trabajamos.html">Cómo trabajamos</a></li><li><a href="' + W + 'precios.html">Packs y precios</a></li><li><a href="' + W + 'demo.html">Demo en vivo</a></li><li><a href="' + W + 'contacto.html">Contacto</a></li></ul></div>' +
  '<div><b>Contacto</b><ul><li><a href="mailto:info@bigfatclick.com">info@bigfatclick.com</a></li><li><a href="https://www.instagram.com/fatclickk/">Instagram @fatclickk</a></li><li><a href="https://www.facebook.com/profile.php?id=61598244031950">Facebook</a></li><li><a href="https://t.me/bigfatclick_bot">Telegram @bigfatclick_bot</a></li></ul></div></div>' +
  '<div class="wrap legal-pie">© 2027 Fat Click · <a href="' + W + 'aviso-legal.html">Aviso legal</a> · <a href="' + W + 'privacidad.html">Privacidad</a> · <a href="' + W + 'cookies.html">Cookies</a></div></footer>';

$('#regalo').innerHTML = H;
document.title = 'Tu regalo, ' + N.nombre + ' | Fat Click';

/* ====================================================================
   COMPORTAMIENTO
   ==================================================================== */
// Encoge los textos SVG que no caben en su ancho (data-w). Se llama cuando las letras ya han cargado.
function ajustar(raiz){
  $$('text[data-w]', raiz || document).forEach(function(t){
    if (!t.dataset.s) t.dataset.s = t.getAttribute('font-size');
    t.setAttribute('font-size', t.dataset.s);
    var w = 0; try { w = t.getBBox().width; } catch(e){}
    if (!w) return;
    var mw = +t.dataset.w;
    if (w > mw) t.setAttribute('font-size', (parseFloat(t.dataset.s) * mw / w).toFixed(1));
  });
  circular(raiz);
}
// Textos en círculo (el sello): se reparten las letras para que den la vuelta justa
function circular(raiz){
  $$('text[data-circ]', raiz || document).forEach(function(t){
    var L = +t.dataset.circ, n = t.textContent.length;
    if (!t.dataset.s) t.dataset.s = t.getAttribute('font-size');
    t.setAttribute('font-size', t.dataset.s); t.setAttribute('letter-spacing', 0);
    var w = 0; try { w = t.getComputedTextLength(); } catch(e){}
    if (!w || !n){ t.setAttribute('letter-spacing', 3); return; }
    var k = Math.max(.5, Math.min(1.5, L * .84 / w));
    t.setAttribute('font-size', (parseFloat(t.dataset.s) * k).toFixed(1)); w *= k;
    t.setAttribute('letter-spacing', ((L - w) / n).toFixed(2));
  });
}
// Titulares: si alguna línea no cabe en su ancho, baja el tamaño de todo el titular hasta que quepa
function encoger(){
  $$('#regalo h1, #regalo h2').forEach(function(h){
    var ls = $$('.rg-l', h); if (!ls.length) return;
    h.style.fontSize = '';
    var caja = h.clientWidth, max = 0;
    ls.forEach(function(l){ max = Math.max(max, l.scrollWidth); });
    if (max > caja) h.style.fontSize = Math.floor(parseFloat(getComputedStyle(h).fontSize) * caja / max * 10) / 10 + 'px';
  });
  encajarTarjeta();
}
// Nombre de la tarjeta: si él o el oficio pasan del 78 % del ancho de la tarjeta, se baja la letra en esa proporción
function encajarTarjeta(){
  $$('.rg-tj-a .rg-lg').forEach(function(l){
    var tj = l.closest('.rg-tj'); if (!tj) return;
    l.style.fontSize = '';
    var w = l.offsetWidth, c = tj.clientWidth; if (!w || !c) return;
    if (w > c * .78) l.style.fontSize = (parseFloat(getComputedStyle(l).fontSize) * c * .78 / w).toFixed(2) + 'px';
  });
}
var listas = document.fonts && document.fonts.load ? Promise.all(["400 40px " + FM, "500 40px " + FM, "italic 400 40px " + FM, "italic 500 40px " + FM, "500 40px " + FT, "600 40px " + FT, "900 40px Gabarito"].map(function(f){ return document.fonts.load(f).catch(function(){}); })).then(function(){ return document.fonts.ready; }) : Promise.resolve();
encoger();
listas.then(function(){ ajustar(); encoger(); });
if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function(){ ajustar(); encoger(); });
window.addEventListener('resize', encoger);

// Historia: tres pantallas que pasan solas mientras se ven, y al tocarla
(function(){
  var h = $('.rg-hs'); if (!h) return;
  var fs = [].slice.call(h.children), k = 0, t = null, visible = false;
  function ir(n){ k = n % fs.length; fs.forEach(function(f, i){ f.style.opacity = i === k ? 1 : 0; }); h.dataset.k = k; }
  function rearmar(){ clearInterval(t); t = null; if (!REDUCE && visible) t = setInterval(function(){ ir(k + 1); }, 3800); }
  h.addEventListener('click', function(){ ir(k + 1); rearmar(); });
  h.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); ir(k + 1); rearmar(); } });
  if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ visible = es[0].isIntersecting; rearmar(); }, {threshold: .4}).observe(h);
})();

// Portada: un solo momento de animación
(function(){
  var e = $('.rg-escena'); if (!e || REDUCE) return;
  e.classList.add('pre');
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ e.classList.add('va'); }); });
})();

// Copiar
function copiar(t){
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t).catch(function(){ return viejo(t); });
  return viejo(t);
}
function viejo(t){
  return new Promise(function(ok, mal){
    var a = document.createElement('textarea');
    a.value = t; a.setAttribute('readonly', '');
    a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    document.body.appendChild(a); a.select(); a.setSelectionRange(0, t.length);
    var bien = false; try { bien = document.execCommand('copy'); } catch(e){}
    a.remove(); bien ? ok() : mal();
  });
}
var aviso = $('#rg-aviso');
function rotulo(b, txt, clase, ms){
  var r = $('[data-rot] u', b) || $('[data-rot]', b) || b;
  if (b._o == null) b._o = r.textContent;
  r.textContent = txt; if (clase) b.classList.add(clase);
  aviso.textContent = txt;
  clearTimeout(b._t);
  b._t = setTimeout(function(){ r.textContent = b._o; b.classList.remove('rg-ok', 'rg-mal'); aviso.textContent = ''; }, ms || 2200);
}
document.addEventListener('click', function(e){
  var b = e.target.closest('[data-copia],[data-copia-pub],[data-copia-msg]'); if (!b) return;
  var t = b.dataset.copia != null ? b.dataset.copia : b.dataset.copiaPub != null ? P[+b.dataset.copiaPub].texto : M[+b.dataset.copiaMsg].respuesta;
  copiar(t).then(function(){ rotulo(b, b.dataset.hecho || 'Copiado', 'rg-ok'); }, function(){ rotulo(b, 'No se ha podido copiar', 'rg-mal', 3200); });
});

// Comparador antes / después
(function(){
  var c = $('.rg-comp'); if (!c) return;
  var r = $('input', c);
  function pon(){
    var v = +r.value; c.style.setProperty('--p', v + '%');
    r.setAttribute('aria-valuetext', v <= 2 ? 'Todo después' : v >= 98 ? 'Todo antes' : v + ' % antes, ' + (100 - v) + ' % después');
  }
  r.addEventListener('input', pon); pon();
  // con el dedo o el ratón se arrastra en cualquier punto de la imagen (el control nativo queda para el teclado)
  var coge = false;
  function mueve(e){ var b = c.getBoundingClientRect(); r.value = Math.round(Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) * 100); pon(); }
  c.addEventListener('pointerdown', function(e){ if (e.button) return; coge = true; try { c.setPointerCapture(e.pointerId); } catch(x){} mueve(e); r.focus({preventScroll: true}); e.preventDefault(); });
  c.addEventListener('pointermove', function(e){ if (coge) mueve(e); });
  ['pointerup', 'pointercancel'].forEach(function(n){ c.addEventListener(n, function(){ coge = false; }); });
})();

// Versiones del logotipo (pestañas)
(function(){
  var bs = $$('button[data-ver]'), vs = $$('.rg-ver'), nota = $('.rg-ver-nota'), lz = $('#rg-lienzo');
  function ver(i, foco){
    bs.forEach(function(b, k){ b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
    vs.forEach(function(v, k){ v.classList.toggle('on', k === i); });
    nota.textContent = VERS[i][1]; lz.setAttribute('aria-labelledby', 'rg-vt' + i);
    if (foco) bs[i].focus();
  }
  bs.forEach(function(b, i){
    b.addEventListener('click', function(){ ver(i); });
    b.addEventListener('keydown', function(e){
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (d){ e.preventDefault(); ver((i + d + bs.length) % bs.length, true); }
    });
  });
})();

// Carruseles: flechas, contador y, en el de publicaciones, las semanas
var CARR = {};
$$('[data-carr]').forEach(function(c){
  var pista = $('.rg-pista', c), items = $$('.rg-pista > figure, .rg-pista > article', c), cuenta = $('.rg-cuenta', c), sems = $$('[data-sem]', c), act = 0;
  function paso(){ return items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : pista.clientWidth; }
  function ir(i, suave){
    i = Math.max(0, Math.min(items.length - 1, i));
    pista.scrollTo({left: items[i].offsetLeft - items[0].offsetLeft, behavior: suave === false || REDUCE ? 'auto' : 'smooth'});
  }
  function pinta(){
    var max = pista.scrollWidth - pista.clientWidth;
    act = max <= 2 ? 0 : pista.scrollLeft >= max - 2 ? items.length - 1 : Math.round(pista.scrollLeft / paso());
    var visibles = Math.max(1, Math.round(pista.clientWidth / paso())), ult = Math.min(items.length, act + visibles);
    if (pista.scrollLeft >= max - 2 && max > 2) act = Math.max(0, items.length - visibles), ult = items.length;
    cuenta.textContent = visibles > 1 ? (act + 1) + ' a ' + ult + ' de ' + items.length : (act + 1) + ' de ' + items.length;
    $('[data-carr-ant]', c).disabled = pista.scrollLeft <= 2;
    $('[data-carr-sig]', c).disabled = pista.scrollLeft >= max - 2;
    c.classList.toggle('sin', max <= 2);
    sems.forEach(function(b, k){ b.setAttribute('aria-pressed', k === Math.floor(act / 2)); });
  }
  $('[data-carr-ant]', c).addEventListener('click', function(){ ir(act - 1); });
  $('[data-carr-sig]', c).addEventListener('click', function(){ ir(act + 1); });
  sems.forEach(function(b){ b.addEventListener('click', function(){ ir(+b.dataset.sem * 2); }); });
  var t; pista.addEventListener('scroll', function(){ clearTimeout(t); t = setTimeout(pinta, 60); }, {passive: true});
  window.addEventListener('resize', pinta); pinta();
  if (c.dataset.carr) CARR[c.dataset.carr] = {ir: ir, items: items};
});
// Ir a una publicación desde el calendario o desde la cuadrícula del perfil
document.addEventListener('click', function(e){
  var a = e.target.closest('[data-pub]'); if (!a) return;
  e.preventDefault();
  var i = +a.dataset.pub, c = CARR.pubs, art = c.items[i];
  c.ir(i, false);
  $('.rg-carr[data-carr="pubs"]').scrollIntoView({behavior: REDUCE ? 'auto' : 'smooth', block: 'start'});
  art.classList.remove('mira'); void art.offsetWidth; art.classList.add('mira');
});

// Instagram: perfil, historia y reel (en móvil se ve uno cada vez)
(function(){
  var caja = $('.rg-igs'), bs = $$('[data-ig]');
  bs.forEach(function(b){
    b.addEventListener('click', function(){
      bs.forEach(function(x){ x.setAttribute('aria-selected', x === b); });
      caja.dataset.ver = b.dataset.ig; ajustar(caja);
    });
  });
})();

// Ficha de Google: apartados
(function(){
  var bs = $$('[data-gf]'), ps = $$('.gf-p');
  bs.forEach(function(b){
    b.addEventListener('click', function(){
      bs.forEach(function(x){ x.setAttribute('aria-selected', x === b); });
      ps.forEach(function(p){ p.hidden = p.dataset.p !== b.dataset.gf; });
      ajustar($('.rg-gf'));
    });
  });
})();

// Web: pedir cita, día y hora
(function(){
  var dia = R.dia, hora = R.hora, res = $('#rg-res'), serv = $('#rg-rp3 .rp-s');
  // con clases, la elegida al abrir es R.clase o la primera que haya a esa hora
  var clase = R.clase || (conClase ? ([].concat(R.horas.filter(function(h){ return [].concat(h)[0] === hora; })[0] || [])[1] || '') : '');
  function pinta(){
    $$('[data-dia]').forEach(function(b){ b.setAttribute('aria-pressed', +b.dataset.dia === dia); });
    $$('[data-hora]').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.hora === hora && (b.dataset.clase || '') === clase); });
    res.textContent = R.diasLargos[dia] + ', a las ' + hora;
    if (conClase) serv.textContent = R.servicio + (clase ? ' de ' + clase : '') + ', en ' + N.nombre;
  }
  function mira(id){ var e = $(id); e.classList.remove('mira'); void e.offsetWidth; e.classList.add('mira'); return e; }
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-cita],[data-dia],[data-hora]'); if (!b) return;
    if (b.dataset.cita != null){ var p = mira('#rg-rp1'); p.scrollIntoView({behavior: REDUCE ? 'auto' : 'smooth', block: 'center'}); $('[data-dia][aria-pressed=true]').focus({preventScroll: true}); return; }
    if (b.dataset.dia != null){ dia = +b.dataset.dia; pinta(); mira('#rg-rp2'); return; }
    hora = b.dataset.hora; clase = b.dataset.clase || ''; pinta(); mira('#rg-rp3');
  });
  pinta();
})();

// Mensajes: enseñar cada uno en el chat
document.addEventListener('click', function(e){
  var b = e.target.closest('[data-ver-msg]'); if (!b) return;
  var m = $('#rg-m' + b.dataset.verMsg);
  m.scrollIntoView({behavior: REDUCE ? 'auto' : 'smooth', block: 'center'});
  m.classList.remove('mira'); void m.offsetWidth; m.classList.add('mira');
});

// Descargar la imagen: el SVG de la pieza, con sus letras dentro, pasa a un PNG de 1080 × 1350
var cssFuentes = null;
function fuentes(){
  if (!cssFuentes) cssFuentes = Promise.all(FUENTES.map(function(x){
    return fetch(x.u).then(function(r){ if (!r.ok) throw 0; return r.blob(); }).then(function(b){
      return new Promise(function(ok){ var fr = new FileReader(); fr.onload = function(){ ok("@font-face{font-family:'" + x.f + "';src:url(data:font/woff2;base64," + String(fr.result).split(',')[1] + ") format('woff2');font-weight:" + x.w + ";font-style:" + x.s + "}"); }; fr.readAsDataURL(b); });
    }).catch(function(){ return ''; });
  })).then(function(a){ return a.join(''); });
  return cssFuentes;
}
function aPNG(svg, an, al){
  return fuentes().then(function(css){
    var c = svg.cloneNode(true);
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', an); c.setAttribute('height', al); c.removeAttribute('class');
    $$('[data-w],[data-ok]', c).forEach(function(t){ t.removeAttribute('data-w'); t.removeAttribute('data-ok'); });
    var st = document.createElementNS('http://www.w3.org/2000/svg', 'style'); st.textContent = css; c.insertBefore(st, c.firstChild);
    return Promise.all($$('image', c).map(function(g){
      var h = g.getAttribute('href'); if (!h || /^data:/.test(h)) return null;
      return fetch(h).then(function(r){ return r.blob(); }).then(function(b){
        return new Promise(function(ok){ var fr = new FileReader(); fr.onload = function(){ g.setAttribute('href', fr.result); ok(); }; fr.onerror = ok; fr.readAsDataURL(b); });
      }).catch(function(){});
    })).then(function(){
    var src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c));
    return new Promise(function(ok, mal){
      var im = new Image();
      im.onload = function(){
        var cv = document.createElement('canvas'); cv.width = an; cv.height = al;
        var x = cv.getContext('2d'), pinta = function(){ x.clearRect(0, 0, an, al); x.drawImage(im, 0, 0, an, al); };
        pinta();
        // segunda pasada: algunos navegadores tardan un instante en aplicar las letras incrustadas
        setTimeout(function(){ pinta(); cv.toBlob(function(b){ b ? ok(b) : mal(); }, 'image/png'); }, 220);
      };
      im.onerror = mal; im.src = src;
    });
    });
  });
}
window.REGALO = {aPNG: aPNG};   // para poder comprobarlo desde fuera
document.addEventListener('click', function(e){
  var b = e.target.closest('[data-png]'); if (!b || b.classList.contains('rg-esp')) return;
  var i = +b.dataset.png, svg = $('#pub-' + (i + 1) + ' svg');
  b.classList.add('rg-esp'); rotulo(b, 'Preparando la imagen', null, 20000);
  aPNG(svg, 1080, 1350).then(function(blob){
    var a = document.createElement('a'), u = URL.createObjectURL(blob);
    a.href = u; a.download = slug(N.nombre) + '-publicacion-' + (i + 1) + '.png';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(u); }, 4000);
    b.classList.remove('rg-esp'); rotulo(b, 'Imagen descargada', 'rg-ok');
  }, function(){ b.classList.remove('rg-esp'); rotulo(b, 'No se ha podido descargar', 'rg-mal', 3200); });
});

// Cabecera de la web: el menú del móvil
(function(){
  var hb = $('.hamb'), mv = $('#movil');
  hb.addEventListener('click', function(){ var a = mv.classList.toggle('abierto'); hb.setAttribute('aria-expanded', a ? 'true' : 'false'); });
})();
// Índice del regalo: bloque en el que estás y avance
(function(){
  var nav = $('.rg-nav'), bt = $('.rg-nav-b'), bar = $('.rg-nav-p'), nom = $('b', bt), cu = $('small', bt), portada = $('.rg-hero');
  function cierra(){ nav.classList.remove('abierto'); bt.setAttribute('aria-expanded', 'false'); }
  bt.addEventListener('click', function(){ var a = nav.classList.toggle('abierto'); bt.setAttribute('aria-expanded', a ? 'true' : 'false'); });
  nav.addEventListener('click', function(e){ if (e.target.closest('a')) cierra(); });
  document.addEventListener('click', function(e){ if (!e.target.closest('.rg-nav')) cierra(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && nav.classList.contains('abierto')){ cierra(); bt.focus(); } });
  var ids = BLOQUES.map(function(b){ return b[0]; }).concat(FIN[0]), secs = $$('[data-bloque]'), ahora = null;
  function donde(){
    var y = window.innerHeight * .4, act = '';
    secs.forEach(function(s){ var r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) act = s.dataset.bloque; });
    var h = document.documentElement, p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    bar.style.transform = 'scaleX(' + Math.min(1, p).toFixed(4) + ')';
    var fuera = portada.getBoundingClientRect().bottom < window.innerHeight * .55;
    nav.classList.toggle('ver', fuera); if (!fuera) cierra();
    if (act === ahora) return; ahora = act;
    $$('[data-ir]').forEach(function(a){ var on = a.dataset.ir === act; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    var i = ids.indexOf(act);
    nom.textContent = i < 0 ? 'Índice' : i === ids.length - 1 ? FIN[1] : BLOQUES[i][1];
    cu.textContent = i < 0 ? '' : (i + 1) + ' de ' + ids.length;
  }
  var tic = false;
  window.addEventListener('scroll', function(){ if (tic) return; tic = true; requestAnimationFrame(function(){ tic = false; donde(); }); }, {passive: true});
  window.addEventListener('resize', donde); donde();
})();
})();
