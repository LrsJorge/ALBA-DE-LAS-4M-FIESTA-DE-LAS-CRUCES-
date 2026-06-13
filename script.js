// ── STARS ──
(function(){
  const c = document.getElementById('stars');
  for(let i=0;i<140;i++){
    const s=document.createElement('div');
    s.className='st';
    const sz=Math.random()*2.5+.5;
    s.style.cssText=`width:${sz}px;height:${sz}px;top:${Math.random()*70}%;left:${Math.random()*100}%;--d:${(Math.random()*3+1.5).toFixed(1)}s;--dl:-${(Math.random()*4).toFixed(1)}s`;
    c.appendChild(s);
  }
})();

// ── FIREFLIES ──
(function(){
  const scene = document.querySelector('.beach-scene');
  for(let i=0;i<12;i++){
    const f=document.createElement('div');
    f.className='firefly';
    f.style.cssText=`top:${50+Math.random()*30}%;left:${Math.random()*100}%;--fd:${(4+Math.random()*6).toFixed(1)}s;--fdl:-${(Math.random()*6).toFixed(1)}s;--fx:${(Math.random()*60-30).toFixed(0)}px;--fy:${(Math.random()*60-30).toFixed(0)}px`;
    scene.appendChild(f);
  }
})();

// ── CANDLES ──
(function(){
  const c=document.getElementById('candles');
  for(let i=0;i<13;i++){
    const d=document.createElement('div');
    d.className='candle';
    d.innerHTML=`<div class="flame" style="--fd2:${(.7+Math.random()*.6).toFixed(2)}s;--fdl2:${(Math.random()*.5).toFixed(2)}s"></div><div class="candle-body"></div>`;
    c.appendChild(d);
  }
})();

// ── CROSSES BADGES ──
(function(){
  const names=['San José','Arenillas','Pescadores-Ch','Pescadores-Hco','Pescadores-Ch2','San Pedro','La Capilla','San Cayetano','La Candelaria','Nazareno','4 de Junio','El Colegio','Los Gladiolos'];
  const r=document.getElementById('crosses-row');
  names.forEach(n=>{ const s=document.createElement('span'); s.className='c-badge'; s.textContent='✝ '+n; r.appendChild(s); });
})();

// ── SCHEDULE DATA ──
const SCHEDULE = [
  {time:'12:01 AM', emoji:'🎉', title:'Recepción de la Comisión General y Primer Recorrido', desc:'Reunión y recibimiento de la Comisión General de Fiestas en la plazuela de la localidad. Se da inicio al primer recorrido junto al donante, familiares y acompañantes, reventando las primeras avellanas para anunciar el inicio de la fiesta a la comunidad.'},
  {time:'12:30 AM', emoji:'🥂', title:'Gran Brindis y Compartir de Confraternidad', desc:'Espacio de camaradería para aplacar el frío de la madrugada. Se compartirá con todos los asistentes el popular calientito, el tradicional sol y sombra, café caliente, deliciosos sándwiches y el infaltable maní sancochado.'},
  {time:'03:45 AM', emoji:'🎺', title:'Gran Recorrido Principal de Alba', desc:'Se inicia el gran pasacalle principal con el alegre acompañamiento de la Banda de Músicos. El estallido de cohetes, avellanas y bombardas anunciará con júbilo a todo el pueblo el inicio oficial de la festividad.'},
  {time:'04:00 AM', emoji:'⛪', title:'Arribo a la Parroquia y Saludo Espiritual', desc:'Llegada a las afueras del templo, centro espiritual donde descansan las 13 Santísimas Cruces. Se realizará el tradicional saludo, el rezo representativo de los fieles y la devota colocación de una vela encendida a cada sagrada Cruz.'},
  {special:true,    emoji:'🎆', title:'Quema de Fuegos Artificiales y Baile', desc:'Estallido de fe y alegría en el atrio de la parroquia. Celebración con la quema de vistosos fuegos artificiales, baile general y música alegre al son de la banda de músicos.'},
  {time:'04:30 AM', emoji:'🍲', title:'Gran Compartir del Rico Aguadito de Gallo', desc:'Degustación del tradicional y contundente aguadito de gallo para reponer las fuerzas, recuperarse de la amanecida y cortar la resaca para continuar con la celebración.'},
  {time:'06:00 AM', emoji:'🌅', title:'Fin de la Alborada', desc:'Cierre de las actividades del Alba, quedando la comunidad bendecida y lista para las actividades centrales.'},
];

(function(){
  const sc = document.getElementById('schedule');
  SCHEDULE.forEach(function(ev){
    if(ev.special){
      // Crear con createElement para NO destruir los onclick de items anteriores
      const div=document.createElement('div');
      div.className='sched-special';
      div.innerHTML=`<div class="sched-title"><span class="sched-emoji">${ev.emoji}</span>${ev.title}</div><div class="sched-desc">${ev.desc}</div>`;
      sc.appendChild(div);
    } else {
      const div=document.createElement('div');
      div.className='sched-item';
      div.innerHTML=`<div class="sched-time"><div class="hr">${ev.time}</div></div><div class="sched-dot-col"><div class="sched-dot"></div></div><div class="sched-content"><div class="sched-title"><span class="sched-emoji">${ev.emoji}</span><span class="sched-title-text">${ev.title}</span><span class="sched-arrow">▼</span></div><div class="sched-desc">${ev.desc}</div></div>`;
      div.onclick=function(){ this.classList.toggle('open'); };
      sc.appendChild(div);
    }
  });
})();

// ── GALLERY ──
const GALLERY = [
  {key:'IMG_PARROQUIA', name:'Parroquia de Chancayllo',    desc:'El templo parroquial adornado para las Santísimas Cruces.'},
  {key:'IMG_PLAZA',     name:'Plaza Principal · Chancayllo', desc:'La plaza central, corazón de la festividad.'},
  {key:'IMG_CAPILLA',   name:'Las Cruces en la Capilla',   desc:'Las 13 Santísimas Cruces con sus coloridos listones y flores.'},
  {key:'IMG_PROCESION', name:'Procesión de las Cruces',    desc:'Las cruces recorren las calles con bandas y devotos.'},
  {key:'IMG_CASTILLO',  name:'Castillo Pirotécnico',       desc:'El castillo de 10 pisos iluminando el cielo de Chancayllo.'},
  {key:'IMG_VERBENA',   name:'Verbena y Baile',            desc:'La gran verbena con artistas y orquestas nacionales.'},
  {key:'IMG_NAZARENO',  name:'Cruz de Nazareno',           desc:'Manto morado con bordados dorados, flores de devotos de todo el país.'},
  {key:'IMG_ARENILLAS', name:'Cruz de Arenillas',          desc:'La segunda más antigua (~1920). Se traslada a Río Seco al cierre.'},
  {key:'IMG_RIOSECO',   name:'Despedida en Río Seco',      desc:'Las cruces van a su lugar de reposo en la playa de Río Seco.'},
];

(function(){
  const g=document.getElementById('gallery');
  GALLERY.forEach(function(item){
    const src = IMG[item.key] || '';
    const d=document.createElement('div');
    d.className='gal-thumb';
    d.innerHTML=`<img src="${src}" alt="${item.name}" loading="lazy"><div class="gal-overlay"><span>${item.name}</span></div>`;
    d.onclick=function(){
      document.getElementById('lb-img').src=src;
      document.getElementById('lb-title').textContent=item.name;
      document.getElementById('lb-desc').textContent=item.desc;
      document.getElementById('lb').classList.add('on');
    };
    g.appendChild(d);
  });
})();

function closeLb(e){
  if(!e || e.target===document.getElementById('lb') || e.target.classList.contains('lb-close')){
    document.getElementById('lb').classList.remove('on');
  }
}

// ── CLOCK + COUNTDOWN ──
function tick(){
  const now=new Date();
  const h=String(now.getHours()).padStart(2,'0');
  const mi=String(now.getMinutes()).padStart(2,'0');
  const s=String(now.getSeconds()).padStart(2,'0');
  document.getElementById('clock').textContent=h+':'+mi+':'+s;

  const target=new Date('2026-06-19T22:00:00');
  const diff=target-now;
  if(diff<=0){
    ['cd-d','cd-h','cd-m','cd-s'].forEach(function(id){document.getElementById(id).textContent='00';});
    return;
  }
  document.getElementById('cd-d').textContent=String(Math.floor(diff/86400000));
  document.getElementById('cd-h').textContent=String(Math.floor((diff%86400000)/3600000)).padStart(2,'0');
  document.getElementById('cd-m').textContent=String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
  document.getElementById('cd-s').textContent=String(Math.floor((diff%60000)/1000)).padStart(2,'0');
}
tick(); setInterval(tick,1000);

// ── FIREWORKS ──
function launchFireworks(){
  const stage=document.getElementById('fws');
  const colors=['#e8b84b','#f5d07a','#ff6600','#ff4499','#44aaff','#88ff44','#ffffff','#ffcc00'];
  function burst(){
    const x=15+Math.random()*70;
    const y=10+Math.random()*55;
    const n=20+Math.floor(Math.random()*15);
    for(let i=0;i<n;i++){
      const angle=(i/n)*Math.PI*2;
      const dist=50+Math.random()*90;
      const p=document.createElement('div');
      p.className='fw-p';
      const sz=2+Math.random()*4;
      p.style.cssText=`width:${sz}px;height:${sz}px;background:${colors[Math.floor(Math.random()*colors.length)]};left:${x}vw;top:${y}vh;--fx2:${Math.cos(angle)*dist}px;--fy2:${Math.sin(angle)*dist}px;--fd3:${(.5+Math.random()*.7).toFixed(2)}s;box-shadow:0 0 ${sz*2}px currentColor`;
      stage.appendChild(p);
      setTimeout(function(){p.remove();},900);
    }
  }
  for(let i=0;i<7;i++) setTimeout(burst, i*220);
}
setInterval(launchFireworks, 6000);
setTimeout(launchFireworks, 800);