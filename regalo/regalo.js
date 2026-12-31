/* Plantilla «Regalo» de Fat Click. Pinta la página con los datos del objeto NEGOCIO
   que cada regalo define en su index.html. Aquí no hay datos de ningún negocio. */
(function(){
  var N = NEGOCIO;
  var $ = function(s){return document.querySelector(s)};
  var tel = N.telefono || '';
  // escapa el texto y evita que el teléfono se parta en dos líneas
  var esc = function(t){var d=document.createElement('div');d.textContent=t;var h=d.innerHTML;return tel?h.split(tel).join(tel.replace(/ /g,'&nbsp;')):h};

  // Dibujos sencillos. El «simbolo» es el de la marca del negocio.
  var D = {
    simbolo: N.simboloSVG,
    peine: '<rect x="14" y="30" width="72" height="14" rx="4" fill="currentColor"/><g fill="currentColor"><rect x="18" y="44" width="4" height="28"/><rect x="27" y="44" width="4" height="28"/><rect x="36" y="44" width="4" height="28"/><rect x="45" y="44" width="4" height="28"/><rect x="54" y="44" width="4" height="28"/><rect x="63" y="44" width="4" height="28"/><rect x="72" y="44" width="4" height="28"/><rect x="81" y="44" width="4" height="28"/></g>',
    ondas: '<g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"><path d="M26 12c16 14-12 26 0 40s-10 24 2 36"/><path d="M50 12c16 14-12 26 0 40s-10 24 2 36"/><path d="M74 12c16 14-12 26 0 40s-10 24 2 36"/></g>',
    gota: '<path d="M50 10C50 10 22 44 22 62a28 28 0 0 0 56 0C78 44 50 10 50 10Z" fill="currentColor"/>',
    espejo: '<path d="M24 90V44a26 26 0 0 1 52 0v46Z" fill="none" stroke="currentColor" stroke-width="6"/><path d="M38 70l22-26M46 82l18-21" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    agenda: '<g fill="currentColor"><circle cx="20" cy="26" r="7" opacity=".45"/><circle cx="40" cy="26" r="7" opacity=".45"/><circle cx="60" cy="26" r="7"/><circle cx="80" cy="26" r="7" opacity=".45"/><circle cx="20" cy="50" r="7"/><circle cx="40" cy="50" r="7" opacity=".45"/><circle cx="60" cy="50" r="7" opacity=".45"/><circle cx="80" cy="50" r="7" opacity=".45"/><circle cx="20" cy="74" r="7" opacity=".45"/><circle cx="40" cy="74" r="7" opacity=".45"/><circle cx="60" cy="74" r="7" opacity=".45"/><circle cx="80" cy="74" r="7"/></g>',
    foto: '<rect x="14" y="20" width="72" height="60" rx="5" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="38" cy="42" r="7" fill="currentColor"/><path d="M20 74l24-22 14 12 12-9 12 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>',
    aire: '<g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"><path d="M12 34h52a12 12 0 1 0-12-12"/><path d="M12 54h70"/><path d="M12 74h44a10 10 0 1 1-10 10"/></g>'
  };
  var svg = function(d){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+(D[d]||'')+'</svg>'};
  var pieza = function(p, extra){
    return '<div class="pieza f'+p.fondo+(p.solo?' solo':'')+(extra?' '+extra:'')+'" role="img" aria-label="Imagen: '+esc(p.lineas.join(' '))+'">'+
      svg(p.dibujo)+'<div class="tit">'+p.lineas.map(function(l){return '<span>'+esc(l)+'</span>'}).join('')+'</div></div>';
  };
  var portada = {fondo:1, dibujo:'simbolo', lineas:[N.nombreCorto], solo:true};

  // Textos sueltos: cualquier elemento con data-n="clave" recibe NEGOCIO[clave]
  document.querySelectorAll('[data-n]').forEach(function(e){ if(N[e.dataset.n]!=null) e.innerHTML = esc(N[e.dataset.n]); });
  document.querySelectorAll('[data-simbolo]').forEach(function(e){ e.innerHTML = svg('simbolo'); });
  document.title = 'Tu regalo, '+N.nombre+' | Fat Click';

  // Paleta: los códigos se leen de las variables CSS, así solo se cambian en un sitio
  var cs = getComputedStyle(document.documentElement);
  $('#paleta').innerHTML = N.colores.map(function(nombre,i){
    var c = cs.getPropertyValue('--marca-'+(i+1)).trim().toUpperCase();
    return '<li><i style="background:var(--marca-'+(i+1)+')"></i><b>'+esc(nombre)+'</b><code>'+esc(c)+'</code></li>';
  }).join('');

  // Perfil
  $('#bio').innerHTML = N.bio.map(function(l){return '<span>'+esc(l)+'</span>'}).join('');
  $('#dest').innerHTML = N.destacadas.map(function(d){return '<li><i>'+svg(d.dibujo)+'</i>'+esc(d.nombre)+'</li>'}).join('');
  var P = N.publicaciones;
  var orden = [0,1,2,3,'portada',4,5,6,7];
  $('#rej').innerHTML = orden.map(function(i){return pieza(i==='portada'?portada:P[i].pieza)}).join('');
  $('#muestra').innerHTML = pieza(P[0].pieza)+pieza(portada)+pieza(P[3].pieza);

  // Conversación
  $('#hilo').innerHTML = N.mensajes.map(function(m){
    return '<p class="cuando">'+esc(m.cuando)+'</p>'+
      (m.cliente?'<p class="b cli"><span class="oculto">Cliente: </span>'+esc(m.cliente)+'</p>':'')+
      '<p class="b neg"><span class="oculto">'+esc(N.nombre)+': </span>'+esc(m.respuesta)+'</p>';
  }).join('');

  // Ocho publicaciones, de dos en dos por semana
  var h = '';
  for (var s=0; s<P.length; s+=2){
    h += '<div class="semana"><h3>Semana '+(s/2+1)+'</h3>';
    [P[s],P[s+1]].forEach(function(p,k){
      if(!p) return;
      h += '<article class="publi">'+pieza(p.pieza)+'<div><p class="dia">'+esc(p.dia)+'</p><p class="texto">'+esc(p.texto)+
        '</p><button class="btn lin sm" type="button" data-copiar="'+(s+k)+'">Copiar el texto</button></div></article>';
    });
    h += '</div>';
  }
  $('#semanas').innerHTML = h;

  // Copiar el texto
  function copiar(t){
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t).catch(function(){return viejo(t)});
    return viejo(t);
  }
  function viejo(t){
    return new Promise(function(ok,mal){
      var a = document.createElement('textarea');
      a.value = t; a.setAttribute('readonly','');
      a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
      document.body.appendChild(a); a.select(); a.setSelectionRange(0, t.length);
      var bien = false; try{ bien = document.execCommand('copy'); }catch(e){}
      a.remove(); bien ? ok() : mal();
    });
  }
  var aviso = $('#aviso');
  $('#semanas').addEventListener('click', function(e){
    var b = e.target.closest('[data-copiar]'); if(!b) return;
    var t = P[+b.dataset.copiar].texto;
    copiar(t).then(function(){
      b.textContent = 'Texto copiado'; b.classList.add('hecho'); aviso.textContent = 'Texto copiado';
    }, function(){
      b.textContent = 'No se ha podido copiar'; aviso.textContent = 'No se ha podido copiar. Mantén pulsado el texto para copiarlo.';
    }).then(function(){
      clearTimeout(b._t); b._t = setTimeout(function(){ b.textContent = 'Copiar el texto'; b.classList.remove('hecho'); aviso.textContent=''; }, 2200);
    });
  });
})();
