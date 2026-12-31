// Fat Click · chat de la página de contacto: pide los datos uno a uno y deja la petición registrada.
(function(){
  var caja=document.getElementById('pedir'); if(!caja) return;
  var ENVIO='https://9377781d.sibforms.com/serve/MUIFALwVhAr4zq2SpiDml331RdiYzdaJenUJbW0k9XtUlqqJNbIg2sSjtYwxBtk4tYsyJb74f3VIBMqcdLO_RrYqJsGnQZ8k2zTjzU40p8mNKMI5pGymbz2ddivcAO3XXw2iDzyGNxFCNSNCKJDdWQcLMI60aw_XfjLZkC4uwEHJoiu86gHh1OnS7Ina96N0r5_bYh4Vkeh4Mv70Tw=='; // formulario «Test de la web» de Brevo
  var PASOS=[
    {k:'nombre',q:'¿Cómo se llama tu negocio?',ph:'Nombre de tu negocio',ac:'organization'},
    {k:'tipo',q:'¿Qué tipo de negocio es?',ph:'O escríbelo aquí',op:['Gimnasio o centro deportivo','Yoga, pilates o entrenador','Peluquería o estética','Clínica o fisio','Taller','Bar o restaurante','Tienda']},
    {k:'tiempo',q:'¿Qué te quita más tiempo?',ph:'O cuéntanoslo aquí',op:['Contestar llamadas y mensajes','Las citas y reservas','Las redes sociales','Conseguir clientes nuevos']},
    {k:'perfil',q:'¿Tienes Instagram o web? Pásanos el enlace y lo miramos antes de escribirte.',ph:'Tu Instagram o tu web',op:['No tengo']},
    {k:'correo',q:'Y lo último: ¿a qué correo te lo mandamos?',ph:'tu@correo.com',tipo:'email',ac:'email'}
  ];
  var d=document, r={}, i=0, ocupado=false, tocado=false;
  var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  function el(t,c,x){var e=d.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e;}
  function hora(){var n=new Date(); return n.getHours()+':'+('0'+n.getMinutes()).slice(-2);}

  caja.innerHTML='';
  var cab=el('div','fc-cab'), foto=el('img'); foto.src='assets/img/perfil-instagram.webp'; foto.alt=''; foto.width=40; foto.height=40;
  var tit=el('div'), paso=el('small',null,'Tus 5 mejoras, gratis'); tit.appendChild(el('b',null,'Fat Click')); tit.appendChild(paso); cab.appendChild(foto); cab.appendChild(tit);
  var hilo=el('div','fc-hilo'); hilo.setAttribute('aria-live','polite');
  var rap=el('div','fc-rapidas');
  var form=el('form','fc-pie'), txt=el('input'); txt.type='text'; txt.maxLength=120; txt.autocomplete='off';
  var env=el('button'); env.type='submit'; env.setAttribute('aria-label','Enviar');
  env.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 20.5 21.5 12 3 3.5v6.6L15 12 3 13.9z" fill="currentColor"/></svg>';
  form.noValidate=true; form.appendChild(txt); form.appendChild(env);
  caja.appendChild(cab); caja.appendChild(hilo); caja.appendChild(rap); caja.appendChild(form);

  function baja(){hilo.scrollTop=hilo.scrollHeight;}
  function burbuja(quien,t){
    var b=el('div','fc-b '+quien,t), h=el('span','fc-h',hora());
    if(quien==='yo'){var v=el('i',null,'✓✓'); v.setAttribute('aria-hidden','true'); h.appendChild(d.createTextNode(' ')); h.appendChild(v);}
    b.appendChild(h); hilo.appendChild(b); baja(); return b;
  }
  function nos(t,luego){
    if(quieto){burbuja('nos',t); if(luego) luego(); return;}
    ocupado=true;
    var e=el('div','fc-b nos fc-esc'); e.innerHTML='<span class="fc-pts"><i></i><i></i><i></i></span>'; hilo.appendChild(e); baja();
    setTimeout(function(){e.remove(); burbuja('nos',t); ocupado=false; if(luego) luego();},650);
  }
  function campo(p){
    txt.type=p.tipo||'text'; txt.placeholder=p.ph; txt.setAttribute('aria-label',p.ph); txt.autocomplete=p.ac||'off';
    txt.inputMode=p.tipo==='email'?'email':'text'; txt.value='';
    paso.textContent='Pregunta '+(i+1)+' de '+PASOS.length;
    rap.innerHTML='';
    (p.op||[]).forEach(function(o){var b=el('button',null,o); b.type='button'; b.onclick=function(){responder(o);}; rap.appendChild(b);});
    if(tocado){ if(p.op) txt.blur(); else txt.focus({preventScroll:true}); }
    baja();
  }
  function pregunta(){var p=PASOS[i]; nos(p.q,function(){campo(p);});}
  function responder(t){
    t=(t||'').trim(); if(!t||ocupado) return;
    var p=PASOS[i]; tocado=true;
    if(p.k==='correo'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t)){burbuja('yo',t); txt.value=''; nos('A ese correo le falta algo. ¿Lo escribes otra vez?',function(){txt.focus({preventScroll:true});}); return;}
    burbuja('yo',t); r[p.k]=t; txt.value=''; rap.innerHTML=''; i++;
    if(i<PASOS.length) pregunta(); else permiso();
  }
  function permiso(){
    form.hidden=true; txt.blur(); paso.textContent='Solo falta tu permiso';
    nos('Gracias. Para poder escribirte necesitamos tu permiso:',function(){
      var f=el('form','pc-fin'); f.noValidate=true;
      var lab=el('label','pc-ok'), ck=el('input'); ck.type='checkbox'; lab.appendChild(ck);
      var sp=el('span'); sp.innerHTML='Quiero recibir mis 5 mejoras y correos de Fat Click con consejos y ofertas. Puedo darme de baja cuando quiera. <a href="privacidad.html">Privacidad</a>'; lab.appendChild(sp); f.appendChild(lab);
      var bt=el('button','fc-env','Pedir mis 5 mejoras'); bt.type='submit'; f.appendChild(bt);
      var av=el('p','pc-av'); av.setAttribute('role','status'); f.appendChild(av);
      var otra=el('button','pc-otra','Empezar de nuevo'); otra.type='button'; otra.onclick=empezar; f.appendChild(otra);
      f.onsubmit=function(e){e.preventDefault();
        if(!ck.checked){av.textContent='Marca la casilla para que podamos escribirte.'; ck.focus(); return;}
        bt.disabled=true; av.textContent='Enviando…';
        var ficha=['contacto',r.nombre.slice(0,45),(r.perfil==='No tengo'?'sin perfil':r.perfil).slice(0,70),r.tipo.slice(0,30)].join(' · ');
        ficha=(ficha+' · le quita: '+r.tiempo).slice(0,200);
        var x=new URLSearchParams(); x.set('NOMBRE',ficha); x.set('EMAIL',r.correo); x.set('email_address_check',''); x.set('locale','es');
        fetch(ENVIO+'?isAjax=1',{method:'POST',body:x})
          .then(function(y){if(!y.ok) throw new Error('envio'); return y.json();})
          .then(function(j){if(!j||j.success!==true) throw new Error('envio'); if(window.fbq) window.fbq('track','Lead',{content_name:'contacto'}); f.remove(); paso.textContent='Petición recibida';
            nos('Recibido. Nos ponemos con '+r.nombre+' y te escribimos a '+r.correo+' con el enlace cuando esté listo.');})
          .catch(function(){bt.disabled=false; av.textContent='No se ha podido enviar. Prueba otra vez o escríbenos a info@bigfatclick.com.';});
      };
      hilo.appendChild(f); baja();
    });
  }
  function empezar(){
    r={}; i=0; hilo.innerHTML=''; rap.innerHTML=''; form.hidden=false;
    burbuja('nos','Hola, aquí Fat Click. Te preparamos gratis 5 mejoras para tu negocio y una muestra de cómo quedaría tu marca.');
    burbuja('nos','Son cuatro preguntas y tu correo. '+PASOS[0].q); campo(PASOS[0]);
  }
  form.addEventListener('submit',function(e){e.preventDefault(); responder(txt.value);});
  empezar();
})();
