/* Language notes for the live paste preview. */
(() => {
  const language=globalThis.ParagraphLanguage, box=document.getElementById("custom-inspector-box");
  if(!language || !box || box.paragraphLiveStudyInitialized) return;
  box.paragraphLiveStudyInitialized=true;
  const meanings=new Map();
  for(const m of MODELS) {
    const raw=(globalThis.PARAGRAPH_TRANSLATIONS?.[m.c+"|"+m.t]||"").trim();
    const lines=raw.split(raw.includes("|")?"|":"\n");
    m.s.forEach((s,i)=>{if(lines[i]) meanings.set(s[1].trim(),lines[i]);});
  }
  const controls=document.createElement("div");
  controls.className="study-hover-controls";
  const mount=document.createElement("div");
  const holder=document.createElement("div");
  holder.className="live-notes-holder";
  box.before(mount);
  mount.append(holder);
  holder.append(controls,box);
  const narrow=window.matchMedia("(max-width: 720px)");
  narrow.addEventListener("change",()=>mount.append(holder));
  const prefs={meaning:true,synonyms:false,simple:false,advanced:false};
  try {Object.assign(prefs,JSON.parse(localStorage.getItem("paragraph-hover-options")||"{}"));} catch {}
  const labels={meaning:"Bangla meaning",synonyms:"Synonyms",simple:"Simple version",advanced:"Advanced version"};
  const close=document.createElement("button");
  close.type="button";
  close.className="study-close-notes";
  close.textContent="Close notes";
  close.setAttribute("aria-label","Close sentence language notes");
  close.onclick=()=>{selected=null;selectedElement=null;holder.hidden=true;};
  let selected=null, selectedElement=null;
  function buttons() {
    controls.replaceChildren();
    for(const [key,label] of Object.entries(labels)) {
      const b=document.createElement("button");
      b.type="button"; b.className="study-toggle"; b.textContent=label;
      b.setAttribute("aria-pressed",String(!!prefs[key]));
      b.onclick=()=>{
        prefs[key]=!prefs[key];
        try {localStorage.setItem("paragraph-hover-options",JSON.stringify(prefs));} catch {}
        buttons();
        if(selected) inspect(selected,selectedElement);
      };
      controls.append(b);
    }
    controls.append(close);
  }
  const baseInspect=inspect;
  inspect=function(s,el) {
    selected=s; selectedElement=el;
    holder.hidden=false;
    if(narrow.matches && el?.after) el.after(holder);
    else if(holder.parentElement!==mount) mount.append(holder);
    holder.scrollTop=0;
    baseInspect(s,el);
    const n=language.notes("","",0,s.text);
    const values={
      meaning:meanings.get(s.text.trim())||"A full Bangla translation is unavailable for this pasted sentence.",
      synonyms:n.synonyms,
      simple:n.simple||"No distinct simple alternative is available.",
      advanced:n.advanced||"No distinct advanced alternative is available."
    };
    for(const [key,label] of Object.entries(labels)) {
      if(!prefs[key]) continue;
      const row=document.createElement("div"), title=document.createElement("strong"), p=document.createElement("p");
      row.className="study-note-row";
      title.textContent=label;
      if(key==="synonyms" && n.synonyms.length) {
        const list=document.createElement("ul");list.className="study-synonym-list";
        for(const [word,synonym,bangla] of n.synonyms) {
          const item=document.createElement("li"), english=document.createElement("span");
          english.textContent=word+" — "+synonym;item.append(english);
          if(bangla) {const meaning=document.createElement("small");meaning.lang="bn";meaning.textContent=bangla;item.append(meaning);}
          list.append(item);
        }
        row.append(title,list);box.append(row);continue;
      }
      p.textContent=key==="synonyms"?"No reliable synonym is available for this sentence.":values[key];
      if(key==="meaning") p.lang="bn";
      row.append(title,p); box.append(row);
    }
    if(narrow.matches) requestAnimationFrame(()=>holder.scrollIntoView({block:"nearest",behavior:"smooth"}));
  };
  const baseRender=renderCustom;
  renderCustom=function() {
    mount.append(holder);
    baseRender();
    document.querySelectorAll("#custom-paragraph-display .sent").forEach((el,i)=>{
      el.tabIndex=0;
      el.onfocus=()=>{
        inspect(custom[i],el);
        if(!narrow.matches) requestAnimationFrame(()=>document.querySelectorAll("#mapper-controls .mapper-row")[i]
          ?.scrollIntoView({block:"nearest",behavior:"smooth"}));
      };
      el.onclick=()=>{
        inspect(custom[i],el);
        if(!narrow.matches) requestAnimationFrame(()=>document.querySelectorAll("#mapper-controls .mapper-row")[i]
          ?.scrollIntoView({block:"nearest",behavior:"smooth"}));
      };
      el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();inspect(custom[i],el);}};
    });
  };
  buttons();
})();
