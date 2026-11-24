/* Wort-Erklärer & ruhige Fenster */
window.WORTHILFE={an:()=>LS.get('worthilfe',true),klasse:()=>'4. Klasse Volksschule',ki:p=>KI?KI(p,{max_tokens:300}).then(r=>r.text):Promise.reject(new Error('keine KI')),eule:q=>{if(KI)eule(q);}};
(function(){const chk=()=>document.documentElement.classList.toggle('ov-offen',!!document.querySelector('.overlay'));new MutationObserver(chk).observe(document.body,{childList:true});})();
/* ===== 📖 Wort-Erklärer: Wort antippen → einfache Erklärung ===== */
(function(){
  const W=window.WORTHILFE; // {an(), klasse(), ki(prompt)→Promise<text>|null, eule(frage)|null}
  if(!W) return;
  const WORTZ=/[A-Za-zÄÖÜäöüßÀ-ÿ]/;
  const pos=(x,y)=>{ if(document.caretRangeFromPoint) return document.caretRangeFromPoint(x,y); if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y); if(!p) return null; const r=document.createRange(); r.setStart(p.offsetNode,p.offset); return r;} return null; };
  const cache=k=>{try{return JSON.parse(localStorage.getItem('worthilfe_c')||'{}')[k]||null;}catch(e){return null;}};
  const merk=(k,v)=>{try{const c=JSON.parse(localStorage.getItem('worthilfe_c')||'{}');c[k]=v;const ks=Object.keys(c);if(ks.length>400)delete c[ks[0]];localStorage.setItem('worthilfe_c',JSON.stringify(c));}catch(e){}};
  const esc2=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function zu(){document.querySelectorAll('.wh-pop').forEach(p=>p.remove());}
  document.addEventListener('click',e=>{
    if(e.target.closest('.wh-pop')) return;
    zu();
    if(!W.an()) return;
    const t=e.target;
    if(!(t instanceof Element)) return;
    if(t.closest('button,a,input,textarea,select,label,summary,[data-say],[contenteditable],svg,canvas,img,video,.opt,.tile,.item,.kt,.prof,.overlay .chatin,.pad,.msg.u')) return;
    try{ if(getComputedStyle(t).cursor==='pointer') return; }catch(_){}
    const sel=window.getSelection&&window.getSelection(); if(sel&&String(sel).trim()) return;
    const r=pos(e.clientX,e.clientY); if(!r) return;
    const n=r.startContainer; if(!n||n.nodeType!==3) return;
    const txt=n.textContent; let a=r.startOffset,b=r.startOffset;
    while(a>0&&WORTZ.test(txt[a-1])) a--; while(b<txt.length&&WORTZ.test(txt[b])) b++;
    const wort=txt.slice(a,b); if(wort.length<3) return;
    const wr=document.createRange(); wr.setStart(n,a); wr.setEnd(n,b); const box=wr.getBoundingClientRect();
    if(!(e.clientX>=box.left-4&&e.clientX<=box.right+4&&e.clientY>=box.top-4&&e.clientY<=box.bottom+4)) return;
    const satz=(n.parentElement&&n.parentElement.textContent||txt).replace(/\s+/g,' ').trim().slice(0,240);
    zeige(wort,satz,box);
  });
  addEventListener('scroll',()=>{},{passive:true});
  function zeige(wort,satz,box){
    const p=document.createElement('div');p.className='wh-pop';
    const key=(W.klasse()+'|'+wort.toLowerCase());
    p.innerHTML=`<div class="wh-kopf"><b class="wh-wort">${esc2(wort)}</b><button class="wh-btn" data-say="${esc2(wort)}" aria-label="Vorlesen">🔊</button><button class="wh-btn wh-x" aria-label="Schließen">✕</button></div><div class="wh-text">${W.ki?'<span class="wh-denkt">🦉 Ich überlege …</span>':'Tippe auf 🔊, dann hörst du das Wort.'}</div>${W.eule?'<button class="wh-mehr">🦉 Mehr fragen</button>':''}`;
    document.body.appendChild(p);
    const vw=innerWidth,ph=p.offsetHeight||160,pw=Math.min(340,vw-20);p.style.width=pw+'px';
    let left=Math.min(Math.max(10,box.left+box.width/2-pw/2),vw-pw-10);let top=box.bottom+10;if(top+ph>innerHeight-10) top=Math.max(10,box.top-ph-10);
    p.style.left=left+'px';p.style.top=top+'px';
    p.querySelector('.wh-x').onclick=zu;
    const m=p.querySelector('.wh-mehr'); if(m) m.onclick=()=>{zu();W.eule(`Was bedeutet das Wort „${wort}“? Es steht in diesem Satz: „${satz}“`);};
    if(!W.ki) return;
    const c=cache(key); const tx=p.querySelector('.wh-text');
    if(c){tx.innerHTML=esc2(c)+` <button class="wh-btn" data-say="${esc2(wort+'. '+c)}" aria-label="Erklärung vorlesen">🔊</button>`;return;}
    Promise.resolve(W.ki(`Ein Kind (${W.klasse()}) hat beim Lesen auf das Wort „${wort}“ getippt, weil es das Wort nicht versteht. Der Satz lautet: „${satz}“.
Erkläre, was das Wort HIER bedeutet – in 1 bis 2 ganz kurzen, einfachen Sätzen (höchstens 35 Wörter), freundlich, ohne Fachwörter. Bei Nomen nenne den Artikel. Österreichisches Deutsch. Antworte NUR mit der Erklärung.`)).then(a=>{
      a=String(a||'').trim().replace(/^["„]|["“]$/g,''); if(!a) throw 0; merk(key,a);
      if(document.body.contains(p)) tx.innerHTML=esc2(a)+` <button class="wh-btn" data-say="${esc2(wort+'. '+a)}" aria-label="Erklärung vorlesen">🔊</button>`;
    }).catch(()=>{ if(document.body.contains(p)) tx.textContent='Das kann ich gerade nicht erklären. Frag die Lern-Eule oder einen Erwachsenen.'; });
  }
})();
