// Keep the computer course independent of the original roadmap and its saved lesson IDs.
const computerId = fields.findIndex(field=>field.name==="Computer");
const courseHash="#computer-engineering";
const courseLessons=[
  {
    title:"Filter a noisy button signal", time:7, summary:"Read a timing diagram and debounce a switch.",
    intro:"An operator presses a button once. The counter advances three times. Is the software adding incorrectly, or is the input changing faster than a person can see?",
    idea:"The physical switch is hardware. The code running on the processor is firmware. It samples the switch once every millisecond (ms). A 0 means open and a 1 means closed. Each change from 0 to 1 is a rising edge. Metal contacts can bounce as they close, creating extra edges.",
    example:"Start at 0 and read 1, 0, 1, 1. A simple edge counter records two presses. A filter that waits for two consecutive readings of the new state accepts only the last change, on the fourth reading. This technique is called debouncing.",
    tryIt:"Read each trace from left to right. Compare the counts for one, two and three required samples. Find the shortest filter that counts the bouncing press once. Then try the brief pulse. What does the filter miss?",
    q:"The input starts at 0. With a three-sample filter, what happens if it stays high for exactly two samples and then returns to 0?",answers:["One press is counted on the first high sample.","The pulse is rejected and the count stays at zero.","One press is counted when the signal returns to zero."],correct:1,
    why:"The signal never stays at 1 for three consecutive samples. A longer filter rejects more glitches, but it can also discard a short, deliberate press.",resource:11
  },
  {
    title:"Read binary numbers",time:5,summary:"Represent numbers with four switches.",
    intro:"A bit is a digit with two possible values, 0 and 1. A digital circuit can represent them with two ranges of voltage. We’ll use switches to model those two states.",
    idea:"In our usual decimal system each place is worth ten times the place to its right. In binary, each place is worth twice as much. The four places below are worth 8, 4, 2 and 1. Add a place’s value only when its bit is 1.",
    example:"The binary number 1010 means 8 + 0 + 2 + 0, or 10 in decimal. Four bits give 16 different patterns, from 0000 to 1111. That covers whole numbers from 0 through 15. Eight bits make one byte.",
    tryIt:"Flip the bits to make 13. Then switch off the leftmost bit. How much smaller does the number get?",
    q:"What is 0110 in decimal?",answers:["6","10","12"],correct:0,
    why:"The 4 and 2 places are on. The 8 and 1 places are off, so the total is 6.",resource:8
  },
  {
    title:"Test logic gates",time:6,summary:"Compare AND, OR and XOR.",
    intro:"A logic gate is a circuit that applies a rule to bits. Give a two-input gate the bits A and B, and it produces a single output bit.",
    idea:"AND gives 1 only when both inputs are 1. OR gives 1 when at least one input is 1. XOR, short for exclusive OR, gives 1 when exactly one input is 1. A truth table lists every input combination and its output.",
    example:"Imagine a desk lamp with two buttons. An OR rule lights it when either or both buttons are pressed. An XOR rule lights it only when the buttons disagree.",
    tryIt:"Select OR and switch both inputs to 1. Keep the inputs the same and try XOR. Watch which row of the table changes the outcome.",
    q:"Which gate gives 1 for both 01 and 10, but 0 for 11?",answers:["AND","OR","XOR"],correct:2,
    why:"XOR checks whether the two input bits differ. When both inputs are 1 they are equal, so XOR returns 0.",resource:9
  },
  {
    title:"Step through a processor",time:6,summary:"Run a three-instruction program.",
    intro:"The central processing unit, or CPU, runs instructions. A register is a tiny working space inside the processor. Think of it as the number currently showing on a calculator.",
    idea:"In a simple model, the CPU fetches an instruction from memory, decodes what it means and executes it. A program counter keeps track of which instruction comes next. Our simulator completes one whole instruction per step.",
    example:"LOAD 3 puts the number 3 in the register. ADD 2 changes its value to 5. STORE copies 5 into a chosen memory location while leaving 5 in the register. Real CPUs encode these instructions as bits.",
    tryIt:"Predict the register and memory values after each instruction. Press Step once at a time and check your predictions.",
    q:"Just after ADD 2, before STORE, where is the new total?",answers:["Only in the memory cell","In the register","Nowhere until STORE runs"],correct:1,
    why:"ADD updates the register. The memory cell in this model changes only when the CPU executes STORE."
  },
  {
    title:"Choose where to store calibration",time:5,summary:"Test volatile RAM against flash memory.",
    intro:"A temperature sensor reads 23 °C in a chamber held at 20 °C. You correct the offset and the readings match. After a power cut the error returns. Where did the correction go?",
    idea:"RAM is fast working memory that loses its contents without power. Flash memory retains written data. On startup, this device copies its saved offset from flash to RAM. Each reading uses the offset in RAM. A separate save command commits that offset to flash.",
    example:"Assume a constant error across the measuring range. The correction is reference minus raw reading, or 20 − 23 = −3 °C. The corrected reading is the raw reading plus the correction. A one-point adjustment cannot correct a sensor whose error changes with temperature.",
    tryIt:"Adjust the offset until the readout is 20 °C. Cycle power before saving, and check the error. Repeat the adjustment, write it to flash and cycle power again. These controls affect only the simulated device.",
    q:"Flash contains −3 °C. You change the offset in RAM to −1 °C and lose power before saving. What will the device show on restart if the sensor still reads 23 °C?",answers:["20 °C","22 °C","23 °C"],correct:0,
    why:"Startup restores the −3 °C offset from flash. The unsaved −1 °C value is lost. The new reading is 23 + (−3) = 20 °C."
  },
  {
    title:"Stabilize an embedded controller",time:7,summary:"Use hysteresis to prevent rapid switching.",
    intro:"A light sensor reports 39, 40, 39, 40 as the room gets dark. A controller that turns a lamp on below 40 and off otherwise will switch it on and off repeatedly.",
    idea:"An embedded system is a computer inside a product. Its microcontroller combines a processor, memory and connections to sensors and outputs. This one reads brightness from 0 (dark) to 100 (bright) and controls a light-emitting diode (LED).",
    example:"Hysteresis gives switching two thresholds. Turn on below 35 and off at 45 or above. From 35 through 44, keep the last state. With this rule the same sensor reading can produce different outputs depending on what came before.",
    tryIt:"Move between 39 and 40 in single-threshold mode. Then choose hysteresis. Start at 30 and move up to 40. Next, go to 50 and return to 40. Compare the two results.",
    q:"With hysteresis enabled and the lamp initially off, readings arrive in the order 34, 42, 45, 36. What are the four outputs?",answers:["On, off, off, on","On, on, on, on","On, on, off, off"],correct:2,
    why:"34 turns the lamp on. At 42 it holds that state. 45 switches it off. At 36 it remains off until a reading drops below 35.",resource:12
  }
];
const gates = {AND:(a,b)=>a&b,OR:(a,b)=>a|b,XOR:(a,b)=>a^b};
const pairs = [[0,0],[0,1],[1,0],[1,1]];
const padBits = n=>n.toString(2).padStart(2,"0");
function courseNext(){
  const last=data.course.last;
  if(last!==null && !data.course.done.includes(last))return last;
  return courseLessons.findIndex((_,i)=>!data.course.done.includes(i));
}
function courseBar(){
  const count=data.course.done.length;
  return `<div class="caption split"><span>${count} of ${courseLessons.length} lessons complete</span><span>${Math.round(count/courseLessons.length*100)}%</span></div>${pbar(count,courseLessons.length)}`;
}
function courseRender(){
  const f=fields[computerId],next=courseNext();
  const start=next<0?"Review lessons":data.course.last===null?"Start course":"Continue course";
  $("#course-actions").innerHTML=action("computer",icon("book")+start,Math.max(0,next),"btn primary")+'<a class="btn" href="#advanced">'+icon("wave")+'Advanced labs</a>';
  $("#course-save").innerHTML=saveField(computerId,true);
  $("#course-progress").innerHTML=courseBar();
  $("#course-list").innerHTML=courseLessons.map((l,i)=>{
    const done=data.course.done.includes(i);
    return action("computer",`<span class="number">${done?icon("check"):i+1}</span><span><b>${l.title}</b><span>${l.summary}</span></span><small>${done?"Complete":l.time+" min"}</small>`,i,"lesson-row course-row"+(done?" done":""));
  }).join("");
  $("#advanced-list").innerHTML=problemList(computerId);
  $("#adder-cta").innerHTML=action("project",finished(computerId)?"Review project":checked(computerId).length?"Continue project":"Open project",computerId,"btn dark");
}
function courseInit(){
  const f=fields[computerId];
  $("#board-art").innerHTML=`<img src="assets/processor.webp" alt="Exploded view of a processor package and silicon die">`;
  $("#career-steps").innerHTML=f.route.map(step=>"<li>"+step+"</li>").join("");
  $("#course-resources").innerHTML=[8,9,10,11,12,14,15,13,5,7].map(resource).join("");
  courseRender();setupCamera();
}
function switchPage(){
  const course=location.hash===courseHash||location.hash==="#camera-console",lab=Studio.index();
  if(panel.open)panel.close();
  $("#overview").hidden=course||lab>=0;
  $("#studio").hidden=lab<0;
  $("#computer-engineering").hidden=!course;
  document.title=course?"Computer engineering — Pathform":"Pathform — Engineering from scratch";
  if(lab>=0){
    Studio.mount(lab);
    window.scrollTo({top:0,behavior:"instant"});
    $("#studio-title").focus({preventScroll:true});
  }else if(course){
    courseRender();
    window.scrollTo({top:0,behavior:"instant"});
    $("#course-title").focus({preventScroll:true});
    if(location.hash==="#camera-console")$("#camera-console").scrollIntoView({behavior:"instant"});
  }else{
    const section=["#home","#fields","#roadmap","#practice","#projects","#resources","#main"].includes(location.hash)?location.hash:"#home";
    if(pageWasCourse)$(section).scrollIntoView({behavior:"instant"});
  }
  pageWasCourse=course||lab>=0;
  markSection();
}
let pageWasCourse=false;
function openComputer(){
  if(panel.open)panel.close();
  if(location.hash===courseHash)switchPage();
  else location.hash=courseHash;
}
function labButton(label,op,extra=""){
  return `<button type="button" data-lab="${op}" ${extra}>${label}</button>`;
}
const message=(s)=>`<div class="readout" role="status">${s}</div>`;
const gateOptions=chosen=>Object.keys(gates).map(g=>`<option ${chosen===g?"selected":""}>${g}</option>`).join("");
const traces={
  bounce:"0010101111110000",pulse:"0000011000000000",pair:"0011100001110000"
};
function filterContact(trace,required){
  let state=0,streak=0,count=0,first=null;
  const samples=Array.from(trace,(v,t)=>{
    streak=Number(v)===state?0:streak+1;
    if(streak>=required){
      state=Number(v);
      streak=0;
      if(state){count++;first??=t}
    }
    return state;
  });
  return {samples,count,first};
}
function waveform(xs,color){
  const y=v=>Number(v)?6:38;
  const d=xs.map((v,t)=>(t===0?"M0 ":"V")+y(v)+"H"+(t+1)*24).join("");
  return `<svg class="signal" viewBox="0 0 384 44" preserveAspectRatio="none" role="img" aria-label="Samples ${xs.join(" ")}"><path d="${d}" stroke="${color}" stroke-width="2.5" vector-effect="non-scaling-stroke" fill="none"/></svg>`;
}
function debounceView(){
  const trace=traces[$("#sample-type").value];
  const n=Number($("#samples").value);
  const raw=filterContact(trace,1),clean=filterContact(trace,n);
  const wait=clean.first===null?"No rising edge accepted":"First accepted edge at "+clean.first+" ms";
  $("#scope").innerHTML=`<div>Raw signal · ${raw.count} rising ${raw.count===1?"edge":"edges"}</div>${waveform(raw.samples,"#ff8449")}<div>Filtered signal · ${clean.count} counted</div>${waveform(clean.samples,"#68d9c0")}<div class="split"><span>0</span><span>4</span><span>8</span><span>12</span><span>16 ms</span></div>`;
  $(".lab .readout").innerHTML=`<b>${clean.count}</b> ${clean.count===1?"press":"presses"} recorded<br>${wait}`;
}
function ledState(brightness,dual,wasOn){
  if(!dual)return brightness<40;
  return brightness<35 || (brightness<45 && wasOn);
}
function labMarkup(i){
  if(i===0)return `<div class="lab-title">Digital input · 1 ms per sample</div><div class="control-row"><label>Signal <select id="sample-type"><option value="bounce">Contact bounce</option><option value="pulse">Brief pulse</option><option value="pair">Two presses</option></select></label><label>Required samples <select id="samples">${[1,2,3,4,5].map(n=>"<option>"+n+"</option>").join("")}</select></label></div><div id="scope"></div>${message("")}`;
  if(i===1)return `<div class="lab-title">Four-bit number</div><div class="bits">${[8,4,2,1].map(v=>`<div><span>${v} place</span>${labButton("0","bit",`data-weight="${v}" aria-label="${v} place" aria-pressed="false"`)}</div>`).join("")}</div>${message("")}`;
  if(i===2)return `<div class="lab-title">Logic gate tester</div><div class="control-row"><label>Gate <select data-lab-select="gate">${gateOptions("AND")}</select></label>${["A","B"].map(k=>labButton(k+" = 0","gate",`data-input="${k}" aria-pressed="false"`)).join("")}</div>${message("")}<table><caption>Truth table</caption><thead><tr><th>A</th><th>B</th><th>Output</th></tr></thead><tbody></tbody></table>`;
  if(i===3)return `<div class="lab-title">CPU simulator</div><div class="instruction-strip"><code>LOAD 3</code><code>ADD 2</code><code>STORE</code></div><div class="control-row">${labButton("Step","step")}${labButton("Restart","reset")}</div>${message("")}`;
  if(i===4)return `<div class="lab-title">Sensor calibration</div><div>Raw reading 23 °C · Reference 20 °C</div><label class="light-input">Offset (°C)<input type="range" min="-6" max="6" value="0" step="1" id="offset"></label><div class="control-row">${labButton("Write to flash","flash")}${labButton("Cycle power","power")}</div>${message("")}`;
  return `<div class="lab-title">Light controller</div><div class="control-row"><label>Control <select id="mode"><option value="single">Single threshold</option><option value="dual">Hysteresis</option></select></label></div><code id="rule"></code><label class="light-input">Brightness <input type="range" min="0" max="100" value="55" step="1" data-light></label>${message("")}`;
}
let machine;
function startLab(i){
  machine={i,value:0,flash:0,on:false};
  const lab=$(".lab");
  lab.innerHTML=labMarkup(i);
  lab.addEventListener("click",event=>{
    const btn=event.target.closest("[data-lab]");
    if(!btn)return;
    const op=btn.dataset.lab;
    if(op==="step")machine.value++;
    if(op==="flash")machine.flash=Number($("#offset").value);
    if(op==="reset")machine.value=0;
    if(op==="power")$("#offset").value=machine.flash;
    if(op==="bit"||op==="gate"){
      const on=btn.getAttribute("aria-pressed")!=="true";
      btn.setAttribute("aria-pressed",on);
      btn.textContent=(op==="gate"?btn.dataset.input+" = ":"")+(on?1:0);
    }
    updateLab(op);
  });
  lab.addEventListener("input",()=>updateLab());
  updateLab();
}
function updateLab(op){
  const {i,value:n,flash}=machine,out=$(".lab .readout");
  if(i===0)debounceView();
  if(i===1){
    const bits=$$(".bits button").map(b=>Number(b.getAttribute("aria-pressed")==="true"));
    const places=bits.map((bit,k)=>bit*(8>>k)).filter(Boolean);
    const sum=places.reduce((v,p)=>v+p,0);
    out.innerHTML=`<b>${bits.join("")}</b> in binary<br>${places.length?places.join(" + "):0} = <b>${sum}</b> in decimal ${sum===13?" · Target reached!":""}`;
  }
  if(i===2){
    const gate=$(".lab select").value,calc=gates[gate];
    const [a,b]=$$(".lab [data-input]").map(btn=>Number(btn.getAttribute("aria-pressed")==="true"));
    out.innerHTML=`${a} ${gate} ${b} = <b>${calc(a,b)}</b>`;
    $(".lab tbody").innerHTML=pairs.map(([x,y])=>`<tr class="${x===a&&y===b?"current":""}"><td>${x}</td><td>${y}</td><td>${calc(x,y)}</td></tr>`).join("");
  }
  if(i===3){
    $$(".instruction-strip code").forEach((el,k)=>el.classList.toggle("current",k===n));
    $('[data-lab="step"]').disabled=n===3;
    out.innerHTML=`Register <b>${[0,3,5,5][n]}</b> · Memory <b>${n===3?5:0}</b><br>${["Next instruction is LOAD 3.","Loaded 3. Next is ADD 2.","Added 2. Next is STORE.","Stored 5 in memory. Program complete."][n]}`;
  }
  if(i===4){
    const offset=Number($("#offset").value);
    out.innerHTML=`RAM <b>${offset} °C</b> · Flash <b>${flash} °C</b><br>Corrected reading <b>${23+offset} °C</b>${op==="power"?"<br>Restored offset from flash.":op==="flash"?"<br>Offset saved.":""}`;
  }
  if(i===5){
    const v=Number($("[data-light]").value),dual=$("#mode").value==="dual";
    machine.on=ledState(v,dual,machine.on);
    $("#rule").innerHTML=dual?"if (x &lt; 35) LED = ON<br>else if (x &gt;= 45) LED = OFF<br>else keep previous state":"if (x &lt; 40) LED = ON<br>else LED = OFF";
    out.innerHTML=`Brightness x = <b>${v}</b> · <span class="lamp ${machine.on?"lit":""}"></span> LED <b>${machine.on?"ON":"OFF"}</b>${dual&&v>=35&&v<45?"<br>Holding previous state.":""}`;
  }
}

function adderSetup(){
  const el=$("#adder");
  el.innerHTML=`<div class="lab-title">Half adder</div>
    <p>AND needs two ones. OR needs at least one. XOR needs exactly one.</p>
    <div class="control-row"><label>Carry gate <select id="carry-gate">${gateOptions(data.circuit.carry)}</select></label><label>Sum gate <select id="sum-gate">${gateOptions(data.circuit.sum)}</select></label></div>
    <div class="control-row">${labButton("Run all four tests","run")}</div>
    <div id="test-result" aria-live="polite"></div>`;
  el.addEventListener("change",()=>{
    data.circuit={carry:$("#carry-gate").value,sum:$("#sum-gate").value,ran:false};
    save();$("#test-result").textContent="Gates changed. Run the tests again.";
  });
  function run(){
    const {carry,sum}=data.circuit;
    const testRows=pairs.map(([a,b])=>{
      const actual=String(gates[carry](a,b))+gates[sum](a,b);
      return {a,b,actual,expected:padBits(a+b)};
    });
    const count=testRows.filter(t=>t.expected===t.actual).length;
    $("#test-result").innerHTML=`<table><caption>Output bits in carry, sum order</caption><thead><tr><th>A + B</th><th>Expected</th><th>Actual</th><th>Test</th></tr></thead><tbody>${testRows.map(t=>`<tr class="${t.expected===t.actual?"passed":"failed"}"><td>${t.a} + ${t.b}</td><td>${t.expected}</td><td>${t.actual}</td><td>${t.expected===t.actual?"Pass":"Retry"}</td></tr>`).join("")}</tbody></table><div class="readout"><b>${count} of 4 tests passed</b><br>${count===4?"It works! The carry adds 2 and the sum adds 1 whenever their respective bits are on.":"Compare the first digit to check carry, then the second digit to check sum."}</div>`;
    data.circuit.ran=true;save();
  }
  el.querySelector("button").addEventListener("click",run);
  if(data.circuit.ran)run();
}
