// Steady-state, independent pipeline stages. The 16-bit buffer assumption is separate
// from the tightly packed 12-bit data stream on the physical link.
function pipelineModel({pixels,fps,clock,cycles,link,ram}){
  const stages=[
    {name:"Processor",demand:pixels*fps*cycles/1e6,capacity:clock,unit:"MHz"},
    {name:"Data link",demand:pixels*fps*12/1e6,capacity:link*.8,unit:"Mbit/s"},
    {name:"Frame buffers",demand:2*pixels*2/1048576,capacity:ram,unit:"MiB"}
  ];
  const maxFPS=Math.min(clock*1e6/(cycles*pixels),link*.8e6/(pixels*12));
  const score=clock/50 + link/100 + ram + (24-cycles)*.75;
  const fits=stages.every(s=>s.demand<=s.capacity);
  const goal=passesTarget(pixels,fps,score,fits);
  return {stages,maxFPS,score,fits,goal};
}
function passesTarget(pixels,fps,score,fits){return pixels>=1280*720&&fps>=40&&score<=38&&fits}
const cameraDefaults={pixels:921600,fps:40,clock:500,cycles:20,link:480,ram:4};
const cameraKeys=Object.keys(cameraDefaults);
function setupCamera(){
  const el=$("#camera-console");
  el.innerHTML=`<div class="console-top"><div><div class="eyebrow">System design lab</div><h2 tabindex="-1" id="camera-name">Camera pipeline</h2></div>
    <button class="btn" id="baseline">Reset lab</button></div>
    <p class="sub">Capture a conveyor at 2 m/s so a part moves at most 5 cm between frames. Deliver at least 40 frames/s at 1280 × 720 or higher, within 38 cost points. Keep every stage within capacity.</p>
    <div class="console-grid">
      <form class="controls" id="camera-controls" aria-label="Camera parameters">
        <label>Resolution<select name="pixels"><option value="307200">640 × 480</option><option value="921600">1280 × 720</option><option value="2073600">1920 × 1080</option></select></label>
        <label>Data link<select name="link"><option value="240">240 Mbit/s</option><option value="480">480 Mbit/s</option><option value="600">600 Mbit/s</option><option value="1000">1,000 Mbit/s</option><option value="2000">2,000 Mbit/s</option></select></label>
        <label>Memory<select name="ram"><option value="2">2 MiB</option><option value="4">4 MiB</option><option value="8">8 MiB</option><option value="16">16 MiB</option></select></label>
        <label class="dial">Frame rate <span id="read-fps"></span><input aria-label="Frame rate" name="fps" type="range" min="15" max="60" step="1"></label>
        <label class="dial">CPU clock <span id="read-clock"></span><input aria-label="CPU clock" name="clock" type="range" min="200" max="1200" step="50"></label>
        <label class="dial">Cycles per pixel <span id="read-cycles"></span><input aria-label="Cycles per pixel" name="cycles" type="range" min="8" max="24" step="1"></label>
      </form>
      <div class="telemetry"><div id="utilization"></div><div id="verdict" role="status"></div></div>
    </div>
    <details class="explanation"><summary>Model, formulas and assumptions ${icon("down")}</summary>
      <p>Assume an ideal sensor, concurrent processing and transmission, and no scaling or compression. This exercise estimates sustained rates. It does not model exposure, queueing delays or heat.</p>
      <p>Pixel rate equals pixels per frame × frames per second. Multiply by cycles per pixel for required cycles/s. Divide by one million for MHz. Lower cycle counts model more optimization effort.</p>
      <p>Each pixel uses 12 tightly packed bits on the link. Image data can use 80% of the rated link speed. Two full frame buffers each store one 16-bit word per pixel, so total memory is 4 × pixels per frame ÷ 1,048,576 MiB.</p>
      <p>The cost model uses fictional points to force trade-offs. Add CPU MHz ÷ 50, rated link Mbit/s ÷ 100, memory in MiB and 0.75 × (24 − cycles per pixel).</p>
      <p id="camera-math"></p>
    </details>
    <details class="explanation"><summary>Design hint ${icon("down")}</summary><p>Start at the minimum resolution and frame rate. Divide the image data rate by 0.8 to find the minimum rated link. Try fewer cycles per pixel before increasing the clock. Compare the cost of the two approaches.</p></details>
    <details class="explanation"><summary>One working configuration ${icon("down")}</summary><p>At 1280 × 720 and 40 fps, the stream has 36.864 million pixels/s. At 16 cycles per pixel it needs 589.824 MHz, so 600 MHz works. It needs 442.368 Mbit/s of payload. A 600 Mbit/s link provides 480 Mbit/s. Two buffers use 3.515625 MiB, so select 4 MiB. The total cost is 12 + 6 + 4 + 6 = 28 points. Can you spend less?</p></details>`;
  const form=$("#camera-controls");
  function set(vals){
    for(const k of cameraKeys)form.elements.namedItem(k).value=String(vals[k]);
    refresh();
  }
  function refresh(){
    const values=Object.fromEntries(cameraKeys.map(k=>[k,Number(form.elements.namedItem(k).value)]));
    const {pixels,fps,clock,cycles,link,ram}=values;
    const {stages,maxFPS,score,goal}=pipelineModel(values);
    const fixed=n=>Number(n.toFixed(2));
    $("#read-fps").textContent=fps+" fps";
    $("#read-clock").textContent=clock+" MHz";
    $("#read-cycles").textContent=cycles;
    for(const k of ["fps","clock","cycles"])form.elements.namedItem(k).setAttribute("aria-valuetext",$("#read-"+k).textContent);
    $("#utilization").innerHTML=stages.map(({name,demand,capacity,unit})=>`<div class="load ${demand>capacity?"over":""}"><div class="split"><strong>${name}</strong><b>${fixed(demand/capacity*100)}%</b></div><div class="track"><i style="width:${Math.min(100,demand/capacity*100)}%"></i></div><div>${fixed(demand)} of ${capacity} ${unit} ${demand>capacity?"· Over capacity":""}</div></div>`).join("");
    const pending=[pixels<921600?"Increase resolution.":"",fps<40?"Increase frame rate.":"",score>38?"Reduce cost.":"",...stages.filter(s=>s.demand>s.capacity).map(s=>s.name+" over capacity.")].filter(Boolean);
    $("#verdict").innerHTML=`<div class="split"><b>Cost ${fixed(score)} / 38</b><b>${stages[2].demand>ram?"Insufficient RAM":Math.floor(maxFPS)+" fps max"}</b></div>
      <p class="${goal?"done":"attention"}">${goal?"Design meets all constraints.":pending.join(" ")}</p>`;
    $("#camera-math").textContent=`Your design processes ${pixels.toLocaleString("en-US")} × ${fps} = ${(pixels*fps).toLocaleString("en-US")} pixels/s. The clock and data link support up to ${fixed(clock*1e6/(cycles*pixels))} and ${fixed(link*0.8e6/(12*pixels))} fps respectively. The lower rate limits throughput if both buffers fit.`;
    data.camera=values;
    if(goal)data.cameraSolved=true;
    save();
  }
  form.addEventListener("input",refresh);
  $("#baseline").addEventListener("click",()=>set(cameraDefaults));
  set(data.camera||cameraDefaults);
}
function openCamera(){
  if(panel.open)panel.close();
  if(location.hash!==courseHash){location.hash=courseHash;return}
  $("#camera-name").focus({preventScroll:true});
  $("#camera-console").scrollIntoView({block:"start"});
}
