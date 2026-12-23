const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const base = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(base, "index.html"), "utf8");
const mainStart=html.indexOf("<script>")+8;
const main = html.slice(mainStart, html.indexOf("</script>",mainStart));
const studio = fs.readFileSync(path.join(base, "guided.js"), "utf8");
const lessons = fs.readFileSync(path.join(base, "lessons.js"), "utf8");

// Minimal DOM doubles exercise the app's event handlers without a browser.
class Element {
  constructor() {
    this.children=[]; this.value=""; this.dataset={}; this.listeners={};
    this.classList={add(){},remove(){},toggle(){}};
  }
  set innerHTML(s) { this.html=s; this.children=[]; }
  get innerHTML() { return this.html || ""; }
  appendChild(x) { this.children.push(x); return x; }
  append(...x) { this.children.push(...x); }
  replaceChildren(...x) { this.children=x; }
  querySelector() { return new Element(); }
  querySelectorAll() { return []; }
  setAttribute(k,v) { this[k]=v; }
  hasAttribute(k) { return k==="data-final" && this.dataset.final!==undefined; }
  addEventListener(type,fn) { this.listeners[type]=fn; }
  focus() {}
  fire(type,target) { this.listeners[type]({target}); }
}
function boot(storage=new Map()) {
  const elements=new Map();
  const get=id=>{
    if (!elements.has(id)) elements.set(id,new Element());
    return elements.get(id);
  };
  const context={
    document:{getElementById:get,createElement:()=>new Element(),querySelectorAll:()=>[],body:new Element()},
    localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
    console, setTimeout, Blob, URL
  };
  vm.createContext(context);
  vm.runInContext(main,context);
  vm.runInContext(lessons,context);
  vm.runInContext(studio,context);
  const root=get("guideView");
  const click=(action,data={})=>root.fire("click",{closest:()=>({dataset:{action,...data},disabled:false})});
  const state=()=>JSON.parse(storage.get("paragraph-explorer-studio-v1"));
  return {root,click,state,storage,get,context};
}

test("progress counts and filters topics by class",()=>{
  const app=boot();
  const counts=vm.runInContext(`Object.fromEntries(GRADES.map(g=>[g.k,new Set(MODELS.filter(m=>m.c===g.k).map(m=>m.t)).size]))`,app.context);
  app.click("mode-progress");
  assert.match(app.root.innerHTML,new RegExp("0 of "+counts["9"]+" model topics completed in Class 9–10"));
  app.root.fire("change",{id:"progressGrade",value:"11"});
  assert.match(app.root.innerHTML,new RegExp("0 of "+counts["11"]+" model topics completed in Class 11–12"));
  app.root.fire("change",{id:"progressGrade",value:"all"});
  const total=Object.values(counts).reduce((a,b)=>a+b,0);
  assert.match(app.root.innerHTML,new RegExp("0 of "+total+" model topics completed across all classes"));
});

test("completed topics contribute only to their own class progress",()=>{
  const app=boot(), state=app.state();
  const models=vm.runInContext('["9","11"].map(c=>MODELS.find(m=>m.c===c)).map(m=>({key:m.c+"|"+m.t,revision:m.revision||null,count:m.s.length}))',app.context);
  for(const m of models) state.topics[m.key]={
    revision:m.revision,index:0,lines:Array(m.count).fill(""),checked:Array(m.count).fill(false),
    finalChecks:Array(4).fill(false),completedAt:123456789,quizCorrect:0,quizTotal:0,reviews:0
  };
  app.storage.set("paragraph-explorer-studio-v1",JSON.stringify(state));
  const reloaded=boot(app.storage);
  reloaded.click("mode-progress");
  assert.match(reloaded.root.innerHTML,/1 of \d+ model topics completed in Class 9–10/);
  reloaded.root.fire("change",{id:"progressGrade",value:"11"});
  assert.match(reloaded.root.innerHTML,/1 of \d+ model topics completed in Class 11–12/);
  reloaded.root.fire("change",{id:"progressGrade",value:"all"});
  assert.match(reloaded.root.innerHTML,/2 of \d+ model topics completed across all classes/);
});

test("Early Rising covers a range of daily routines",()=>{
  const {context}=boot();
  const model=vm.runInContext('MODELS.find(m=>m.c==="9" && m.t==="Early Rising")',context);
  const text=model.s.map(s=>s[1]).join(" ");
  assert.match(text,/worker/);
  assert.match(text,/older adults/);
  assert.match(text,/students/i);
  assert.match(text,/healthy sleep schedule/);
  assert.ok(text.split(/\s+/).length>=200 && text.split(/\s+/).length<=220);
});

test("guided lesson checks every line and persists the final draft",()=>{
  const app=boot();
  assert.match(app.root.innerHTML,/Line 1 of/);
  app.click("next");
  assert.match(app.root.innerHTML,/Line 1 of/);
  const n=vm.runInContext("MODELS.find(m=>m.c==='9' && m.t==='Road Accidents in Bangladesh').s.length",app.context);
  for (let i=0;i<n;i++) {
    app.root.fire("input",{id:"studioLine",value:"My sentence number "+(i+1)+"."});
    app.root.fire("change",{id:"lineChecked",checked:true});
    app.click("next");
  }
  assert.match(app.root.innerHTML,/Read your whole paragraph/);
  for (let i=0;i<4;i++) app.root.fire("change",{dataset:{final:String(i)},checked:true,hasAttribute:k=>k==="data-final"});
  app.click("complete");
  const s=app.state(), r=s.topics[s.selected];
  assert.ok(r.completedAt && r.due);
  assert.equal(r.lines.length,n);
  assert.match(app.root.innerHTML,/Study dashboard/);
  const reloaded=boot(app.storage);
  assert.match(reloaded.root.innerHTML,/Read your whole paragraph/);
  assert.equal(reloaded.state().topics[s.selected].lines[0],"My sentence number 1.");
});

test("all models have five words from the text and SSC/HSC have complete PEIL paths",()=>{
  const app=boot();
  const result=vm.runInContext(`MODELS.map(m=>({
    title:m.t, grade:m.c, genre:m.g, revision:m.revision, words:m.v.map(v=>v[0]), text:m.s.map(s=>s[1]).join(" "),
    stages:m.flow.map(f=>f.stage), connections:m.flow.map(f=>f.connection)
  }))`,app.context);
  for (const m of result) {
    assert.equal(m.words.length,5,m.title);
    for (const w of m.words) assert.ok(m.text.toLowerCase().includes(w.toLowerCase()),m.title+": "+w);
    if (["9","11"].includes(m.grade)) {
      if (m.revision==="ssc-tea-stall-v1") {
        assert.equal(m.grade,"9");
        assert.deepEqual(Array.from(m.stages),[
          "Topic","A · P — Point","A · E — Explanation","A · I — Illustration",
          "A · I — Illustration","A · L — Link","B · P — Point","B · E — Explanation",
          "B · I — Illustration","B · L — Link","Terminator"
        ],m.title);
        assert.match(m.text,/frothy malai cha/);
      } else if (m.revision==="hsc-focused-writing-v9") {
        assert.deepEqual(Array.from(m.stages),[
          "Topic","A · P — Point","A · E — Explanation","A · I — Illustration","A · L — Link",
          "B · P — Point","B · E — Explanation","B · E — Explanation","B · I — Illustration",
          "B · L — Link","Terminator"
        ],m.title);
        const words=m.text.trim().split(/\s+/).length;
        assert.ok(words>=185 && words<=215,m.title+": "+words);
      } else if (m.genre==="Problem & Solution") {
        assert.deepEqual(Array.from(m.stages),[
          "Topic","Problem in practice","Cause 1 · P","Cause 1 · E","Cause 1 · I",
          "Cause 2 · P","Cause 2 · E","Cause 2 · I","Solution 1 · P","Solution 1 · E",
          "Solution 1 · I","Solution 2 · P","Solution 2 · E","Solution 2 · I","Conclusion"
        ],m.title);
      } else {
        if (m.title==="Artificial Intelligence" || (m.grade==="9" && ["A Rainy Day","A School Magazine","Early Rising"].includes(m.title))) assert.equal(m.stages.length,10,m.title);
        else assert.ok(m.stages.length>=12 && m.stages.length<=14,m.title);
        assert.equal(m.stages.at(-1),"Terminator");
        for (const group of ["A","B"]) {
          const stages=m.stages.filter(s=>s.startsWith(group+" · "));
          for (const role of ["P","E","I","L"])
            assert.ok(stages.some(s=>s.startsWith(group+" · "+role+" — ")),m.title+": "+group+role);
        }
      }
      if (m.grade==="9") {
        const words=m.text.trim().split(/\s+/).length;
        if (m.title==="A School Magazine") assert.equal(words,194,m.title);
        else if (m.title==="A Tea Stall") assert.equal(words,249,m.title);
        else assert.ok(words>=200 && words<=220,m.title+": "+words);
      }
      assert.equal(m.stages[0],"Topic");
      assert.equal(new Set(m.connections).size,m.stages.length,m.title);
    }
  }
});

test("the July model stays within the 200-word target and SSC AI retains the supplied passage",()=>{
  const app=boot();
  const models=vm.runInContext(`MODELS.filter(m=>["9|July Revolution 2024","9|Artificial Intelligence","11|Artificial Intelligence"].includes(m.c+"|"+m.t))
    .map(m=>({title:m.t,grade:m.c,text:m.s.map(s=>s[1]).join(" "),count:m.s.length}))`,app.context);
  assert.equal(models.length,3);
  const july=models.find(m=>m.title==="July Revolution 2024");
  assert.equal(july.text.split(/\s+/).length,200);
  assert.match(july.text,/8 August/);
  const ai=models.filter(m=>m.title==="Artificial Intelligence");
  const ssc=ai.find(m=>m.grade==="9"), hsc=ai.find(m=>m.grade==="11");
  assert.equal(ssc.count,10);
  assert.ok(ssc.text.startsWith("Artificial intelligence is quietly reshaping how we learn, work, and solve everyday problems"));
  assert.ok(ssc.text.endsWith("responsible guidance rather than blind dependence."));
  assert.equal(hsc.count,11);
  assert.match(hsc.text,/human judgement/);
});

test("older drafts are archived when a revised lesson changes its path",()=>{
  const old={version:1,selected:"9|Road Accidents in Bangladesh",topics:{
    "9|Road Accidents in Bangladesh":{lines:["Earlier work.","Second line."],checked:[true,true],index:2,quizAttempts:1,quizCorrect:3,quizTotal:5}
  },activity:[]};
  const storage=new Map([["paragraph-explorer-studio-v1",JSON.stringify(old)]]);
  const app=boot(storage), s=app.state();
  assert.equal(s.archives[s.selected][0].lines[0],"Earlier work.");
  assert.equal(s.topics[s.selected].lines.length,15);
  assert.equal(s.topics[s.selected].quizCorrect,3);
});

test("descriptive SSC lessons retain earlier drafts and use non-story paths",()=>{
  const key="9|A Rainy Day";
  const old={version:1,selected:key,topics:{
    [key]:{revision:"peil-v2",lines:["An earlier opening."],checked:[true],index:1}
  },activity:[]};
  const app=boot(new Map([["paragraph-explorer-studio-v1",JSON.stringify(old)]]));
  const model=vm.runInContext('MODELS.find(m=>m.c==="9" && m.t==="A Rainy Day")',app.context);
  assert.equal(model.g,"Descriptive");
  assert.match(model.a,/P–E–I–L/);
  assert.match(model.s[0][1],/A rainy day transforms/);
  assert.match(model.s.at(-1)[1],/testing the resilience of others/);
  assert.equal(app.state().archives[key][0].lines[0],"An earlier opening.");
  assert.equal(app.state().topics[key].lines.length,model.s.length);
});

test("both supplied SSC passages use descriptive categories and PEIL paths",()=>{
  const app=boot();
  const models=vm.runInContext(`MODELS.filter(m=>m.c==="9" && ["A Rainy Day","A School Magazine"].includes(m.t))`,app.context);
  assert.equal(models.length,2);
  for (const model of models) {
    assert.equal(model.g,"Descriptive");
    assert.match(model.a,/P–E–I–L/);
    assert.equal(model.s.length,10);
  }
});

test("quiz feedback and review scheduling survive reload",()=>{
  const app=boot();
  app.click("mode-quiz"); app.click("start-quiz");
  for (let i=0;i<5;i++) {
    let q=app.state().quiz;
    app.click("answer",{index:String(q.questions[q.index].answer)});
    assert.match(app.root.innerHTML,/Correct/);
    app.click("quiz-next");
  }
  let s=app.state(), r=s.topics[s.selected];
  assert.equal(r.quizCorrect,5); assert.equal(r.quizTotal,5);
  app.click("mode-review"); app.click("start-review");
  for (let i=0;i<5;i++) {app.click("flip-review"); app.click("review-next");}
  assert.match(app.root.innerHTML,/How well did you recall/);
  assert.match(app.root.innerHTML,/data-rating="good"/);
  const before=Date.now();
  app.click("rate",{rating:"good"});
  s=app.state(); r=s.topics[s.selected];
  assert.equal(r.reviews,1); assert.ok(r.due>before+2*86400000);
  assert.match(app.root.innerHTML,/Review saved/);
});

test("topic switching keeps drafts separate and escapes student text",()=>{
  const app=boot();
  app.root.fire("input",{id:"studioLine",value:"<b>My draft</b>"});
  app.click("reveal");
  assert.match(app.root.innerHTML,/&lt;b&gt;My draft&lt;\/b&gt;/);
  app.root.fire("change",{id:"studioGrade",value:"11"});
  const s=app.state();
  assert.ok(s.selected.startsWith("11|"));
  assert.equal(s.topics["9|Road Accidents in Bangladesh"].lines[0],"<b>My draft</b>");
  app.root.fire("change",{id:"studioTopic",value:"9|Road Accidents in Bangladesh"});
  assert.match(app.root.innerHTML,/&lt;b&gt;My draft&lt;\/b&gt;/);
});
