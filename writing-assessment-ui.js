/* Interface and export settings for the local writing assessment. */
(() => {
  const api=globalThis.WritingAssessment, get=id=>document.getElementById(id);
  const gradeSelect=get("assessment-grade"), marks=get("assessment-marks"), topic=get("assessment-topic");
  const result=get("assessment-result"), input=get("custom-input"), title=get("draft-title");
  const wordLimit=get("assessment-word-limit"), wordRule=get("assessment-word-rule");
  const guides=get("assessment-guides");
  if(!api || !gradeSelect || !result) return;
  let assessed=false, chosen=false, timer;
  const options=()=>({
    grade:gradeSelect.value,
    marks:marks.value,
    wordLimit:wordLimit?.value,
    wordRule:wordRule?.value,
    guides:guides?.value,
    topic:topic.value.trim()||title.value.trim()
  });
  const current=text=>api.assess(text===undefined?input.value:text,options());
  const flagText=f=>f.note||(f.kind==="spelling"?"এই word-এর spelling check করো।":f.kind==="word-choice"?"এখানে আরও natural English word choice করো।":f.kind==="style"?"পরীক্ষার লেখায় formal English ব্যবহার করো।":"বাক্যটার grammar ঠিক করো।");
  function updateCount(){
    const badge=get("custom-word-count");
    if(!badge) return;
    const c=api.count(input.value);
    badge.textContent=`${c.words} words · ${c.sentences} sentences`;
  }
  function renderRubric(){
    const container=get("assessment-rubric-content");
    if(!container) return;
    const table=document.createElement("table"), head=document.createElement("thead"), tr=document.createElement("tr");
    for(const label of ["Criteria","Weight","যা দেখব"]){
      const th=document.createElement("th"); th.scope="col"; th.textContent=label; tr.append(th);
    }
    head.append(tr); table.append(head);
    const body=document.createElement("tbody");
    for(const row of api.rubric){
      const line=document.createElement("tr"), name=document.createElement("th"), weight=document.createElement("td"), desc=document.createElement("td");
      name.scope="row"; name.textContent=row.name; weight.textContent=`${row.weight*10}%`;
      desc.textContent=`Strong: ${row.high} Improving: ${row.middle} Needs work: ${row.low}`;
      line.append(name,weight,desc); body.append(line);
    }
    table.append(body); container.replaceChildren(table);
  }
  function render(){
    if(!assessed) return;
    if(!input.value.trim()){
      result.hidden=true;
      result.replaceChildren();
      return;
    }
    const r=current(), heading=document.createElement("h4"), note=document.createElement("p");
    heading.textContent=`Estimated score ${r.percent}% · প্রায় ${r.score}/${r.max} marks`;
    note.textContent=`${r.profile} · ${r.words} words · ${r.sentences} sentences। Class অনুযায়ী প্রত্যাশা ধরে নম্বর দেওয়া হয়েছে। এটা practice-এর জন্য আনুমানিক score; teacher-এর feedback-ও নাও। ${r.capped}`;
    const focus=document.createElement("p");
    focus.textContent=r.focus;
    const table=document.createElement("table");
    const caption=document.createElement("caption");
    caption.textContent="Score breakdown (%)";
    table.append(caption);
    const head=document.createElement("thead"), hr=document.createElement("tr");
    for(const label of ["Criteria","Score","Feedback"]){
      const th=document.createElement("th"); th.scope="col"; th.textContent=label; hr.append(th);
    }
    head.append(hr); table.append(head);
    const body=document.createElement("tbody");
    for(const row of r.rows){
      const tr=document.createElement("tr");
      for(const value of [row.name,`${Math.round(row.points*10)}% / ${row.weight*10}%`,row.detail]){
        const td=document.createElement("td"); td.textContent=value; tr.append(td);
      }
      body.append(tr);
    }
    table.append(body);
    const tips=document.createElement("ul");
    for(const tip of r.advice){const li=document.createElement("li");li.textContent=tip;tips.append(li);}
    const nodes=[heading,note,focus,table,tips];
    if(r.flags.length){
      const label=document.createElement("h4"), list=document.createElement("ul");
      label.textContent="Possible language issues";
      for(const flag of r.flags){
        const li=document.createElement("li");
        li.textContent=`Sentence ${flag.sentence}: “${flag.quote}” — ${flagText(flag)}`; list.append(li);
      }
      nodes.push(label,list);
    }
    result.replaceChildren(...nodes); result.hidden=false;
  }
  function setGrade(value){
    if(!api.profiles[value]) return;
    const p=api.profiles[value];
    gradeSelect.value=value; marks.value=p.marks;
    if(wordLimit) wordLimit.value=p.words;
    if(wordRule) wordRule.value=p.rule;
    render();
  }
  get("btnAssess").addEventListener("click",()=>{
    assessed=true;
    if(!input.value.trim()){
      result.textContent="আগে একটা paragraph paste করো।";
      result.hidden=false; input.focus(); return;
    }
    render();
  });
  gradeSelect.addEventListener("change",()=>{chosen=true;setGrade(gradeSelect.value);});
  marks.addEventListener("change",()=>{
    chosen=true;
    const v=Number(marks.value);
    marks.value=Number.isFinite(v)&&v>0?Math.min(100,Math.max(1,Math.round(v))):api.profiles[gradeSelect.value].marks;
    render();
  });
  for(const el of [wordLimit,wordRule]) if(el) el.addEventListener("change",()=>{
    if(el===wordLimit){
      const v=Number(wordLimit.value);
      wordLimit.value=Number.isFinite(v)&&v>0?Math.min(10000,Math.max(1,Math.round(v))):api.profiles[gradeSelect.value].words;
    }
    render();
  });
  for(const el of [input,title,topic,guides,marks,wordLimit].filter(Boolean)) el.addEventListener("input",()=>{
    if(el===input){ assessed=!!input.value.trim(); updateCount(); }
    clearTimeout(timer); timer=setTimeout(render,250);
  });
  get("btnClear").addEventListener("click",()=>{assessed=false;result.hidden=true;result.replaceChildren();updateCount();});
  get("navLive").addEventListener("click",()=>{
    if(!chosen && typeof grade!=="undefined") setGrade(grade);
  });
  globalThis.ParagraphReview={
    exportText:text=>api.reportText(current(text))
  };
  renderRubric(); updateCount();
})();
