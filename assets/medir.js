/* Aviso de cookies y medición con el píxel de Meta. El píxel solo se carga si la persona acepta. */
(function(){
  var ID='1555052423151748', CLAVE='fc-cookies', d=document, w=window;
  function leer(){try{return localStorage.getItem(CLAVE);}catch(e){return null;}}
  function guardar(v){try{localStorage.setItem(CLAVE,v);}catch(e){}}
  function cargar(){
    if(w.fbq) return;
    var n=w.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments);};
    if(!w._fbq) w._fbq=n; n.push=n; n.loaded=true; n.version='2.0'; n.queue=[];
    var s=d.createElement('script'); s.async=true; s.src='https://connect.facebook.net/es_ES/fbevents.js';
    d.head.appendChild(s);
    w.fbq('set','autoConfig',false,ID); // sin avisos automáticos: Meta no recibe el texto de cada botón pulsado, solo lo que dice la política de cookies
    w.fbq('init',ID); w.fbq('track','PageView');
    if(pend){w.fbq('track','Lead',pend); pend=null;}
  }
  // Petición enviada: se cuenta si hay permiso; si el aviso sigue sin contestar, espera a la respuesta en esta misma página.
  var pend=null;
  w.fcPeticion=function(donde){var x={content_name:donde}; if(w.fbq) evento('track','Lead',x); else if(leer()!=='no') pend=x;};
  function evento(tipo,nombre,datos){if(w.fbq) w.fbq(tipo,nombre,datos||{});}
  d.addEventListener('click',function(e){
    var t=e.target; if(!t.closest) return;
    if(t.closest('.fc-abrir')){evento('trackCustom','AbrirChat'); return;}
    var c=t.closest('a[href^="mailto:"],a[href*="t.me/"],a[href*="wa.me/"],a[href*="instagram.com/"],#fc-tg');
    if(c){
      var h=c.getAttribute('href')||'';
      evento('track','Contact',{via:h.indexOf('mailto:')===0?'correo':h.indexOf('instagram')>-1?'instagram':h.indexOf('wa.me')>-1?'whatsapp':'telegram'});
    }
  },true);
  // Alto que ocupa el aviso (con su margen): el chat de contacto lo descuenta para no quedar debajo.
  function medirAviso(){var a=d.getElementById('fc-aviso'); if(a&&a.offsetHeight) d.documentElement.style.setProperty('--fc-aviso-alto',(a.offsetHeight+16)+'px');}
  w.addEventListener('resize',medirAviso,{passive:true});
  function quitar(a){a.remove(); d.body.classList.remove('fc-con-aviso'); d.documentElement.style.removeProperty('--fc-aviso-alto');}
  // Al rechazar se borran también las cookies que Meta hubiera dejado antes.
  function borrar(){['_fbp','_fbc'].forEach(function(n){var x=n+'=; Max-Age=0; path=/'; d.cookie=x; d.cookie=x+'; domain=.bigfatclick.com';});}
  // La elección vale también en las páginas ya abiertas: al volver atrás o si se cambia en otra pestaña.
  function alDia(){
    var v=leer(), a=d.getElementById('fc-aviso');
    if(w.fbq&&v!=='si'){location.reload(); return;}
    if(a&&v){quitar(a); if(v==='si') cargar();}
  }
  w.addEventListener('pageshow',function(e){if(e.persisted) alDia();});
  w.addEventListener('storage',function(e){if(e.key===CLAVE&&e.newValue) alDia();});
  function aviso(){
    if(d.getElementById('fc-aviso')) return;
    var a=d.createElement('div'); a.id='fc-aviso'; a.className='fc-aviso'; a.setAttribute('role','dialog'); a.setAttribute('aria-label','Cookies');
    a.innerHTML='<p>Si aceptas, usamos cookies de Meta para medir nuestros anuncios y volver a enseñártelos. <a href="cookies.html">Política&nbsp;de&nbsp;cookies</a></p>'+
      '<div><button type="button" data-c="no">Rechazar</button><button type="button" data-c="si">Aceptar</button></div>';
    a.addEventListener('click',function(e){
      var v=e.target.getAttribute&&e.target.getAttribute('data-c'); if(!v) return;
      guardar(v); quitar(a);
      if(v==='si') cargar(); else {pend=null; if(w.fbq) location.reload(); else borrar();}
    });
    d.body.appendChild(a); d.body.classList.add('fc-con-aviso'); medirAviso();
    if('ResizeObserver' in w){try{new ResizeObserver(medirAviso).observe(a);}catch(e){}}
  }
  // Mientras se escribe en un campo, el aviso y la barra del móvil se apartan (las clases las usa la hoja de estilos).
  var CAMPOS='input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=range]),textarea,select', tEsc;
  d.addEventListener('focusin',function(e){if(e.target.matches&&e.target.matches(CAMPOS)){clearTimeout(tEsc); d.body.classList.add('fc-escribe');}});
  d.addEventListener('focusout',function(e){if(e.target.matches&&e.target.matches(CAMPOS)){tEsc=setTimeout(function(){d.body.classList.remove('fc-escribe');},250);}});
  function listo(){
    var v=leer();
    if(v==='si') cargar(); else if(v==='no') borrar(); else aviso();
    var pie=d.querySelector('.legal-pie');
    if(pie){
      var b=d.createElement('button'); b.type='button'; b.className='fc-cambiar'; b.textContent='Cambiar cookies';
      b.addEventListener('click',aviso);
      pie.appendChild(d.createTextNode(' · ')); pie.appendChild(b);
    }
  }
  if(d.readyState==='loading') d.addEventListener('DOMContentLoaded',listo); else listo();
})();
