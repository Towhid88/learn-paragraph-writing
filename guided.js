/* Writing Studio uses the paragraph models already loaded by index.html. */
(() => {
  "use strict";
  const root = document.getElementById("guideView");
  const STORAGE = "paragraph-explorer-studio-v1";
  const revisionChecks = [
    ["Topic and points", "The opening introduces the topic and both points support it."],
    ["Development", "Each point has an explanation, an example and a link."],
    ["Connections", "The second idea follows naturally and the ending returns to the topic."],
    ["Final proofread", "I checked word choices, grammar, spelling and punctuation."]
  ];
  const storyChecks = [
    ["Setting and focus", "The opening establishes the situation and the reader knows whose experience is being described."],
    ["Development", "Events, explanations and concrete details develop the story."],
    ["Connections", "Events follow a clear sequence and the ending shows the outcome or its meaning."],
    revisionChecks[3]
  ];
  const problemChecks = [
    ["Problem in practice", "The opening identifies the problem and shows how it affects people."],
    ["Causes", "Two distinct causes each have an explanation and a concrete illustration."],
    ["Solutions", "Two responses are explained and illustrated, and the conclusion brings them back to the problem."],
    revisionChecks[3]
  ];
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[c]);
  const keyFor = m => m.c + "|" + m.t;
  const modelMap = new Map(MODELS.map(m => [keyFor(m), m]));
  const fresh = () => ({version:1, selected:"9|Road Accidents in Bangladesh", topics:{}, archives:{}, activity:[], quiz:null, review:null});
  let state = fresh(), storageOK = true;
  try {
    const raw = localStorage.getItem(STORAGE);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && data.version === 1 && data.topics && Array.isArray(data.activity)) state = {...fresh(), ...data};
    }
  } catch { storageOK = false; }
  if (!modelMap.has(state.selected)) state.selected = keyFor(MODELS[0]);
  let progressGrade=modelMap.get(state.selected).c;
  let mode = "write", revealed = false, notice = "";
  function newRecord(m) {
    return {revision:m.revision||null,index:0, lines:Array(m.s.length).fill(""), freeDraft:"", checked:Array(m.s.length).fill(false),
      finalChecks:Array(4).fill(false), completedAt:null, quizAttempts:0, quizCorrect:0,
      quizTotal:0, reviews:0, interval:0, due:null, updated:0};
  }
  function save() {
    try { localStorage.setItem(STORAGE, JSON.stringify(state)); storageOK = true; }
    catch { storageOK = false; }
    window.dispatchEvent(new CustomEvent("paragraph-studio-state", { detail: state }));
  }
  window.ParagraphStudioProgress = {
    get: () => state,
    restore: progress => {
      if (!progress || progress.version !== 1 || !progress.topics || !Array.isArray(progress.activity)) return false;
      state = {...fresh(), ...progress};
      if (!modelMap.has(state.selected)) state.selected = keyFor(MODELS[0]);
      progressGrade = modelMap.get(state.selected).c;
      try { localStorage.setItem(STORAGE, JSON.stringify(state)); storageOK = true; }
      catch { storageOK = false; }
      render();
      return true;
    }
  };
  function model() { return modelMap.get(state.selected) || MODELS[0]; }
  function record(key = state.selected) {
    const m = modelMap.get(key);
    if (!state.topics[key]) state.topics[key] = newRecord(m);
    return state.topics[key];
  }
  function migrateDrafts() {
    state.archives ||= {};
    let migrated=false;
    for(const [key,old] of Object.entries(state.topics)) {
      const m=modelMap.get(key);
      if(!m?.revision || old.revision===m.revision) continue;
      if(old.lines?.some(s=>s.trim())) {
        (state.archives[key] ||= []).push({lines:old.lines,at:old.updated||old.completedAt||Date.now()});
        migrated=true;
      }
      const next=newRecord(m);
      for(const field of ["quizAttempts","quizCorrect","quizTotal","reviews","interval","due","updated"])
        if(old[field]!=null) next[field]=old[field];
      state.topics[key]=next;
      if(state.quiz?.key===key) state.quiz=null;
      if(state.review?.key===key) state.review=null;
    }
    if(migrated) notice="Earlier drafts are available under Progress → Earlier drafts. Revised lessons start with a new path.";
  }
  function activity(type, detail, key = state.selected) {
    state.activity.unshift({type, detail, key, at:Date.now()});
    state.activity = state.activity.slice(0,100);
    record(key).updated = Date.now();
  }
  function selectTopic(key) {
    if (!modelMap.has(key)) return;
    progressGrade=modelMap.get(key).c;
    state.selected = key; revealed = false; notice = ""; save();
  }
  const draftCount = s => globalThis.WritingAssessment?.count(s) || {
    words:(s.trim().match(/\S+/g)||[]).length,
    sentences:(s.trim().match(/[^.!?]+(?:[.!?]+|$)/g)||[]).filter(x=>x.trim()).length
  };
  const wordCount = s => draftCount(s).words;
  const countLabel = s => {
    const c=draftCount(s);
    return `${c.words} words · ${c.sentences} sentences`;
  };
  const ready = r => {
    let i = 0;
    while (i < r.lines.length && r.checked[i] && r.lines[i].trim()) i++;
    return i;
  };
  const dateText = n => n ? new Date(n).toLocaleDateString(undefined, {day:"numeric",month:"short",year:"numeric"}) : "Not scheduled";
  const dueText = n => n ? new Date(n).toLocaleString(undefined, {day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit"}) : "Not scheduled";
  const dueNow = r => !!r.due && r.due <= Date.now();
  const gradeName = c => GRADES.find(g => g.k === c)?.name || c;
  const button = (text, action, extra = "", primary = false) =>
    `<button type="button" class="studio-btn${primary ? " primary" : ""}" data-action="${action}" ${extra}>${escape(text)}</button>`;
  function selectors() {
    const m = model();
    return `<div class="studio-selectors">
      <label>Class<select id="studioGrade">${GRADES.map(g=>`<option value="${g.k}" ${g.k===m.c?"selected":""}>${escape(g.name)}</option>`).join("")}</select></label>
      <label>Paragraph topic<select id="studioTopic">${MODELS.filter(x=>x.c===m.c).map(x=>`<option value="${escape(keyFor(x))}" ${keyFor(x)===state.selected?"selected":""}>${escape(x.t)}</option>`).join("")}</select></label>
    </div>`;
  }
  function renderWrite() {
    const m = model(), r = record(), total = m.s.length;
    const unlocked = ready(r);
    r.index = Math.max(0, Math.min(r.index, unlocked, total));
    const i = r.index, percent = Math.round(unlocked / total * 100);
    const side = `<aside class="studio-panel studio-sidebar">
      <div class="eyebrow">Lesson path</div><h3>${unlocked} of ${total} lines checked</h3>
      <div class="studio-progress" role="progressbar" aria-label="Lines checked" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><span style="width:${percent}%"></span></div>
      <details class="studio-path-details" ${typeof window!=="undefined" && window.matchMedia?.("(max-width: 720px)").matches?"":"open"}>
      <summary>View lesson steps</summary>
      <div class="studio-steps">${m.s.map((s,j)=>`<button type="button" class="studio-step" data-action="jump" data-index="${j}" aria-current="${i===j?"step":"false"}" ${j>unlocked?"disabled":""}>
        <span class="step-number">${r.checked[j]?"✓":j+1}</span><span class="step-copy">
          <strong>${escape(m.flow[j].stage)}</strong><span>${escape(m.flow[j].cue)}</span>
          <small class="studio-step-connection">${escape(m.flow[j].connection)}</small>
        </span></button>`).join("")}
        <button type="button" class="studio-step" data-action="jump" data-index="${total}" aria-current="${i===total?"step":"false"}" ${unlocked<total?"disabled":""}><span class="step-number">✓</span>Final revision</button>
      </div></details></aside>`;
    let main;
    if (i === total) {
      const full = r.lines.map(s=>s.trim()).join(" ");
      main = `<section class="studio-panel"><div class="eyebrow">Final revision</div><h3>Read your whole paragraph</h3>
        <p class="studio-muted">Read it aloud, then check the flow and clarity of your paragraph.</p>
        <div class="studio-draft">${escape(full)}</div><p class="studio-muted">${countLabel(full)}</p>
        <details><summary>Vocabulary from the model paragraph</summary>
          <div class="lex-grid">${m.v.map(([w,d])=>`<div class="lex-card"><strong>${escape(w)}</strong> — ${escape(d)}</div>`).join("")}</div>
        </details>
        ${(m.a.startsWith("Topic → Problem")?problemChecks:m.a.startsWith("Story arc")?storyChecks:revisionChecks).map(([name,desc],j)=>`<label class="studio-check"><input type="checkbox" data-final="${j}" ${r.finalChecks[j]?"checked":""}><span><strong>${escape(name)}</strong><br><small>${escape(desc)}</small></span></label>`).join("")}
        <div class="studio-actions">${button("Back to last line","previous")}${button("Download draft","download")}${button("Assess this paragraph","assess-final")}
        ${button(r.completedAt?"Save revision":"Complete lesson","complete",r.finalChecks.every(Boolean)?"":"disabled",true)}</div>
        <p class="studio-muted">This is a self-assessment. The app does not award an IELTS band score.</p></section>`;
    } else {
      const line = m.s[i], flow=m.flow[i], previous = i ? r.lines.slice(0,i).join(" ") : "";
      main = `<section class="studio-panel"><div class="eyebrow">Line ${i+1} of ${total}</div>
        <h3>${escape(flow.stage)} · ${escape(flow.cue)}</h3>
        <div class="studio-hint"><strong>What to write now</strong><p>${escape(flow.task)}</p></div>
        <p class="studio-flow"><strong>Connection from the previous line</strong><br>${escape(flow.connection)}</p>
        ${i?`<div class="studio-draft"><small>Your previous line</small><br>${escape(r.lines[i-1])}</div>`:""}
        ${previous?`<details><summary>Read your previous lines</summary><div class="studio-draft">${escape(previous)}</div></details>`:""}
        ${flow.next?`<p class="studio-muted"><strong>Next →</strong> ${escape(flow.next)}</p>`:""}
        <label class="studio-label" for="studioLine">Write this line in your own words</label>
        <textarea class="studio-write" id="studioLine" placeholder="Write one sentence here…">${escape(r.lines[i])}</textarea>
        <div class="studio-muted" id="lineCount">${countLabel(r.lines[i])}</div>
        <div class="studio-actions">${button(revealed?"Hide model line":"Reveal model line","reveal")}</div>
        ${revealed?`<div class="studio-example"><strong>Model line</strong><p>${escape(line[1])}</p><small>${escape(line[2])}</small></div>`:""}
        <label class="studio-check"><input id="lineChecked" type="checkbox" ${r.checked[i]?"checked":""} ${r.lines[i].trim()?"":"disabled"}><span>I checked that my line fulfils its role and reads clearly.</span></label>
        <div class="studio-actions">${button("Previous","previous",i===0?"disabled":"")}
        ${button(i===total-1?"Review paragraph":"Next line","next",r.checked[i]&&r.lines[i].trim()?"":"disabled",true)}</div></section>`;
    }
    return `<div class="studio-layout">${side}${main}</div>`;
  }
  function renderFreeWrite(){
    const m=model(),r=record();
    return `<section class="studio-panel"><div class="eyebrow">Write independently</div><h3>Draft the paragraph in your own way</h3>
      <p class="studio-muted">Use the topic and structure as support when you need it. Your draft saves automatically.</p>
      <label class="studio-label" for="studioFreeDraft">Your paragraph</label>
      <textarea class="studio-write" id="studioFreeDraft" placeholder="Write your paragraph here…">${escape(r.freeDraft||"")}</textarea>
      <div class="studio-muted" id="freeDraftCount">${countLabel(r.freeDraft||"")}</div>
      <details><summary>Compare with the model paragraph</summary><div class="studio-draft">${escape(m.s.map(s=>s[1]).join(" "))}</div></details>
      <div class="studio-actions">${button("Return to step-by-step","mode-write")}${button("Assess this paragraph","assess-final","",true)}</div>
    </section>`;
  }
  function shuffle(a) {
    a = a.slice();
    for (let i=a.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function sampleIndices(n, count) {
    const k=Math.min(n,count);
    return Array.from({length:k},(_,i)=>Math.round(i*(n-1)/Math.max(1,k-1)));
  }
  function makeQuiz() {
    const m=model(), lines=m.s, indices=sampleIndices(lines.length,5);
    const questions=indices.map((i,j)=>{
      if (j%2===1 && i>0) {
        const target=lines[i][1];
        const alternatives=shuffle([...new Set(lines.filter(s=>s[1]!==target && s[1]!==lines[i-1][1]).map(s=>s[1]))]).slice(0,2);
        const options=shuffle([target,...alternatives]);
        return {prompt:"Which line comes immediately after the quoted line in the model?",
          quote:lines[i-1][1],options,answer:options.indexOf(target),
          explanation:"The next model line is: " + target};
      }
      const target=m.flow[i].stage;
      const pool=[...new Set([...m.flow.map(f=>f.stage),"Topic","Terminator","A · Point","B · Explanation"])].filter(x=>x!==target);
      const options=shuffle([target,...shuffle(pool).slice(0,3)]);
      return {prompt:"What job does this line have in the model?",quote:lines[i][1],
        options,answer:options.indexOf(target),explanation:m.flow[i].connection+" "+m.flow[i].task};
    });
    state.quiz={key:state.selected,questions,index:0,answers:[],finished:false};
    save();
  }
  function renderQuiz() {
    const q=state.quiz;
    if (!q || q.key!==state.selected) return `<section class="studio-panel"><div class="eyebrow">Practice quiz</div>
      <h3>Check your understanding</h3><p>Answer five questions about the roles and order of the selected model's lines. Feedback appears after each answer.</p>
      ${button("Start quiz","start-quiz","",true)}</section>`;
    if (q.finished) {
      const score=q.answers.filter((a,i)=>a===q.questions[i].answer).length;
      return `<section class="studio-panel"><div class="eyebrow">Quiz complete</div><h3>${score} of ${q.questions.length} correct</h3>
        <p>Review the model line by line or try another quiz.</p><div class="studio-actions">
        ${button("Return to writing","mode-write")}${button("Try another quiz","start-quiz","",true)}</div></section>`;
    }
    const item=q.questions[q.index], answered=q.answers.length>q.index, chosen=q.answers[q.index];
    return `<section class="studio-panel"><div class="eyebrow">Question ${q.index+1} of ${q.questions.length}</div>
      <h3>${escape(item.prompt)}</h3><div class="studio-draft">“${escape(item.quote)}”</div>
      ${item.options.map((o,i)=>`<button type="button" class="studio-choice ${answered?(i===item.answer?"correct":i===chosen?"incorrect":""):""}"
        data-action="answer" data-index="${i}" ${answered?"disabled":""}>${escape(o)}</button>`).join("")}
      ${answered?`<div class="studio-feedback" role="status"><strong>${chosen===item.answer?"Correct":"Review this answer"}</strong><p>${escape(item.explanation)}</p></div>
      <div class="studio-actions">${button(q.index===q.questions.length-1?"See results":"Next question","quiz-next","",true)}</div>`:""}
      </section>`;
  }
  function startReview() {
    state.review={key:state.selected,indices:sampleIndices(model().s.length,5),index:0,flipped:false,phase:"cards"};
    save();
  }
  function renderReview() {
    const r=record(), review=state.review;
    if (!review || review.key!==state.selected || review.phase==="finished") {
      return `<section class="studio-panel"><div class="eyebrow">Spaced review</div><h3>Recall the paragraph structure</h3>
        <p>Think of each line's purpose, then reveal the model and compare. Rate your recall at the end to schedule the next review.</p>
        <p class="studio-muted">Next review · ${escape(dueText(r.due))}</p>${button("Start review","start-review","",true)}</section>`;
    }
    if (review.phase==="rate") return `<section class="studio-panel"><div class="eyebrow">Schedule review</div>
      <h3>How well did you recall the lines?</h3><p>Choose the rating that best describes your recall.</p>
      <div class="studio-actions">${button("Again · 10 minutes","rate","data-rating=\"again\"")}
      ${button("Hard · 1 day","rate","data-rating=\"hard\"")}
      ${button("Good · longer interval","rate","data-rating=\"good\"",true)}</div></section>`;
    const line=model().s[review.indices[review.index]];
    return `<section class="studio-panel"><div class="eyebrow">Card ${review.index+1} of ${review.indices.length}</div>
      <h3>Recall the line's purpose</h3><p>Imagine this line in <strong>${escape(model().t)}</strong>. What should it contribute to the paragraph?</p>
      <p class="studio-muted">Line ${review.indices[review.index]+1} of ${model().s.length}</p>
      ${review.indices[review.index]>0?`<div class="studio-draft"><small>Previous model line</small><br>“${escape(model().s[review.indices[review.index]-1][1])}”</div>`:""}
      ${review.flipped?`<div class="studio-example"><strong>${escape(line[0])}</strong><p>${escape(line[1])}</p><small>${escape(line[2])}</small></div>
      <div class="studio-actions">${button(review.index===review.indices.length-1?"Rate recall":"Next card","review-next","",true)}</div>`
      :button("Reveal model line","flip-review","",true)}</section>`;
  }
  function renderProgress() {
    const inScope=k=>modelMap.has(k) && (progressGrade==="all" || modelMap.get(k).c===progressGrade);
    const topicCount=[...modelMap.keys()].filter(inScope).length;
    const entries=Object.entries(state.topics).filter(([k])=>inScope(k));
    const completed=entries.filter(([,r])=>r.completedAt);
    const due=entries.filter(([,r])=>dueNow(r)).sort((a,b)=>a[1].due-b[1].due);
    const drafts=entries.filter(([,r])=>!r.completedAt&&r.lines.some(s=>s.trim()));
    const correct=entries.reduce((n,[,r])=>n+r.quizCorrect,0);
    const total=entries.reduce((n,[,r])=>n+r.quizTotal,0);
    const reviews=entries.reduce((n,[,r])=>n+r.reviews,0);
    const rows=(list,kind)=>list.length?list.map(([k,r])=>`<div class="studio-record"><div><strong>${escape(modelMap.get(k).t)}</strong>
      <div class="studio-muted">${escape(gradeName(modelMap.get(k).c))} · ${kind==="due"?"Review due":kind==="draft"?ready(r)+" lines checked":"Completed "+dateText(r.completedAt)}</div></div>
      ${button(kind==="due"?"Review":kind==="draft"?"Resume":"Revise","open-topic",`data-key="${escape(k)}" data-target="${kind==="due"?"review":"write"}"`)}</div>`).join(""):`<p class="studio-muted">None yet.</p>`;
    return `<section><div class="eyebrow">Your progress</div><h3>Study dashboard</h3>
      <div class="studio-stats">
      <div class="studio-stat"><strong>${completed.length}</strong>Lessons completed</div>
      <div class="studio-stat"><strong>${total?Math.round(correct/total*100)+"%":"—"}</strong>Quiz accuracy</div>
      <div class="studio-stat"><strong>${due.length}</strong>Reviews due</div>
      <div class="studio-stat"><strong>${reviews}</strong>Review sessions</div></div>
      <label class="studio-progress-filter">Progress for
        <select id="progressGrade">
          ${GRADES.map(g=>`<option value="${escape(g.k)}" ${progressGrade===g.k?"selected":""}>${escape(g.name)}</option>`).join("")}
          <option value="all" ${progressGrade==="all"?"selected":""}>All classes</option>
        </select>
      </label>
      <p class="studio-muted">${completed.length} of ${topicCount} model topics completed${progressGrade==="all"?" across all classes":" in "+escape(gradeName(progressGrade))}.</p>
      <div class="studio-panel"><h3>Due for review</h3>${rows(due,"due")}</div>
      <div class="studio-panel"><h3>Drafts in progress</h3>${rows(drafts,"draft")}</div>
      <div class="studio-panel"><h3>Completed lessons</h3>${rows(completed,"complete")}</div>
      <div class="studio-panel"><h3>Earlier drafts</h3>
      ${Object.entries(state.archives||{}).filter(([k])=>inScope(k)).flatMap(([k,drafts])=>drafts.map(d=>
        `<details class="studio-record"><summary>${escape(modelMap.get(k).t)} · ${escape(dateText(d.at))}</summary>
        <div class="studio-draft">${escape(d.lines.map(s=>s.trim()).filter(Boolean).join(" "))}</div></details>`)).join("")||"<p class=\"studio-muted\">No earlier drafts archived.</p>"}</div>
      <div class="studio-panel"><h3>Recent activity</h3>
      ${state.activity.filter(a=>inScope(a.key)).slice(0,12).map(a=>`<div class="studio-record"><span>${escape(a.type)} · ${escape(modelMap.get(a.key).t)}</span><small>${escape(dateText(a.at))}</small></div>`).join("")||"<p class=\"studio-muted\">Complete a lesson, quiz or review to see activity here.</p>"}</div>
      </section>`;
  }
  function render() {
    const tabs=[["write","Step-by-step"],["freewrite","Free writing"],["quiz","Practice quiz"],["review","Spaced review"],["progress","Progress"]];
    root.innerHTML=`<div class="studio-shell">
      <header class="studio-banner"><div class="eyebrow">English writing practice</div><h2>Writing Studio</h2>
      <p>Build a paragraph one sentence at a time. Practise the structure, check your work and revisit it over time.</p></header>
      <div class="studio-tabs" aria-label="Writing Studio sections">${tabs.map(([id,name])=>`<button type="button" class="studio-tab" data-action="mode-${id}" aria-pressed="${mode===id}">${name}</button>`).join("")}</div>
      <div class="studio-body">
      ${mode!=="progress"?selectors():""}
      <div style="margin-top:18px">${mode==="write"?renderWrite():mode==="freewrite"?renderFreeWrite():mode==="quiz"?renderQuiz():mode==="review"?renderReview():renderProgress()}</div>
      <div class="studio-status" role="status" aria-live="polite">${escape(notice || (storageOK?"Progress is saved in this browser.":"Browser storage is unavailable. Progress will last for this session only."))}</div>
      </div></div>`;
    root.querySelector(".studio-body h3")?.setAttribute("tabindex","-1");
    const path=root.querySelector(".studio-steps"), active=root.querySelector('.studio-step[aria-current="step"]');
    if(path && active && typeof active.offsetTop==="number" && typeof path.clientHeight==="number")
      path.scrollTop=Math.max(0,active.offsetTop-path.clientHeight/3);
  }
  function refreshHeading() {
    render();
    root.querySelector(".studio-body h3")?.focus();
  }
  function updateLineControls() {
    const r=record(), i=r.index;
    const check=root.querySelector("#lineChecked"), next=root.querySelector('[data-action="next"]');
    if (check) { check.checked=!!r.checked[i]; check.disabled=!r.lines[i].trim(); }
    if (next) next.disabled=!(r.checked[i] && r.lines[i].trim());
    const count=root.querySelector("#lineCount");
    if (count) count.textContent=countLabel(r.lines[i]);
  }
  function focusLine() {
    if(typeof window!=="undefined" && window.matchMedia?.("(pointer: coarse)").matches) {
      root.querySelector(".studio-layout > section")?.scrollIntoView?.({block:"start"});
      return;
    }
    root.querySelector("#studioLine")?.focus();
  }
  function downloadDraft() {
    const r=record(), m=model(), text=m.t+"\n\n"+r.lines.map(x=>x.trim()).join(" ");
    const url=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));
    const a=document.createElement("a");
    a.href=url; a.download=m.t.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".txt";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  root.addEventListener("input", e=>{
    if(e.target.id==="studioFreeDraft"){
      const r=record();r.freeDraft=e.target.value;r.updated=Date.now();save();
      const count=root.querySelector("#freeDraftCount");if(count)count.textContent=countLabel(r.freeDraft);return;
    }
    if (e.target.id!=="studioLine") return;
    const r=record(), i=r.index;
    r.lines[i]=e.target.value; r.checked[i]=false;
    r.finalChecks=Array(4).fill(false); r.completedAt=null; r.updated=Date.now();
    save(); updateLineControls();
  });
  root.addEventListener("change", e=>{
    const el=e.target;
    if(el.id==="progressGrade") {
      if(el.value==="all" || GRADES.some(g=>g.k===el.value)) progressGrade=el.value;
      render(); return;
    }
    if (el.id==="studioGrade") {
      const m=MODELS.find(x=>x.c===el.value);
      if (m) selectTopic(keyFor(m));
      render(); return;
    }
    if (el.id==="studioTopic") { selectTopic(el.value); render(); return; }
    if (el.id==="lineChecked") {
      const r=record(); r.checked[r.index]=el.checked && !!r.lines[r.index].trim();
      r.updated=Date.now(); save(); updateLineControls(); return;
    }
    if (el.hasAttribute("data-final")) {
      const r=record(); r.finalChecks[Number(el.dataset.final)]=el.checked;
      const complete=root.querySelector('[data-action="complete"]');
      if (complete) complete.disabled=!r.finalChecks.every(Boolean);
      save();
    }
  });
  root.addEventListener("click", e=>{
    const b=e.target.closest("button[data-action]");
    if (!b || b.disabled) return;
    const action=b.dataset.action, r=record();
    notice="";
    if (action.startsWith("mode-")) {
      mode=action.slice(5); revealed=false; refreshHeading(); return;
    }
    if (action==="reveal") {
      revealed=!revealed; render(); root.querySelector('[data-action="reveal"]')?.focus(); return;
    }
    if (action==="jump") {
      const i=Number(b.dataset.index);
      if (i>=0 && i<=ready(r)) { r.index=i; revealed=false; save(); render(); focusLine(); }
      return;
    }
    if (action==="previous") { r.index=Math.max(0,r.index-1); revealed=false; save(); render(); focusLine(); return; }
    if (action==="next") {
      if (!r.checked[r.index] || !r.lines[r.index].trim()) return;
      r.index=Math.min(r.index+1,model().s.length); revealed=false; save(); render(); focusLine(); return;
    }
    if (action==="complete") {
      if (ready(r)!==model().s.length || !r.finalChecks.every(Boolean)) return;
      const first=!r.completedAt;
      r.completedAt=Date.now();
      if (!r.due) { r.interval=1; r.due=Date.now()+86400000; }
      activity(first?"Lesson completed":"Draft revised",wordCount(r.lines.join(" "))+" words");
      save(); mode="progress"; notice="Lesson saved. Your first review is scheduled if none was already planned."; render(); return;
    }
    if (action==="download") { downloadDraft(); return; }
    if(action==="assess-final"){
      const input=document.getElementById("custom-input"),grade=document.getElementById("assessment-grade"),topic=document.getElementById("assessment-topic");
      if(input){input.value=r.freeDraft||r.lines.map(s=>s.trim()).filter(Boolean).join(" ");input.dispatchEvent(new Event("input",{bubbles:true}));}
      if(grade){grade.value=model().c;grade.dispatchEvent(new Event("change",{bubbles:true}));}
      if(topic){topic.value=model().t;topic.dispatchEvent(new Event("input",{bubbles:true}));}
      document.getElementById("navLive")?.click();document.getElementById("btnAssess")?.click();return;
    }
    if (action==="start-quiz") { makeQuiz(); refreshHeading(); return; }
    if (action==="answer") {
      const q=state.quiz;
      if (!q || q.key!==state.selected || q.finished || q.answers.length>q.index) return;
      q.answers.push(Number(b.dataset.index)); save(); refreshHeading(); return;
    }
    if (action==="quiz-next") {
      const q=state.quiz;
      if (!q || q.key!==state.selected || q.finished || q.answers.length<=q.index) return;
      if (q.index===q.questions.length-1) {
        q.finished=true;
        const score=q.answers.filter((a,i)=>a===q.questions[i].answer).length;
        r.quizAttempts++; r.quizCorrect+=score; r.quizTotal+=q.questions.length;
        activity("Quiz completed",score+"/"+q.questions.length);
        if (!r.due) { r.interval=1; r.due=Date.now()+86400000; }
      } else q.index++;
      save(); refreshHeading(); return;
    }
    if (action==="start-review") { startReview(); refreshHeading(); return; }
    if (action==="flip-review") {
      if (state.review?.key===state.selected) { state.review.flipped=true; save(); refreshHeading(); }
      return;
    }
    if (action==="review-next") {
      const v=state.review;
      if (!v || v.key!==state.selected || !v.flipped || v.phase!=="cards") return;
      if (v.index===v.indices.length-1) v.phase="rate";
      else { v.index++; v.flipped=false; }
      save(); refreshHeading(); return;
    }
    if (action==="rate") {
      const v=state.review, rating=b.dataset.rating;
      if (!v || v.key!==state.selected || v.phase!=="rate" || !["again","hard","good"].includes(rating)) return;
      const delay=rating==="again"?600000:rating==="hard"?86400000:
        Math.min(60,Math.max(3,(r.interval||0)*2))*86400000;
      r.interval=rating==="again"?0:Math.round(delay/86400000);
      r.due=Date.now()+delay; r.reviews++; v.phase="finished";
      activity("Review completed",rating); save();
      notice="Review saved. Next review "+(rating==="again"?"in 10 minutes.":"on "+dateText(r.due)+".");
      render(); return;
    }
    if (action==="open-topic") {
      selectTopic(b.dataset.key); mode=b.dataset.target==="review"?"review":"write"; render(); return;
    }
  });
  document.getElementById("practiceModel")?.addEventListener("click",()=>{
    selectTopic(keyFor(list()[cur])); mode="write"; showView("guide"); render();
  });
  migrateDrafts();
  save();
  render();
})();
