/* ===== 📚 Meine Schulbücher: Übungen passend zu den Büchern aus der Schule ===== */
const g3=(f)=>({gen:f});
const SCHULBUECHER=[
 {id:'dur3',titel:'Denken und Rechnen 3',art:'Arbeitsbuch & Arbeitsheft',fach:'Mathematik',em:'🔢',farbe:'#eab308',kapitel:[
  {id:'k1',em:'➕',name:'Plus und Minus bis 100',erkl:'Zuerst die Zehner, dann die Einer. Über den Zehner: erst bis zum vollen Zehner, dann weiter.',ws:['plusminus',6]},
  {id:'k2',em:'🧱',name:'Zahlen bis 1000',erkl:'Eine Zahl besteht aus Hundertern (H), Zehnern (Z) und Einern (E). 352 = 3 H, 5 Z, 2 E.',ws:['stellen',1]},
  {id:'k3',em:'📏',name:'Zahlenstrahl bis 1000',erkl:'Auf dem Zahlenstrahl bis 1000 sind die großen Striche die Hunderter.',ws:['strahl',3]},
  {id:'k4',em:'💯',name:'Rechnen mit Hundertern',erkl:'300 + 400 ist wie 3 + 4 – nur mit Hundertern: 700.',ws:['plusminus',7]},
  {id:'k5',em:'✖️',name:'Einmaleins',erkl:'Kernaufgaben (1·, 2·, 5·, 10·) kannst du auswendig – die anderen leitest du davon ab.',ws:['mal',4]},
  {id:'k6',em:'➗',name:'Geteilt (Einsdurcheins)',erkl:'Geteilt ist die Umkehrung von mal: 24 : 6 = 4, weil 4 · 6 = 24.',ws:['teilen',1]},
  {id:'k7',em:'📝',name:'Schriftlich addieren',erkl:'Einer unter Einer, Zehner unter Zehner. Von rechts anfangen, Übertrag nicht vergessen!',gen(){const a=rnd(100,KLEIN()?399:699),b=rnd(100,999-a);return{q:`${a} + ${b} = ?`,bild:schriftBild([a,b],'+'),a:a+b,schritte:stepsPlus(a,b),e:`${a} + ${b} = ${a+b}`};}},
  {id:'k8',em:'📝',name:'Schriftlich subtrahieren',erkl:'Von unten nach oben ergänzen: „Von 4 bis 9 sind 5.“ Geht es nicht, nimm 10 dazu und merk dir 1.',gen(){const a=rnd(300,999),b=rnd(100,a-50);return{q:`${a} − ${b} = ?`,sag:`${a} minus ${b}`,bild:schriftBild([a,b],'−'),a:a-b,schritte:stepsMinus(a,b),e:`${a} − ${b} = ${a-b}`};}},
  {id:'k9',em:'💶',name:'Geld: Euro und Cent',erkl:'1 € = 100 Cent. 2,50 € sind 2 Euro und 50 Cent = 250 Cent.',mathe:'m-geld'},
  {id:'k10',em:'📏',name:'Längen: m, cm, mm, km',erkl:'1 m = 100 cm · 1 cm = 10 mm · 1 km = 1000 m.',mathe:'m-laenge'},
  {id:'k11',em:'⚖️',name:'Gewichte: kg und g',erkl:'1 kg = 1000 g. Ein Liter Wasser wiegt ungefähr 1 kg.',mathe:'m-gewicht'},
  {id:'k12',em:'🕐',name:'Uhr und Zeit',erkl:'Kurzer Zeiger = Stunden, langer Zeiger = Minuten. 1 Stunde = 60 Minuten.',mathe:'m-uhr',film:'uhr'},
  {id:'k13',em:'⏳',name:'Zeitspannen',erkl:'Rechne zuerst bis zur vollen Stunde, dann weiter.',mathe:'m-zeitspanne'},
  {id:'k14',em:'📐',name:'Formen und Körper',erkl:'Rechteck, Quadrat, Kreis, Dreieck – und Körper wie Würfel, Quader, Kugel.',msmc:'ms-geo'},
  {id:'k15',em:'📖',name:'Sachaufgaben',erkl:'Lies langsam. Was ist gegeben? Was ist gefragt? Welche Rechnung passt?',mathe:'m-text'}]},
 {id:'dr3',titel:'Deutschrad 3',art:'Trainingsheft',fach:'Deutsch',em:'📝',farbe:'#38bdf8',kapitel:[
  {id:'k1',em:'🏷️',name:'Wortarten: Nomen, Verben, Adjektive',erkl:'Nomen: Dinge, Lebewesen (groß!). Verben: was man tut. Adjektive: wie etwas ist.',quiz:'d-wortarten'},
  {id:'k2',em:'🎯',name:'Artikel: der, die, das',erkl:'Jedes Nomen hat einen Begleiter: der, die, das oder ein, eine.',quiz:'d-artikel'},
  {id:'k3',em:'👯',name:'Einzahl und Mehrzahl',erkl:'Ein Hund – viele Hunde. In der Mehrzahl heißt es immer „die“.',quiz:'d-mehrzahl'},
  {id:'k4',em:'⏰',name:'Verben und Zeitformen',erkl:'Gegenwart: ich spiele. Vergangenheit: ich habe gespielt. Mitvergangenheit: ich spielte.',quiz:'d-zeit'},
  {id:'k5',em:'🧱',name:'Sätze und Satzglieder',erkl:'Wer oder was tut etwas? (Subjekt) – Was tut er/sie? (Prädikat). Mit der Umstellprobe findest du Satzglieder.',quiz:'d-satz'},
  {id:'k6',em:'💬',name:'Satzzeichen und wörtliche Rede',erkl:'Punkt, Fragezeichen, Rufzeichen. Wörtliche Rede steht in „Anführungszeichen“.',quiz:'d-rede'},
  {id:'k7',em:'✏️',name:'Rechtschreiben: ie, ck, tz, ss, ß',erkl:'Kurzer Selbstlaut → oft doppelter Mitlaut, ck oder tz. Langes i → meistens ie.',quiz:'d-rs',modul:'diktat'},
  {id:'k8',em:'🧩',name:'Wortfamilien und zusammengesetzte Wörter',erkl:'fahren, Fahrrad, Fahrer gehören zu einer Familie. Haus + Tür = die Haustür.',quiz:'d-wortbau'},
  {id:'k9',em:'🔤',name:'Abc und Nachschlagen',erkl:'Im Wörterbuch stehen die Wörter nach dem Abc. Bei gleichem Anfang schaust du auf den 2. Buchstaben.',abc:true},
  {id:'k10',em:'📖',name:'Lesen und verstehen',erkl:'Lies den Text genau – manchmal zweimal. Die Antworten stehen im Text.',lesen:true}]}
];
function meineBuecher(){const k=kindInfo();if(!k)return[];if(!Array.isArray(k.buecher)){ // Lara bekommt ihre Bücher automatisch
    if(/^lara\b/i.test(k.name||'')){const ks=kinder();const x=ks.find(z=>z.id===k.id);x.buecher=['dur3','dr3'];LS.set('kinder',ks);return SCHULBUECHER;}return[];}
  return SCHULBUECHER.filter(b=>k.buecher.includes(b.id));}

function buecherMenue(){
  farbe('#0ea5a4');KONTEXT='Übungen passend zu den Schulbüchern';
  const L=meineBuecher();
  seite(`<h1>🎒 Meine Schulbücher</h1><p class="sub">Hier übst du passend zu deinen Büchern aus der Schule. Hängst du bei einer Aufgabe? Fotografier sie – die Lern-Eule erklärt dir, wie es geht.</p>
    <div class="list">${L.map(b=>`<button class="item" data-b="${b.id}" style="border-left:8px solid ${b.farbe}"><span class="em">${b.em}</span><span><b>${b.titel}</b><small>${b.art} · ${b.fach} · ${b.kapitel.length} Kapitel</small></span><span class="lvl">›</span></button>`).join('')||'<p class="sub">Noch keine Bücher ausgewählt. Ein Erwachsener kann sie unter „🔒 Für Erwachsene“ eintragen.</p>'}</div>`,home);
  app.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>buchSeite(SCHULBUECHER.find(b=>b.id===x.dataset.b)));
}
function buchSeite(b){
  farbe(b.farbe);KONTEXT=`Schulbuch „${b.titel}“ (${b.fach}, 3. Schulstufe)`;const d=store.get('done',{});
  seite(`<h1>${b.em} ${b.titel}</h1><p class="sub">${b.art} · ${b.fach}</p>
    ${KI?`<button class="item filmbtn" id="foto" style="width:100%;margin-bottom:12px"><span class="em">📷</span><span><b>Aufgabe fotografieren</b><small style="color:#fff">Die Lern-Eule erklärt dir den Weg – die Lösung findest du selbst</small></span></button><input type="file" accept="image/*" capture="environment" id="fotoIn" hidden>`:''}
    <div class="list">${b.kapitel.map(k=>`<button class="item" data-k="${k.id}"><span class="em">${k.em}</span><span><b>${k.name}</b><small>${d[b.id+'-'+k.id]?'Bestes Ergebnis: '+d[b.id+'-'+k.id].best+' %':'Erklärung & Übung'}</small></span><span class="lvl">›</span></button>`).join('')}</div>`,buecherMenue);
  app.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>kapitelSeite(b,b.kapitel.find(k=>k.id===x.dataset.k)));
  if($('#foto')){$('#foto').onclick=()=>$('#fotoIn').click();$('#fotoIn').onchange=e=>{const f=e.target.files[0];if(f)fotoHilfe(b,f);};}
}
function kapitelSeite(b,k){
  KONTEXT=`Schulbuch „${b.titel}“, Kapitel „${k.name}“ (3. Schulstufe)`;
  seite(`<h1>${k.em} ${k.name}</h1><p class="sub">${b.titel}</p>
    <div class="learn" style="margin-bottom:12px">💡 ${k.erkl} ${spk(k.erkl)}</div>
    <div class="list">
      <button class="item" id="ueb"><span class="em">✏️</span><span><b>Jetzt üben</b><small>Aufgaben passend zum Kapitel – mit Hilfe Schritt für Schritt</small></span><span class="lvl">›</span></button>
      ${k.film&&FILME[k.film]?`<button class="item" id="film"><span class="em">🎬</span><span><b>Erklär-Film</b><small>${FILME[k.film].titel}</small></span><span class="lvl">›</span></button>`:''}
      ${k.ws&&FILME[k.ws[0]]?`<button class="item" id="film2"><span class="em">🎬</span><span><b>Erklär-Film</b><small>${FILME[k.ws[0]].titel}</small></span><span class="lvl">›</span></button>`:''}
      ${k.modul?`<button class="item" id="mod"><span class="em">🎧</span><span><b>Diktat dazu</b><small>Hören und richtig schreiben</small></span><span class="lvl">›</span></button>`:''}
      ${KI?`<button class="item" id="eul"><span class="em">🦉</span><span><b>Lern-Eule erklärt das Kapitel</b><small>Mit eigenen Beispielen</small></span><span class="lvl">›</span></button>`:''}
    </div>`,()=>buchSeite(b));
  const back=()=>kapitelSeite(b,k), id=b.id+'-'+k.id;
  $('#ueb').onclick=()=>{
    if(k.ws){const m=WERKSTATT.find(x=>x.id===k.ws[0]);return werkstattRunde(m,Math.min(k.ws[1],m.stufen.length-1));}
    if(k.gen) return zahlRunde({id,titel:k.name,gen:()=>k.gen(),anzahl:8,back});
    if(k.mathe){const m=MATHE.find(x=>x.id===k.mathe);if(m.mc){const gen=()=>Array.from({length:8},()=>m.gen.call(m));return mcRunde({id,titel:k.name,fragen:gen(),nachher:gen,back});}return zahlRunde({id,titel:k.name,gen:()=>m.gen.call(m),anzahl:8,back});}
    if(k.msmc){const m=MS_MATHE.find(x=>x.id===k.msmc);const gen=()=>shuffle(Array.from({length:12},()=>m.gen())).filter((q,i,a)=>a.findIndex(x=>x.q===q.q)===i).slice(0,6);return mcRunde({id,titel:k.name,fragen:gen(),nachher:gen,back});}
    if(k.quiz==='d-artikel'){const gen=()=>shuffle(ARTIKEL4).slice(0,10).map(([w,g,em])=>({q:`${em?em+' ':''}___ ${w}`,sag:w,o:['der','die','das'],a:['der','die','das'].indexOf(g),fix:true,e:artikelErkl(w,g)}));return mcRunde({id,titel:k.name,fragen:gen(),nachher:gen,back});}
    if(k.quiz){const t=DEUTSCH.find(x=>x.id===k.quiz);mcRunde({id,titel:k.name,fragen:themaFragen(t),nachher:()=>themaFragen(t),back});return nachschub(t,'Deutsch');}
    if(k.abc){const gen=abcFragen;return mcRunde({id,titel:k.name,fragen:gen(),nachher:gen,back});}
    if(k.lesen) return leseUebung(b,k,back);
  };
  if($('#film'))$('#film').onclick=()=>erklaerFilm(k.film,back);
  if($('#film2'))$('#film2').onclick=()=>erklaerFilm(k.ws[0],back);
  if($('#mod'))$('#mod').onclick=()=>modul(k.modul);
  if($('#eul'))$('#eul').onclick=()=>eule(`Erklär mir bitte das Thema „${k.name}“ aus der 3. Klasse (${b.fach}) – ganz einfach und mit einem eigenen Beispiel.`);
}
const ABC_W=['Apfel','Ameise','Banane','Baum','Birne','Dach','Ente','Esel','Fisch','Garten','Haus','Hund','Igel','Insel','Katze','Kuh','Lampe','Maus','Mond','Nase','Ofen','Puppe','Pferd','Rose','Sonne','Schule','Tisch','Uhr','Vogel','Wolke','Zebra','Zug'];
function abcFragen(){return Array.from({length:8},()=>{const w=shuffle(ABC_W).slice(0,3);const s=[...w].sort((a,b)=>a.localeCompare(b,'de'));const gleich=w[0][0]===w[1][0]||w[1][0]===w[2][0]||w[0][0]===w[2][0];return{q:'Welches Wort kommt im Abc zuerst?',o:w,a:w.indexOf(s[0]),e:`Die Reihenfolge ist: ${s.join(', ')}.${gleich?' Bei gleichem ersten Buchstaben schaust du auf den zweiten.':''}`};});}
async function leseUebung(b,k,back){
  if(!KI){return mcRunde({id:b.id+'-'+k.id,titel:k.name,fragen:themaFragen(DEUTSCH.find(x=>x.id==='d-wortarten')),back});}
  seite(`<div class="card"><p class="sub">🦉 Die Lern-Eule schreibt dir eine kurze Geschichte …</p></div>`,back);
  try{const r=await KI(`Schreibe für ein Kind der 3. Schulstufe in Österreich eine kurze, lustige Geschichte (70–100 Wörter, einfache Sätze, österreichisches Deutsch). Danach 4 Verständnisfragen mit je 3 Antworten (genau eine richtig, steht im Text).
Antworte NUR mit JSON: {"titel":"…","text":"…","fragen":[{"frage":"…","antworten":["…","…","…"],"richtig":0,"erklaerung":"…"}]}`,{max_tokens:1500});
    const t=r.text;const d=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1));
    const fr=(d.fragen||[]).filter(f=>f&&Array.isArray(f.antworten)&&f.richtig>=0&&f.richtig<f.antworten.length).map(f=>({q:f.frage,o:f.antworten,a:+f.richtig,e:f.erklaerung||''}));
    seite(`<div class="card"><h2>📖 ${esc(d.titel||'Geschichte')}</h2><p style="font-size:1.2rem;line-height:1.7;font-weight:600">${esc(d.text||'')}</p><div class="row"><button class="btn ghost" data-say="${esc(d.text||'')}">🔊 Vorlesen</button><button class="btn" id="los">✏️ Fragen beantworten</button></div></div>`,back);
    $('#los').onclick=()=>mcRunde({id:b.id+'-'+k.id,titel:k.name,fragen:fr.map(q=>({...q,bild:`<details style="margin-bottom:8px"><summary style="font-weight:800;cursor:pointer">📖 Text nochmal lesen</summary><p style="line-height:1.6">${esc(d.text||'')}</p></details>`})),back,nachher:null});
  }catch(e){seite(`<div class="card"><p class="sub">😕 Die Lern-Eule ist gerade nicht erreichbar. Probier es gleich nochmal.</p></div>`,back);}
}
async function fotoHilfe(b,file){
  const back=()=>buchSeite(b);
  seite(`<div class="card"><h2>📷 Deine Aufgabe</h2><p class="sub">🦉 Die Lern-Eule schaut sich das Foto an …</p></div>`,back);
  try{
    const r=await KI([{role:'user',content:`Ein Kind (3./4. Schulstufe, Österreich) hat eine Aufgabe aus seinem Schulbuch „${b.titel}“ (${b.fach}) fotografiert, weil es nicht weiterweiß.
1. Sag in einem Satz, worum es in der Aufgabe geht.
2. Erkläre Schritt für Schritt, WIE man so eine Aufgabe löst – mit einem EIGENEN, ähnlichen Beispiel (andere Zahlen/Wörter).
3. Verrate die Lösungen der Aufgaben auf dem Foto NICHT. Ermutige das Kind, es jetzt selbst zu probieren.
Ganz einfache, kurze Sätze. Ist auf dem Foto keine Schulaufgabe zu erkennen, sag das freundlich.`}],{images:[file],max_tokens:1200});
    seite(`<div class="card"><h2>🦉 So gehst du vor</h2><div style="white-space:pre-wrap;line-height:1.65;font-weight:600;font-size:1.08rem">${esc(r.text)}</div>
      <div class="row"><button class="btn ghost" data-say="${esc(r.text)}">🔊 Vorlesen</button><button class="btn" id="mehr">🦉 Weiter fragen</button><button class="btn ghost" id="neu">📷 Neues Foto</button></div><input type="file" accept="image/*" capture="environment" id="fotoIn2" hidden></div>`,back);
    $('#mehr').onclick=()=>eule();
    $('#neu').onclick=()=>$('#fotoIn2').click();$('#fotoIn2').onchange=e=>{const f=e.target.files[0];if(f)fotoHilfe(b,f);};
  }catch(e){seite(`<div class="card"><p class="sub">😕 Das Foto konnte gerade nicht angeschaut werden. Probier es gleich nochmal – am besten mit gutem Licht und gerade von oben.</p></div>`,back);}
}
