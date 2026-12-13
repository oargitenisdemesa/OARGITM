window.addEventListener('error',e=>{window.__err=e.message});
const translations = {
  es: {
    'nav.home':'Inicio','nav.results':'Resultados','results.kicker':'TEMPORADA 2026-2027','results.title':'Resultados','results.sub':'Resultados de Oargi A y Oargi B, actualizados jornada a jornada.','results.all':'Todos','results.played':'Jugados','results.won':'Victorias','results.drawn':'Empates','results.lost':'Derrotas','results.win':'Victoria','results.draw':'Empate','results.loss':'Derrota','results.pending':'Pendiente','results.round':'Jornada','results.loading':'Cargando resultados…','results.error':'No se han podido cargar los resultados en este momento. Inténtalo de nuevo más tarde.','results.empty':'Todavía no hay partidos para mostrar.','nav.club':'El Club','nav.teams':'Equipos','nav.training':'Entrenamientos','nav.news':'Noticias','nav.gallery':'Galería','nav.contact':'Contacto',
    'menu.open':'Abrir menú','hero.siteTitle':'Oargi T.M.','eyebrow':'TOLOSA · GIPUZKOA · EUSKADI','hero.title1':'Pasión, competición','hero.title2':'y tenis de mesa desde los años 80','hero.text':'Pasión, competición y tenis de mesa desde los años 80','hero.cta':'Conoce nuestros equipos','join':'Únete al club','hero.badge':'TENIS DE MESA · DESDE LOS AÑOS 80',
    'club.kicker':'OARGI MENDI ELKARTEA','club.title':'Un club con historia y futuro','club.p1':'Oargi Mendi Elkartea es una asociación privada sin ánimo de lucro. Dentro de sus distintas modalidades deportivas, esta web se centra en la actividad de tenis de mesa.','club.p2':'La práctica federada comenzó en los años 80 y desde entonces el club ha participado en competiciones provinciales, autonómicas y estatales. Oargi apuesta por un deporte abierto, inclusivo y con especial impulso al deporte femenino.',
    'teams.kicker':'COMPETICIÓN','teams.title':'Nuestros equipos','teams.sub':'Dos equipos, una misma pasión.','team.opens':'Open 1 y 2','team.consult':'Consulta de resultados, calendario y clasificación →',
    'training.kicker':'POLIDEPORTIVO USABAL','training.title':'Entrenamientos','training.sub':'Entrenamos tres días a la semana en Tolosa.','day.tue':'Martes','day.wed':'Miércoles','day.thu':'Jueves','training.time':'17:00 — 19:00',
    'news.kicker':'ACTUALIDAD','news.title':'Noticias','news.sub':'Información y novedades del club.','news.item1Title':'Ya ha comenzado la escuela deportiva del Oargi tenis de mesa','news.item1Text':'Se realizará los martes y jueves a las 17:00 h.','news.item2Title':'Comienzan las ligas Open 1 y Open 2','news.item2Text':'El Oargi toma parte en estas dos ligas, cuya primera jornada será el sábado 26 de septiembre de 2026.','news.share':'Compartir','news.whatsapp':'WhatsApp','news.email':'Email','news.linksTitle':'Enlaces de interés','news.rfetm':'Real Federación Española de Tenis de Mesa','news.fvtm':'Federación Vasca de Tenis de Mesa','news.fgtm':'Federación Guipuzcoana de Tenis de Mesa','news.fvtmAbbr':'FVTM','news.fgtmAbbr':'FGTM',
    'calendar.kicker':'AGENDA','calendar.title':'Calendario','calendar.sub':'Calendario de la temporada donde toma parte el club.','calendar.docTitle':'Calendario de competición','calendar.placeholder':'Consulta el calendario de la temporada: puedes verlo online o descargarlo en PDF.','calendar.docText':'Consulta el calendario de la temporada en la web del club organizador.','calendar.viewCalendar':'Ver calendario','calendar.open1Title':'Calendario del Oargi en el Open 1','calendar.open2Title':'Calendario del Oargi en el Open 2','calendar.view':'Ver PDF','calendar.download':'Descargar',
    'palmares.kicker':'HISTORIA','palmares.title':'Palmarés','palmares.sub':'Una historia que sigue creciendo.','palmares.highlightLabel':'TRAYECTORIA','palmares.highlight':'Más de cuatro décadas de tenis de mesa federado','palmares.highlightText':'Un espacio para reunir títulos, ascensos, campeonatos y otros logros destacados de Oargi.','palmares.startTag':'INICIO','palmares.startTitle':'Años 80','palmares.start':'Inicio de la actividad federada de tenis de mesa.','palmares.thenTag':'TRAYECTORIA','palmares.thenTitle':'Desde entonces','palmares.then':'Participación en competiciones provinciales, autonómicas y estatales.','palmares.nextTag':'FUTURO','palmares.nextTitle':'Próximos capítulos','palmares.next':'Espacio preparado para incorporar títulos, ascensos y logros.','palmares.addTitle':'Añadiremos aquí los nuevos logros','palmares.addText':'Año · competición · categoría · título o ascenso',
    'gallery.kicker':'OARGI','gallery.title':'Galería','gallery.photosTitle':'Fotos','gallery.photo1':'Escuela deportiva y entrenamiento de federados','gallery.photoLink1':'Foto 1','gallery.photoLink2':'Foto 2','gallery.photo2':'Open 1','gallery.photo3':'Open 2','gallery.photoLink3':'Beraun Errenteria A - Oargi A','gallery.photoLink4':'Fortuna K.E.-Super Amara B - Oargi A','gallery.photoLink5':'Anaitasuna 2 - Oargi B','gallery.photoLink6':'Fortuna K.E.-Super Amara C - Oargi B','gallery.videosTitle':'Vídeos','gallery.video1':'Historia del tenis de mesa','gallery.video2':'Reglas básicas del tenis de mesa','gallery.videoLink1':'Vídeo 1',
    'contact.kicker':'ENCUÉNTRANOS','contact.title':'Ven a conocernos','contact.address':'Polideportivo Usabal<br>Usabal Auzoa, 25<br>20400 Usabal, Gipuzkoa','directions':'Cómo llegar','email':'EMAIL','contact.mail':'Escríbenos','contact.cta':'Contactar con Oargi',
    'footer.admin':'Administración','footer':'© Oargi T.M. · Tolosa, Gipuzkoa'
  },
  eu: {
    'nav.home':'Hasiera','nav.results':'Emaitzak','results.kicker':'2026-2027 DENBORALDIA','results.title':'Emaitzak','results.sub':'Oargi A eta Oargi B taldeen emaitzak, jardunaldiz jardunaldi eguneratuta.','results.all':'Denak','results.played':'Jokatuak','results.won':'Garaipenak','results.drawn':'Berdinketak','results.lost':'Porrotak','results.win':'Garaipena','results.draw':'Berdinketa','results.loss':'Porrota','results.pending':'Zain','results.round':'Jardunaldia','results.loading':'Emaitzak kargatzen…','results.error':'Une honetan ezin izan dira emaitzak kargatu. Saiatu berriro geroago.','results.empty':'Oraindik ez dago erakusteko partidarik.','nav.club':'Kluba','nav.teams':'Taldeak','nav.training':'Entrenamenduak','nav.news':'Albisteak','nav.gallery':'Galeria','nav.contact':'Kontaktua',
    'menu.open':'Menua ireki','hero.siteTitle':'Oargi T.M.','eyebrow':'TOLOSA · GIPUZKOA · EUSKADI','hero.title1':'Pasioa, lehia','hero.title2':'eta mahai-tenisa 80ko hamarkadatik','hero.text':'Pasioa, lehia eta mahai-tenisa 80ko hamarkadatik','hero.cta':'Ezagutu gure taldeak','join':'Egin bat klubarekin','hero.badge':'MAHAI-TENISA · 80KO HAMARKADATIK',
    'club.kicker':'OARGI MENDI ELKARTEA','club.title':'Historia eta etorkizuna duen kluba','club.p1':'Oargi Mendi Elkartea irabazi-asmorik gabeko elkarte pribatua da. Kirol modalitate ezberdinen artean, webgune honek mahai-teniseko jardueran jartzen du arreta.','club.p2':'Federatutako jarduera 80ko hamarkadan hasi zen eta ordutik klubak lurraldeko, autonomia erkidegoko eta estatuko txapelketetan parte hartu du. Oargik kirol irekia eta inklusiboa sustatzen du, eta emakumeen kirola bereziki bultzatzen du.',
    'teams.kicker':'LEHIAKETA','teams.title':'Gure taldeak','teams.sub':'Bi talde, pasio bera.','team.opens':'Open 1 eta 2','team.consult':'Emaitzak, egutegia eta sailkapena kontsultatu →',
    'training.kicker':'USABAL KIROLDEGIA','training.title':'Entrenamenduak','training.sub':'Astean hiru egunetan entrenatzen dugu Tolosan.','day.tue':'Asteartea','day.wed':'Asteazkena','day.thu':'Osteguna','training.time':'17:00 — 19:00',
    'news.kicker':'GAURKOTASUNA','news.title':'Albisteak','news.sub':'Klubaren informazioa eta berriak.','news.item1Title':'Oargi mahai-tenisaren kirol-eskola hasi da dagoeneko','news.item1Text':'Asteartetan eta ostegunetan izango da, 17:00etan.','news.item2Title':'Open 1 eta Open 2 ligak hasten dira','news.item2Text':'Oargik bi liga hauetan parte hartuko du; lehen jardunaldia 2026ko irailaren 26an, larunbatean, izango da.','news.share':'Partekatu','news.whatsapp':'WhatsApp','news.email':'Posta elektronikoa','news.linksTitle':'Lotura interesgarriak','news.rfetm':'Espainiako Mahai-tenis Federazioa','news.fvtm':'Euskadiko Mahai-tenis Federazioa','news.fgtm':'Gipuzkoako Mahai-tenis Federazioa','news.fvtmAbbr':'EMTF','news.fgtmAbbr':'GMTF',
    'calendar.kicker':'AGENDA','calendar.title':'Egutegia','calendar.sub':'Klubak parte hartzen duen denboraldiko egutegia.','calendar.docTitle':'Lehiaketako egutegia','calendar.placeholder':'Ikusi denboraldiko egutegia online edo deskargatu PDF formatuan.','calendar.docText':'Ikusi denboraldiko egutegia antolatzaile den klubaren webgunean.','calendar.viewCalendar':'Ikusi egutegia','calendar.open1Title':'Oargiren Open 1eko egutegia','calendar.open2Title':'Oargiren Open 2ko egutegia','calendar.view':'Ikusi PDFa','calendar.download':'Deskargatu',
    'palmares.kicker':'HISTORIA','palmares.title':'Palmaresa','palmares.sub':'Hazten jarraitzen duen historia.','palmares.highlightLabel':'IBILBIDEA','palmares.highlight':'Federatutako mahai-teniseko lau hamarkada baino gehiago','palmares.highlightText':'Oargiren tituluak, igoerak, txapelketak eta beste lorpen aipagarri batzuk biltzeko gunea.','palmares.startTag':'HASIERA','palmares.startTitle':'80ko hamarkada','palmares.start':'Mahai-teniseko federatutako jardueraren hasiera.','palmares.thenTag':'IBILBIDEA','palmares.thenTitle':'Ordutik','palmares.then':'Lurraldeko, autonomia erkidegoko eta estatuko txapelketetan parte hartzea.','palmares.nextTag':'ETORKIZUNA','palmares.nextTitle':'Hurrengo kapituluak','palmares.next':'Atal hau prest dago tituluak, igoerak eta lorpenak gehitzeko.','palmares.addTitle':'Hemen gehituko ditugu lorpen berriak','palmares.addText':'Urtea · txapelketa · kategoria · titulua edo igoera',
    'gallery.kicker':'OARGI','gallery.title':'Galeria','gallery.photosTitle':'Argazkiak','gallery.photo1':'Kirol-eskola eta federatuen entrenamendua','gallery.photoLink1':'1. argazkia','gallery.photoLink2':'2. argazkia','gallery.photo2':'Open 1','gallery.photo3':'Open 2','gallery.photoLink3':'Beraun Errenteria A - Oargi A','gallery.photoLink4':'Fortuna K.E.-Super Amara B - Oargi A','gallery.photoLink5':'Anaitasuna 2 - Oargi B','gallery.photoLink6':'Fortuna K.E.-Super Amara C - Oargi B','gallery.videosTitle':'Bideoak','gallery.video1':'Mahai-tenisaren historia','gallery.video2':'Mahai-tenisaren oinarrizko arauak','gallery.videoLink1':'1. bideoa',
    'contact.kicker':'AURKITU GAITZAZU','contact.title':'Ezagutu gaitzazu','contact.address':'Usabal Kiroldegia<br>Usabal Auzoa, 25<br>20400 Usabal, Gipuzkoa','directions':'Nola iritsi','email':'POSTA ELEKTRONIKOA','contact.mail':'Idatzi','contact.cta':'Jarri harremanetan Oargirekin',
    'footer.admin':'Administrazioa','footer':'© Oargi T.M. · Tolosa, Gipuzkoa'
  }
};
function applyLang(lang){
  const dict=translations[lang]||translations.es;
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(dict[k]!==undefined)el.innerHTML=dict[k]});
  document.querySelectorAll('[data-i18n-attr]').forEach(el=>{const parts=el.dataset.i18nAttr.split(':');const attr=parts.shift();const k=parts.join(':');if(dict[k]!==undefined)el.setAttribute(attr,dict[k])});
  document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
  localStorage.setItem('oargi-lang',lang);
  if(window.renderResults)window.renderResults();
}
document.addEventListener('DOMContentLoaded',()=>{
  applyLang(localStorage.getItem('oargi-lang')||'es');
  document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>applyLang(b.dataset.lang)));

  const header=document.querySelector('.site-header');
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.site-header nav');
  if(toggle && header && nav){
    toggle.addEventListener('click',()=>{
      const open=header.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', String(open));
      const lang=document.documentElement.lang==='eu'?'eu':'es';
      toggle.setAttribute('aria-label', open ? (lang==='eu'?'Itxi menua':'Cerrar menú') : (lang==='eu'?'Menua ireki':'Abrir menú'));
    });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
      header.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded','false');
    }));
    document.addEventListener('click',(e)=>{
      if(header.classList.contains('nav-open') && !header.contains(e.target)){
        header.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded','false');
      }
    });
  }
});


/* ===== Resultados (Google Sheets publicado como CSV) ===== */
const RESULTS_SHEET_ID='1l-Ge3thnnQe6ya9r3L_Wx_MPff5pRWzvWbVEksq-T2o';
const RESULTS_SHEET_TAB=''; // nombre de la pestaña; vacío = primera pestaña
(function(){
  const list=document.getElementById('res-list');
  if(!list) return;
  const summary=document.getElementById('res-summary');
  const filters=document.querySelectorAll('.res-filter');
  let matches=null, sections={}, failed=false, team='all';

  const norm=v=>String(v||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
  const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const t=k=>{const d=translations[document.documentElement.lang]||translations.es;return d[k]||translations.es[k]||k};

  function parseCSV(text){
    const rows=[];let row=[],cur='',q=false;
    for(let i=0;i<text.length;i++){
      const c=text[i];
      if(q){ if(c==='"'){ if(text[i+1]==='"'){cur+='"';i++;} else q=false; } else cur+=c; }
      else if(c==='"') q=true;
      else if(c===','){row.push(cur);cur='';}
      else if(c==='\n'||c==='\r'){ if(c==='\r'&&text[i+1]==='\n')i++; row.push(cur);cur='';rows.push(row);row=[]; }
      else cur+=c;
    }
    if(cur!==''||row.length){row.push(cur);rows.push(row);}
    return rows.filter(r=>r.some(c=>String(c).trim()!==''));
  }
  function col(headers,tests){
    for(const re of tests){const i=headers.findIndex(h=>re.test(h)); if(i>=0) return i;}
    return -1;
  }
  function parseDate(v){
    v=String(v||'').trim(); let m;
    if((m=v.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/))) return new Date(+m[3],+m[2]-1,+m[1]);
    if((m=v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return new Date(+m[1],+m[2]-1,+m[3]);
    return null;
  }
  function parseTime(v){
    const m=String(v||'').match(/(\d{1,2}):(\d{2})/);
    return m?m[1].padStart(2,'0')+':'+m[2]:'';
  }
  function toMatches(rows){
    // Limpia espacios raros (no separables, invisibles) para que la detección sea fiable
    const clean=s=>String(s==null?'':s).replace(/[ ​-‍﻿]/g,' ').replace(/\s+/g,' ').trim();
    // Busca la fila de cabecera (la que empieza por "Equipo"), aunque no sea la primera
    const hi=rows.findIndex(r=>norm(clean(r[0])).startsWith('equipo'));
    if(hi<0) return {matches:[],sections:{}};
    const h=rows[hi].map(c=>norm(clean(c)));
    const ix={
      team:col(h,[/^equipo/]), liga:col(h,[/^liga/]), round:col(h,[/^jornada/]), date:col(h,[/^fecha/]), time:col(h,[/^hora/]),
      home:col(h,[/^local$/,/^local/]), away:col(h,[/^visitante/]),
      hs:col(h,[/(puntos|sets|tantos).*local/,/local.*(puntos|sets|tantos)/]),
      as:col(h,[/(puntos|sets|tantos).*visitante/,/visitante.*(puntos|sets|tantos)/])
    };
    if(ix.home<0||ix.away<0) return {matches:[],sections:{}};
    window.__rows=rows.slice(0,4).map(r=>JSON.stringify(r.slice(0,2))+' hi='+hi).join(' || ');
    const out=[], sections={};
    let section=0;
    rows.slice(hi+1).forEach(r=>{
      // Detección de PRIMERA/SEGUNDA VUELTA en cualquier celda de la fila
      let fm=null;
      for(const cell of r){ const m=clean(cell).toUpperCase().match(/FASE\s*REGULAR\s*(\d+)/); if(m){fm=m;break;} }
      if(fm){ section=Number(fm[1])-1; out.push({heading:true,section,label:'FASE REGULAR '+fm[1]}); return; }
      const home=clean(r[ix.home]), away=clean(r[ix.away]);
      if(!home||!away) return;
      const num=i=>{const v=i>=0?clean(r[i]):'';return v!==''&&!isNaN(v)?Number(v):null;};
      const hs=num(ix.hs), as=num(ix.as);
      const oargiHome=norm(home).startsWith('oargi');
      const rawTeam=ix.team>=0?clean(r[ix.team]):'';
      const team=(rawTeam&&!/VUELTA/i.test(rawTeam)?rawTeam:'')||(oargiHome?home:away);
      let status='pending';
      if(hs!==null&&as!==null){
        status=hs===as?'draw':((hs>as)===oargiHome?'win':'loss');
      }
      out.push({section,team,round:ix.round>=0?clean(r[ix.round]):'',
        date:parseDate(ix.date>=0?r[ix.date]:''),time:parseTime(ix.time>=0?r[ix.time]:''),
        home,away,hs,as,status});
    });
    const dt=d=>d?d.getTime():Infinity;
    out.sort((a,b)=>(a.section-b.section)||((b.heading?1:0)-(a.heading?1:0))||(dt(a.date)>dt(b.date)?1:dt(a.date)<dt(b.date)?-1:0)||a.time.localeCompare(b.time));
    return {matches:out,sections};
  }
  function fmtDate(d){
    if(!d) return '';
    const lang=document.documentElement.lang==='eu'?'eu-ES':'es-ES';
    return d.toLocaleDateString(lang,{weekday:'short',day:'numeric',month:'short'});
  }
  window.renderResults=function(){
    if(failed){list.innerHTML='<p class="res-msg">'+esc(t('results.error'))+'</p>';summary.innerHTML='';return;}
    if(matches===null){list.innerHTML='<p class="res-msg">'+esc(t('results.loading'))+'</p>';return;}
    const shown=matches.filter(m=>m.heading||team==='all'||norm(m.team)===norm(team));
    const c={played:0,win:0,draw:0,loss:0};
    shown.forEach(m=>{if(!m.heading&&m.status!=='pending'){c.played++;c[m.status]++;}});
    summary.innerHTML=[['results.played',c.played],['results.won',c.win],['results.drawn',c.draw],['results.lost',c.loss]]
      .map(x=>'<div><b>'+x[1]+'</b><span>'+esc(t(x[0]))+'</span></div>').join('');
    const hstyle='margin:1.4rem 0 .6rem;font-size:1.1rem;letter-spacing:.08em';
    summary.insertAdjacentHTML('afterend','<p style="font-size:12px">DEBUG: matches='+matches.length+' headings='+matches.filter(m=>m.heading).map(m=>m.label).join(' | ')+' lastError='+(window.__err||'none')+' ROWS='+(window.__rows||'')+'</p>');
    if(!shown.some(m=>!m.heading)){
      list.innerHTML=shown.filter(m=>m.heading).map(m=>'<h3 class="res-section" style="'+hstyle+'">'+esc(m.label)+'</h3>').join('')
        +'<p class="res-msg">'+esc(t('results.empty'))+'</p>';
      return;
    }
    let html='';
    shown.forEach(m=>{
      if(m.heading){ html+='<h3 class="res-section" style="'+hstyle+'">'+esc(m.label)+'</h3>'; return; }
      const score=m.status==='pending'?'– : –':m.hs+' – '+m.as;
      const hw=m.status!=='pending'&&m.hs>m.as, aw=m.status!=='pending'&&m.as>m.hs;
      const meta=[fmtDate(m.date),m.time].filter(Boolean).join(' · ');
      const rnd=m.round?t('results.round')+' '+m.round.replace(/^J/i,''):'';
      html+='<article class="res-card res-'+m.status+'">'
        +'<div class="res-meta"><span class="res-team">'+esc(m.team)+'</span><span>'+esc([rnd,meta].filter(Boolean).join(' · '))+'</span></div>'
        +'<div class="res-match"><span class="res-home'+(hw?' won':'')+'">'+esc(m.home)+'</span><span class="res-score">'+esc(score)+'</span><span class="res-away'+(aw?' won':'')+'">'+esc(m.away)+'</span></div>'
        +'<span class="res-badge">'+esc(t('results.'+m.status))+'</span></article>';
    });
    list.innerHTML=html;
  };
  filters.forEach(b=>b.addEventListener('click',()=>{
    team=b.dataset.team;
    filters.forEach(x=>x.classList.toggle('active',x===b));
    window.renderResults();
  }));

  const tab=RESULTS_SHEET_TAB?'&sheet='+encodeURIComponent(RESULTS_SHEET_TAB):'';
  const base='https://docs.google.com/spreadsheets/d/'+RESULTS_SHEET_ID;
  const urls=[base+'/gviz/tq?tqx=out:csv'+tab,base+'/export?format=csv'];
  (async function load(){
    for(const u of urls){
      try{
        const r=await fetch(u+'&_='+Date.now());
        if(!r.ok) continue;
        const res=toMatches(parseCSV(await r.text()));
        matches=res.matches; sections=res.sections;
        failed=false; window.renderResults(); return;
      }catch(e){}
    }
    failed=true; window.renderResults();
  })();
})();

/* ===== Galería de fotos (pestaña "Fotos" de la misma hoja de Google Sheets) =====
   Columnas de la pestaña: Competición | Partido | Enlace
   - Competición: "Open 1", "Open 2" o el título de otro grupo (se crea si no existe).
   - Partido: texto que se verá como enlace.
   - Enlace: dirección de Google Fotos (https://...).
   Los enlaces que ya estén escritos en index.html no se duplican. */
const PHOTOS_SHEET_TAB='Fotos';
const PHOTOS_SHEET_GID='768932843'; // opcional: número que sale tras "gid=" en la dirección de la pestaña; si se rellena, tiene prioridad sobre el nombre
(function(){
  const box=document.getElementById('gallery-photos');
  if(!box) return;
  const norm=v=>String(v||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
  function parseCSV(text){
    const rows=[];let row=[],cur='',q=false;
    for(let i=0;i<text.length;i++){
      const c=text[i];
      if(q){ if(c==='"'){ if(text[i+1]==='"'){cur+='"';i++;} else q=false; } else cur+=c; }
      else if(c==='"') q=true;
      else if(c===','){row.push(cur);cur='';}
      else if(c==='\n'||c==='\r'){ if(c==='\r'&&text[i+1]==='\n')i++; row.push(cur);cur='';rows.push(row);row=[]; }
      else cur+=c;
    }
    if(cur!==''||row.length){row.push(cur);rows.push(row);}
    return rows.filter(r=>r.some(c=>String(c).trim()!==''));
  }
  const idx=(h,re)=>h.findIndex(x=>re.test(x));
  function addPhotos(rows){
    if(rows.length<2) return;
    const h=rows[0].map(norm);
    const iC=idx(h,/^compet|^grupo|^seccion|^open/), iP=idx(h,/^partido|^titulo|^nombre|^texto/), iL=idx(h,/^enlace|^link|^url/);
    /* si la pestaña no existe, Google devuelve otra hoja: sin columna "Enlace" se ignora */
    if(iL<0||iP<0||iC<0) return;
    rows.slice(1).forEach(r=>{
      const comp=(r[iC]||'').trim(), name=(r[iP]||'').trim(), url=(r[iL]||'').trim();
      if(!comp||!name||!/^https?:\/\//i.test(url)) return;
      let item=[...box.querySelectorAll('.media-item')].find(li=>{
        const lab=li.querySelector('.media-item-label');
        return lab&&norm(lab.textContent)===norm(comp);
      });
      if(!item){
        item=document.createElement('li');
        item.className='media-item multi';
        const icon=document.createElement('span');icon.className='media-icon';icon.textContent='🖼';
        const body=document.createElement('div');body.className='media-item-body';
        const lab=document.createElement('span');lab.className='media-item-label';lab.textContent=comp;
        const subs=document.createElement('div');subs.className='media-sublinks';
        body.append(lab,subs);item.append(icon,body);box.appendChild(item);
      }
      const subs=item.querySelector('.media-sublinks');
      if(!subs||[...subs.querySelectorAll('a')].some(a=>a.href===url||a.getAttribute('href')===url)) return;
      const a=document.createElement('a');
      a.href=url;a.target='_blank';a.rel='noopener';a.textContent=name;
      subs.appendChild(a);
    });
  }
  const base='https://docs.google.com/spreadsheets/d/'+RESULTS_SHEET_ID;
  (async function(){
    try{
      const r=await fetch(base+'/gviz/tq?tqx=out:csv&'+(PHOTOS_SHEET_GID?'gid='+encodeURIComponent(PHOTOS_SHEET_GID):'sheet='+encodeURIComponent(PHOTOS_SHEET_TAB))+'&_='+Date.now());
      if(!r.ok) return;
      addPhotos(parseCSV(await r.text()));
    }catch(e){}
  })();
})();

/* ===== Galería de vídeos (pestaña "Vídeos" de la misma hoja de Google Sheets) =====
   Columnas de la pestaña: Título | Enlace
   - Título: texto que se verá en la galería.
   - Enlace: dirección del vídeo (https://...), de Google Fotos o YouTube.
   Cada fila nueva añadida a la hoja aparece como vídeo en la galería. */
const VIDEOS_SHEET_TAB='Vídeos';
(function(){
  const list=document.getElementById('gallery-videos');
  if(!list) return;
  const norm=v=>String(v||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
  function parseCSV(text){
    const rows=[];let row=[],cur='',q=false;
    for(let i=0;i<text.length;i++){
      const c=text[i];
      if(q){ if(c==='"'){ if(text[i+1]==='"'){cur+='"';i++;} else q=false; } else cur+=c; }
      else if(c==='"') q=true;
      else if(c===','){row.push(cur);cur='';}
      else if(c==='\n'||c==='\r'){ if(c==='\r'&&text[i+1]==='\n')i++; row.push(cur);cur='';rows.push(row);row=[]; }
      else cur+=c;
    }
    if(cur!==''||row.length){row.push(cur);rows.push(row);}
    return rows.filter(r=>r.some(c=>String(c).trim()!==''));
  }
  function addVideos(rows){
    if(rows.length<2) return;
    const h=rows[0].map(norm);
    const iT=h.findIndex(x=>/^titulo|^partido|^nombre|^texto/.test(x)), iL=h.findIndex(x=>/^enlace|^link|^url/.test(x));
    if(iT<0||iL<0) return;
    rows.slice(1).forEach(r=>{
      const title=(r[iT]||'').trim(), url=(r[iL]||'').trim();
      if(!title||!/^https?:\/\//i.test(url)) return;
      if([...list.querySelectorAll('a')].some(a=>a.getAttribute('href')===url)) return;
      const li=document.createElement('li');
      li.className='media-item';
      const a=document.createElement('a');
      a.href=url;a.target='_blank';a.rel='noopener';
      const icon=document.createElement('span');icon.className='media-icon';icon.textContent='▶';
      const txt=document.createElement('span');txt.textContent=title;
      a.append(icon,txt);li.appendChild(a);list.appendChild(li);
    });
  }
  const base='https://docs.google.com/spreadsheets/d/'+RESULTS_SHEET_ID;
  (async function(){
    try{
      const r=await fetch(base+'/gviz/tq?tqx=out:csv&sheet='+encodeURIComponent(VIDEOS_SHEET_TAB)+'&_='+Date.now());
      if(!r.ok) return;
      addVideos(parseCSV(await r.text()));
    }catch(e){}
  })();
})();
