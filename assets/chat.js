// Fat Click · chat de la web. Todo ocurre en el navegador: no se envía nada hasta que la persona pulsa «Enviar».
(function(){
  if(document.getElementById('fc-chat')) return;
  var CORREO='info@bigfatclick.com', TG='https://t.me/bigfatclick_bot';
  var d=document, datos={}, paso=0, abierto=false, empezado=false;
  var AYUDA=['Llamadas y citas','Web y Google','Tienda online','Anuncios','Otra cosa'];
  function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e;}
  function esc(s){var x=d.createElement('div');x.textContent=s;return x.innerHTML;}
  function hora(){var n=new Date();return n.getHours()+':'+('0'+n.getMinutes()).slice(-2);}

  var boton=el('button','fc-abrir','<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.6 3.7c-.5.4-1.4.1-1.4-.6V16A2.5 2.5 0 0 1 4 13.5z" fill="currentColor"/></svg><span>Escríbenos</span>');
  boton.type='button'; boton.setAttribute('aria-expanded','false'); boton.setAttribute('aria-controls','fc-chat');
  var caja=el('section','fc-chat'); caja.id='fc-chat'; caja.hidden=true; caja.setAttribute('aria-label','Chat con Fat Click');
  caja.innerHTML='<header class="fc-cab"><img src="assets/img/perfil-instagram.webp" alt="" width="40" height="40"><div><b>Fat Click</b><small>Te leemos y te contestamos nosotros</small></div><button type="button" class="fc-cerrar" aria-label="Cerrar el chat">×</button></header>'
   +'<div class="fc-hilo" id="fc-hilo" aria-live="polite"></div>'
   +'<div class="fc-rapidas" id="fc-rapidas"></div>'
   +'<form class="fc-pie" id="fc-form"><input id="fc-txt" type="text" autocomplete="off" maxlength="300" placeholder="Escribe un mensaje" aria-label="Escribe un mensaje"><button type="submit" aria-label="Enviar"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 20.5 21.5 12 3 3.5v6.6L15 12 3 13.9z" fill="currentColor"/></svg></button></form>';
  d.body.appendChild(boton); d.body.appendChild(caja);
  var hilo=caja.querySelector('#fc-hilo'), rap=caja.querySelector('#fc-rapidas'), txt=caja.querySelector('#fc-txt'), form=caja.querySelector('#fc-form');

  function burbuja(quien,html){
    var b=el('div','fc-b '+quien,html+'<span class="fc-h">'+hora()+(quien==='yo'?' <i aria-hidden="true">✓✓</i>':'')+'</span>');
    hilo.appendChild(b); hilo.scrollTop=hilo.scrollHeight; return b;
  }
  function nos(html,luego){
    var e=el('div','fc-b nos fc-esc','<span class="fc-pts"><i></i><i></i><i></i></span>');
    hilo.appendChild(e); hilo.scrollTop=hilo.scrollHeight;
    setTimeout(function(){e.remove(); burbuja('nos',html); if(luego) luego();},700);
  }
  function rapidas(lista){
    rap.innerHTML='';
    lista.forEach(function(t){var b=el('button','',esc(t)); b.type='button'; b.addEventListener('click',function(){responder(t);}); rap.appendChild(b);});
  }
  function resumen(){
    return 'Hola, Fat Click.\nNegocio: '+datos.negocio+'\nMe interesa: '+datos.ayuda+'\nContacto: '+datos.contacto+(datos.extra?'\nAdemás: '+datos.extra:'');
  }
  function fin(){
    form.hidden=true; rap.innerHTML='';
    var m='mailto:'+CORREO+'?subject='+encodeURIComponent('Consulta desde la web')+'&body='+encodeURIComponent(resumen());
    var c=el('div','fc-fin');
    c.innerHTML='<a class="fc-env" href="'+m+'">Enviar por correo</a><button type="button" class="fc-env lin" id="fc-tg">Enviar por Telegram</button><p id="fc-nota">Elige por dónde nos lo mandas. Con Telegram te copiamos el mensaje para que solo tengas que pegarlo.</p>';
    hilo.appendChild(c); hilo.scrollTop=hilo.scrollHeight;
    c.querySelector('#fc-tg').addEventListener('click',function(){
      var nota=c.querySelector('#fc-nota');
      function abre(){window.open(TG,'_blank','noopener');}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(resumen()).then(function(){nota.textContent='Mensaje copiado. Pégalo en el chat de Telegram que se acaba de abrir.';abre();},function(){nota.textContent='Se ha abierto Telegram. Escríbenos allí lo mismo que nos has contado aquí.';abre();});}
      else{nota.textContent='Se ha abierto Telegram. Escríbenos allí lo mismo que nos has contado aquí.';abre();}
    });
  }
  function responder(t){
    t=(t||'').trim(); if(!t) return;
    burbuja('yo',esc(t)); txt.value=''; rap.innerHTML='';
    if(paso===0){datos.negocio=t; paso=1; nos('¿Y en qué te gustaría que te echáramos una mano?',function(){rapidas(AYUDA);});}
    else if(paso===1){datos.ayuda=t; paso=2; nos('Entendido. ¿Cómo te llamas y dónde prefieres que te contestemos? Vale un correo, tu Instagram o tu Telegram.');}
    else if(paso===2){datos.contacto=t; paso=3; nos('Gracias. ¿Quieres contarnos algo más antes de mandarlo?',function(){rapidas(['No, así está bien']);});}
    else if(paso===3){if(t!=='No, así está bien') datos.extra=t; paso=4; nos('Listo. Solo falta que nos llegue:',fin);}
  }
  function abrir(){
    abierto=true; caja.hidden=false; boton.setAttribute('aria-expanded','true'); boton.classList.add('fuera');
    if(!empezado){empezado=true; nos('Hola, aquí Fat Click. ¿Qué negocio tienes?');}
    setTimeout(function(){if(!form.hidden) txt.focus();},50);
  }
  function cerrar(){abierto=false; caja.hidden=true; boton.setAttribute('aria-expanded','false'); boton.classList.remove('fuera'); boton.focus();}
  boton.addEventListener('click',abrir);
  caja.querySelector('.fc-cerrar').addEventListener('click',cerrar);
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&abierto) cerrar();});
  form.addEventListener('submit',function(e){e.preventDefault(); responder(txt.value);});
})();
