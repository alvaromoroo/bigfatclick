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
    w.fbq('init',ID); w.fbq('track','PageView');
  }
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
  function aviso(){
    if(d.getElementById('fc-aviso')) return;
    var a=d.createElement('div'); a.id='fc-aviso'; a.className='fc-aviso'; a.setAttribute('role','dialog'); a.setAttribute('aria-label','Cookies');
    a.innerHTML='<p>Usamos cookies de Meta para saber qué anuncios nos traen visitas. Solo se activan si aceptas. <a href="cookies.html">Más información</a></p>'+
      '<div><button type="button" data-c="no">Rechazar</button><button type="button" data-c="si">Aceptar</button></div>';
    a.addEventListener('click',function(e){
      var v=e.target.getAttribute&&e.target.getAttribute('data-c'); if(!v) return;
      var antes=leer(); guardar(v); a.remove();
      if(v==='si') cargar(); else if(antes==='si') location.reload();
    });
    d.body.appendChild(a);
  }
  function listo(){
    var v=leer();
    if(v==='si') cargar(); else if(v!=='no') aviso();
    var pie=d.querySelector('.legal-pie');
    if(pie){
      var b=d.createElement('button'); b.type='button'; b.className='fc-cambiar'; b.textContent='Cambiar cookies';
      b.addEventListener('click',aviso);
      pie.appendChild(d.createTextNode(' · ')); pie.appendChild(b);
    }
  }
  if(d.readyState==='loading') d.addEventListener('DOMContentLoaded',listo); else listo();
})();
