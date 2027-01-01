// Test de la portada: 6 toques, nota sobre 10 y regalo a cambio del correo.
(function(){
  var caja=document.getElementById('test-caja'); if(!caja) return;
  var ENVIO='https://9377781d.sibforms.com/serve/MUIFALwVhAr4zq2SpiDml331RdiYzdaJenUJbW0k9XtUlqqJNbIg2sSjtYwxBtk4tYsyJb74f3VIBMqcdLO_RrYqJsGnQZ8k2zTjzU40p8mNKMI5pGymbz2ddivcAO3XXw2iDzyGNxFCNSNCKJDdWQcLMI60aw_XfjLZkC4uwEHJoiu86gHh1OnS7Ina96N0r5_bYh4Vkeh4Mv70Tw=='; // formulario «Test de la web» de Brevo
  var P=[
    {k:'negocio',q:'¿Qué negocio tienes?',o:[['Gimnasio o centro deportivo'],['Yoga, pilates o entrenador'],['Peluquería o estética'],['Clínica o fisio'],['Taller'],['Bar o restaurante'],['Tienda'],['Otro']]},
    {k:'llamadas',q:'Te llaman y no puedes coger. ¿Qué pasa?',o:[['Se pierde la llamada',0],['Salta el contestador',1],['La devuelvo cuando puedo',2],['Siempre contesta alguien',3]],
     m:'Las llamadas que no coges no vuelven a llamar: van al siguiente de la lista. Que alguien conteste siempre, también con el local cerrado.'},
    {k:'citas',q:'¿Cómo te piden cita o reserva?',o:[['Solo por teléfono',0],['Por WhatsApp, a mano',1],['Por la web, a cualquier hora',3]],
     m:'Quien quiere reservar a las once de la noche no espera a mañana. Reservas por la web, abiertas las 24 horas.'},
    {k:'google',q:'Tu ficha de Google, ¿tiene horario, fotos y servicios al día?',o:[['No tengo, o no lo sé',0],['A medias',1],['Sí, al día',3]],
     m:'Tu ficha de Google es lo primero que ve quien te busca. Horario, fotos y servicios puestos al día.'},
    {k:'recordatorio',q:'¿Recuerdas la cita a tus clientes?',o:[['No',0],['A mano, cuando me acuerdo',1],['Se envía solo',3]],
     m:'Una cita olvidada es un hueco que ya no llenas. Un recordatorio el día antes, enviado solo.'},
    {k:'opiniones',q:'Después de la visita, ¿pides una opinión en Google?',o:[['Nunca',0],['A veces',1],['Siempre',3]],
     m:'Las opiniones deciden a quién llaman. Un mensaje al salir, pidiendo la suya.'},
    {k:'redes',q:'¿Cuándo publicaste por última vez en tus redes?',o:[['Hace más de un mes',0],['Este mes',1],['Esta semana',3]],
     m:'Un perfil parado parece un negocio cerrado. Publicaciones cada semana, aunque sean pocas.'}
  ];
  var r={}, i=0;
  function h(t,c,x){var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e;}
  function barra(){var b=h('div','t-barra'); P.forEach(function(_,n){var s=h('span'); if(n<i) s.className='ok'; if(n===i) s.className='ya'; b.appendChild(s);}); return b;}
  function pinta(){
    caja.innerHTML=''; caja.appendChild(barra());
    var p=P[i], q=h('h3','t-q',p.q); q.setAttribute('tabindex','-1'); caja.appendChild(q);
    var g=h('div','t-ops');
    p.o.forEach(function(o){var b=h('button','t-op',o[0]); b.type='button'; b.onclick=function(){r[p.k]={t:o[0],v:o[1]}; i++; if(i<P.length){pinta(); caja.querySelector('.t-q').focus({preventScroll:true});} else fin(); arriba();}; g.appendChild(b);});
    caja.appendChild(g);
    if(i>0){var a=h('button','t-atras','Volver'); a.type='button'; a.onclick=function(){i--; pinta(); arriba();}; caja.appendChild(a);}
  }
  // Si la pregunta nueva empieza por encima de lo que se ve, se sube hasta su título.
  function arriba(){if(caja.getBoundingClientRect().top<70) caja.scrollIntoView({block:'start'});}
  function fin(){
    var tot=0,max=0,flojos=[];
    P.forEach(function(p){if(p.m){tot+=r[p.k].v; max+=3; if(r[p.k].v<2) flojos.push(p);}});
    var nota=Math.round(tot/max*100)/10;
    flojos.sort(function(a,b){return r[a.k].v-r[b.k].v;});
    caja.innerHTML='';
    var cab=h('div','t-res'), n=h('div','t-nota'), num=h('b',null,'0'); n.appendChild(num); n.appendChild(h('small',null,'/10')); cab.appendChild(n);
    var tx=h('div'); tx.appendChild(h('h3','t-q',nota>=8?'Lo tienes muy bien montado.':nota>=5?'Vas bien, pero se te escapan clientes.':'Se te están escapando clientes.'));
    tx.appendChild(h('p',null,flojos.length?'Esto es lo primero que arreglaríamos:':'No vemos nada urgente. Aun así, tenemos un regalo para ti.')); cab.appendChild(tx); caja.appendChild(cab);
    if(flojos.length){var ul=h('ul','t-fallos'); flojos.slice(0,3).forEach(function(p){ul.appendChild(h('li',null,p.m));}); caja.appendChild(ul);}
    var f=h('form','t-form'); f.noValidate=true;
    f.appendChild(h('h4',null,'Tu regalo: gratis y hecho solo para tu negocio'));
    f.appendChild(h('p',null,'Te enseñamos cómo se vería tu negocio si un equipo te lo llevara todo. Lo preparamos para ti y te lo mandamos en un solo enlace:'));
    var inc=h('ul','t-inc'); ['Cómo quedaría tu marca, con un ejemplo real.','Tu Instagram, tal como quedaría.','Cómo contestarías a tus clientes sin estar pendiente del móvil.','Ocho publicaciones ya hechas: dos por semana durante un mes.'].forEach(function(s){inc.appendChild(h('li',null,s));}); f.appendChild(inc);
    f.appendChild(h('p','t-min','Es un trabajo de verdad, hecho a mano para tu negocio. Y te lo regalamos: no cuesta nada ni te compromete a nada.'));
    var nom=h('input'); nom.type='text'; nom.required=true; nom.placeholder='Nombre de tu negocio'; nom.autocomplete='organization'; nom.setAttribute('aria-label','Nombre de tu negocio');
    var per=h('input'); per.type='text'; per.placeholder='Tu Instagram o tu web'; per.setAttribute('aria-label','Tu Instagram o tu web');
    var f0=h('div','t-fila'); f0.appendChild(nom); f0.appendChild(per); f.appendChild(f0);
    var fila=h('div','t-fila'), em=h('input'); em.type='email'; em.required=true; em.placeholder='tu@correo.com'; em.autocomplete='email'; em.setAttribute('aria-label','Tu correo');
    var bt=h('button','btn am','Quiero mi regalo'); bt.type='submit'; fila.appendChild(em); fila.appendChild(bt); f.appendChild(fila);
    var lab=h('p','t-ok'); lab.innerHTML='<span>Usamos tu correo para enviarte tu regalo. <a href="privacidad.html">Privacidad</a></span>'; f.appendChild(lab);
    var av=h('p','t-aviso'); av.setAttribute('role','status'); f.appendChild(av);
    f.onsubmit=function(e){e.preventDefault();
      if(!nom.value.trim()){av.textContent='Dinos cómo se llama tu negocio.'; nom.focus(); return;}
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value.trim())){av.textContent='Revisa el correo: falta algo.'; em.focus(); return;}
      if(!ENVIO){av.textContent='El envío todavía no está activado.'; return;}
      bt.disabled=true; av.textContent='Enviando…';
      var fl=flojos.map(function(p){return p.k;}).join(', ');
      var ficha=[nom.value.trim(),r.negocio.t,per.value.trim()||'sin perfil','nota '+String(nota).replace('.',','),fl?'flojo: '+fl:''].filter(Boolean).join(' · ').slice(0,200);
      var d=new URLSearchParams(); d.set('NOMBRE',ficha); d.set('EMAIL',em.value.trim()); d.set('email_address_check',''); d.set('locale','es');
      fetch(ENVIO+'?isAjax=1',{method:'POST',body:d})
        .then(function(x){if(!x.ok) throw new Error('envio'); return x.json();})
        .then(function(j){if(!j||j.success!==true) throw new Error('envio'); if(window.fcPeticion) window.fcPeticion('test'); if(f.contains(document.activeElement)) document.activeElement.blur(); document.body.classList.add('fc-enviado'); f.innerHTML=''; f.appendChild(h('h4',null,'Recibido. Nos ponemos con tu regalo.')); f.appendChild(h('p',null,'Te escribimos a tu correo con el enlace cuando esté listo.'));})
        .catch(function(){bt.disabled=false; av.textContent='No se ha podido enviar. Prueba otra vez o escríbenos a info@bigfatclick.com.';});
    };
    caja.appendChild(f);
    var otra=h('button','t-atras','Repetir el test'); otra.type='button'; otra.onclick=function(){r={}; i=0; pinta();}; caja.appendChild(otra);
    var t0=null, quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
    function sube(t){if(!t0) t0=t; var k=Math.min(1,(t-t0)/900); num.textContent=(Math.round(nota*k*10)/10).toString().replace('.',','); if(k<1) requestAnimationFrame(sube);}
    if(quieto) num.textContent=String(nota).replace('.',','); else requestAnimationFrame(sube);
  }
  pinta();
})();
