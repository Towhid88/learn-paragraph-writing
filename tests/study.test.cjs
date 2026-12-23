const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"..");
const read=name=>fs.readFileSync(path.join(root,name),"utf8");
test("the model view loads its study styles and scripts in dependency order",()=>{
  const html=read("index.html");
  assert.match(html,/<link[^>]+href="study-enhancements\.css"/);
  const scripts=["study-translations.js","study-translations-upper.js","study-translations-eight.js",
    "study-lexicon.js","study-model-resources.js","study-vocabulary.js","study-plain-words.js",
    "study-paraphrases.js","study-examples.js","study-language.js","study-enhancements.js","study-live.js"];
  let previous=-1;
  for(const file of scripts) {
    const position=html.indexOf(`<script src="${file}">`);
    assert.ok(position>previous,file+" must load in order");
    assert.ok(fs.existsSync(path.join(root,file)),file);
    previous=position;
  }
});
function setup() {
  class Element {
    constructor(){this.children=[];this.value="";this.dataset={};this.classList={add(){},remove(){},toggle(){}};}
    set innerHTML(v){this.html=v;this.children=[];}
    get innerHTML(){return this.html||"";}
    appendChild(x){this.children.push(x);return x;}
    append(...x){this.children.push(...x);}
    replaceChildren(...x){this.children=x;}
    querySelector(){return new Element();}
    querySelectorAll(){return [];}
    setAttribute(){}
    addEventListener(){}
    focus(){}
  }
  const elements=new Map(),get=id=>{
    if(!elements.has(id)) elements.set(id,new Element());
    return elements.get(id);
  };
  const context=vm.createContext({
    document:{getElementById:get,createElement:()=>new Element(),querySelectorAll:()=>[],body:new Element()},
    localStorage:{getItem:()=>null,setItem(){}},console,URL,Blob,setTimeout
  });
  const html=read("index.html"), start=html.indexOf("<script>")+8;
  vm.runInContext(html.slice(start,html.indexOf("</script>",start)),context);
  for(const f of ["lessons.js","study-translations.js","study-translations-upper.js","study-translations-eight.js",
    "study-lexicon.js","study-model-resources.js","study-vocabulary.js","study-plain-words.js","study-paraphrases.js","study-examples.js","study-language.js"])
    vm.runInContext(read(f),context,{filename:f});
  return context;
}
test("every model has aligned Bangla meanings and multiword lexical resources",()=>{
  const c=setup(), models=vm.runInContext("MODELS",c);
  assert.equal(models.length,108);
  for(const m of models) {
    const raw=c.PARAGRAPH_TRANSLATIONS[m.c+"|"+m.t];
    assert.ok(raw,m.c+" "+m.t);
    const lines=raw.trim().split(raw.includes("|")?"|":"\n");
    assert.equal(lines.length,m.s.length,m.c+" "+m.t);
    for(const line of lines) assert.match(line,/[\u0980-\u09FF]/);
    const resources=c.ParagraphLanguage.resources(m);
    assert.ok(resources.length,m.c+" "+m.t);
    if(["9","11"].includes(m.c)) {
      const text=m.s.map(s=>s[1]).join(" ").toLowerCase();
      assert.ok(resources.length>=5,m.c+" "+m.t+": "+resources.length);
      assert.equal(new Set(resources.map(r=>r[0].toLowerCase())).size,resources.length,m.t);
      for(const r of resources) {
        assert.ok(text.includes(r[0].toLowerCase()),m.t+": "+r[0]);
        assert.match(r[3],/[\u0980-\u09FF]/,m.t+": "+r[0]);
      }
    }
    for(const r of resources) assert.ok(r[0].trim().split(/\s+/).length>1,r[0]);
  }
});
test("sentence notes use the selected sentence and reviewed alternatives",()=>{
  const c=setup(),m=vm.runInContext('MODELS.find(m=>m.c==="9"&&m.t==="Load Shedding")',c);
  const n=c.ParagraphLanguage.notes(m.c,m.t,1,m.s[1][1]);
  assert.match(n.meaning,/[\u0980-\u09FF]/);
  assert.match(n.simple,/power goes off/);
  assert.match(n.advanced,/Frequent power outages/);
  assert.ok(n.synonyms.length);
  assert.notEqual(n.simple,n.advanced);
});

test("SSC language notes use contextual expressions throughout",()=>{
  const c=setup(), models=vm.runInContext('MODELS.filter(m=>m.c==="9")',c);
  for(const m of models) for(const [i,s] of m.s.entries()) {
    const expressions=c.ParagraphLanguage.notes(m.c,m.t,i,s[1]).synonyms;
    assert.ok(expressions.length,m.t+" S"+(i+1));
    for(const [expression,equivalent,meaning] of expressions) {
      assert.ok(s[1].toLowerCase().includes(expression.toLowerCase()),m.t);
      assert.notEqual(expression.toLowerCase(),equivalent.toLowerCase(),m.t);
      assert.match(meaning,/[\u0980-\u09FF]/,m.t);
    }
  }
  const rainy=models.find(m=>m.t==="A Rainy Day");
  const entries=c.ParagraphLanguage.notes(rainy.c,rainy.t,1,rainy.s[1][1]).synonyms;
  assert.ok(entries.some(([word,synonym])=>word==="heavy monsoon showers" && /downpours/.test(synonym)));
  assert.ok(entries.some(([word,,meaning])=>word==="welcome sense of relief" && !meaning.includes("অভ্যর্থনা")));
});

test("word glosses remain complete and sentence alternatives are distinct",()=>{
  const language=setup().ParagraphLanguage;
  const n=language.notes("","",0,"Useful schools and vehicles help people.");
  const vehicles=n.synonyms.find(x=>x[0].toLowerCase()==="vehicles");
  assert.ok(vehicles);
  assert.equal(vehicles[1],"road transport");
  assert.match(vehicles[2],/[\u0980-\u09FF]/);
  const models=vm.runInContext("MODELS",setup());
  for(const model of models) for(const [i,s] of model.s.entries()) {
    const note=language.notes(model.c,model.t,i,s[1]);
    for(const [,synonym,bangla] of note.synonyms) {
      assert.match(synonym,/[a-z]{3}/i,model.t);
      if(bangla) assert.match(bangla,/[\u0980-\u09FF]/,model.t);
    }
    if(note.simple && note.advanced) assert.notEqual(note.simple,note.advanced,model.t);
  }
});

test("reviewed alternatives match their source sentences and remain distinct",()=>{
  const c=setup(), models=vm.runInContext("MODELS",c);
  const originals=new Set(models.flatMap(m=>m.s.map(s=>s[1])));
  for(const [original,[simple,advanced]] of Object.entries(c.STUDY_REVIEWED_VARIANTS)) {
    assert.ok(originals.has(original),original);
    assert.notEqual(simple,original);
    assert.notEqual(advanced,original);
    assert.notEqual(simple,advanced);
    const note=c.ParagraphLanguage.notes("","",0,original);
    assert.equal(note.simple,simple);
    assert.equal(note.advanced,advanced);
  }
});
test("sentence types distinguish common clause patterns",()=>{
  const l=setup().ParagraphLanguage;
  assert.equal(l.sentenceType("After school, we play cricket."),"Simple");
  assert.equal(l.sentenceType("Although it was raining, we played."),"Complex");
  assert.equal(l.sentenceType("The rain stopped, and we walked home."),"Compound");
  assert.match(l.variety(["The sun shines.","Although it was raining, we played."]),/Complex/);
  assert.match(l.cohesion(["However, we stayed.","For example, we read."]),/Contrast/);
});

test("model hover controls and compact map work independently",()=>{
  const language=setup().ParagraphLanguage;
  class Node {
    constructor(tag="div"){this.tag=tag;this.children=[];this.attrs={};this.textContent="";this.classList={add(){},remove(){},toggle(){}};this.style={setProperty(){},removeProperty(){}};}
    closest(s){return this.className===s.slice(1)?this:this.parentElement?.closest(s)||null;}
    getBoundingClientRect(){return {top:0,bottom:100,height:100};}
    addEventListener(){}
    click(){this.onclick?.();}
    setAttribute(k,v){this.attrs[k]=v;}
    append(...nodes){for(const n of nodes){n.parentElement=this;this.children.push(n);}}
    prepend(n){this.insert(n,0);}
    insert(n,i){
      if(n.parentElement===this) {
        const old=this.children.indexOf(n);
        if(old>=0 && old<i) i--;
      }
      if(n.parentElement) n.parentElement.children=n.parentElement.children.filter(x=>x!==n);
      n.parentElement=this;this.children.splice(i,0,n);
    }
    before(n){const p=this.parentElement;p.insert(n,p.children.indexOf(this));}
    after(n){const p=this.parentElement;p.insert(n,p.children.indexOf(this)+1);}
    replaceChildren(...nodes){this.children=[];this.append(...nodes);}
    get nextElementSibling(){const p=this.parentElement;return p?.children[p.children.indexOf(this)+1]||null;}
    querySelector(s){return s==="strong"?this.strong||(this.strong=new Node("strong")):null;}
    querySelectorAll(s){return this.children.filter(n=>n.className===s.slice(1));}
  }
  const ids=Object.fromEntries(["paragraphBox","mapList","paraGenre","paraArch","paraWords","sentCountBadge",
    "toolkitTitle","lexGrid","connText","varText"].map(id=>[id,new Node()]));
  const workspace=new Node();workspace.className="workspace";
  const left=new Node(),right=new Node();right.className="card";workspace.append(left,right);
  const outer=new Node();outer.append(workspace);
  left.append(ids.paragraphBox);right.append(ids.mapList);new Node().append(ids.connText);
  for(let i=0;i<2;i++){
    const span=new Node();span.className="sent-span";ids.paragraphBox.append(span);
    const row=new Node();row.className="map-row";ids.mapList.append(row);
  }
  const model={c:"9",t:"Load Shedding",s:[["Topic","Load shedding disrupts daily life across Bangladesh.","Introduce the topic."],
    ["Conclusion","A dependable supply rests on adequate generation and a resilient distribution network.","Conclude."]]};
  const ctx={ParagraphLanguage:language,document:{getElementById:id=>ids[id],createElement:t=>new Node(t),body:new Node(),addEventListener(){}},
    localStorage:{getItem:()=>null,setItem(){}},requestAnimationFrame(){},list:()=>[model],cur:0,locked:null,hover:null,highlight(){},renderAll(){}};
  const viewport={matches:false,addEventListener(type,fn){this.change=fn;}};
  ctx.window=ctx;ctx.matchMedia=()=>viewport;
  vm.runInNewContext(read("study-enhancements.js"),ctx);
  const controls=left.children[0], inspector=right.children[1];
  assert.equal(left.children[1],ids.paragraphBox);
  assert.equal(right.children[0],ids.mapList);
  assert.equal(inspector.hidden,true);
  assert.equal(controls.children.length,7);
  assert.equal(ids.paraWords.hidden,true);
  assert.equal(ids.mapList.children[0].children.length,1);
  ids.paragraphBox.children[0].onmouseenter();
  assert.equal(inspector.hidden,false);
  assert.equal(inspector.children[1].children[0].textContent,"S1 · Sentence function");
  assert.equal(inspector.children[2].children[0].textContent,"S1 · Language notes");
  const notes=inspector.children[2].children;
  assert.ok(notes.some(n=>n.children[0]?.textContent==="Cohesive devices"));
  assert.ok(notes.some(n=>n.children[0]?.textContent==="Sentence variety" && /sentence/.test(n.children[1].textContent)));
  const meaningToggle=controls.children[1];
  meaningToggle.onclick();
  assert.equal(controls.children[1].attrs["aria-pressed"],"false");
  ids.mapList.children[1].onmouseenter();
  assert.equal(inspector.children[1].children[0].textContent,"S2 · Sentence function");
  assert.equal(right.children[0],ids.mapList);
  viewport.matches=true;viewport.change();
  assert.equal(inspector.parentElement,right);
  const second=ids.mapList.querySelectorAll(".map-row")[1];
  second.onclick();
  assert.equal(inspector.parentElement,right);
  assert.equal(inspector.hidden,false);
  inspector.children[0].children[1].click();
  assert.equal(inspector.hidden,true);
  vm.runInNewContext(read("study-enhancements.js"),ctx);
  assert.equal(left.children.filter(n=>n.className==="study-hover-controls").length,1);
});
