// Fat Click · demo de reserva y panel. Todo ocurre en el navegador: no se envía nada.
(function(){
  var hb=document.querySelector('.hamb'), mv=document.getElementById('movil');
  if(hb&&mv){hb.addEventListener('click',function(){var a=mv.classList.toggle('abierto');hb.setAttribute('aria-expanded',a?'true':'false');});}

  var app=document.getElementById('reserva');
  if(!app) return;
  var SERV=[['Corte y peinado',30],['Corte de caballero',20],['Color',90],['Mechas',120]];
  var HORAS=['10:00','11:00','12:00','13:00','16:00','17:00','17:30','18:00','19:00'];
  var DIAS=['dom','lun','mar','mié','jue','vie','sáb'];
  var MESES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  var estado={paso:1,serv:null,dia:null,hora:null,via:'web'};
  var citas=[
    {dia:0,hora:'10:00',serv:'Corte de caballero',quien:'Cliente de ejemplo',via:'tel'},
    {dia:0,hora:'12:00',serv:'Color',quien:'Cliente de ejemplo',via:'web'},
    {dia:1,hora:'17:00',serv:'Corte y peinado',quien:'Cliente de ejemplo',via:'tel'},
    {dia:2,hora:'11:00',serv:'Mechas',quien:'Cliente de ejemplo',via:'web'}
  ];
  var avisos=[];
  var dias=[];
  (function(){var d=new Date(); while(dias.length<6){ d=new Date(d.getTime()+86400000); if(d.getDay()!==0){dias.push(new Date(d));} }})();
  function fDia(i){var d=dias[i];return DIAS[d.getDay()]+' '+d.getDate()+' '+MESES[d.getMonth()];}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function ocupado(di,h){return citas.some(function(c){return c.dia===di&&c.hora===h;});}

  function pintar(){
    var c=document.getElementById('reserva-cuerpo');
    var pr=document.querySelectorAll('#reserva .progreso i');
    pr.forEach(function(x,i){x.classList.toggle('on',i<estado.paso);});
    var h='';
    if(estado.paso===1){
      h+='<p><b>¿Qué quieres reservar?</b></p><div class="opciones">';
      SERV.forEach(function(s,i){h+='<button class="op'+(estado.serv===i?' sel':'')+'" data-serv="'+i+'"><span>'+s[0]+'</span><small>'+s[1]+' min</small></button>';});
      h+='</div>';
    } else if(estado.paso===2){
      if(estado.dia===null) estado.dia=0;
      h+='<p><b>'+esc(SERV[estado.serv][0])+'</b> · elige día y hora</p><div class="dias">';
      dias.forEach(function(d,i){h+='<button data-dia="'+i+'" class="'+(estado.dia===i?'sel':'')+'">'+DIAS[d.getDay()]+'<small>'+d.getDate()+' '+MESES[d.getMonth()]+'</small></button>';});
      h+='</div><div class="horas">';
      HORAS.forEach(function(x){var o=ocupado(estado.dia,x);h+='<button data-hora="'+x+'" class="'+(estado.hora===x?'sel':'')+'"'+(o?' disabled style="opacity:.35;text-decoration:line-through"':'')+'>'+x+'</button>';});
      h+='</div><p class="aviso-demo">Las horas tachadas ya están ocupadas.</p>';
      h+='<div class="fila"><button class="btn lin" data-atras>Atrás</button><button class="btn" data-sigue'+(estado.hora?'':' disabled style="opacity:.5"')+'>Continuar</button></div>';
    } else if(estado.paso===3){
      h+='<p><b>'+esc(SERV[estado.serv][0])+'</b> · '+fDia(estado.dia)+' a las '+estado.hora+'</p>';
      h+='<label class="campo"><span>Tu nombre (puedes poner uno inventado)</span><input id="nom" maxlength="30" placeholder="Por ejemplo, Lucía"></label>';
      h+='<p class="aviso-demo">No escribas datos reales. Esta demo no guarda ni envía nada.</p>';
      h+='<div class="fila"><button class="btn lin" data-atras>Atrás</button><button class="btn" data-confirma>Confirmar cita</button></div>';
    } else {
      h+='<div class="ok">Cita confirmada.<br>'+esc(SERV[estado.serv][0])+', '+fDia(estado.dia)+' a las '+estado.hora+'.</div>';
      h+='<p style="margin-top:14px">Así lo vería tu cliente en esta prueba.</p><ul class="lista"><li>La cita aparece en el panel de ejemplo.</li><li>La confirmación y el recordatorio por correo están en preparación.</li></ul>';
      h+='<div class="fila"><button class="btn" data-reset>Probar otra cita</button><a class="btn lin" href="#panel">Ver el panel</a></div>';
    }
    c.innerHTML=h;
  }

  function pintarPanel(){
    var diaSel=estado.panelDia||0;
    var ul=document.getElementById('panel-citas');
    var lista=citas.filter(function(c){return c.dia===diaSel;}).sort(function(a,b){return a.hora<b.hora?-1:1;});
    document.getElementById('panel-dia').textContent=fDia(diaSel);
    var h='';
    lista.forEach(function(c){
      var via=c.via==='tel'?'<span class="est tel">Por teléfono</span>':'<span class="est web">Desde la web</span>';
      h+='<li'+(c.nueva?' class="nueva"':'')+'><span class="h">'+c.hora+'</span><span>'+esc(c.serv)+'<br><small>'+esc(c.quien)+'</small></span>'+via+'</li>';
    });
    if(!lista.length) h='<li><span></span><span>No hay citas este día.</span><span></span></li>';
    ul.innerHTML=h;
    var nuevas=citas.filter(function(c){return c.nueva;}).length;
    document.getElementById('k-citas').textContent=citas.length;
    document.getElementById('k-nuevas').textContent=nuevas;
    var libres=0; dias.forEach(function(d,i){HORAS.forEach(function(x){if(!ocupado(i,x)) libres++;});});
    document.getElementById('k-libres').textContent=libres;
    var av=document.getElementById('panel-avisos');
    var ah='';
    avisos.forEach(function(a){ah+='<div class="aviso nuevo">'+a+'</div>';});
    ah+='<div class="aviso">Ejemplo de recordatorio, todavía en preparación: aviso a las citas de mañana para confirmar o cambiar.</div>';
    ah+='<div class="aviso">Ejemplo: petición de opinión en Google a 3 clientes después de su visita.</div>';
    av.innerHTML=ah;
    var dd=document.getElementById('panel-dias');
    if(dd){var s='';dias.forEach(function(d,i){s+='<button data-pdia="'+i+'" class="'+(i===diaSel?'sel':'')+'">'+DIAS[d.getDay()]+'<small>'+d.getDate()+' '+MESES[d.getMonth()]+'</small></button>';});dd.innerHTML=s;}
  }

  app.addEventListener('click',function(e){
    var t=e.target.closest('button'); if(!t) return;
    if(t.dataset.serv!==undefined){estado.serv=+t.dataset.serv;estado.paso=2;estado.hora=null;pintar();}
    else if(t.dataset.dia!==undefined){estado.dia=+t.dataset.dia;estado.hora=null;pintar();}
    else if(t.dataset.hora!==undefined){estado.hora=t.dataset.hora;pintar();}
    else if(t.hasAttribute('data-sigue')){if(estado.hora){estado.paso=3;pintar();}}
    else if(t.hasAttribute('data-atras')){estado.paso=Math.max(1,estado.paso-1);pintar();}
    else if(t.hasAttribute('data-confirma')){
      var n=(document.getElementById('nom').value||'').trim()||'Cliente de prueba';
      citas.push({dia:estado.dia,hora:estado.hora,serv:SERV[estado.serv][0],quien:n,via:estado.via,nueva:true});
      avisos.unshift('Nueva cita desde la web: '+esc(n)+', '+esc(SERV[estado.serv][0])+', '+fDia(estado.dia)+' a las '+estado.hora+'.');
      avisos.unshift('Simulación: confirmación para '+esc(n)+' y recordatorio el día antes. No se ha enviado nada.');
      estado.panelDia=estado.dia;
      estado.paso=4;pintar();pintarPanel();
    }
    else if(t.hasAttribute('data-reset')){estado={paso:1,serv:null,dia:null,hora:null,via:'web',panelDia:estado.panelDia};pintar();}
  });
  // «Ver el panel»: baja hasta el panel y lo resalta, para que se note también cuando ya está a la vista.
  app.addEventListener('click',function(e){
    var a=e.target.closest('a[href="#panel"]'); if(!a) return;
    e.preventDefault();
    var caja=document.querySelector('#panel .panel'); if(!caja) return;
    var nueva=document.querySelector('#panel-citas li.nueva');
    var suave=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
    document.getElementById('panel').scrollIntoView({behavior:suave,block:'start'});
    caja.classList.remove('mira'); void caja.offsetWidth; caja.classList.add('mira');
    if(nueva){nueva.style.animation='none'; void nueva.offsetWidth; nueva.style.animation='';}
  });
  var pd=document.getElementById('panel-dias');
  if(pd) pd.addEventListener('click',function(e){var t=e.target.closest('button');if(t){estado.panelDia=+t.dataset.pdia;pintarPanel();}});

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
    citas.push({dia:viernes,hora:hora,serv:'Corte de caballero',quien:'Marcos (ejemplo)',via:'tel',nueva:true,viaL:true});
    avisos.unshift('Ejemplo de cita por teléfono: Marcos, corte de caballero, '+fDia(viernes)+' a las '+hora+'.');
    estado.panelDia=viernes; pintarPanel();
    d.innerHTML='<b>Secretaria virtual:</b> Apuntado, Marcos: '+fDia(viernes)+' a las '+hora+'. Te llega la confirmación y, el día antes, un recordatorio. ¡Hasta entonces!';
  });

  pintar(); pintarPanel();
})();
// Títulos: los saltos de línea, solo después de comas o puntos.
(function(){
  var heads=[].slice.call(document.querySelectorAll('h1,h2,h3')).filter(function(h){return !h.classList.contains('vh');});
  var items=heads.map(function(h){
    var segments=[[]], last='';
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
    }
    segments=segments.filter(function(s){return s.length;}).map(function(s){
      return s.filter(function(x){return x.start!==undefined;});
    }).filter(function(s){return s.length;});
    return {h:h,segments:segments};
  });

  function fit(it){
    var h=it.h;
    h.style.fontSize='';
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
      var fs=parseFloat(cs.fontSize);
      h.style.fontSize=Math.max(12,Math.floor(fs*(available-1)/max*10)/10)+'px';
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
    d.innerHTML=(g[i][0]==='s'?'<b>Secretaria virtual:</b> ':'')+esc(g[i][1]);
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
