const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const api=require("../writing-assessment.js");
const root=path.join(__dirname,"..");

test("class profiles, marks and zero-length drafts",()=>{
  assert.deepEqual(Object.keys(api.profiles),["6","7","8","9","11"]);
  assert.equal(api.assess("",{grade:"11"}).max,15);
  assert.equal(api.assess("",{grade:"9"}).max,10);
  const empty=api.assess("  ",{grade:"6"});
  assert.equal(empty.score,0);
  assert.ok(empty.rows.every(r=>r.points===0));
  assert.equal(api.assess("A sentence.",{grade:"9",marks:20}).max,20);
});

test("assessment provides bounded scores and specific language flags",()=>{
  const r=api.assess("They is at school. He have a a book. I is happy.",{grade:"9",topic:"School"});
  assert.ok(r.score>=0 && r.score<=10);
  assert.equal(r.rows.reduce((n,x)=>n+x.weight,0),10);
  assert.ok(r.flags.some(x=>x.quote==="They is"));
  assert.ok(r.flags.some(x=>x.quote==="He have"));
  assert.ok(r.flags.some(x=>x.quote==="a a"));
  assert.ok(api.reportText(r).includes("Estimated score:"));
});

test("topic guidance and class targets are explicit",()=>{
  const r=api.assess("Trees give us shade.",{grade:"11"});
  assert.match(r.rows[0].detail,/Add the assignment prompt/);
  assert.match(r.focus,/precise vocabulary/);
  assert.ok(r.advice.some(x=>x.includes("prompt")));
  const same=api.assess("Trees give us shade.",{grade:"11",topic:"Trees"});
  assert.ok(same.rows[0].points>r.rows[0].points);
  assert.equal(api.assess("Trees give us shade.",{grade:"11",marks:999}).max,100);
});

test("repetitive, vague writing cannot earn near-full marks even when it is long",()=>{
  const weak="Reading is very important for students and it is very good for our life. First, reading gives us knowledge and it is good for students in many ways. Secondly, reading helps us learn many things and it is very useful for everyone. For example, reading books is very good for students and helps them in many ways. Moreover, reading is very important because it gives us knowledge and helps us learn. Finally, everyone should read books because reading is good for our life. In conclusion, reading is very important and we should read books every day.";
  const r=api.assess(weak,{grade:"9",topic:"Reading",marks:9.9});
  assert.ok(r.words>=90);
  assert.ok(r.percent<=65);
  assert.ok(r.score<=6.5);
  assert.ok(r.advice.some(x=>x.includes("vague")));
  assert.match(api.reportText(r),/Rubric total:/);
});

test("recurring errors and repeated sentences limit the score",()=>{
  const text="Trees is very important. Trees is good for us. Trees give us oxygen. Trees give us oxygen. Also trees are very important for us. Trees is very useful for people. Trees is good for people. In conclusion trees is very good.";
  const r=api.assess(text,{topic:"Trees",grade:"9"});
  assert.ok(r.flags.length>=4);
  assert.ok(r.percent<=55);
  assert.ok(r.systemic);
  assert.ok(r.rows.find(x=>x.name==="Language use").points<=0.9);
});

test("specific, connected writing scores above repetitive writing",()=>{
  const strong="Trees reduce the heat in crowded streets by shading pavements and releasing moisture into the air. This cooling effect matters most in neighbourhoods where few homes have air conditioning. For example, a shaded route to school can make the journey safer during a heatwave. Planting alone will achieve little, however, if young trees are left without water. Councils should therefore budget for maintenance alongside new planting so that the canopy survives long enough to benefit residents.";
  const weak="Trees is very important. Trees is good for us. Trees give us oxygen. Trees give us oxygen. Also trees are very important for us. Trees is very useful for people. Trees is good for people. In conclusion trees is very good.";
  const a=api.assess(strong,{topic:"Trees",grade:"9"});
  const b=api.assess(weak,{topic:"Trees",grade:"9"});
  assert.ok(a.percent>=75);
  assert.ok(a.percent>b.percent+15);
  assert.equal(a.flags.length,0);
});

test("missing prompts and unrelated writing cannot receive top marks",()=>{
  const text="A telescope collects light from distant stars and focuses it into an image. Astronomers compare the light at different wavelengths to identify the gases in a star. When a planet passes in front of its star, the measured brightness falls slightly. Repeated observations can reveal how long the planet takes to complete an orbit. These measurements are especially useful when the planet is too faint to photograph directly.";
  assert.ok(api.assess(text,{grade:"9"}).percent<=75);
  assert.ok(api.assess(text,{grade:"9",topic:"Benefits of school libraries"}).percent<=65);
});

test("rubric uses the supplied split and tolerates slight length differences",()=>{
  assert.deepEqual(api.rubric.map(r=>r.weight),[4,3,2,1]);
  assert.ok(api.rubric.every(r=>r.high && r.middle && r.low));
  const text="Trees provide shade. Trees protect soil. Trees shelter birds.";
  const content=wordLimit=>api.assess(text,{topic:"Trees",wordRule:"approx",wordLimit}).rows[0].points;
  assert.equal(content(9),content(10));
  assert.ok(content(100)<content(10));
});

test("spelling and grammar issues are reported separately",()=>{
  const r=api.assess("They is studing becouse education is importent. He is go to school.",{topic:"Education"});
  assert.ok(r.flags.some(f=>f.kind==="spelling" && f.quote==="becouse"));
  assert.ok(r.flags.some(f=>f.kind==="grammar" && f.quote==="They is"));
  assert.ok(r.flags.some(f=>f.kind==="grammar" && f.quote==="He is go"));
  assert.ok(r.rows.find(x=>x.name==="Language use").points<2);
});

test("minor slips are light, recurring grammar errors cap language use",()=>{
  const base="Trees reduce the heat in crowded streets by shading pavements and releasing moisture into the air. This cooling effect matters most in neighbourhoods where few homes have air conditioning. For example, a shaded route to school can make the journey safer during a heatwave. Planting alone will achieve little, however, if young trees are left without water. Councils should therefore budget for maintenance alongside new planting so that the canopy survives long enough to benefit residents.";
  const clean=api.assess(base,{topic:"Trees"});
  const slip=api.assess(base.replace("pavements","pavemnets"),{topic:"Trees"});
  assert.ok(clean.rubricScore-slip.rubricScore<=0.2);
  const recurring=api.assess(base+" They is important. They is useful.",{topic:"Trees"});
  assert.ok(recurring.systemic);
  assert.ok(recurring.rows.find(r=>r.name==="Language use").points<=0.9);
});

test("paragraph breaks reduce organization and mechanics; guides affect content",()=>{
  const text="Trees shade crowded streets. Their leaves release moisture into the air. This cooling effect helps residents during heatwaves. Councils should maintain the trees so they survive.";
  const a=api.assess(text,{topic:"Trees"});
  const b=api.assess(text.replace(" Their","\n\nTheir"),{topic:"Trees"});
  assert.ok(b.rows[1].points<a.rows[1].points);
  assert.ok(b.rows[3].points<a.rows[3].points);
  const c=api.assess(text,{topic:"Trees",guides:"How do trees cool streets?\nWhat causes soil erosion?"});
  assert.ok(c.rows[0].points<a.rows[0].points);
  assert.match(c.rows[0].detail,/Guiding questions/);
});

test("counts include unfinished sentences and handle common abbreviations",()=>{
  assert.deepEqual(api.count(""),{words:0,sentences:0});
  assert.deepEqual(api.count("Dr. Rahman reads. She writes"),{words:5,sentences:2});
  assert.deepEqual(api.count("A well-known book! Really?"),{words:4,sentences:2});
});

test("assessment interface updates and exports current settings",()=>{
  class Element {
    constructor(){this.value="";this.listeners={};this.children=[];}
    addEventListener(k,fn){this.listeners[k]=fn;}
    append(...nodes){this.children.push(...nodes);}
    replaceChildren(...nodes){this.children=nodes;}
    focus(){}
  }
  const ids=new Map(), get=id=>{
    if(!ids.has(id))ids.set(id,new Element());
    return ids.get(id);
  };
  get("assessment-grade").value="9";
  get("assessment-marks").value="10";
  get("custom-input").value="Trees give us shade.";
  get("draft-title").value="Trees";
  const context={WritingAssessment:api,document:{getElementById:get,createElement:()=>new Element()},setTimeout,clearTimeout};
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root,"writing-assessment-ui.js"),"utf8"),context);
  get("custom-input").value="Trees grow. Birds sing";
  get("custom-input").listeners.input();
  assert.equal(get("custom-word-count").textContent,"4 Words · 2 Sentences");
  assert.ok(get("assessment-rubric-content").children.length);
  get("btnAssess").listeners.click();
  assert.equal(get("assessment-result").hidden,false);
  assert.match(context.ParagraphReview.exportText(get("custom-input").value),/SSC/);
  get("assessment-grade").value="11";
  get("assessment-grade").listeners.change();
  assert.equal(get("assessment-marks").value,15);
  assert.equal(get("assessment-word-limit").value,200);
  assert.equal(get("assessment-word-rule").value,"max");
  assert.match(context.ParagraphReview.exportText(get("custom-input").value),/HSC/);
  get("btnClear").listeners.click();
  assert.equal(get("assessment-result").hidden,true);
});

test("both export formats include the assessment",()=>{
  const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
  assert.match(html,/ParagraphReview\.exportText\(full\)/);
  assert.match(html,/writing-assessment-ui\.js/);
  assert.match(html,/How your writing is assessed/);
  assert.match(html,/office-dinajpureducationboard/);
  assert.match(html,/white-space:pre-wrap;font:inherit/);
});

test("error-heavy, cliched writing is capped",()=>{
  const text='Traffic jam is a very big problem in our country nowadays. Every day many people suffer a lot because of traffic jam on the busy road. When we go out from home, we see many cars, buses, rickshaws and trucks are standing in the street for long time. There are many reasons for this bad problem in cities. First, the roads are very narrow and not enough for huge number of vehicles. Also, many drivers do not follow traffic rules and they drive very carelessly on the road. Sometimes people park their car anywhere on the road which make the road more small. Because of traffic jam, students cannot reach school in time and office workers get late for their work. Even sick patients in ambulance cannot go to hospital quickly and sometimes they die on the way. It also waste our valuable time and make people feel very angry and tired. Besides, too much vehicles create air pollution and sound pollution which is very harmful for our health. Government should take proper steps to solve this big problem as soon as possible. If traffic jam is not control, our daily life will become more difficult in future.';
  assert.ok(api.assess(text,{grade:"9",topic:"Traffic Jam"}).percent<=55);
  assert.ok(api.assess(text,{grade:"11",topic:"Traffic Jam"}).percent<=50);
});
