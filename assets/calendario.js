// Calendario de 30 publicaciones: el regalo del test. Los textos se adaptan al tipo de negocio.
(function(){
  var caja=document.getElementById('cal'); if(!caja) return;
  var N={
    peluqueria:{n:'Peluquería o estética',trabajo:'un corte o un color recién terminado',servicio:'el servicio que más te piden',reserva:'pedir cita',consejo:'cómo cuidar el pelo o la piel entre visita y visita',cosa:'el producto que más usas',cliente:'una clienta',sitio:'el salón'},
    clinica:{n:'Clínica o fisio',trabajo:'la sala preparada para la primera cita del día',servicio:'el tratamiento que más te piden',reserva:'pedir cita',consejo:'un hábito sencillo para el día a día',cosa:'un aparato o material que uses a diario',cliente:'un paciente (con su permiso)',sitio:'la clínica'},
    taller:{n:'Taller',trabajo:'un coche recién terminado',servicio:'la reparación que más haces',reserva:'pedir cita',consejo:'cada cuánto revisar la presión de las ruedas',cosa:'la herramienta que más usas',cliente:'un cliente',sitio:'el taller'},
    bar:{n:'Bar o restaurante',trabajo:'un plato recién salido de cocina',servicio:'el plato que más sale',reserva:'reservar mesa',consejo:'con qué acompañar el plato de la semana',cosa:'un ingrediente de temporada',cliente:'una mesa de clientes de siempre',sitio:'el local'},
    tienda:{n:'Tienda',trabajo:'lo último que ha llegado',servicio:'lo que más se vende',reserva:'pasarte o encargarlo',consejo:'cómo elegir bien entre dos modelos',cosa:'un producto que casi nadie conoce',cliente:'un cliente',sitio:'la tienda'},
    otro:{n:'Otro negocio',trabajo:'un trabajo recién terminado',servicio:'el servicio que más te piden',reserva:'pedir cita',consejo:'un consejo que das siempre a tus clientes',cosa:'la herramienta que más usas',cliente:'un cliente',sitio:'el local'}
  };
  // [qué publicar, qué enseñar, texto listo]
  var D=[
   ['Quién eres','Tu cara o la del equipo en la puerta de {sitio}.','Somos [nombre del negocio] y llevamos [años] años en [barrio o pueblo]. Si pasas por delante, entra a saludar.'],
   ['Un trabajo de hoy','Foto de {trabajo}.','Recién hecho esta mañana. Si quieres algo así, escríbenos para {reserva}.'],
   ['Tu horario','Una foto de la entrada con el horario escrito encima.','Abrimos de [día] a [día], de [hora] a [hora]. Para {reserva}: [teléfono o enlace].'],
   ['Lo que más te piden','Foto o vídeo corto de {servicio}.','Es lo que más nos pedís. Cuesta [precio] y lleva [tiempo].'],
   ['Un consejo','Tú hablando a cámara 20 segundos, o una foto con el consejo escrito.','Nos lo preguntáis mucho: {consejo}. Te lo contamos en dos frases: [tu consejo].'],
   ['Antes y después','Dos fotos, la de antes y la de después, desde el mismo sitio.','Así llegó y así se fue. [Qué hiciste, en una frase].'],
   ['Cómo llegar','Vídeo de 10 segundos andando desde la calle hasta tu puerta.','Estamos en [dirección], al lado de [algo conocido]. Hay [aparcamiento o parada] a [distancia].'],
   ['El equipo','Foto de alguien del equipo trabajando, sin posar.','Te presentamos a [nombre]. Lleva [tiempo] con nosotros y es quien [qué hace].'],
   ['Una pregunta que te hacen siempre','Foto con la pregunta escrita en grande.','«¿[La pregunta]?» Nos la hacéis cada semana. La respuesta: [respuesta corta].'],
   ['Un detalle del local','Un rincón de {sitio} que te guste.','Este rincón lo [montamos, pintamos, trajimos] nosotros. [Una frase de por qué].'],
   ['Una opinión de Google','Captura de una opinión real de tu ficha.','Gracias, [nombre]. Si has estado con nosotros, tu opinión en Google nos ayuda mucho: [enlace].'],
   ['Cómo trabajas','Vídeo corto de tus manos trabajando.','Así hacemos [el trabajo], paso a paso. Lleva [tiempo] y no nos saltamos ninguno.'],
   ['Hueco libre','Foto de la agenda o del local vacío un momento.','Se nos ha quedado un hueco [día] a las [hora]. El primero que escriba se lo queda.'],
   ['Algo que casi nadie sabe','Foto de {cosa}.','Poca gente lo sabe: [dato curioso de tu oficio]. Por eso lo hacemos así.'],
   ['Un cliente contento','Foto con {cliente}, si te deja.','[Nombre] viene desde [año o tiempo]. Gracias por seguir confiando en nosotros.'],
   ['Lo nuevo','Foto de lo último que has incorporado.','Novedad en {sitio}: [qué es]. Ya puedes pedirlo.'],
   ['Un error frecuente','Foto con el error escrito, o tú contándolo.','El error que más vemos: [error]. Se evita así: [solución en una frase].'],
   ['Detrás de la puerta','Lo que no se ve: el almacén, la cocina, la trastienda.','Esto es lo que pasa antes de que llegues. [Una frase].'],
   ['Precio claro','Foto del servicio con el precio escrito.','{servicio}: [precio]. Sin sorpresas al pagar.'],
   ['Tu historia','Una foto antigua del negocio, o de cuando empezaste.','Empezamos en [año] con [cómo empezaste]. Hoy [cómo estáis]. Gracias a los que venís desde el principio.'],
   ['Otro trabajo terminado','Foto de {trabajo}, distinto al del día 2.','Otro que sale por la puerta. [Qué hiciste]. Para {reserva}, escríbenos.'],
   ['Una recomendación del barrio','Foto de otro negocio vecino que te guste.','Si vienes a vernos, pásate también por [negocio vecino]. Son de fiar.'],
   ['Pregunta a tus seguidores','Foto con dos opciones, A y B.','¿Tú qué prefieres, [opción A] o [opción B]? Te leemos en comentarios.'],
   ['Lo que usas','Foto de {cosa}.','Trabajamos con [marca o material] porque [motivo real]. No es el más barato, pero es el que mejor nos funciona.'],
   ['Cómo pedir cita','Captura de tu web, tu WhatsApp o tu teléfono.','Para {reserva} tienes [las opciones]. Contestamos en [tiempo].'],
   ['Un día normal','Tres fotos del día: al abrir, a mediodía y al cerrar.','Un [día de la semana] cualquiera en [nombre del negocio].'],
   ['Fecha señalada','Algo de la época: fiestas del pueblo, cambio de estación, vuelta al cole.','Se acerca [fecha]. Si lo quieres para entonces, mejor {reserva} antes del [día].'],
   ['Agradecimiento','Foto del equipo, o del local lleno.','Este mes habéis venido [muchos]. Gracias. Seguimos.'],
   ['Lo que viene','Foto de algo que estás preparando.','El mes que viene [novedad]. Te lo contamos aquí primero.'],
   ['Recordatorio','Foto de la entrada con tus datos.','Estamos en [dirección]. Abrimos [horario]. Para {reserva}: [teléfono o enlace].']
  ];
  var q=new URLSearchParams(location.search).get('n'), act=N[q]?q:'otro';
  function h(t,c,x){var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e;}
  function pon(s,d){return s.replace(/\{(\w+)\}/g,function(_,k){return d[k]||'';}).replace(/^./,function(c){return c.toUpperCase();});}
  function pinta(){
    caja.innerHTML=''; var d=N[act];
    var sel=h('div','cal-sel'); Object.keys(N).forEach(function(k){var b=h('button',k===act?'on':null,N[k].n); b.type='button'; b.setAttribute('aria-pressed',k===act); b.onclick=function(){act=k; pinta();}; sel.appendChild(b);}); caja.appendChild(sel);
    for(var s=0;s<5;s++){
      var ini=s*7, fin=Math.min(ini+7,30); if(ini>=30) break;
      caja.appendChild(h('h2','cal-sem',s<4?'Semana '+(s+1):'Los dos últimos días'));
      var ol=h('ol','cal-dias'); ol.start=ini+1;
      for(var i=ini;i<fin;i++){(function(x,i){
        var li=h('li'); li.appendChild(h('span','cal-n','Día '+(i+1))); li.appendChild(h('h3',null,x[0]));
        var p=h('p','cal-foto'); p.appendChild(h('b',null,'Qué enseñar: ')); p.appendChild(document.createTextNode(pon(x[1],d))); li.appendChild(p);
        var tx=pon(x[2],d), t=h('p','cal-tx',tx); li.appendChild(t);
        var b=h('button','cal-copia','Copiar el texto'); b.type='button'; b.onclick=function(){(navigator.clipboard?navigator.clipboard.writeText(tx):Promise.reject()).then(function(){b.textContent='Copiado';setTimeout(function(){b.textContent='Copiar el texto';},1600);},function(){var r=document.createRange(); r.selectNodeContents(t); var g=getSelection(); g.removeAllRanges(); g.addRange(r);});}; li.appendChild(b);
        ol.appendChild(li);})(D[i],i);}
      caja.appendChild(ol);
    }
  }
  pinta();
})();
