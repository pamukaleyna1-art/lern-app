/* ===== Start: Profile, Startseite, Fächer ===== */
const EMOJIS=['🦊','🐼','🦄','🐱','🐶','🐸','🦁','🐰','🐧','🐢','🦋','🌸','⭐','🌈','⚽','🎨'];
const FARBEN=['#ccfbf1','#fde68a','#fbcfe8','#ddd6fe','#bfdbfe','#bbf7d0','#fed7aa'];

function profilWahl(){
  farbe('var(--teal)');$('#eulenBtn').style.display='none';
  const ks=kinder();
  seite(`<h1>Hallo! 👋</h1><p class="sub">Wer lernt heute?</p>
    <div class="profs">${ks.map((k,i)=>`<button class="prof" data-id="${k.id}" style="--pc:${FARBEN[i%FARBEN.length]}"><span class="av">${k.emoji}</span>${esc(k.name)}</button>`).join('')}
    <button class="prof neu" id="neuK"><span class="av" style="background:#f1f5f9">➕</span>Neues Kind</button></div>
    ${ks.length?'<p class="ruhe">Jedes Kind hat seine eigenen Sterne und seinen eigenen Fortschritt.</p>':''}`);
  app.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{KIND=b.dataset.id;LS.set('aktiv',KIND);zeigSterne();home();});
  $('#neuK').onclick=neuesKind;
}
function neuesKind(){
  let em=EMOJIS[0],st=4;
  seite(`<h1>Neues Kind</h1><p class="sub">Wie heißt du? (Der Vorname reicht.)</p><input class="txt" id="nm" maxlength="16" placeholder="Vorname">
    <p class="sub" style="margin-top:16px">Such dir ein Bild aus:</p><div class="emos">${EMOJIS.map((e,i)=>`<button data-e="${e}" class="${i?'':'sel'}">${e}</button>`).join('')}</div>
    <p class="sub" style="margin-top:16px">In welche Klasse gehst du?</p><div class="emos" id="stw">${[3,4].map(n=>`<button data-st="${n}" class="${n===4?'sel':''}" style="width:auto;padding:0 18px;font-size:1.2rem;font-weight:900">${n}. Klasse</button>`).join('')}</div>
    <label class="item" style="margin-top:14px;cursor:pointer"><input type="checkbox" id="kl" style="width:26px;height:26px"><span><b>Rechnen in kleinen Schritten</b><small>Kleinere Zahlen, Hilfe-Bilder sofort sichtbar, kürzere Runden. Die Rechen-Werkstatt steht im Mittelpunkt.</small></span></label>
    <div class="row"><button class="btn" id="ok">Los geht's! 🚀</button></div>`,profilWahl);
  app.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{em=b.dataset.e;app.querySelectorAll('[data-e]').forEach(x=>x.classList.toggle('sel',x===b));});
  app.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{st=+b.dataset.st;app.querySelectorAll('[data-st]').forEach(x=>x.classList.toggle('sel',x===b));});
  $('#ok').onclick=()=>{const n=$('#nm').value.trim();if(!n){$('#nm').focus();return;}const ks=kinder();const id='k'+Date.now().toString(36);ks.push({id,name:n,emoji:em,klein:$('#kl').checked,stufe:st});LS.set('kinder',ks);KIND=id;LS.set('aktiv',id);zeigSterne();home();};
  setTimeout(()=>{const n=$('#nm');if(n)n.focus();},100);
}

function home(){
  if(!KIND||!kindInfo()) return profilWahl();
  farbe('var(--teal)');KONTEXT=null;$('#eulenBtn').style.display='';zeigSterne();
  const k=kindInfo();const f=store.get('fehler',[]).length;
  seite(`<div class="stufen"><button class="on">${STUFE()}. Klasse</button>${STUFE()>=4?'<button data-go="ms">🚀 Fit für die Mittelschule</button>':''}<button data-go="sprachen" class="spr">🌍 Sprachlektionen</button></div>
    <h1>Hallo ${esc(k.name)}! ${k.emoji}</h1><p class="sub">Was möchtest du heute üben? Für jede richtige Antwort bekommst du einen ⭐.</p>
    <div class="grid">
      <button class="tile wide" style="--c:linear-gradient(135deg,#f97316,#fb923c)" data-go="werkstatt"><span class="em">🧮</span><span><b>Rechen-Werkstatt</b><br><small>Rechnen verstehen – Schritt für Schritt, mit Bildern und ohne Zeitdruck</small></span></button>
      ${meineBuecher().length?`<button class="tile wide" style="--c:linear-gradient(135deg,#eab308,#38bdf8)" data-go="schulbuecher"><span class="em">🎒</span><span><b>Meine Schulbücher</b><br><small>${meineBuecher().map(b=>b.titel).join(' · ')}</small></span></button>`:''}
      <button class="tile" style="--c:#ef4444" data-go="mathe"><span class="em">📐</span><b>Mathematik</b><small>${STUFE()}. Klasse</small></button>
      <button class="tile" style="--c:#8b5cf6" data-go="deutsch"><span class="em">📝</span><b>Deutsch</b><small>Wortarten, Zeiten, Rechtschreibung</small></button>
      <button class="tile" style="--c:#16a34a" data-go="sach"><span class="em">🌍</span><b>Sachunterricht</b><small>Österreich, Körper, Natur</small></button>
      <button class="tile" style="--c:#f59e0b" data-go="globus"><span class="em">🌍</span><b>Globus</b><small>Die Welt entdecken</small></button>
      <button class="tile" style="--c:#ec4899" data-go="buecher"><span class="em">📚</span><b>Bücher</b><small>Lesen & anhören</small></button>
      <button class="tile" style="--c:#0ea5e9" data-go="englisch"><span class="em"><img src="../flags/gb.svg" alt="" class="flg" style="height:1.15em"></span><b>Englisch</b><small>Wörter hören & lernen</small></button>
      <button class="tile" style="--c:#14b8a6" data-go="freizeit"><span class="em">🎹</span><b>Freizeit & Pausen</b><small>Klavier, Malen, Bewegung</small></button>
      ${f?`<button class="tile" style="--c:#e11d48" data-go="fehler"><span class="em">🔁</span><b>Fehler üben</b><small>${f} Aufgaben zum Wiederholen</small></button>`:''}
      ${KI?`<button class="tile" style="--c:linear-gradient(135deg,#a855f7,#ec4899)" data-go="eule"><span class="em">🦉</span><b>Lern-Eule</b><small>Frag alles, was du wissen willst</small></button>`:''}
    </div>
    <div class="row" style="justify-content:center;margin-top:24px"><button class="btn ghost" id="wechsel">👥 Kind wechseln</button><button class="btn ghost" id="erw">🔒 Für Erwachsene</button></div>`);
  AUF_HOME=true;
  app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>({werkstatt:werkstattMenue,mathe:matheMenue,deutsch:()=>fachMenue('deutsch'),sach:()=>fachMenue('sach'),englisch:englischMenue,fehler:fehlerUeben,globus:()=>modul('globus'),schulbuecher:buecherMenue,ms:mittelschulFit,sprachen:()=>modul('sprachen'),freizeit:freizeit,buecher:()=>modul('buecher'),eule:()=>eule()})[b.dataset.go]());
  $('#wechsel').onclick=profilWahl; $('#erw').onclick=erwachsene;
}
$('#homeBtn').onclick=()=>home(); $('#kidBtn').onclick=profilWahl;

function matheMenue(){
  farbe('var(--mathe)');KONTEXT='Mathematik '+STUFE_TXT();const d=store.get('done',{});
  seite(`<h1>📐 Mathematik</h1><p class="sub">Die Aufgaben sind jedes Mal neu. Tipp: Wenn etwas schwer ist, geh in die <b>Rechen-Werkstatt</b> 🧮.</p>${KLEIN()?'<div class="learn" style="margin-bottom:12px">🌱 Hier kommen <b>kleinere Zahlen</b> und die Hilfe ist gleich zu sehen. Nimm dir Zeit!</div>':''}<div class="list"><div class="hdr">🎬 Erklär-Filme</div><div class="row" style="margin-top:4px">${['uhr','splus','mal','teilen','stellen','plusminus'].map(f=>`<button class="btn ghost" data-film="${f}">🎬 ${FILME[f].titel}</button>`).join('')}</div>${MATHE.map(m=>m.h?`<div class="hdr">${m.h}</div>`:`<button class="item" data-id="${m.id}"><span class="em">${m.em}</span><span><b>${m.name}</b><small>${d[m.id]?'Bestes Ergebnis: '+d[m.id].best+' %':'10 Aufgaben'}</small></span></button>`).join('')}</div>`,home);
  app.querySelectorAll('[data-film]').forEach(b=>b.onclick=()=>erklaerFilm(b.dataset.film,matheMenue));
  app.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{const m=MATHE.find(x=>x.id===b.dataset.id);if(m.mc){const gen=()=>Array.from({length:KLEIN()?6:10},()=>m.gen.call(m));return mcRunde({id:m.id,titel:m.name,fragen:gen(),nachher:gen,back:matheMenue});}zahlRunde({id:m.id,titel:m.name,gen:()=>m.gen.call(m),anzahl:10,back:matheMenue});});
}
function fachMenue(fach){
  const Q=fach==='deutsch'?DEUTSCH:SACH;const T=[...Q.filter(t=>t.modul||t.lokal),...Q.filter(t=>!t.modul&&!t.lokal)];farbe(fach==='deutsch'?'var(--deutsch)':'var(--sach)');KONTEXT=(fach==='deutsch'?'Deutsch ':'Sachunterricht ')+STUFE_TXT();const d=store.get('done',{});
  seite(`<h1>${fach==='deutsch'?'📝 Deutsch':'🌍 Sachunterricht'}</h1><p class="sub">Jedes Mal kommen andere Fragen dran${KI?' – und die Lern-Eule denkt sich laufend neue aus':''}.</p>
    <div class="list">${T.map((t,i)=>((t.modul||t.lokal)&&i===0?'<div class="hdr">✨ Entdecken</div>':'')+(!(t.modul||t.lokal)&&i>0&&(T[i-1].modul||T[i-1].lokal)?'<div class="hdr">✏️ Übungen</div>':'')+`<button class="item" data-id="${t.id}"><span class="em">${t.em}</span><span><b>${t.name}</b><small>${t.modul||t.lokal?t.small:d[t.id]?'Bestes Ergebnis: '+d[t.id].best+' %':'8 Fragen'}</small></span>${t.modul||t.lokal?'<span class="lvl">›</span>':''}</button>`).join('')}</div>`,home);
  app.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{const t=T.find(x=>x.id===b.dataset.id);const back=()=>fachMenue(fach);
    if(t.modul) return modul(t.modul);
    if(t.lokal) return window[t.lokal]();
    if(t.artikel){const gen=()=>shuffle(ARTIKEL4).slice(0,10).map(([w,g,em])=>({q:`${em?em+' ':''}___ ${w}`,sag:w,o:['der','die','das'],a:['der','die','das'].indexOf(g),fix:true,e:artikelErkl(w,g)}));
      return mcRunde({id:t.id,titel:t.name,fragen:gen(),nachher:gen,back});}
    mcRunde({id:t.id,titel:t.name,fragen:themaFragen(t),nachher:()=>themaFragen(t),back});nachschub(t,fach==='deutsch'?'Deutsch':'Sachunterricht');});
}
function englischMenue(){
  farbe('var(--englisch)');KONTEXT='Englisch '+STUFE_TXT()+' (Wörter)';const d=store.get('done',{});
  seite(`<h1><img src="../flags/gb.svg" alt="" class="flg" style="height:.9em"> Englisch</h1><p class="sub">Tippe auf 🔊, dann hörst du das Wort auf Englisch.</p><button class="item filmbtn" id="ehoer" style="width:100%;margin-bottom:12px"><span class="em">🎧</span><span><b>Englisch hören</b><small style="color:#fff">Wörter anhören, verstehen und richtig schreiben</small></span></button>
    <div class="list">${ENGLISCH.map(t=>`<button class="item" data-id="${t.id}"><span class="em">${t.em}</span><span><b>${t.name}</b><small>${t.w.slice(0,4).map(x=>x[0]).join(', ')} …${d[t.id]?' · Bestes: '+d[t.id].best+' %':''}</small></span><span class="lvl">📖</span></button>`).join('')}</div>`,home);
  $('#ehoer').onclick=()=>modul('englischhoeren');
  app.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>englischThema(ENGLISCH.find(x=>x.id===b.dataset.id)));
}
function englischThema(t){
  seite(`<h1>${t.em} ${t.name}</h1><p class="sub">Schau dir die Wörter an und hör sie dir an. Dann geht's los!</p>
    <div class="list">${t.w.map(([en,de,em])=>`<button class="item" data-say="${esc(en)}" data-lang="en"><span class="em">${em}</span><span><b>${esc(en)}</b><small>${esc(de)}</small></span><span class="lvl">🔊</span></button>`).join('')}</div>
    <div class="row"><button class="btn" id="los">✏️ Jetzt üben</button></div>`,englischMenue);
  $('#los').onclick=()=>mcRunde({id:t.id,titel:t.name,fragen:englischFragen(t),nachher:()=>englischFragen(t),back:()=>englischThema(t)});
}
function fehlerUeben(){
  farbe('#e11d48');const f=store.get('fehler',[]);
  seite(`<h1>🔁 Fehler üben</h1><p class="sub">Diese Aufgaben waren knifflig. Schau sie dir noch einmal in Ruhe an – und tipp auf „Gekonnt!“, wenn du es jetzt weißt.</p>
    <div class="list">${f.slice(0,20).map((x,i)=>`<div class="item" style="flex-wrap:wrap"><span class="em">❓</span><span style="flex:1"><b>${esc(x.f)}</b><small>${esc(x.b)} · Lösung: <span class="lsg" style="filter:blur(6px)">${esc(fmt(x.r))}</span></small></span><button class="btn ghost" data-z="${i}" style="padding:8px 12px">👀 Zeigen</button><button class="btn" data-ok="${i}" style="padding:8px 12px">Gekonnt!</button></div>`).join('')||'<p class="sub">Keine Fehler – super! 🎉</p>'}</div>`,home);
  app.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{b.parentElement.querySelector('.lsg').style.filter='none';});
  app.querySelectorAll('[data-ok]').forEach(b=>b.onclick=()=>{const l=store.get('fehler',[]);l.splice(+b.dataset.ok,1);store.set('fehler',l);addSterne(1);fehlerUeben();});
}
function erwachsene(){
  const pin=LS.get('pin',null);
  const offen=()=>{
    const ks=kinder();
    seite(`<h1>🔒 Für Erwachsene</h1>
      ${ks.map(k=>{const g=(key,d)=>LS.get(k.id+'_'+key,d);const done=g('done',{});const ws=WERKSTATT.map(m=>{const s=g('ws_'+m.id,{s:0});return `${m.em} ${m.name}: Stufe ${s.s+1}/${m.stufen.length}`;}).join('<br>');
        return `<div class="card"><h2>${k.emoji} ${esc(k.name)}</h2><p class="sub">⭐ ${g('sterne',0)} Sterne · ${Object.keys(done).length} Übungen gemacht · ${g('fehler',[]).length} offene Fehler</p>
        <div class="learn"><b>Rechen-Werkstatt:</b><br>${ws}</div>
        <div class="row" style="margin-top:10px"><b>Klasse:</b>${[3,4].map(n=>`<button class="btn ${((k.stufe||(/^lara\b/i.test(k.name)?3:4))==n)?'':'ghost'}" data-stk="${k.id}" data-stv="${n}" style="padding:8px 14px">${n}. Klasse</button>`).join('')}</div>
        <div class="hdr" style="margin-top:12px">📚 Schulbücher</div>${SCHULBUECHER.map(b=>`<label class="item" style="margin-top:6px;cursor:pointer"><input type="checkbox" data-bk="${k.id}" data-buch="${b.id}" ${(Array.isArray(k.buecher)?k.buecher:(/^lara\b/i.test(k.name)?['dur3','dr3']:[])).includes(b.id)?'checked':''} style="width:26px;height:26px"><span><b>${b.titel}</b><small>${b.art} · ${b.fach}</small></span></label>`).join('')}
        <label class="item" style="margin-top:10px;cursor:pointer"><input type="checkbox" data-kl="${k.id}" ${k.klein?'checked':''} style="width:26px;height:26px"><span><b>Rechnen in kleinen Schritten</b><small>Kleinere Zahlen, Hilfe sofort sichtbar, kürzere Runden</small></span></label>
        <div class="row"><button class="btn ghost" data-del="${k.id}">🗑️ Profil löschen</button></div></div>`;}).join('')}
      <div class="card"><h2>💡 Hinweise</h2><p style="line-height:1.6">Die <b>Rechen-Werkstatt</b> passt sich an: 5 richtige Antworten hintereinander (ohne Hilfe) → nächste Stufe. 3 Fehler → zurück zur leichteren Stufe. Es gibt keinen Zeitdruck. Kurze, regelmäßige Einheiten (10–15 Minuten täglich) bringen mehr als lange.</p>
      <p style="line-height:1.6">Alle Daten bleiben nur auf diesem Gerät.</p></div>
      <div class="card"><h2>📖 Wort-Erklärer</h2><label class="item" style="cursor:pointer"><input type="checkbox" id="whAn" ${LS.get('worthilfe',true)?'checked':''} style="width:26px;height:26px"><span><b>Wörter antippen = Erklärung</b><small>Tippt ein Kind auf ein Wort, das es nicht versteht, erklärt die Lern-Eule es kurz und einfach – mit Vorlesen.</small></span></label></div>
      <div class="row"><button class="btn ghost" id="pinNeu">🔑 PIN ${pin?'ändern':'festlegen'}</button></div>`,home);
    app.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const k=kinder().find(x=>x.id===b.dataset.del);if(!confirm(`Profil von ${k.name} mit allem Fortschritt löschen?`))return;LS.set('kinder',kinder().filter(x=>x.id!==k.id));Object.keys(localStorage).filter(x=>x.startsWith('vs4_'+k.id+'_')).forEach(x=>localStorage.removeItem(x));if(KIND===k.id){KIND=null;LS.set('aktiv',null);}offen();});
    app.querySelectorAll('[data-stk]').forEach(c=>c.onclick=()=>{const ks=kinder();ks.find(x=>x.id===c.dataset.stk).stufe=+c.dataset.stv;LS.set('kinder',ks);offen();});
    app.querySelectorAll('[data-bk]').forEach(c=>c.onchange=()=>{const ks=kinder();const k=ks.find(x=>x.id===c.dataset.bk);const alt=Array.isArray(k.buecher)?k.buecher:(/^lara\b/i.test(k.name)?['dur3','dr3']:[]);k.buecher=c.checked?[...new Set([...alt,c.dataset.buch])]:alt.filter(x=>x!==c.dataset.buch);LS.set('kinder',ks);});
    app.querySelectorAll('[data-kl]').forEach(c=>c.onchange=()=>{const ks=kinder();const k=ks.find(x=>x.id===c.dataset.kl);k.klein=c.checked;LS.set('kinder',ks);});
    $('#whAn').onchange=e=>LS.set('worthilfe',e.target.checked);
    $('#pinNeu').onclick=()=>{const p=prompt('Neue PIN (4 Ziffern):');if(p&&/^\d{4}$/.test(p)){LS.set('pin',p);alert('PIN gespeichert.');}};
  };
  if(!pin) return offen();
  seite(`<h1>🔒 Für Erwachsene</h1><p class="sub">Bitte PIN eingeben.</p><div id="pz"></div><div class="fb"></div>`,home);
  ziffernblock($('#pz'),{max:4,onOk:v=>{if(String(v).padStart(4,'0')===pin)offen();else{const f=app.querySelector('.fb');f.className='fb no';f.textContent='Falsche PIN.';}}});
}

zeigSterne();
if(KIND&&kindInfo()) home(); else profilWahl();

function freizeit(){
  farbe('#14b8a6');KONTEXT=null;
  const L=[['klavier','🎹','Klavier','Spielen, Lieder mit Noten zum Mitspielen'],['malen','🎨','Malen','Mit dem Finger oder Stift malen'],['bewegung','🤸','Bewegungspause','Kurz aufstehen und bewegen – dann lernt es sich leichter'],['timer','⏱️','Lern-Timer','Konzentriert lernen, dann Pause']];
  seite(`<h1>🎹 Freizeit & Pausen</h1><p class="sub">Pausen sind wichtig – danach lernt dein Gehirn besser!</p><div class="list">${L.map(([m,e,n,s])=>`<button class="item" data-m="${m}"><span class="em">${e}</span><span><b>${n}</b><small>${s}</small></span><span class="lvl">›</span></button>`).join('')}</div>`,home);
  app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>modul(b.dataset.m));
}
