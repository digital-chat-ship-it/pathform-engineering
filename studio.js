const Studio=(()=>{
  const book=StudioCourse,models=StudioModel;
  const index=()=>book.findIndex(l=>location.hash===l.hash);
  const stageLabels=["Predict","Design","Apply"];
  const defaults=()=>models.initial.map(c=>({config:{...c},done:[false,false,false],note:"",values:["","",""],stage:0}));
  let n=0,s,lesson,result,inputs,error="",cursor=0;
  const completed=k=>k===undefined?data.studio.reduce((sum,row)=>sum+row.done.filter(Boolean).length,0):data.studio[k].done.filter(Boolean).length;
  const round=(v,precision=2)=>Number(v.toFixed(precision));
  const btn=(act,label,klass="",extra="")=>`<button type="button" data-sim="${act}" class="${klass}" ${extra}>${label}</button>`;
  function init(){
    if(!Array.isArray(data.studio)||data.studio.length!==book.length)data.studio=defaults();
    const ribbon=book.map(l=>`<a href="${l.hash}">${icon(l.icon)}${l.name}</a>`).join("");
    $("#lab-ribbon").innerHTML=ribbon;
    $("#course-ribbon").innerHTML=`<a href="#camera-console" id="go-camera">${icon("chart")}Camera lab</a>`+ribbon;

    const host=$("#studio");
    host.addEventListener("click",handleClick);
    host.addEventListener("input",handleInput);
    host.addEventListener("submit",e=>{e.preventDefault();grade()});
  }
  function mount(k){
    n=k;s=data.studio[k];lesson=book[k];inputs=s.config;cursor=0;
    document.title=lesson.title+" · Advanced labs — Pathform";
    $("#studio").innerHTML=`<div class="wrap lab-container">
      <div class="station-tabs" aria-label="Advanced labs">${book.map((l,i)=>`<a href="${l.hash}" ${i===n?'aria-current="page"':''}>${icon(l.icon)}<span>${l.name}</span><span class="tab-tick" ${completed(i)===3?"":"hidden"}>${icon("check")}</span></a>`).join("")}</div>
      <div class="station-head"><div><h1 id="studio-title" tabindex="-1">${lesson.title}<em>.</em></h1><p>${lesson.sub}</p></div>
      <div class="actions">${btn("manual",icon("book")+"Lab guide","btn") + btn("report",icon("notes")+"My report","btn")}</div></div>
      <div class="station-jump">${btn("jump","Go to checkpoints","text-btn")}</div>
      <div class="station-grid">
        <article class="instrument"><div class="instrument-bar"><h2>${lesson.graph}</h2><div class="lab-tools">${btn("pin","Pin run","text-btn") + btn("reset",icon("restart")+"Reset inputs","text-btn")}</div></div>
          <div id="readings"></div>
          <div id="compare"></div>
          <div id="viewfinder"></div>
          <div id="scrubber"></div>
          <div id="signal-message"></div>
          <div id="tuning">${controls()}</div>
        </article>
        <aside id="challenge" aria-label="Graded checkpoints"></aside>
      </div>
      <div class="lab-journal"><div><h2>Lab notebook</h2><p>${["Which dependencies cost you cycles? Explain why your new schedule is safe.","Compare one and two ways. Which addresses compete for the same set?","What information is lost when you sample too slowly? How would you prevent it?","Why can a larger damping ratio delay settling? Give a measured example.","Defend your chosen batch size. Record one alternative and the limit it exceeded."][k]}</p>
      <p class="note-meta" id="note-status">${stored?"Notes stay in this browser and are included in your report.":"Notes last only for this visit."}</p></div>
      <textarea id="studio-note" aria-label="Lab notes" maxlength="6000" rows="4" placeholder="Record a prediction, an observation and an engineering decision…">${escapeText(s.note)}</textarea></div>
      <div class="lab-end"><a href="#computer-engineering">${icon("chip")} Computer engineering</a>
        ${k<4?`<a href="${book[k+1].hash}">Next lab · ${book[k+1].name} ${icon(book[k+1].icon)}</a>`:btn("report","Review all results","text-btn")}</div>
    </div>`;
    const tab=$(".station-tabs a[aria-current]"),rail=$(".station-tabs");
    rail.scrollLeft=tab.offsetLeft-(rail.clientWidth-tab.offsetWidth)/2;
    renderTask();update();
  }
  function controls(){
    const select=(key,title,values)=>`<label>${title}<select data-control="${key}">${values.map(a=>{
      const [v,label]=Array.isArray(a)?a:[a,a];
      return `<option value="${v}" ${inputs[key]===v?"selected":""}>${label}</option>`
    }).join("")}</select></label>`;
    const slide=(key,title,min,max,step,unit)=>`<label class="slider-control"><span>${title}</span><b id="value-${key}">${inputs[key]}${unit}</b><input type="range" data-control="${key}" min="${min}" max="${max}" step="${step}" value="${inputs[key]}" data-unit="${unit}" aria-label="${title}"></label>`;
    const editor=(label,hint,rows)=>`<div class="source-edit"><label for="source">${label}</label><textarea id="source" spellcheck="false" autocapitalize="characters" maxlength="400" rows="${rows}" aria-describedby="syntax" data-control="text">${escapeText(inputs.text)}</textarea><span id="syntax">${hint}</span></div>`;
    const box=(str)=>`<div class="dials">${str}</div>`;
    if(n===0)return editor("Program","Edit up to eight lines. Use LD, ADD or SUB. The lab guide lists available registers and addresses.",5)+box(select("bypass","Forwarding",[[1,"Enabled"],[0,"Disabled"]])+slide("clock","Clock rate",900,2700,50," MHz"));
    if(n===1)return editor("Byte addresses","Edit the trace to test a pattern. Each run starts with an empty 64-byte cache.",2)+box(select("line","Line size",[[4,"4 bytes"],[8,"8 bytes"],[16,"16 bytes"]])+select("ways","Associativity",[[1,"Direct mapped"],[2,"2-way"],[4,"4-way"]])+slide("penalty","Miss penalty",10,100,5," cycles"));
    if(n===2)return box(slide("tone","Input frequency",50,1500,25," Hz")+slide("rate","Sample rate",250,5000,50," Sa/s")+select("bits","Word length",[[8,"8 bits"],[10,"10 bits"],[12,"12 bits"],[14,"14 bits"],[16,"16 bits"]]));
    if(n===3)return box(slide("z","Damping ratio ζ",.1,1.5,.01,"")+slide("w","Natural frequency ωₙ",2,20,.5," rad/s"));
    return box(select("rate","Frames per second",[1800,2000,2200,2400,2600,2800,3000])+select("batch","Batch size",[8,16,32,64])+select("mhz","CPU clock",[[1,"1 MHz"],[2,"2 MHz"],[4,"4 MHz"],[8,"8 MHz"]])+select("bypass","CPU schedule",[[0,"Baseline"],[1,"Reordered + forwarding"]])+select("ways","Cache",[[1,"Direct mapped"],[2,"2-way"]]));
  }
  function metrics(k,r,c){
    switch(k){
      case 0:return [["Cycles",r.cycles],["Stalls",r.stalls],["Run time",round(r.ns)+" ns"],["Cycles / instr.",round(r.cpi)]];
      case 1:return [["Hit rate",round(r.ratio*100)+"%"],["Misses",r.count-r.hits],["Sets",r.sets],["Avg. cycles",round(r.avg)]];
      case 2:return [["Apparent tone",r.folded+" Hz"],["Nyquist limit",r.nyquist+" Hz"],["Payload",round(r.stream)+" kbit/s"]];
      case 3:return [["Overshoot",round(r.over)+"%"],["Settling time",round(r.settle,3)+" s"],["Peak time",r.peak?round(r.peak,3)+" s":"None"]];
      case 4:return [["CPU load",round(r.load)+"%"],["Latency",round(r.latency)+" ms"],["Memory",r.bytes+" B"],["Cost",r.cost+" pts"]];
    }
  }
  function update(){
    error="";
    try{result=models.run[n](inputs)}catch(e){error=e.message;result=null}
    const pin=$('[data-sim="pin"]');
    pin.disabled=!!error&&!s.pinned;
    pin.textContent=s.pinned?"Unpin run":"Pin run";
    pin.setAttribute("aria-pressed",!!s.pinned);
    const ref=s.pinned?metrics(n,models.run[n](s.pinned),s.pinned):null;
    $("#compare").innerHTML=ref?`<span>Change inputs to compare with your pinned run.</span>${btn("recall","Restore pinned run","text-btn")}`:"";
    const source=$("#source");if(source)source.setAttribute("aria-invalid",!!error);
    if(error){
      $("#readings").innerHTML="";$("#scrubber").innerHTML="";$("#signal-message").innerHTML="";
      $("#viewfinder").innerHTML=`<p role="alert" class="lab-alert">${escapeText(error)}</p>`;
    }else{
      $("#readings").innerHTML=metrics(n,result,inputs).map(([name,v],i)=>`<div><span>${name}</span><strong>${v}</strong>${ref?`<small class="${ref[i][1]!==v?"different":""}">Pinned ${ref[i][1]}</small>`:""}</div>`).join("");
      cursor=Math.min(cursor||[4,3,0,0,0][n],result.cycles||result.count||0);
      if(n<2){
        const label=n?"Read":"Cycle",max=n?result.count:result.cycles;
        $("#scrubber").innerHTML=`<label><span id="scrub-label">${label} ${cursor} / ${max}</span><input id="scrub" aria-label="Inspect ${label.toLowerCase()}" type="range" min="1" max="${max}" step="1" value="${cursor}"></label>`;
      }else $("#scrubber").innerHTML="";
      draw();
    }
    liveChecks();
  }
  function draw(){
    const [graph,comment]=[timeline,cacheTrace,signalChart,stepChart,batchChart][n](result,inputs);
    $("#viewfinder").innerHTML=graph;
    $("#signal-message").innerHTML=comment;
    if(n<2){
      $("#scrub-label").textContent=(n?"Read ":"Cycle ")+cursor+" / "+(n?result.count:result.cycles);
      $("#scrub").value=cursor;
      const active=$(".pipeline-table button.lit"),holder=$(".pipeline-scroll");
      if(active&&holder&&active.offsetLeft+active.offsetWidth>holder.clientWidth-12)holder.scrollLeft=active.offsetLeft-holder.clientWidth*.62;
    }
  }
  function timeline(r,c){
    const marks=[["F","Fetch"],["D","Decode"],["X","Execute"],["M","Memory"],["W","Write"],["S","Stall"]];
    const head=Array.from({length:r.cycles},(_,j)=>btn("seek",j+1,cursor===j+1?"lit":"","data-pos="+(j+1)+' aria-label="Cycle '+(j+1)+'"')).join("");
    let wait;
    const rows=r.rows.map(row=>{
      const cells=Array.from({length:r.cycles},(_,j)=>{
        const t=j+1;
        const l=t===row.fetch?"F":t===row.fetch+1?"D":t>row.fetch+1&&t<row.ex?"S":(["X","M","W"][t-row.ex]||"");
        if(l==="S"&&t===cursor)wait=row;
        return `<span class="slot ${l} ${t===cursor?"lit":""}">${l}</span>`;
      }).join("");
      return `<b>${row.name.replaceAll(", ",",")}</b>${cells}`;
    }).join("");
    const op=r.rows.find(x=>x.ex===cursor),wb=r.rows.find(x=>x.ex+2===cursor);
    const info=wait?`Instruction ${wait.id} is waiting for R${wait.reg} from instruction ${wait.waitFor.id}.${c.bypass?" Load data arrives after memory access.":" Decode needs the value at writeback."}`:
      (op?`Instruction ${op.id} enters execute. `:"")+(wb?`Write R${wb.d} = ${wb.value}. `:"")+(!op&&!wb?"No instruction enters execute in this cycle.":"");
    return [`<div class="pipeline-scroll" tabindex="0" role="region" aria-label="Pipeline by cycle, scroll horizontally to inspect longer programs"><div class="pipeline-table" style="--len:${r.cycles}"><b>Cycle</b>${head}${rows}</div></div>
      <div class="legend">${marks.map(([code,text])=>`<span><i class="${code}"></i>${text}</span>`).join("")}</div>`,
      `<b>Cycle ${cursor}</b> · ${info}<div class="regfile" aria-label="Final register values"><span>Final</span>${r.regs.map((v,i)=>`<span>R${i} <b>${v}</b></span>`).join("")}</div>`];
  }
  function cacheTrace(r,c){
    const t=r.trace[cursor-1];
    const row=r.trace.map((a,i)=>btn("seek",`<span>${a.addr}</span><b>${a.hit?"H":"M"}</b>`,(a.hit?"hit":"miss")+(cursor===i+1?" lit":""),`data-pos="${i+1}" aria-label="Read ${a.step}, address ${a.addr}, ${a.hit?"hit":"miss"}"`)).join("");
    const tagBits=16-Math.log2(r.sets)-Math.log2(c.line);
    const field=(v,len,name)=>`<div><small>${name} · ${v}</small><b>${len?v.toString(2).padStart(len,"0"):"—"}</b></div>`;
    return [`<div class="trace-list">${row}</div><div class="legend"><span><i class="W"></i>H · Hit</span><span><i class="S"></i>M · Miss</span></div>
    <div class="address">${field(t.tag,tagBits,"Tag")}${field(t.set,Math.log2(r.sets),"Set")}${field(t.offset,Math.log2(c.line),"Offset")}</div>`,
    `<b>Read ${cursor} · ${t.hit?"Hit":t.first?"First access to block":"Miss"}</b> · Byte ${t.addr} belongs to block ${t.block}. ${t.evicted!==null?"Evicted tag "+t.evicted+".":""} Set ${t.set} now holds ${t.group.map(k=>"tag "+k).join(", ")} in most-recent-first order.${r.sets===1?" A single set needs no index bits.":""}`];
  }

  // A shared coordinate transform keeps sample markers and curves aligned at any size.
  function chart(end,lo,hi,ticks,unit,render,desc){
    const width=Math.max(280,$("#viewfinder").clientWidth-38),h=252,w=width-74,
      X=x=>42+x/end*w,Y=y=>h-32-(y-lo)/(hi-lo)*(h-54);
    const line=(f,color,dash="",size=2.2)=>{
      const d=Array.from({length:1201},(_,i)=>{const t=i*end/1200;return (i?"L":"M")+X(t).toFixed(2)+" "+Y(f(t)).toFixed(2)}).join("");
      return `<path d="${d}" stroke="${color}" stroke-dasharray="${dash}" stroke-width="${size}" fill="none"/>`;
    };
    const grid=ticks.map(y=>`<path d="M42 ${Y(y)}h${w}"/><text x="31" y="${Y(y)+5}" text-anchor="end">${y}</text>`).join("")+
      Array.from({length:5},(_,j)=>`<path d="M${X(end*j/4)} 22V${h-32}"/><text x="${X(end*j/4)}" y="${h-7}" text-anchor="middle">${round(end*j/4,3)}${j===4?" "+unit:""}</text>`).join("");
    return `<svg class="scope-plot" viewBox="0 0 ${width} ${h}" role="img" aria-label="${desc}"><g class="plot-grid">${grid}</g>${render(X,Y,line,w)}</svg>`;
  }
  const legend=items=>`<div class="legend">${items.map(([c,l])=>`<span><i style="background:${c}"></i>${l}</span>`).join("")}</div>`;
  function signalChart(r,c){
    const cos=(hz,t)=>Math.cos(2*Math.PI*hz*t/1000),end=12;
    const plot=chart(end,-1.15,1.15,[-1,-.5,0,.5,1],"ms",(x,y,path)=>{
      const dots=Array.from({length:Math.floor(c.rate*end/1000)+1},(_,i)=>{
        const t=1000*i/c.rate,yy=y(cos(c.tone,t));
        return `<path d="M${x(t)} ${y(0)}V${yy}" stroke="#accbef" stroke-width="1" opacity=".4"/><circle cx="${x(t)}" cy="${yy}" r="3.5" fill="#eff8ff" stroke="#112233" stroke-width="1.3"/>`
      }).join("");
      return path(t=>cos(c.tone,t),"#ff8043")+path(t=>cos(r.folded,t),"#56d8c5","7 5",2)+dots;
    },`Input ${c.tone} Hz and apparent ${r.folded} Hz. The curves match at all sample points.`);
    return [plot+legend([["#ff8043","Input · "+c.tone+" Hz"],["#56d8c5","Apparent · "+r.folded+" Hz"],["white","Samples"]]),
      r.margin>0?`<b>Below Nyquist</b> · ${r.margin} Hz of headroom. Both ideal curves coincide. The payload includes both channels.`:r.margin===0?"<b>At the limit</b> · Two samples per cycle. Other phases may be lost. Increase the rate.":`<b>Aliasing</b> · The input is ${-r.margin} Hz above the limit. Both curves pass through precisely the same samples.`];
  }
  function stepChart(r,c){
    const p=chart(r.span,0,1.8,[0,.5,1,1.5],"s",(x,y,path,w)=>{
      const dot=r.peak&&r.peak<=r.span?`<circle cx="${x(r.peak)}" cy="${y(1+r.over/100)}" r="4" fill="#ff8259"/>`:"";
      return `<rect x="42" width="${w}" y="${y(1.02)}" height="${y(.98)-y(1.02)}" fill="#6bebcc" opacity=".36"/><path d="M42 ${y(1)}h${w}" stroke="#62d8c2" stroke-dasharray="6 5"/><path d="M${x(r.settle)} 22V220" stroke="#9abffa" stroke-dasharray="4 4"/>${path(r.y,"#ff8845","",2.8)}${dot}`;
    },`Step response with ${round(r.over)} percent overshoot and ${r.settle} seconds to settle.`);
    const kind=c.z===1?"Critically damped":c.z>1?"Overdamped":"Underdamped";
    return [p+legend([["#ff8845","Position"],["#62d8c2","Target ±2%"],["#9abffa","Settling time"]]),`<b>${kind}</b> · ${r.peak?"First peak at "+round(r.peak,3)+" s.":"No oscillation."} The last value outside the tolerance band occurs at ${round(r.settle-.001,3)} s. The horizontal axis rescales with settling time.`];
  }
  function batchChart(r,c){
    const max=Math.max(Math.max(r.latency,2*r.collect)+r.work,14)*1.06,pc=x=>100*x/max;
    const block=(t,w,cl,label)=>`<span class="${cl}" style="left:${pc(t)}%;width:${pc(w)}%" title="${label} · ${round(w,3)} ms">${pc(w)>13?label:""}</span>`;
    const marker=`<i style="left:${pc(14)}%"></i>`;
    return [`<div class="batch-plot">
      <div>Input buffers · ${round(r.collect,3)} ms per batch</div><div class="rail">${block(0,r.collect,"fill-a","Fill A")+block(r.collect,r.collect,"fill-b","Fill B")+marker}</div>
      <div>CPU · ${r.cycles.toLocaleString("en-US")} cycles per batch</div><div class="rail">${block(r.collect,r.work,"work-a","Run A")+block(Math.max(r.latency,2*r.collect),r.work,"work-b","Run B")+marker}</div>
      <div class="split"><span>0 ms</span><span>${round(max)} ms</span></div></div>`+legend([["#5ccab8","Collection"],["#fc8245","Processing"],["#f7eee0","14 ms deadline"]]),
      `<b>${r.load>100?"Backlog grows":r.load>80?"Reserve too small":"CPU reserve met"}</b> · ${r.instructions} cycles per kernel, ${r.hit*100}% cache hits. ${r.per} cycles/frame. Collect for ${round(r.collect,3)} ms and process for ${round(r.work,3)} ms.${r.load>100?" The second run is delayed.":""}`];
  }
  function renderTask(){
    const p=s.stage,d=p===1,t=[lesson.predict,lesson.design,lesson.review][p];
    $("#challenge").innerHTML=`<div class="checkpoint-header"><h2>Checkpoints</h2><span id="tally"></span></div>
      <div class="checkpoint-steps">${stageLabels.map((name,i)=>btn("stage",`<span>${i+1}</span>${name}`,"",`data-pos="${i}" aria-pressed="${p===i}"`)).join("")}</div>
      <div class="objective">
        <h3>${t[0]}</h3><p>${t[1]}</p>
        <form id="checkpoint-form">${d?'<div id="criteria"></div>':`<label class="response-input"><input type="text" placeholder="Your answer" inputmode="decimal" required maxlength="24" autocomplete="off" aria-label="Your answer in ${t[2]}" value="${escapeText(s.values[p])}"><span>${t[2]}</span></label>`}
        <button class="btn primary">${d?"Check design":"Check answer"}</button></form>
        <div id="sim-feedback" aria-live="polite"></div>
        <details class="explanation"><summary>Hint ${icon("down")}</summary><p>${t.at(-2)}</p></details>
        <details class="explanation"><summary>Worked solution ${icon("down")}</summary><p>${t.at(-1)}</p></details>
      </div>`;
    tally();liveChecks();
    if(s.done[p])passed(true);
  }
  function tally(){
    $("#tally").textContent=completed(n)+" / 3 passed";
    $$(".checkpoint-steps button").forEach((b,j)=>{
      b.classList.toggle("cleared",s.done[j]);
      b.setAttribute("aria-label",stageLabels[j]+(s.done[j]?", passed":""));
      b.querySelector("span").innerHTML=s.done[j]?icon("check"):j+1;
    });
    $(".station-tabs [aria-current] .tab-tick").hidden=completed(n)!==3;
  }
  function liveChecks(){
    if(!$("#criteria"))return;
    $("#criteria").innerHTML=error||!result?"<p>Fix the input to check the design.</p>":lesson.checks(inputs,result).map(([label,ok])=>`<div class="criterion ${ok?"clear":""}"><span aria-label="${ok?"Met":"Unmet"}">${icon(ok?"complete":"circle")}</span>${label}</div>`).join("");
  }
  function passed(saved=false){
    const k=s.stage;
    let nextStage=[1,2,3].map(i=>(k+i)%3).find(i=>!s.done[i]);
    const nextLab=book.find((l,i)=>i>n&&completed(i)<3)||book.find((l,i)=>i<n&&completed(i)<3);
    const proceed=nextStage!==undefined?btn("stage","Next · "+stageLabels[nextStage],"btn dark","data-pos="+nextStage):
      nextLab?`<a href="${nextLab.hash}" class="btn dark">Next · ${nextLab.name}</a>`:btn("report","View completed report","btn dark");
    const context=k===1?(saved?"Your last passing design is in My report. Change any input and check again to update it.":"Design recorded. Your settings and measurements are in My report."):[lesson.predict,null,lesson.review][k].at(-1);
    $("#sim-feedback").innerHTML=`<div class="success-msg"><b>${saved?(k===1?"Previous design saved":"Checkpoint passed"):k===1?"All limits met":"Correct"}</b><p>${context}</p>${proceed}</div>`;
  }
  function grade(){
    const k=s.stage,feedback=$("#sim-feedback");
    if(k===1){
      const misses=result?lesson.checks(inputs,result).filter(x=>!x[1]):[];
      if(!result||misses.length){
        feedback.textContent=error||`${misses.length} ${misses.length===1?"requirement needs":"requirements need"} work. First unmet limit — ${misses[0][0]}.`;
        return;
      }
      s.best={...inputs};
    }else{
      const raw=$(".response-input input").value.trim().replace("−","-");
      if(!/^[+\-]?(?:\d+\.?\d*|\.\d+)$/.test(raw)){
        feedback.textContent="Enter a number without the unit or a thousands separator.";return;
      }
      const t=k===0?lesson.predict:lesson.review;
      if(Math.abs(Number(raw)-t[3])>1e-6){
        feedback.textContent=(Number(raw)>t[3]?"Too high. ":"Too low. ")+t.at(-2);return;
      }
      s.values[k]=raw;
    }
    s.done[k]=true;
    save();tally();passed();
  }
  function manual(){
    show("Advanced labs · Lab guide",lesson.title,`<p class="lead">${lesson.prep}</p>
      ${lesson.notes.map(([h,b,eq])=>`<h3>${h}</h3><p>${b}</p><div class="formula">${eq}</div>`).join("")}
      <a class="row" href="${lesson.url}" ${lesson.url.startsWith("#")?"data-studio-link":'target="_blank" rel="noopener noreferrer"'}>${icon("book")}<strong>${lesson.reading}</strong></a>
      <button class="btn primary" data-do="close">Back to lab</button>`);
  }
  function reportText(){
    const labels={text:"Input",bypass:"Forwarding (0 off, 1 on)",clock:"Clock (MHz)",ways:"Ways",line:"Line (bytes)",penalty:"Miss penalty (cycles)",tone:"Input (Hz)",rate:"Rate per channel (Hz)",bits:"Bits",z:"Damping ratio",w:"Natural frequency (rad/s)",batch:"Batch (frames)",mhz:"CPU (MHz)"};
    const out=["Pathform  /  Advanced engineering labs",completed()+" of 15 checkpoints passed",""];
    book.forEach((l,i)=>{
      const d=data.studio[i];
      out.push(l.title.toUpperCase(),l.sub);
      [l.predict,l.design,l.review].forEach((t,j)=>{
        out.push("","["+(d.done[j]?"Passed":"Open")+"] "+t[0],t[1]);
        if(j!==1&&d.done[j])out.push("Answer = "+d.values[j]+" "+t[2],t.at(-1));
        if(j===1&&d.best){
          const c=d.best,r=models.run[i](c);
          out.push("Last passing design",...Object.entries(c).map(([key,val])=>labels[key]+" = "+val),...metrics(i,r,c).map(([label,value])=>label+" = "+value));
          if(i===0)out.push("Final registers R0–R7 = "+r.regs.join(", "));
          if(i===4)out.push("Batch cycles = "+r.cycles,"Collection = "+round(r.collect,3)+" ms","CPU work = "+round(r.work,3)+" ms");
        }
      });
      if(d.pinned){
        const run=models.run[i](d.pinned);
        out.push("","Pinned run for comparison",...Object.entries(d.pinned).map(([key,val])=>labels[key]+" = "+val),...metrics(i,run,d.pinned).map(([label,value])=>label+" = "+value));
      }
      out.push("","Observations",d.note||"No notes yet.","","Source material",l.url.startsWith("#")?"See Sampling & aliasing":l.url,"");
    });
    return out.join("\n");
  }
  function report(){
    show("Advanced labs · My report","Lab report",`<p class="lead">${completed()} of 15 checkpoints passed. Your report includes correct answers, the last passing design for each lab and your notes.</p>
      <div class="actions"><button id="export-labs" class="btn primary">Save report (.txt)</button>${s.best?'<button class="btn" id="restore-run">Restore passing design</button>':""}</div>
      <pre class="report-preview">${escapeText(reportText())}</pre>`);
    $("#export-labs").onclick=()=>{
      const url=URL.createObjectURL(new Blob([reportText()],{type:"text/plain;charset=utf-8"}));
      const a=document.createElement("a");a.href=url;a.download="Pathform-lab-report.txt";a.click();
      setTimeout(()=>URL.revokeObjectURL(url),5000);
    };
    if($("#restore-run"))$("#restore-run").onclick=()=>{panel.close();s.stage=1;reset(s.best)};
  }
  function reset(values){
    inputs=s.config={...values};cursor=0;
    $("#tuning").innerHTML=controls();update();renderTask();save();
  }
  function handleClick(e){
    const b=e.target.closest("[data-sim]");if(!b)return;
    switch(b.dataset.sim){
      case "seek":cursor=Number(b.dataset.pos);draw();$(`#viewfinder button[data-pos="${cursor}"]`)?.focus({preventScroll:true});break;
      case "manual":manual();break;
      case "jump":$("#challenge").scrollIntoView({block:"start"});$(".checkpoint-steps [aria-pressed=true]").focus({preventScroll:true});break;
      case "report":report();break;
      case "reset":reset(models.initial[n]);break;
      case "pin":
        if(s.pinned)delete s.pinned;
        else if(result)s.pinned={...inputs};
        save();update();break;
      case "recall":reset(s.pinned);break;
      case "stage":{
        const move=b.closest(".success-msg");
        s.stage=Number(b.dataset.pos);save();renderTask();
        $(".checkpoint-steps button[aria-pressed=true]").focus({preventScroll:true});
        if(move)$("#challenge").scrollIntoView({block:"nearest"});
        break;
      }
    }
  }
  function handleInput(e){
    const t=e.target;
    if(t.id==="studio-note"){
      s.note=t.value;save();
      $("#note-status").textContent=stored?"Saved in this browser. Included in your report.":"Notes will last only for this visit.";
    }else if(t.id==="scrub"){
      cursor=Number(t.value);draw();

    }else if(t.dataset.control){
      const key=t.dataset.control;
      inputs[key]=key==="text"?t.value:Number(t.value);
      if(t.type==="range")$("#value-"+key).textContent=t.value+t.dataset.unit;
      if(s.stage===1)$("#sim-feedback").innerHTML="";
      update();save();
    }else if(t.closest(".response-input"))$("#sim-feedback").innerHTML="";
  }
  let frame;
  window.addEventListener("resize",()=>{
    if(index()===n&&result&&(n===2||n===3)){
      cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(index()===n&&result)draw()});
    }
  });
  return {init,index,mount,completed};
})();
