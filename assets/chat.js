// Fat Click · chat de la web. Conversa con el agente de mensajes; si no conecta, pasa a preguntas fijas.
(function(){
  if(document.getElementById('fc-chat')) return;
  var CORREO='info@bigfatclick.com', TG='https://t.me/bigfatclick_bot';
  var d=document, datos={}, paso=0, abierto=false, empezado=false;
  var AYUDA=['Llamadas y citas','Web y Google','Tienda online','Anuncios','Otra cosa'];
  function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e;}
  function esc(s){var x=d.createElement('div');x.textContent=s;return x.innerHTML;}
  function hora(){var n=new Date();return n.getHours()+':'+('0'+n.getMinutes()).slice(-2);}

  var boton=el('button','fc-abrir','<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.6 3.7c-.5.4-1.4.1-1.4-.6V16A2.5 2.5 0 0 1 4 13.5z" fill="currentColor"/></svg><span>Escríbenos</span>');
  boton.type='button'; boton.setAttribute('aria-label','Escríbenos por el chat'); boton.setAttribute('aria-expanded','false'); boton.setAttribute('aria-controls','fc-chat');
  var caja=el('section','fc-chat'); caja.id='fc-chat'; caja.hidden=true; caja.setAttribute('aria-label','Chat con Fat Click');
  caja.innerHTML='<header class="fc-cab"><img src="assets/img/perfil-instagram-120.webp" alt="" width="40" height="40" loading="lazy"><div><b>Fat Click</b><small>Respuesta al momento</small></div><button type="button" class="fc-cerrar" aria-label="Cerrar el chat">×</button></header>'
   +'<div class="fc-hilo" id="fc-hilo" aria-live="polite"></div>'
   +'<div class="fc-rapidas" id="fc-rapidas"></div>'
   +'<form class="fc-pie" id="fc-form"><input id="fc-txt" type="text" autocomplete="off" maxlength="300" placeholder="Escribe un mensaje" aria-label="Escribe un mensaje"><button type="submit" aria-label="Enviar"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 20.5 21.5 12 3 3.5v6.6L15 12 3 13.9z" fill="currentColor"/></svg></button></form>';
  d.body.appendChild(boton); d.body.appendChild(caja); d.body.classList.add('fc-con-chat');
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
  // --- Conversación con el agente (ElevenLabs, solo texto). Si no conecta, se sigue con las preguntas fijas. ---
  var AG='agent_6301mb48mcmjffy9kqnr7tks9aa6', ws=null, lista=false, cola=[], historial=[], modo='ia', enviados=0, TOPE=30, espera=null, vigia=null, respondio=false;
  function puntos(si){
    if(si&&!espera){espera=el('div','fc-b nos fc-esc','<span class="fc-pts"><i></i><i></i><i></i></span>');hilo.appendChild(espera);hilo.scrollTop=hilo.scrollHeight;}
    if(!si&&espera){espera.remove();espera=null;}
  }
  function aFijo(primero){
    modo='fijo'; puntos(false); clearTimeout(vigia);
    try{if(ws)ws.close();}catch(e){}
    datos.negocio=primero||'(sin indicar)'; paso=1;
    nos('¿Y en qué te gustaría que te echáramos una mano?',function(){rapidas(AYUDA);});
  }
  function conectar(){
    lista=false;
    try{ws=new WebSocket('wss://api.elevenlabs.io/v1/convai/conversation?agent_id='+AG);}catch(e){ws=null;return false;}
    ws.onopen=function(){
      ws.send(JSON.stringify({type:'conversation_initiation_client_data',conversation_config_override:{conversation:{text_only:true}}}));
    };
    ws.onmessage=function(e){
      var m; try{m=JSON.parse(e.data);}catch(x){return;}
      if(m.type==='ping'){ws.send(JSON.stringify({type:'pong',event_id:m.ping_event.event_id}));}
      else if(m.type==='conversation_initiation_metadata'){
        lista=true;
        var ctx='La persona escribe desde el chat de la web bigfatclick.com. Ya se le ha saludado con: «Hola, aquí Fat Click. ¿Qué negocio tienes?». No repitas el saludo.';
        if(historial.length>1) ctx+=' Conversación anterior en este mismo chat: '+historial.slice(0,-1).join(' / ');
        ws.send(JSON.stringify({type:'contextual_update',text:ctx.slice(0,3000)}));
        cola.splice(0).forEach(function(t){ws.send(JSON.stringify({type:'user_message',text:t}));});
      }
      else if(m.type==='agent_response'){
        var r=((m.agent_response_event||{}).agent_response||'').trim(); if(!r) return;
        respondio=true; clearTimeout(vigia); puntos(false);
        historial.push('Fat Click: '+r);
        r.split(/\n{2,}/).forEach(function(x){x=x.trim(); if(x) burbuja('nos',esc(x).replace(/\n/g,'<br>'));});
      }
    };
    ws.onclose=function(){lista=false; ws=null;};
    ws.onerror=function(){};
    return true;
  }
  function aIA(t){
    if(enviados>=TOPE){nos('Para seguir, mejor escríbenos a '+CORREO+' o por Telegram y lo vemos con calma.');return;}
    enviados++; historial.push('Visitante: '+t); puntos(true);
    if(ws&&lista){ws.send(JSON.stringify({type:'user_message',text:t}));}
    else{cola.push(t); if(!ws&&!conectar()){aFijo(t);return;}}
    clearTimeout(vigia);
    vigia=setTimeout(function(){
      if(!respondio){aFijo(t);}
      else{puntos(false); nos('Ahora mismo no podemos contestarte por aquí. Escríbenos a '+CORREO+' o por Telegram.');}
    },12000);
  }
  function responder(t){
    t=(t||'').trim(); if(!t) return;
    burbuja('yo',esc(t)); txt.value=''; rap.innerHTML='';
    if(modo==='ia'){aIA(t);return;}
    if(paso===0){datos.negocio=t; paso=1; nos('¿Y en qué te gustaría que te echáramos una mano?',function(){rapidas(AYUDA);});}
    else if(paso===1){datos.ayuda=t; paso=2; nos('Entendido. ¿Cómo te llamas y dónde prefieres que te contestemos? Vale un correo, tu Instagram o tu Telegram.');}
    else if(paso===2){datos.contacto=t; paso=3; nos('Gracias. ¿Quieres contarnos algo más antes de mandarlo?',function(){rapidas(['No, así está bien']);});}
    else if(paso===3){if(t!=='No, así está bien') datos.extra=t; paso=4; nos('Listo. Solo falta que nos llegue:',fin);}
  }
  function abrir(){
    abierto=true; caja.hidden=false; d.body.classList.add('fc-chat-on'); boton.setAttribute('aria-expanded','true'); boton.classList.add('fuera');
    if(!empezado){empezado=true; nos('Hola, aquí Fat Click. ¿Qué negocio tienes?');}
    setTimeout(function(){if(!form.hidden) txt.focus();},50);
  }
  function cerrar(){abierto=false; txt.blur(); caja.hidden=true; d.body.classList.remove('fc-chat-on','fc-escribe'); boton.setAttribute('aria-expanded','false'); boton.classList.remove('fuera'); boton.focus();}
  boton.addEventListener('click',abrir);
  caja.querySelector('.fc-cerrar').addEventListener('click',cerrar);
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&abierto) cerrar();});
  form.addEventListener('submit',function(e){e.preventDefault(); responder(txt.value);});
})();
