"use strict";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const paths = {
  wave:'<path d="M2 12h4l3-9 5 18 3-9h5"/>',
  stack:'<path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
  tune:'<path d="M3 6h4m4 0h10M3 18h10m4 0h4M3 12h9m4 0h5"/><circle cx="9" cy="6" r="2"/><circle cx="14" cy="12" r="2"/><circle cx="15" cy="18" r="2"/>',
  restart:'<path d="M4 5v6h6M5 10a8 8 0 1 1 1 8"/>',
  notes:'<path d="M6 3h12v18H6zM9 8h6m-6 4h6m-6 4h3M3 7h3m-3 5h3m-3 5h3"/>',
  chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3M9 9h6v6H9Z"/>',
  chart:'<path d="M4 20v-5m5.3 5V9m5.4 11V4M20 20V12" stroke-width="2.6"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  book:'<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14"/>',
  compass:'<circle cx="12" cy="12" r="9.6"/><path d="m16.4 7.6-2.7 6.1-6.1 2.7 2.7-6.1Z"/>',
  layout:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/>',
  bookmark:'<path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4Z"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  check:'<path d="m5 12 4 4 10-10"/>',
  complete:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  circle:'<circle cx="12" cy="12" r="9"/>',
  time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cog:'<path d="m9 5 1-3h4l1 3 2 1 3-.4 2 3.5-2 2v2l2 2-2 3.5-3-.5-2 1-1 3h-4l-1-3-2-1-3 .5-2-3.5 2-2v-2l-2-2 2-3.5L7 6Z"/><circle cx="12" cy="12" r="3.5"/>',
  bridge:'<path d="M2 16h20M6 20V4m12 16V4M2 11l4-6q6 14 12 0l4 6M10 12v4m4-4v4"/>',
  bolt:'<path d="M13.5 2 4 14h7l-1 8 10-13h-7Z"/>',
  code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
  plane:'<path d="m4 12-2-2 8-1 7-6q5-2 4 3l-6 6-1 9-2-1-2-6-4 3-3 1 2-3Z"/>',
  flask:'<path d="M8 3h8m-6 0v7L4 20q0 1 2 1h12q2 0 2-1L14 10V3M8 15h8"/>',
  leaf:'<path d="M20 3C16 6 3 3 4 14c0 9 18 10 16-11ZM3 21l12-11"/>',
  heart:'<path d="M12 21 3 12C-1 6 7 0 12 7c5-7 13-1 9 5Z"/><path d="M7 12h3l1-2 2 4 1-2h3"/>',
  cap:'<path d="m2 9 10-5 10 5-10 5Zm4 3v5q6 5 12 0v-5m4-3v8"/>',
  map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2Zm6-2v16m6-14v16"/>'
};
const icon = id => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[id]}</svg>`;
const escapeText = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const key = "pathform-progress-v1";
let data = {done:[], saved:[], checks:{}, notes:{}, last:null, matches:[], attempts:{}, course:{done:[],last:null,attempts:{}}, circuit:{carry:"OR",sum:"AND",ran:false}, solved:[], answers:{}};
let stored = true;
function noStorage(){
  stored=false;
  $("#storage-status").textContent="Browser storage is unavailable. Progress will last for this visit.";
}
try {
  const val=JSON.parse(localStorage.getItem(key));
  if(val && Array.isArray(val.done) && Array.isArray(val.saved)) Object.assign(data,val);
  if(!data.coreVersion){data.attempts={};data.coreVersion=2}
  localStorage.setItem(key,JSON.stringify(data));
} catch{ noStorage(); }
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{noStorage()}}
const checked = i => data.checks[i] || [];
const finished = i => checked(i).length===fields[i].steps.length;
const firstOpen = () => lessons.findIndex((_,i)=>!data.done.includes(i));
function nextLesson(){
  if(data.last!==null && lessons[data.last] && !data.done.includes(data.last))return data.last;
  return firstOpen();
}
let activeStage=Math.max(0,Math.floor(nextLesson()/2));
const isExpanded = kind => $('[data-do="expand-'+kind+'"]').getAttribute("aria-expanded")==="true";
const action = (name,label,i="",className="btn",extra="") => `<button class="${className}" data-do="${name}" data-i="${i}" ${extra}>${label}</button>`;
const pbar = (n,total) => `<div class="track" role="progressbar" aria-label="Completion" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${total}"><i style="width:${100*n/total}%"></i></div>`;
const saveField = (i,big=false) => {
  const saved=data.saved.includes(i);
  return action("save-field",icon("bookmark")+(big?(saved?"Saved":"Save field"):""),i,big?"btn save-full":"save",`aria-pressed="${saved}" aria-label="Save ${fields[i].name.toLowerCase()} engineering"`);
};
// Display order is independent of the IDs used in saved projects and bookmarks.
const order=[8,0,1,2,3,4,5,6,7];
function fieldGrid(){
  $("#fields-grid").innerHTML=order.map((i,k)=>{const f=fields[i];return `<article class="card" ${k>3&&!isExpanded("fields")?"hidden":""}>
    ${action("field",`<span class="field-art ${f.name.toLowerCase()}"><img src="assets/${f.name.toLowerCase()}.webp" alt=""></span><span class="card-body"><span class="card-title">${f.name}</span><span class="description">${f.summary}</span></span>`,i,"field-action")}
    ${saveField(i)}</article>`}).join("");
}
function projectGrid(){
  $("#projects-grid").innerHTML=order.map((i,k)=>{const f=fields[i];return action("project",`
    <span class="project-tag">${icon(f.icon)}${f.name}</span>
    <span class="card-title">${f.project}</span>
    <span class="description">${f.goal}</span>
    <span class="meta ${finished(i)?"done":""}">${finished(i)?icon("complete")+"Complete":checked(i).length?icon("circle")+checked(i).length+" of "+f.steps.length+" steps":icon("time")+f.minutes+" min"}</span>`,i,"card project-card",k>3&&!isExpanded("projects")?"hidden":"")}).join("");
}
function resource(i){
  const [name,description,url,symbol]=resources[i];
  return `<a href="${url}" class="row" target="_blank" rel="noopener noreferrer">${icon(symbol)}<div><strong>${name}</strong><p>${description}</p></div></a>`;
}
function lessonList(indices){
  return indices.map(i=>{
    const done=data.done.includes(i);
    return action("lesson",`${icon(done?"complete":"book")}${lessons[i].title}<small>${done?"Complete":lessons[i].time+" min"}</small>`,i,"lesson-row"+(done?" done":""));
  }).join("");
}
function roadBar(){
  const count=data.done.length;
  return `<div class="caption split"><span>${count} of ${lessons.length} lessons complete</span><span>${Math.round(count/lessons.length*100)}%</span></div>${pbar(count,lessons.length)}`;
}
function roadmap(){
  $("#road-progress").innerHTML=roadBar();
  const cont=data.last!==null || data.done.length;
  $("#start-label").textContent=firstOpen()<0?"Review lessons":cont?"Continue learning":"Start learning";
  $("#continue-label").textContent=cont?$("#start-label").textContent:"Open first lesson";
  $("#stages").innerHTML=stages.map(([title,sub],s)=>{
    const ids=[s*2,s*2+1], complete=ids.every(i=>data.done.includes(i)),active=activeStage===s;
    return `<div class="stage"><h3>
      ${action("stage",`<span class="number">${complete?icon("check"):s+1}</span><span><b>${title}</b><small>${sub}</small></span>${icon("down")}`,s,"stage-title",`aria-expanded="${active}" aria-controls="lessons-${s}"`)}
      </h3><div class="lessons" id="lessons-${s}" ${active?"":"hidden"}>${lessonList(ids)}</div>
    </div>`;
  }).join("");
}
function render(){
  fieldGrid();projectGrid();roadmap();
  $("#resource-list").innerHTML=resources.map((_,i)=>resource(i)).join("");
}
render();

const panel=$("#panel"),pane=$("#panel-content");
let stack=[], view=null, opener=null;
function show(tag,title,html){
  $("#panel-tag").textContent=tag;
  $(".back").hidden=stack.length===0;
  pane.innerHTML=`<h2 tabindex="-1" id="panel-title">${title}</h2>`+html;
  if(!panel.open){
    opener=document.activeElement;
    document.body.classList.add("locked");
    panel.showModal();
  }
  panel.scrollTop=0;
  $("#panel-title").focus({preventScroll:true});
}
panel.addEventListener("close",()=>{
  document.body.classList.remove("locked");stack=[];view=null;
  if(opener?.isConnected)opener.focus({preventScroll:true});
  else if(opener?.dataset?.do)document.querySelector(`[data-do="${opener.dataset.do}"][data-i="${opener.dataset.i}"]`)?.focus({preventScroll:true});
});
panel.addEventListener("click",e=>{if(e.target===panel && (e.clientX<panel.getBoundingClientRect().left||e.clientX>panel.getBoundingClientRect().right||e.clientY<panel.getBoundingClientRect().top||e.clientY>panel.getBoundingClientRect().bottom))panel.close()});
function visit(name,i=0,replace=false){
  if(name==="field"&&i===computerId){openComputer();return}
  if(view&&!replace)stack.push({...view,y:panel.scrollTop});
  view={name,i};
  const screens={problem:problemView,computer:n=>lessonView(n,true),lesson:lessonView,field:fieldView,progress:progressView,project:projectView,quiz:quizView,results:resultsView,pick:choiceView};
  screens[name](i);
}
function fieldView(i){
  const f=fields[i];
  show("Engineering field",f.name+" engineering",`
    <div class="field-preview"><img src="assets/${f.name.toLowerCase()}.webp" alt=""><p>${f.work}</p></div>
    <div class="actions">${action("problem","Solve a design problem",i*10,"btn primary")}${saveField(i,true)}</div>
    <h3>Study path</h3>
    <ol class="route">${f.route.map(s=>"<li>"+s+"</li>").join("")}</ol>
    <div class="callout"><b>Careers to explore</b><p>${f.roles}</p></div>
    <div class="actions">${action("project",f.project,i,"btn dark")}</div>
    ${action("lesson","Explore education routes",8,"text-btn more")}`);
}
function projectView(i){
  const f=fields[i];
  show(f.name+" project · "+f.minutes+" min",f.project,`
    <p class="lead">${f.goal}</p>
    <div class="callout"><b>What you’ll need</b><p>${f.materials}</p></div>
    ${f.resource===undefined?"":resource(f.resource)}
    ${f.code?`<h3>Example code</h3><pre><code>${escapeText(f.code)}</code></pre>`:""}
    <h3>Project steps</h3>
    <div class="step-list">${f.steps.map((s,j)=>`<label><input type="checkbox" data-project="${i}" value="${j}" ${checked(i).includes(j)?"checked":""}><span>${s}</span></label>`).join("")}</div>
    ${i===computerId?'<div class="lab" id="adder"></div>':""}
    <div id="completion" aria-live="polite"></div>
    <h3><label for="notes">Your results</label></h3>
    <p>${f.takeaway}</p>
    <textarea id="notes" data-notes="${i}" placeholder="I predicted… I observed… Next time I’ll try…" maxlength="5000" rows="4"></textarea>
    <div class="meta" id="saved-note">${stored?"Saved in this browser as you type.":"Your notes will last only for this visit."}</div>
    <div class="actions">${action("progress","My progress",0,"btn dark")}${action("lesson","Portfolio lesson",7)}</div>`);
  if(i===computerId)adderSetup();
  $("#notes").value=data.notes[i]||"";
  updateSteps(i);
}
function updateSteps(i){
  $("#completion").innerHTML=`<div class="caption ${finished(i)?"done":""}">${finished(i)?"Project complete!":checked(i).length+" of "+fields[i].steps.length+" steps complete"}</div>${pbar(checked(i).length,fields[i].steps.length)}`;
}
panel.addEventListener("change",e=>{
  if(e.target.dataset.project===undefined)return;
  const i=Number(e.target.dataset.project),step=Number(e.target.value);
  data.checks[i]=e.target.checked?[...new Set([...checked(i),step])]:checked(i).filter(s=>s!==step);
  updateSteps(i);save();projectGrid();courseRender();
});
panel.addEventListener("input",e=>{
  if(e.target.id!=="notes")return;
  data.notes[e.target.dataset.notes]=e.target.value;save();
  $("#saved-note").textContent=stored?"Notes saved in this browser.":"Your notes will last only for this visit.";
});
function projectLink(i){
  return action("project",`${icon(finished(i)?"complete":fields[i].icon)}${fields[i].project}<small>${finished(i)?"Complete":checked(i).length?checked(i).length+"/4 steps":fields[i].minutes+" min"}</small>`,i,"lesson-row");
}
function choiceView(){
  show("Hands-on practice","Choose a project",`<p class="lead">Pick one to try. Check off each step as you go.</p>${fields.map((_,i)=>projectLink(i)).join("")}`);
}
function progressView(){
  const tried=fields.map((_,i)=>i).filter(i=>checked(i).length||data.notes[i]);
  const next=nextLesson();
  show("Pathform","My progress",`
    ${roadBar()}
    <div class="callout"><b>${next<0?"You’ve finished all ten lessons.":"Up next"}</b><p>${next<0?"Review a topic or put it into practice with another project.":lessons[next].title}</p>
    ${action("lesson",next<0?"Review lessons":data.last===null?"Start learning":"Continue learning",next<0?0:next,"btn dark")}</div>
    <h3>Computer engineering</h3>${courseBar()}
    ${action("field",icon("chip")+"Open computer engineering",computerId,"text-btn more")}
    <p>Camera lab · ${data.cameraSolved?"Design target reached":"Target in progress"}</p>
    <h3>Advanced labs</h3>
    <p>${Studio.completed()} of 15 checkpoints passed</p>
    ${StudioCourse.map((l,k)=>`<a class="lesson-row" href="${l.hash}" data-studio-link>${icon(l.icon)}${l.title}<small>${Studio.completed(k)} / 3</small></a>`).join("")}
    <h3>Problem sets</h3>
    <p>${data.solved.length} of ${problemCount} problems solved</p>
    ${order.map(i=>action("problem",icon(fields[i].icon)+fields[i].name+'<small>'+solvedCount(i)+' of '+sets[i].length+'</small>',firstProblem(i),"lesson-row")).join("")}
    <h3>Saved fields</h3>
    ${data.saved.length?data.saved.map(i=>action("field",icon("bookmark")+fields[i].name+" engineering",i,"lesson-row")).join(""):'<p>Use the bookmark on a field to save it here.</p>'}
    ${data.matches.length?action("results","View my field matches",0,"text-btn more"):action("quiz","Find my field",0,"text-btn more")}
    <h3>My projects</h3>
    ${tried.length?tried.map(projectLink).join(""):"<p>Check off a project step or add notes to track it here.</p>"}
    ${action("pick","Browse projects",0,"text-btn more")}
    <h3>Roadmap lessons</h3>${lessonList(lessons.map((_,i)=>i))}
    <p class="footnote">${stored?"Your lessons, bookmarks and project notes are stored only in this browser on this site. Clearing site data removes them.":"Progress is available during this visit only. Browser storage is unavailable."}</p>`);
}
function lessonView(i,computer=false){
  const course=computer?courseLessons:lessons,progress=computer?data.course:data,l=course[i];
  progress.last=i;save();
  if(computer)courseRender();
  else{activeStage=Math.floor(i/2);roadmap()}
  show((computer?"Computer · ":"Lesson ")+(i+1)+" of "+course.length+" · "+l.time+" min",l.title,`
    <p class="lead">${l.intro}</p><p>${l.idea}</p>
    <div class="callout"><b>Worked example</b><p>${l.example}</p></div>
    <h3>Try it</h3><p>${l.tryIt}</p>
    ${computer?'<div class="lab"></div>':""}
    ${l.project!==undefined?action("project",icon("layout")+fields[l.project].project,l.project,"text-btn more"):l.quiz?action("quiz",icon("compass")+"Find my field",0,"text-btn more"):l.chooser?action("pick","Choose a project",0,"text-btn more"):""}
    ${l.problem!==undefined?action("problem",icon("chart")+sets[Math.floor(l.problem/10)][l.problem%10].title,l.problem,"text-btn more"):""}
    ${l.resource===undefined?"":resource(l.resource)}${l.extra===undefined?"":resource(l.extra)}
    <div class="question"><h3>Quick check</h3><p>${l.q}</p>
    <div class="options">${l.answers.map((a,j)=>action("answer",icon("circle")+a,j,"option")).join("")}</div>
    <div aria-live="polite" id="feedback"></div></div>`);
  if(computer)startLab(i);
  if(progress.attempts[i]!==undefined || progress.done.includes(i))answerLesson(progress.done.includes(i)?l.correct:progress.attempts[i],false);
}
function answerLesson(j,clicked=true){
  const i=view.i,computer=view.name==="computer",course=computer?courseLessons:lessons,progress=computer?data.course:data,l=course[i],correct=j===l.correct;
  const options=$$(".question .option");
  options.forEach((el,n)=>{
    el.classList.toggle("good",n===j&&correct);
    el.classList.toggle("bad",n===j&&!correct);
    el.setAttribute("aria-pressed",n===j);
    el.querySelector("svg").outerHTML=icon(n===j?(correct?"complete":"close"):"circle");
  });
  progress.attempts[i]=j;
  if(correct && !progress.done.includes(i)){progress.done.push(i);computer?courseRender():roadmap()}
  save();
  const next=course.findIndex((_,n)=>n>i&&!progress.done.includes(n));
  const nextId=next>=0?next:course.findIndex((_,n)=>!progress.done.includes(n));
  $("#feedback").innerHTML=correct?`<div class="callout good"><b>Correct · Lesson complete</b><p>${l.why}</p></div>${nextId>=0?action("next","Next lesson",nextId,"btn primary"):computer?action("problem","Start advanced practice",firstProblem(computerId),"btn primary"):action("progress","View my progress",0,"btn dark")}`:`<div class="callout bad"><b>Try again</b><p>${l.why}</p></div>`;
  if(clicked)$("#feedback").scrollIntoView({block:"nearest"});
}
let picks=[];
function quizView(i){
  const [q,options]=quiz[i];
  show("Field finder · "+(i+1)+" of "+quiz.length,q,`
    ${pbar(i+1,quiz.length)}
    <p>Choose the option that interests you most. There’s no wrong answer.</p>
    <div class="options">${options.map(([label],j)=>action("choose",icon(picks[i]===j?"complete":"circle")+label,j,"option"+(picks[i]===j?" selected":""))).join("")}</div>`);
}
function choose(j){
  const i=view.i;
  picks[i]=j;
  if(i+1<quiz.length){visit("quiz",i+1);return}
  const scores=fields.map((_,f)=>({f,score:0}));
  quiz.forEach(([,options],n)=>options[picks[n]].slice(1).forEach(id=>{scores[id].score+=1}));
  scores.sort((a,b)=>b.score-a.score);
  data.matches=scores.slice(0,2).map(s=>s.f);
  save();stack=stack.filter(s=>s.name!=="quiz");visit("results",0,true);
}
function resultsView(){
  show("Field finder","Two fields to explore",`
    <p class="lead">These fields overlap with your choices. Try a project in each and see which questions you enjoy solving.</p>
    ${data.matches.map(i=>`<div class="match"><img src="assets/${fields[i].name.toLowerCase()}.webp" alt=""><div><h3>${fields[i].name}</h3><p>${fields[i].summary}</p>${action("field","Explore field",i,"text-btn")}</div>${saveField(i)}</div>`).join("")}
    <div class="actions">${action("quiz","Retake quiz",0,"btn")}${action("pick","See all projects",0,"btn dark")}</div>`);
}
function toggleMenu(open){
  $("#nav").classList.toggle("open",open);
  $(".mobile-menu").setAttribute("aria-expanded",open);
  $(".mobile-menu").innerHTML=icon(open?"close":"menu");
}
document.addEventListener("click",e=>{
  const control=e.target.closest("[data-do]");
  if(!e.target.closest(".mobile-menu")&&$("#nav").classList.contains("open"))toggleMenu(false);
  if(e.target.closest("[data-studio-link]")&&panel.open)panel.close();
  if(!control)return;
  const op=control.dataset.do,i=Number(control.dataset.i||0);
  switch(op){
    case "camera":openCamera();break;
    case "menu":toggleMenu(!$("#nav").classList.contains("open"));break;
    case "close":panel.close();break;
    case "back":{
      const previous=stack.pop();
      if(previous){visit(previous.name,previous.i,true);panel.scrollTop=previous.y}
      else panel.close();
      break;
    }
    case "expand-fields":case "expand-projects":{
      const kind=op.split("-")[1],expanded=!isExpanded(kind);
      control.setAttribute("aria-expanded",expanded);
      control.querySelector("span").textContent=(expanded?"Show fewer ":"View all 9 ")+kind;
      kind==="fields"?fieldGrid():projectGrid();
      break;
    }
    case "save-field":{
      const list=data.saved;
      data.saved=list.includes(i)?list.filter(id=>id!==i):[...list,i];save();
      $$('[data-do="save-field"][data-i="'+i+'"]').forEach(btn=>{
        const saved=data.saved.includes(i);
        btn.setAttribute("aria-pressed",saved);
        if(btn.classList.contains("save-full"))btn.innerHTML=icon("bookmark")+(saved?"Saved":"Save field");
      });
      break;
    }
    case "stage":{
      activeStage=activeStage===i?-1:i;
      roadmap();
      $('[data-do="stage"][data-i="'+i+'"]').focus({preventScroll:true});
      break;
    }
    case "start":visit("lesson",Math.max(0,nextLesson()));break;
    case "next":visit(view.name==="computer"?"computer":"lesson",i,true);break;
    case "next-problem":visit("problem",i,true);break;

    case "problem":visit("problem",i,view?.name==="problem");break;
    case "variation":newProblem();break;
    case "answer":answerLesson(i);break;
    case "quiz":picks=[];visit("quiz",0,view?.name==="results");break;
    case "choose":choose(i);break;
    default:visit(op,i);
  }
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape" && $("#nav").classList.contains("open")){toggleMenu(false);$(".mobile-menu").focus()}
});
const navLinks=$$("#nav a");
function markSection(){
  if(Studio.index()>=0){navLinks.forEach(a=>a.hash==="#advanced"?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current"));return}
  if(location.hash===courseHash||location.hash==="#camera-console"){navLinks.forEach(a=>a.hash==="#fields"?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current"));return}
  let active=navLinks[0];
  for(const a of navLinks)if(a.hash!=="#advanced"&&$(a.hash).getBoundingClientRect().top<window.innerHeight*.32)active=a;
  if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3)active=navLinks.at(-1);
  navLinks.forEach(a=>a===active?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current"));
}
courseInit();practiceGrid();Studio.init();switchPage();
window.addEventListener("hashchange",switchPage);
window.addEventListener("scroll",markSection,{passive:true});window.addEventListener("resize",markSection);markSection();
