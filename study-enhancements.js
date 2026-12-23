/* Model-view study controls and responsive sentence inspectors. */
(() => {
  const language=window.ParagraphLanguage;
  if(!language) return;
  const names={meaning:"Bangla meaning",synonyms:"Synonyms",simple:"Simple version",advanced:"Advanced version",
    cohesion:"Cohesive devices",variety:"Sentence variety"};
  const prefs={meaning:true,synonyms:true,simple:true,advanced:true,cohesion:true,variety:true};
  try { Object.assign(prefs,JSON.parse(localStorage.getItem("paragraph-hover-options")||"{}")); } catch {}
  const box=document.getElementById("paragraphBox");
  const map=document.getElementById("mapList");
  if(!box || !map || box.paragraphStudyInitialized) return;
  box.paragraphStudyInitialized=true;
  const controls=document.createElement("div");
  controls.className="study-hover-controls";
  controls.setAttribute("aria-label","Sentence hover options");
  const panel=document.createElement("section");
  panel.className="study-sentence-panel";
  panel.setAttribute("aria-label","Sentence language notes");
  const mapPanel=document.createElement("section");
  mapPanel.className="study-map-panel";
  mapPanel.setAttribute("aria-label","Sentence function details");
  const inspector=document.createElement("div");
  inspector.className="study-inspector";
  const closeNotes=document.createElement("button");
  closeNotes.type="button";
  closeNotes.className="study-close-notes";
  closeNotes.textContent="Close notes";
  const inspectorHead=makeHead();
  function makeHead() {
    const head=document.createElement("div");
    head.className="study-inspector-head";
    const title=document.createElement("strong");
    title.textContent="Sentence study";
    head.append(title,closeNotes);
    return head;
  }
  inspector.append(inspectorHead,mapPanel,panel);
  box.before(controls);
  const narrow=window.matchMedia("(max-width: 920px)");
  const mapCard=map.closest(".card");
  mapCard.classList.add("study-map-card");
  mapCard.append(inspector);
  inspector.hidden=true;
  const mobileNav=document.createElement("div");
  mobileNav.className="study-mobile-nav";
  const navLabel=document.createElement("label");
  navLabel.textContent="Sentence map";
  const navSelect=document.createElement("select");
  navLabel.append(navSelect);
  const mapJump=document.createElement("button");
  mapJump.type="button";
  mapJump.textContent="View map";
  mobileNav.append(navLabel,mapJump);
  box.closest(".workspace").before(mobileNav);
  mapJump.onclick=()=>mapCard.scrollIntoView({block:"start",behavior:"smooth"});
  navSelect.onchange=()=>{
    const i=Number(navSelect.value);
    locked=i;
    select(i,"sentence");
    const span=box.querySelectorAll(".sent-span")[i];
    if(span) span.scrollIntoView({block:"center",behavior:"smooth"});
  };
  function setInspector(open) {
    inspector.hidden=!open;
    document.body.classList.toggle("study-sheet-open",open && narrow.matches);
    if(open && narrow.matches) {
      const height=inspector.getBoundingClientRect().height;
      document.body.style.setProperty("--study-sheet-height",height+"px");
    } else document.body.style.removeProperty("--study-sheet-height");
  }
  for(const id of ["navGuide","navLive"]) {
    document.getElementById(id)?.addEventListener("click",()=>setInspector(false));
  }
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape" && !inspector.hidden) closeNotes.click();
  });
  narrow.addEventListener("change",()=>{
    setInspector(active>=0);
  });
  const make=(tag,cls,text)=>{
    const el=document.createElement(tag);
    if(cls) el.className=cls;
    if(text!=null) el.textContent=text;
    return el;
  };
  let current=null, active=-1, mapActive=-1;
  closeNotes.onclick=()=>{
    locked=null; hover=null; active=-1; mapActive=-1;
    highlight(); drawSentence(-1); drawMap(-1);
    navSelect.value="";
    setInspector(false);
  };
  document.getElementById("clearLockBtn")?.addEventListener("click",()=>closeNotes.click());
  const topicTabs=document.getElementById("topicTabs");
  let mobileTopic=null;
  if(topicTabs) {
    const label=make("label","mobile-topic-picker","Choose a paragraph");
    mobileTopic=make("select","");
    label.append(mobileTopic);
    topicTabs.before(label);
    mobileTopic.onchange=()=>{
      cur=Number(mobileTopic.value); locked=null; hover=null; renderAll();
    };
  }
  function updateMobileTopics() {
    if(!mobileTopic) return;
    mobileTopic.replaceChildren();
    const query=document.getElementById("topicSearch").value.trim().toLowerCase();
    list().forEach((m,i)=>{
      if(!m.t.toLowerCase().includes(query) || (savedOnly && !savedTopics.has(grade+"|"+m.t))) return;
      const option=make("option","",m.t);
      option.value=String(i);
      mobileTopic.append(option);
    });
    mobileTopic.value=String(cur);
  }
  function drawControls() {
    controls.replaceChildren(make("span","study-control-label","Sentence notes"));
    for(const [key,label] of Object.entries(names)) {
      const btn=make("button","study-toggle",label);
      btn.type="button";
      btn.setAttribute("aria-pressed",String(!!prefs[key]));
      btn.onclick=()=>{
        prefs[key]=!prefs[key];
        try { localStorage.setItem("paragraph-hover-options",JSON.stringify(prefs)); } catch {}
        drawControls();
        drawSentence(active);
        if(!inspector.hidden) setInspector(true);
      };
      controls.append(btn);
    }
  }
  function section(title,text,lang) {
    const el=make("div","study-note-row");
    el.append(make("strong","",title));
    const p=make("p","",text);
    if(lang) p.lang=lang;
    el.append(p);
    return el;
  }
  function synonymSection(items) {
    if(!items.length) return section("Key expressions and synonyms","No reliable synonym is available for this sentence.");
    const el=make("div","study-note-row"), list=make("ul","study-synonym-list");
    el.append(make("strong","","Key expressions and synonyms"),list);
    for(const [word,synonym,bangla] of items) {
      const item=make("li",""), english=make("span","",word+" — "+synonym);
      item.append(english);
      if(bangla) {const meaning=make("small","",bangla);meaning.lang="bn";item.append(meaning);}
      list.append(item);
    }
    return el;
  }
  function drawSentence(i) {
    panel.replaceChildren();
    if(!Object.values(prefs).some(Boolean)) {panel.hidden=true;return;}
    panel.hidden=false;
    if(!current || i<0 || !current.s[i]) {
      panel.append(make("p","study-placeholder","Hover, focus or select a sentence to see its language notes here."));
      return;
    }
    const text=current.s[i][1], note=language.notes(current.c,current.t,i,text);
    panel.append(make("h3","study-panel-title","S"+(i+1)+" · Language notes"));
    if(prefs.meaning) panel.append(section("Bangla meaning",note.meaning||"Bangla translation unavailable for this sentence.","bn"));
    if(prefs.synonyms) panel.append(synonymSection(note.synonyms));
    if(prefs.simple) panel.append(section("Simple version",note.simple||"No distinct simple alternative is available."));
    if(prefs.advanced) panel.append(section(note.advancedKind==="structure"?"Alternative sentence structure":"Advanced version",
      note.advanced||"No distinct advanced alternative is available."));
    if(prefs.cohesion) {
      const devices=language.cohesion([text]);
      panel.append(section("Cohesive devices",devices==="Ideas are connected mainly through topic continuity."
        ?"No explicit linking expression detected in this sentence.":devices));
    }
    if(prefs.variety) panel.append(section("Sentence variety",language.sentenceType(text)+" sentence (estimated)."));
  }
  function drawMap(i) {
    mapPanel.replaceChildren();
    if(!current || i<0 || !current.s[i]) {
      mapPanel.append(make("p","study-placeholder","Hover or focus a sentence heading to see its function."));
      return;
    }
    const s=current.s[i], flow=current.flow?.[i];
    mapPanel.append(make("h3","study-panel-title","S"+(i+1)+" · Sentence function"));
    mapPanel.append(make("p","",flow?.task||s[2]));
    if(flow?.connection) mapPanel.append(make("p","study-map-connection",flow.connection));
    if(flow?.next) mapPanel.append(make("p","study-map-connection","Next → "+flow.next));
  }
  function select(i,origin) {
    active=i; mapActive=i;
    setInspector(true);
    inspector.scrollTop=0;
    hover=i;
    highlight();
    drawSentence(i);
    drawMap(i);
    if(narrow.matches) setInspector(true);
    navSelect.value=String(i);
    if(origin==="sentence" && !narrow.matches) {
      const row=map.querySelectorAll(".map-row")[i];
      if(row) {
        const rowRect=row.getBoundingClientRect(), listRect=map.getBoundingClientRect();
        if(rowRect.top<listRect.top) map.scrollTop+=rowRect.top-listRect.top;
        else if(rowRect.bottom>listRect.bottom) map.scrollTop+=rowRect.bottom-listRect.bottom;
      }
    }
  }
  function leave() {
    active=locked===null?active:locked;
    hover=active<0?null:active;
    mapActive=active;
    highlight();
    drawSentence(active);
    drawMap(mapActive);
    if(active>=0) navSelect.value=String(active);
  }
  function lock(i,origin) {
    locked=locked===i?null:i;
    if(locked===null) leave();
    else {
      select(i,origin);
      if(narrow.matches) requestAnimationFrame(()=>{
        const target=(origin==="map"?map:box).querySelectorAll(origin==="map"?".map-row":".sent-span")[i];
        if(!target) return;
        const bottom=inspector.getBoundingClientRect().top-12;
        const rect=target.getBoundingClientRect();
        if(rect.bottom>bottom) window.scrollBy({top:rect.bottom-bottom,behavior:"smooth"});
      });
    }
  }
  function enhance() {
    current=list()[cur];
    active=locked===null?-1:locked;
    setInspector(active>=0);
    updateMobileTopics();
    mapActive=active;
    for(const id of ["paraGenre","paraArch","paraWords","sentCountBadge"]) {
      const el=document.getElementById(id);
      if(el) el.hidden=true;
    }
    const spans=box.querySelectorAll(".sent-span");
    const rows=map.querySelectorAll(".map-row");
    navSelect.replaceChildren();
    const prompt=make("option","","Choose a sentence");
    prompt.value="";
    prompt.disabled=true;
    navSelect.append(prompt);
    current.s.forEach((s,i)=>{
      const option=make("option","","S"+(i+1)+" · "+(current.flow?.[i]?.stage||s[0].split(" · ")[0]));
      option.value=String(i);
      navSelect.append(option);
    });
    navSelect.value=active<0?"":String(active);
    spans.forEach((span,i)=>{
      span.tabIndex=0;
      span.setAttribute("role","button");
      span.setAttribute("aria-label","Sentence "+(i+1)+": "+current.s[i][1]);
      span.onmouseenter=()=>{if(!narrow.matches) select(i,"sentence");};
      span.onmouseleave=()=>{if(!narrow.matches) leave();};
      span.onfocus=()=>select(i,"sentence");
      span.onblur=leave;
      span.onclick=()=>lock(i,"sentence");
      span.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();lock(i,"sentence");}};
    });
    rows.forEach((row,i)=>{
      const s=current.s[i], headline=current.flow?.[i]?.stage||s[0].split(" · ")[0];
      row.replaceChildren();
      const head=make("div","map-top");
      head.append(make("span","s-tag","S"+(i+1)),make("span","s-role",headline));
      row.append(head);
      row.tabIndex=0;
      row.setAttribute("role","button");
      row.setAttribute("aria-label","Sentence "+(i+1)+" function: "+headline);
      row.onmouseenter=()=>{if(!narrow.matches) select(i,"map");};
      row.onmouseleave=()=>{if(!narrow.matches) leave();};
      row.onfocus=()=>select(i,"map");
      row.onblur=leave;
      row.onclick=()=>lock(i,"map");
      row.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();lock(i,"map");}};
    });
    document.getElementById("toolkitTitle").textContent="Advanced lexical resources";
    const grid=document.getElementById("lexGrid");
    grid.replaceChildren();
    for(const item of language.resources(current)) {
      const card=make("div","lex-card");
      const meaning=make("span","resource-meaning"," — "+item[3]);
      meaning.lang="bn";
      card.append(make("strong","",item[0]),meaning);
      if(item[1] && item[1].toLowerCase()!==item[0].toLowerCase())
        card.append(make("small","resource-gloss",item[1]));
      grid.append(card);
    }
    const conn=document.getElementById("connText"), variety=document.getElementById("varText");
    conn.parentElement.querySelector("strong").textContent="Cohesive devices";
    conn.textContent=language.cohesion(current.s.map(s=>s[1]));
    variety.textContent=language.variety(current.s.map(s=>s[1]));
    drawSentence(active);
    drawMap(mapActive);
  }
  const baseRender=renderAll;
  renderAll=function(){baseRender();enhance();};
  drawControls();
  renderAll();
})();
