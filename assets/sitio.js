// Fat Click · demo de reserva y panel. Todo ocurre en el navegador: no se envía nada.
(function(){
  var hb=document.querySelector('.hamb'), mv=document.getElementById('movil');
  if(hb&&mv){hb.addEventListener('click',function(){var a=mv.classList.toggle('abierto');hb.setAttribute('aria-expanded',a?'true':'false');document.body.classList.toggle('fc-menu-on',a);});}

  // Barra de acción en el móvil: aparece al bajar y se aparta cuando ya hay un botón igual, el test o el cierre a la vista.
  (function(){
    var d=document, pag=location.pathname.split('/').pop()||'index.html';
    if(/^(contacto|aviso-legal|privacidad|cookies)(\.html)?$/.test(pag)||!d.querySelector('header.top')||!('IntersectionObserver' in window)) return;
    var b=d.createElement('div'); b.className='fc-barra';
    b.innerHTML='<a class="btn" href="contacto.html">Pedir mis 5 mejoras gratis</a>';
    d.body.appendChild(b); d.body.classList.add('fc-con-barra');
    var aLaVista=0, bajado=false;
    function pinta(){b.classList.toggle('ver',bajado&&aLaVista===0); d.body.classList.toggle('fc-mini',bajado);}
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){var v=e.isIntersecting?1:0, a=e.target._fcv||0; if(v!==a){aLaVista+=v-a; e.target._fcv=v;}});
      pinta();
    },{rootMargin:'-70px 0px 0px 0px'});
    [].forEach.call(d.querySelectorAll('main a.btn[href^="contacto.html"],#test,.banda'),function(x){io.observe(x);});
    function alBajar(){var y=(window.pageYOffset||0)>520; if(y!==bajado){bajado=y; pinta();}}
    window.addEventListener('scroll',alBajar,{passive:true}); alBajar();
  })();

  var app=document.getElementById('reserva');
  if(!app) return;
  var SERV=[['Corte y peinado',30,18],['Corte de caballero',20,12],['Color',90,45],['Mechas',120,60]];
  var HORAS=['10:00','11:00','12:00','13:00','16:00','17:00','17:30','18:00','19:00'];
  var DIAS=['dom','lun','mar','mié','jue','vie','sáb'];
  var DIASL=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  var MESES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  var estado={paso:1,serv:null,dia:null,hora:null,via:'web',vista:'agenda'};
  var citas=[
    {dia:0,hora:'10:00',serv:1,quien:'Cliente de ejemplo',via:'tel'},
    {dia:0,hora:'12:00',serv:2,quien:'Cliente de ejemplo',via:'web'},
    {dia:0,hora:'17:30',serv:0,quien:'Cliente de ejemplo',via:'web'},
    {dia:1,hora:'11:00',serv:0,quien:'Cliente de ejemplo',via:'web'},
    {dia:1,hora:'17:00',serv:0,quien:'Cliente de ejemplo',via:'tel'},
    {dia:2,hora:'11:00',serv:3,quien:'Cliente de ejemplo',via:'web'},
    {dia:3,hora:'16:00',serv:1,quien:'Cliente de ejemplo',via:'tel'},
    {dia:4,hora:'18:00',serv:2,quien:'Cliente de ejemplo',via:'web'}
  ];
  var llamadas=[
    {h:'Hoy, 11:30',t:'Marta quiere un cambio de color el sábado y pide que la llames tú.',tag:'Para revisar',cl:'rev',dur:'1:04'},
    {h:'Hoy, 08:12',t:'Preguntó el precio de unas mechas. Se le dio y quedó en volver a llamar.',tag:'Con el negocio cerrado',cl:'tel',dur:'0:51'},
    {h:'Ayer, 21:47',t:'Preguntó si abrís el sábado por la tarde. Se le dio el horario.',tag:'Con el negocio cerrado',cl:'tel',dur:'0:38'}
  ];
  var avisos=[];
  var sinVer={agenda:0,llamadas:0,actividad:0};
  var dias=[];
  (function(){var d=new Date(); while(dias.length<6){ d=new Date(d.getTime()+86400000); if(d.getDay()!==0){dias.push(new Date(d));} }})();
  function fDia(i){var d=dias[i];return DIAS[d.getDay()]+' '+d.getDate()+' '+MESES[d.getMonth()];}
  function fDiaL(i){var d=dias[i];return DIASL[d.getDay()]+' '+d.getDate()+' de '+MESES[d.getMonth()];}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function ocupado(di,h){return citas.some(function(c){return c.dia===di&&c.hora===h;});}
  var fh=document.getElementById('fono-hora');
  if(fh){var ah=new Date();fh.textContent=ah.getHours()+':'+('0'+ah.getMinutes()).slice(-2);}

  function pintar(){
    var c=document.getElementById('reserva-cuerpo');
    var pr=document.querySelectorAll('#reserva .progreso i');
    pr.forEach(function(x,i){x.classList.toggle('on',i<estado.paso);});
    var h='';
    if(estado.paso===1){
      h+='<p class="fono-paso">Paso 1 de 3</p><p class="fono-tit">¿Qué quieres reservar?</p><div class="opciones">';
      SERV.forEach(function(s,i){h+='<button class="op'+(estado.serv===i?' sel':'')+'" data-serv="'+i+'"><span><b>'+s[0]+'</b><small>'+s[1]+' min</small></span><strong>'+s[2]+' €</strong></button>';});
      h+='</div><p class="aviso-demo">Servicios y precios inventados para la prueba.</p>';
    } else if(estado.paso===2){
      if(estado.dia===null) estado.dia=0;
      h+='<p class="fono-paso">Paso 2 de 3</p><p class="fono-tit">Elige día y hora</p><p class="fono-res">'+esc(SERV[estado.serv][0])+' · '+SERV[estado.serv][1]+' min · '+SERV[estado.serv][2]+' €</p><div class="dias">';
      dias.forEach(function(d,i){h+='<button data-dia="'+i+'" class="'+(estado.dia===i?'sel':'')+'">'+DIAS[d.getDay()]+'<small>'+d.getDate()+' '+MESES[d.getMonth()]+'</small></button>';});
      h+='</div>';
      [['Mañana',function(x){return x<'14:00';}],['Tarde',function(x){return x>='14:00';}]].forEach(function(g){
        h+='<p class="fono-franja">'+g[0]+'</p><div class="horas">';
        HORAS.filter(g[1]).forEach(function(x){var o=ocupado(estado.dia,x);h+='<button data-hora="'+x+'" class="'+(estado.hora===x?'sel':'')+(o?' no':'')+'"'+(o?' disabled':'')+'>'+x+'</button>';});
        h+='</div>';
      });
      h+='<p class="aviso-demo">Las horas tachadas ya están ocupadas.</p>';
      h+='<div class="fila"><button class="btn lin" data-atras>Atrás</button><button class="btn" data-sigue'+(estado.hora?'':' disabled style="opacity:.5"')+'>Continuar</button></div>';
    } else if(estado.paso===3){
      h+='<p class="fono-paso">Paso 3 de 3</p><p class="fono-tit">¿A nombre de quién?</p>';
      h+=tique();
      h+='<label class="campo"><span>Tu nombre (puedes poner uno inventado)</span><input id="nom" maxlength="30" placeholder="Por ejemplo, Lucía"></label>';
      h+='<p class="aviso-demo">No escribas datos reales. Esta demo no guarda ni envía nada.</p>';
      h+='<div class="fila"><button class="btn lin" data-atras>Atrás</button><button class="btn" data-confirma>Confirmar cita</button></div>';
    } else {
      h+='<div class="hecho"><span aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>Cita confirmada</b><small>Te esperamos, '+esc(estado.nombre||'')+'.</small></div>';
      h+=tique();
      h+='<p class="aviso-demo">La cita ya está en el panel del dueño. La confirmación y el recordatorio por correo están en preparación.</p>';
      h+='<div class="fila"><a class="btn" href="#panel">Ver el panel</a><button class="btn lin" data-reset>Probar otra cita</button></div>';
    }
    c.innerHTML=h;
  }
  function tique(){
    var s=SERV[estado.serv];
    return '<dl class="tique"><div><dt>Servicio</dt><dd>'+esc(s[0])+'</dd></div><div><dt>Día</dt><dd>'+fDiaL(estado.dia)+'</dd></div><div><dt>Hora</dt><dd>'+estado.hora+' · '+s[1]+' min</dd></div><div><dt>Precio</dt><dd>'+s[2]+' €</dd></div></dl>';
  }

  function insignias(){
    ['agenda','llamadas','actividad'].forEach(function(k){
      var e=document.getElementById('b-'+k); if(!e) return;
      if(sinVer[k]>0&&estado.vista!==k){e.textContent=sinVer[k];e.hidden=false;}else{e.hidden=true;if(estado.vista===k)sinVer[k]=0;}
    });
  }
  function verVista(k){
    estado.vista=k;
    document.querySelectorAll('#panel [data-panel]').forEach(function(x){x.hidden=x.getAttribute('data-panel')!==k;});
    document.querySelectorAll('#panel [data-vista]').forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-vista')===k?'true':'false');});
    insignias();
  }
  var tt=null;
  function toast(txt){
    var t=document.getElementById('app-toast'); if(!t) return;
    t.innerHTML='<b>Nueva cita</b>'+txt;
    t.classList.remove('ver'); void t.offsetWidth; t.classList.add('ver');
    clearTimeout(tt); tt=setTimeout(function(){t.classList.remove('ver');},6000);
  }

  function pintarPanel(){
    var diaSel=estado.panelDia||0;
    document.getElementById('panel-dia').textContent=fDiaL(diaSel);
    var h='';
    HORAS.forEach(function(x){
      var c=citas.filter(function(c){return c.dia===diaSel&&c.hora===x;})[0];
      if(!c){h+='<li class="libre"><span class="h">'+x+'</span><span>Libre</span></li>';return;}
      var s=SERV[c.serv];
      var via=c.via==='tel'?'<span class="est tel">Por teléfono</span>':'<span class="est web">Desde la web</span>';
      h+='<li class="'+c.via+(c.nueva?' nueva':'')+'"><span class="h">'+x+'</span><span class="cita"><b>'+esc(c.quien)+'</b><small>'+esc(s[0])+' · '+s[1]+' min · '+s[2]+' €</small></span>'+via+'</li>';
    });
    document.getElementById('panel-citas').innerHTML=h;
    document.getElementById('k-citas').textContent=citas.length;
    document.getElementById('k-caja').textContent=citas.reduce(function(a,c){return a+SERV[c.serv][2];},0)+' €';
    var libres=0; dias.forEach(function(d,i){HORAS.forEach(function(x){if(!ocupado(i,x)) libres++;});});
    document.getElementById('k-libres').textContent=libres;
    document.getElementById('k-llam').textContent=llamadas.length;
    var s='';
    dias.forEach(function(d,i){
      var n=citas.filter(function(c){return c.dia===i;}).length;
      var nv=citas.some(function(c){return c.dia===i&&c.nueva;});
      s+='<button type="button" data-pdia="'+i+'" aria-pressed="'+(i===diaSel?'true':'false')+'" ><span class="vh">'+fDiaL(i)+', '+n+' citas</span><span class="col" aria-hidden="true"><i style="height:'+Math.max(6,Math.round(n/HORAS.length*100))+'%"'+(nv?' class="nv"':'')+'></i></span><b aria-hidden="true">'+n+'</b><small aria-hidden="true">'+DIAS[d.getDay()]+' '+d.getDate()+'</small></button>';
    });
    document.getElementById('panel-dias').innerHTML=s;
    var l='';
    llamadas.forEach(function(x){l+='<li'+(x.nueva?' class="nueva"':'')+'><div><b>'+x.h+'</b><span class="est '+x.cl+'">'+x.tag+'</span><small>'+x.dur+' min</small></div><p>'+x.t+'</p></li>';});
    document.getElementById('panel-llamadas').innerHTML=l;
    var ah='';
    avisos.forEach(function(a){ah+='<div class="aviso nuevo">'+a+'</div>';});
    ah+='<div class="aviso">Ejemplo de recordatorio, todavía en preparación: aviso a las citas de mañana para confirmar o cambiar.</div>';
    ah+='<div class="aviso">Ejemplo: petición de opinión en Google a 3 clientes después de su visita.</div>';
    document.getElementById('panel-avisos').innerHTML=ah;
    insignias();
  }

  app.addEventListener('click',function(e){
    var t=e.target.closest('button'); if(!t) return;
    if(t.dataset.serv!==undefined){estado.serv=+t.dataset.serv;estado.paso=2;estado.hora=null;pintar();}
    else if(t.dataset.dia!==undefined){estado.dia=+t.dataset.dia;estado.hora=null;pintar();}
    else if(t.dataset.hora!==undefined){estado.hora=t.dataset.hora;pintar();}
    else if(t.hasAttribute('data-sigue')){if(estado.hora){estado.paso=3;pintar();}}
    else if(t.hasAttribute('data-atras')){estado.paso=Math.max(1,estado.paso-1);pintar();}
    else if(t.hasAttribute('data-confirma')){
      var n=(document.getElementById('nom').value||'').trim()||'Cliente de prueba'; document.getElementById('nom').blur();
      var sv=SERV[estado.serv][0];
      estado.nombre=n;
      citas.push({dia:estado.dia,hora:estado.hora,serv:estado.serv,quien:n,via:'web',nueva:true});
      avisos.unshift('Nueva cita desde la web: '+esc(n)+', '+esc(sv)+', '+fDia(estado.dia)+' a las '+estado.hora+'.');
      avisos.unshift('Simulación: confirmación para '+esc(n)+' y recordatorio el día antes. No se ha enviado nada.');
      sinVer.actividad+=2;
      estado.panelDia=estado.dia;
      estado.paso=4;pintar();verVista('agenda');pintarPanel();
      toast(esc(n)+' · '+esc(sv)+' · '+fDia(estado.dia)+' a las '+estado.hora);
    }
    else if(t.hasAttribute('data-reset')){estado={paso:1,serv:null,dia:null,hora:null,via:'web',panelDia:estado.panelDia,vista:estado.vista};pintar();}
  });
  // «Ver el panel»: baja hasta el panel y lo resalta, para que se note también cuando ya está a la vista.
  app.addEventListener('click',function(e){
    var a=e.target.closest('a[href="#panel"]'); if(!a) return;
    e.preventDefault();
    var caja=document.querySelector('#panel .app'); if(!caja) return;
    verVista('agenda');
    var suave=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
    document.getElementById('panel').scrollIntoView({behavior:suave,block:'start'});
    caja.classList.remove('mira'); void caja.offsetWidth; caja.classList.add('mira');
    var nueva=document.querySelector('#panel-citas li.nueva');
    if(nueva){nueva.style.animation='none'; void nueva.offsetWidth; nueva.style.animation='';}
  });
  var pn=document.getElementById('panel');
  pn.addEventListener('click',function(e){
    var t=e.target.closest('button'); if(!t) return;
    if(t.dataset.pdia!==undefined){estado.panelDia=+t.dataset.pdia;pintarPanel();}
    else if(t.dataset.vista){verVista(t.dataset.vista);}
  });

  // La conversación de ejemplo de la peluquería añade su cita al panel.
  document.addEventListener('fc-llamada-fin',function(e){
    var d=e.detail.el;
    var ya=citas.some(function(c){return c.viaL;});
    if(ya) return;
    var viernes=dias.findIndex(function(d){return d.getDay()===5;}); if(viernes<0) viernes=0;
    var hora='18:00';
    if(ocupado(viernes,hora)){
      hora=HORAS.filter(function(h){return !ocupado(viernes,h);}).pop();
    }
    if(!hora) return;
    citas.push({dia:viernes,hora:hora,serv:1,quien:'Marcos (ejemplo)',via:'tel',nueva:true,viaL:true});
    llamadas.unshift({h:'Ahora mismo',t:'Marcos pidió cita para corte de caballero. Apuntada el '+fDia(viernes)+' a las '+hora+'.',tag:'Cita apuntada',cl:'ok',dur:'0:46',nueva:true});
    avisos.unshift('Ejemplo de cita por teléfono: Marcos, corte de caballero, '+fDia(viernes)+' a las '+hora+'.');
    sinVer.llamadas+=1; sinVer.actividad+=1; sinVer.agenda+=1;
    estado.panelDia=viernes; pintarPanel();
    toast('Marcos · Corte de caballero · '+fDia(viernes)+' a las '+hora+' · por teléfono');
    d.innerHTML='<b>Atención 24 h:</b> Apuntado, Marcos: '+fDia(viernes)+' a las '+hora+'. Te llega la confirmación y, el día antes, un recordatorio. ¡Hasta entonces!';
  });

  pintar(); pintarPanel();
})();
// Títulos: los saltos de línea, solo después de comas o puntos.
(function(){
  var heads=[].slice.call(document.querySelectorAll('h1,h2,h3')).filter(function(h){return !h.classList.contains('vh');});
  // En pantallas estrechas una frase larga no cabe en una línea: se deja partir,
  // pero nunca detrás de un artículo, una preposición o una palabra corta.
  var CORTAS=/^(el|la|los|las|un|una|unos|unas|de|del|a|al|en|y|e|o|u|que|qué|con|por|para|sin|tu|tus|su|sus|mi|mis|se|te|lo|le|es|no|ni|si|ya|más|como|cómo|desde|hasta|sobre|entre|hay|muy|cada)$/i;
  function ablandar(t){
    var w=t.split('\u00a0'), o=w[0]||'';
    for(var i=1;i<w.length;i++){
      var prev=w[i-1].replace(/^[\s¿¡«"(]+|[\s»")]+$/g,'').split(/\s/).pop();
      if(w[i]===''){o+=(CORTAS.test(prev)||prev.length<=2)?'\u00a0':' ';continue;} // final de un trozo: el siguiente puede bajar de línea
      var ultimaCorta=(i===w.length-1 && w[i].replace(/[.,!?:;…»")]+$/,'').length<=3);
      o+=((CORTAS.test(prev)||prev.length<=2||ultimaCorta)?'\u00a0':' ')+w[i];
    }
    return o;
  }
  var MIN=.84; // lo máximo que se encoge un título antes de dejarlo partir
  var items=heads.map(function(h){
    var segments=[[]], last='', nodes=[];
    var walker=document.createTreeWalker(h,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT), n;
    while((n=walker.nextNode())){
      if(n.nodeType===1){
        if(n.tagName==='BR'){segments.push([]);last='';}
        continue;
      }
      var t=n.textContent, out='', start=-1;
      for(var i=0;i<t.length;i++){
        var ch=t.charAt(i);
        if(/\s/.test(ch)){
          if(last && /[,.!?:;…]/.test(last)){
            out+=' ';
            if(segments[segments.length-1].length)segments[segments.length-1].push({nd:n,end:out.length-1}),segments.push([]);
            start=-1;
          }else{
            if(out.charAt(out.length-1)!=='\u00a0' && last)out+='\u00a0';
            else if(!last)out+=' ';
          }
        }else{
          if(start<0){
            start=out.length;
            segments[segments.length-1].push({nd:n,start:start,end:out.length});
          }
          out+=ch;last=ch;
          var seg=segments[segments.length-1];
          seg[seg.length-1].end=out.length;
        }
      }
      if(start>=0){
        // el rango se cierra en el último carácter de este nodo
      }
      n.textContent=out;
      nodes.push({nd:n,duro:out,blando:ablandar(out)});
    }
    segments=segments.filter(function(s){return s.length;}).map(function(s){
      return s.filter(function(x){return x.start!==undefined;});
    }).filter(function(s){return s.length;});
    return {h:h,segments:segments,nodes:nodes};
  });

  function fit(it){
    var h=it.h;
    h.style.fontSize='';
    h.classList.remove('h-parte');
    it.nodes.forEach(function(x){if(x.nd.textContent!==x.duro)x.nd.textContent=x.duro;});
    if(!h.getClientRects().length)return;
    var cs=getComputedStyle(h);
    var available=h.getBoundingClientRect().width-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
    var parent=h.parentElement;
    if(parent){
      var pc=getComputedStyle(parent);
      var pw=parent.clientWidth-parseFloat(pc.paddingLeft)-parseFloat(pc.paddingRight);
      if(pw>0)available=Math.min(available,pw);
    }
    available=Math.min(available,document.documentElement.clientWidth-h.getBoundingClientRect().left-12);
    if(available<=0)return;
    var max=0;
    it.segments.forEach(function(s){
      var a=s[0],z=s[s.length-1],r=document.createRange();
      r.setStart(a.nd,a.start);r.setEnd(z.nd,z.end);
      max=Math.max(max,r.getBoundingClientRect().width);
    });
    if(max>available+.5){
      var fs=parseFloat(cs.fontSize), r=(available-1)/max;
      if(r>=(h.tagName==='H3'?.94:MIN)){h.style.fontSize=Math.max(12,Math.floor(fs*r*10)/10)+'px';}
      else{
        h.classList.add('h-parte');
        it.nodes.forEach(function(x){x.nd.textContent=x.blando;});
      }
    }
  }
  function all(){items.forEach(fit);}
  all();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(all);
  window.addEventListener('load',all);
  var timer;
  window.addEventListener('resize',function(){clearTimeout(timer);timer=setTimeout(all,80);});
})();

(function(){
 var datos={
  peluqueria:{
   nombre:'Peluquería Ejemplo',
   guion:[
    ['s','Peluquería Ejemplo, buenas, dime.'],
    ['c','Hola, quería cita para cortarme el pelo el viernes.'],
    ['s','Claro. El viernes tengo a las 11:00 o a las 18:00. ¿Cuál te viene mejor?'],
    ['c','A las 18:00.'],
    ['s','¿Me dices tu nombre?'],
    ['c','Marcos.'],
    ['s','Apuntado, Marcos: viernes a las 18:00. Te llega la confirmación y, el día antes, un recordatorio. ¡Hasta el viernes!']],
   intro:'Hoy ha habido <b>8 llamadas</b>: 5 en horario de apertura y 3 con el negocio cerrado.',
   lista:['4 citas apuntadas.','3 consultas sobre horarios y precios.','1 persona ha pedido que la llames.'],
   pendiente:'Marta quiere saber si puedes hacerle un cambio de color el sábado.'
  },
  taller:{
   nombre:'Taller Ejemplo',
   guion:[
    ['s','Taller Ejemplo, buenas, dime.'],
    ['c','Quería llevar el coche a pasar la revisión. ¿Tenéis hueco esta semana?'],
    ['s','Tengo el viernes a las 10:00. ¿Te viene bien?'],
    ['c','Sí, perfecto. Soy Javier.'],
    ['s','Apuntado, Javier: viernes a las 10:00 para la revisión.']],
   intro:'Hoy ha habido <b>6 llamadas</b>: 4 en horario de apertura y 2 con el negocio cerrado.',
   lista:['3 citas apuntadas para revisiones.','2 consultas sobre el horario.','1 recado para el taller.'],
   pendiente:'Lucía pregunta si su coche estará listo mañana por la mañana.'
  },
  restaurante:{
   nombre:'Restaurante Ejemplo',
   guion:[
    ['s','Restaurante Ejemplo, buenas, dime.'],
    ['c','¿Tenéis mesa para cuatro el sábado por la noche?'],
    ['s','Sí, a las 21:00 o a las 22:00.'],
    ['c','A las 21:00. A nombre de Sara.'],
    ['s','Apuntado, Sara: mesa para cuatro el sábado a las 21:00.']],
   intro:'Hoy ha habido <b>12 llamadas</b>: 9 en horario de apertura y 3 con el negocio cerrado.',
   lista:['7 mesas reservadas.','4 consultas sobre el menú y el horario.','1 consulta para una comida de grupo.'],
   pendiente:'Pablo quiere reservar para 14 personas el próximo domingo.'
  }
 };
 var chat=document.getElementById('llamada');
 var boton=document.getElementById('btn-llamada');
 var actual='peluqueria', timer=null;
 function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML;}
 function marcar(selector,attr,valor){
  document.querySelectorAll(selector).forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute(attr)===valor?'true':'false');});
 }
 function resumen(k){
  var d=datos[k], c=document.getElementById('resumen-contenido');
  if(!c)return;
  document.getElementById('resumen-nombre').textContent=d.nombre;
  c.innerHTML='<p>'+d.intro+'</p><ul class="lista">'+d.lista.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul><div class="aviso"><b>Para revisar:</b> '+esc(d.pendiente)+'</div>';
  marcar('[data-resumen]','data-resumen',k);
 }
 document.querySelectorAll('[data-negocio]').forEach(function(b){
  b.addEventListener('click',function(){
   clearTimeout(timer);
   actual=b.getAttribute('data-negocio');
   marcar('[data-negocio]','data-negocio',actual);
   chat.innerHTML='<p class="nota">Pulsa «Ver la conversación» para leerla.</p>';
   resumen(actual);
  });
 });
 document.querySelectorAll('[data-resumen]').forEach(function(b){
  b.addEventListener('click',function(){resumen(b.getAttribute('data-resumen'));});
 });
 if(chat&&boton){
  boton.addEventListener('click',function(){
   clearTimeout(timer);chat.innerHTML='';
   var g=datos[actual].guion,k=actual,i=0;
   function paso(){
    if(i>=g.length)return;
    var d=document.createElement('div');d.className='burbuja '+g[i][0];
    d.innerHTML=(g[i][0]==='s'?'<b>Atención 24 h:</b> ':'')+esc(g[i][1]);
    chat.appendChild(d);i++;
    if(i===g.length && k==='peluqueria')document.dispatchEvent(new CustomEvent('fc-llamada-fin',{detail:{el:d}}));
    if(i<g.length)timer=setTimeout(paso,900);
   }
   paso();
  });
 }

 var ids=['calc-llamadas','calc-porcentaje','calc-valor'];
 var campos=ids.map(function(id){return document.getElementById(id);});
 if(campos[0]){
  var fmt=new Intl.NumberFormat('es-ES',{maximumFractionDigits:2});
  function calcular(){
   var v=campos.map(function(c){return c.value.trim()===''?NaN:Number(c.value);});
   var ok=v.every(function(x,i){return Number.isFinite(x)&&x>=0&&x<=Number(campos[i].max);});
   var total=document.getElementById('calc-total'),texto=document.getElementById('calc-texto'),det=document.getElementById('calc-detalle');
   if(!ok){
    total.textContent='—';texto.textContent='Revisa los datos';
    det.textContent='Escribe números iguales o mayores que cero. El porcentaje no puede pasar de 100.';
    return;
   }
   total.textContent=fmt.format(v[0]*4*v[1]/100*v[2])+' €';
   texto.textContent='al mes, aproximadamente';
   det.textContent=fmt.format(v[0])+' llamadas × 4 semanas × '+fmt.format(v[1])+' % × '+fmt.format(v[2])+' €.';
  }
  campos.forEach(function(c){c.addEventListener('input',calcular);});
 }
})();
