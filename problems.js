// Each exercise has two independent parameter sets. All calculations use SI unless specified.
function problemData(v){
  const pick=(a,b)=>v?b:a;
  const p=(title,concept,question,unit,answer,hint,solution)=>({title,concept,question,unit,answer,hint,solution});
  const torque=pick(24,48), rpm=pick(1500,1800),teeth=pick(18,24),load=pick(6,8);
  const span=pick(8,10), pos=pick(3,4), force=pick(12,18);
  const voltage=pick(12,18),r1=pick(2,3),r2=pick(4,6),c=pick(100,220);
  const files=pick(64,128),speed=pick(4,8), utilization=pick(60,80);
  const airspeed=pick(50,60),area=pick(14,16),mass=pick(600,800);
  const feed=pick(120,160),x=pick(0.12,0.16),cold=pick(20,15);
  const rain=pick(24,36),hectare=pick(2,3),flow=pick(250,400);
  const freq=pick(250,500),channels=pick(4,6),samples=pick(32,48);
  const byte=pick(214,183),logic=pick(2.8,3.8),n=pick(4,8),rate=pick(2.4,3.2),width=pick(640,800),height=pick(480,600),hits=pick(94,96);
  return [
    [
      p("Gear reduction","Meshed gear teeth move past the contact point at the same rate. A larger driven gear makes fewer revolutions. Ignore losses and report the magnitude of the speed.",
        `A ${teeth}-tooth pinion turns at ${rpm} rpm and drives a 72-tooth gear. What is the output speed?`,"rpm",rpm*teeth/72,
        "Match teeth per minute at both gears.","The input passes "+rpm*teeth+" teeth per minute. Divide by 72 teeth per output revolution. The output turns opposite to the input for two external gears."),
      p("Power at the shaft","Work over one revolution is torque multiplied by 2π radians. Mechanical power is work per second, so shaft speed must be expressed in radians per second.",
        `A motor supplies ${torque} N·m at ${rpm} rpm. If its efficiency is 88%, how much electrical input power does it draw?`,"kW",torque*2*Math.PI*rpm/60/0.88/1000,
        "Pout = τω. Efficiency equals output power divided by input power.",`Convert speed to ω = 2π × ${rpm} / 60. Multiply by ${torque} to get shaft power in watts. Divide by 0.88 to allow for losses, then by 1,000 for kilowatts.`),
      p("Axial deformation","For a uniform straight bar in its linear elastic range, strain equals stress divided by Young’s modulus. The extension is strain multiplied by the original length.",
        `A steel bar is 1,500 mm long with a 60 mm² cross-section. For an axial tension of ${load} kN and E = 200 GPa, find the extension.`,"mm",load*1000*1500/(60*200000),
        "Use ΔL = FL/(AE). Work in newtons and millimetres. 1 GPa = 1,000 N/mm².",`Force is ${load*1000} N. Stress is ${load*1000} / 60 N/mm². Divide by 200,000 N/mm², then multiply by 1,500 mm. This model neglects temperature change and assumes a uniform cross-section.`)
    ],[
      p("Support reactions","A simply supported beam in static equilibrium has zero net vertical force and zero net moment. Taking moments about one support removes its reaction from the moment equation.",
        `A weightless beam spans ${span} m. A ${force} kN downward load sits ${pos} m from the left end. Find the upward reaction at the right support.`,"kN",force*pos/span,
        "Balance clockwise and counterclockwise moments about the left end.",`The load produces ${force} × ${pos} = ${force*pos} kN·m. The right reaction acts over ${span} m, so divide the load moment by ${span}. Check that both reactions sum to ${force} kN.`),
      p("Peak bending moment","For a simply supported beam under a uniform load across its entire span, the shear force reaches zero at midspan. That is where the positive bending moment peaks.",
        `A beam of span ${span} m carries a uniform ${load} kN/m. What is the maximum bending moment?`,"kN·m",load*span*span/8,
        "Find the reaction wL/2. Cut the beam at midspan and balance moments on the left half.",`Each support carries ${load*span/2} kN. At midspan, subtract the moment of the distributed load on half the span from the reaction moment. M = (wL/2)(L/2) − (wL/2)(L/4) = wL²/8. Substitute w = ${load}, L = ${span}.`),
      p("Elastic beam deflection","The second moment of area I describes how a cross-section resists bending. Under a centre point load on a simply supported beam, ideal small-deflection theory gives δ = PL³/(48EI).",
        `Use a central load of ${force} kN, a ${span} m span, E = 200 GPa and I = 8 × 10⁻⁵ m⁴. Estimate the midpoint deflection in millimetres. Ignore self-weight.`,"mm",force*1000*span**3/(48*200e9*8e-5)*1000,
        "Use metres and newtons through the calculation. Convert the final displacement to mm.",`Substitute P = ${force*1000} N, L = ${span} m and EI = 16,000,000 N·m². Divide PL³ by 48EI and multiply by 1,000. The cube on L makes span especially important.`)
    ],[
      p("Voltage divider","Two series resistors carry the same current. For an ideal source and no load at the tap, the voltage across a resistor is proportional to its share of the total resistance.",
        `An ideal ${voltage} V supply feeds ${r1} kΩ and ${r2} kΩ in series. What voltage appears across the ${r2} kΩ resistor?`,"V",voltage*r2/(r1+r2),
        "Use Vout = Vin × R₂/(R₁ + R₂).",`The total resistance is ${r1+r2} kΩ. Current is ${voltage} / ${r1+r2} = 2 mA. Multiply by ${r2} kΩ to get the voltage across the lower resistor.`),
      p("A loaded divider","Measuring or using a voltage can change it. A load connected across the lower resistor creates a parallel resistance.",
        `Connect a ${r2} kΩ load across the lower ${r2} kΩ resistor. The upper resistor is ${r1} kΩ and Vin = ${voltage} V. Find the new output.`,"V",voltage/2,
        "Two equal resistors in parallel have half the resistance of either one.",`The lower equivalent is ${r2/2} kΩ. This equals the upper ${r1} kΩ, so the two parts share the supply equally. The loaded output drops from two-thirds to one-half of Vin.`),
      p("Capacitor charging time","For an initially uncharged capacitor in an ideal series RC circuit, the voltage follows V(t) = Vs(1 − e^(−t/RC)). Each time constant RC reduces the remaining gap by a factor of e.",
        `A ${c} µF capacitor charges through a ${r1} kΩ resistor. How many milliseconds does it take to reach 90% of the supply voltage?`,"ms",r1*c*Math.log(10),
        "Isolate the exponential and take the natural logarithm. A kΩ times a µF equals a millisecond.",`Set 0.9 = 1 − e^(−t/RC). Then −t/RC = ln(0.1). The time constant is ${r1*c} ms, so t = ${r1*c} × ln(10) ms.`)
    ],[
      p("Binary search cost","A binary search compares a target with the middle element of a sorted array, then discards at least half the remaining candidates. Count one three-way comparison per visited element.",
        `An array contains ${files-1} sorted keys. What is the maximum number of comparisons needed for a successful binary search?`,"comparisons",Math.log2(files),
        "A perfectly balanced tree with h levels has 2ʰ − 1 keys.",`Solve 2ʰ − 1 = ${files-1}. Add one, then count how many times you can halve ${files} before you reach 1. This includes the initial comparison.`),
      p("Parallel speedup","Amdahl’s law limits speedup when only part of a program can run in parallel. Normalize the original run time to 1 and split it into serial and parallel work.",
        `A program spends ${utilization}% of its time on parallelizable work. That portion becomes ${speed} times faster. The rest stays the same. What is the overall speedup?`,"×",1/(1-utilization/100+utilization/100/speed),
        "Total speedup equals old time divided by new time.",`The unchanged fraction is ${(100-utilization)/100}. The faster part takes ${utilization/100}/${speed}. Add those fractions and take the reciprocal. Even infinite parallel speed would leave the serial work.`),
      p("Queue capacity","For a stable system, Little’s law relates average work in progress L, arrival rate λ and average time in the system W through L = λW. Count both waiting and executing requests.",
        `A service completes ${files*10} requests per second at steady state. Mean time from arrival to completion is ${speed*10} ms. Estimate the mean number of requests in the system.`,"requests",files*10*speed/100,
        "Convert milliseconds to seconds before multiplying.",`Use W = ${speed/100} s and λ = ${files*10}/s. Their product gives a time average, which can be fractional even though each request is distinct.`)
    ],[
      p("Dynamic pressure","The kinetic energy per unit volume of a steady, low-speed flow is called dynamic pressure. It scales with the square of the airspeed.",
        `At an air density of 1.2 kg/m³ and airspeed of ${airspeed} m/s, what is the dynamic pressure?`,"Pa",0.6*airspeed**2,
        "Use q = ½ρV².",`Square ${airspeed} m/s, then multiply by 0.5 × 1.2 kg/m³. The units reduce to kg/(m·s²), or pascals.`),
      p("Lift coefficient","In a simplified steady, level flight model, lift balances weight. The dimensionless lift coefficient relates lift to dynamic pressure and wing area.",
        `An aircraft has mass ${mass} kg and wing area ${area} m². At ${airspeed} m/s in air of density 1.2 kg/m³, what lift coefficient is required? Use g = 9.81 m/s².`,"Cₗ",mass*9.81/(0.6*airspeed**2*area),
        "Set mg = ½ρV²S Cₗ. Isolate Cₗ.",`Weight is ${mass*9.81} N. Divide by the product of dynamic pressure (${0.6*airspeed**2} Pa) and wing area (${area} m²). The coefficient has no units.`),
      p("Ideal propulsive power","At constant speed in level flight, thrust balances drag. The useful propulsive power is drag multiplied by speed. A system with losses must supply more input power.",
        `A simplified model has lift-to-drag ratio 12, mass ${mass} kg and speed ${airspeed} m/s. At 75% propulsive efficiency, calculate input power. Use g = 9.81 m/s².`,"kW",mass*9.81/12*airspeed/750,
        "Start from lift = weight, then use drag = lift/12 and power = drag × speed.",`Drag is ${mass} × 9.81 / 12 N. Multiply by ${airspeed} m/s for useful watts. Divide by 0.75 and convert to kilowatts. Assume no acceleration or climb.`)
    ],[
      p("Mixing by mass","A mass fraction is the mass of one component divided by the total mass. When adding pure water to a sugar solution, the amount of sugar stays constant.",
        `Dilute ${feed} kg of a ${100*x}% sugar solution to 8% by mass. How much pure water must you add?`,"kg",feed*x/.08-feed,
        "Find the final total mass from the amount of sugar. Subtract the original solution mass.",`Sugar mass is ${feed} × ${x} kg. Divide by 0.08 for the final mass. The difference between that result and ${feed} kg is the added water.`),
      p("Steady evaporation","At steady state, each conserved component entering a process must leave it. Assume an evaporator removes pure water while retaining all dissolved solids.",
        `A ${feed} kg/h feed contains ${100*x}% solids. The outlet concentrate contains 40% solids. What mass of water evaporates per hour?`,"kg/h",feed-feed*x/.4,
        "Set the solids flow in the feed equal to the solids flow in the concentrate.",`Concentrate flow is ${feed} × ${x} / 0.40 kg/h. The difference between feed and concentrate is the pure water vapour flow.`),
      p("Heat exchanger duty","For liquid water with nearly constant specific heat, heating power equals the mass flow multiplied by the specific heat and temperature rise. Neglect heat loss and phase change.",
        `A heat exchanger warms ${feed} kg/h of water from ${cold} °C to 65 °C. Use 4.18 kJ/(kg·K) for specific heat. What thermal power is transferred?`,"kW",feed/3600*4.18*(65-cold),
        "A kilowatt is one kilojoule per second. Convert hours to seconds.",`Mass flow is ${feed}/3,600 kg/s. Multiply by 4.18 and the temperature rise of ${65-cold} K. Dividing by time converts energy to power.`)
    ],[
      p("Stormwater volume","Rainfall depth times horizontal area gives volume. A runoff coefficient estimates the fraction that reaches the drain instead of infiltrating or evaporating.",
        `A ${hectare} ha site gets ${rain} mm of rain. Estimate runoff volume with a coefficient of 0.65. One hectare is 10,000 m².`,"m³",hectare*10*rain*.65,
        "Convert hectares to square metres and millimetres to metres.",`Multiply ${hectare*10000} m² by ${rain/1000} m, then by 0.65. A coefficient represents an assumed fraction for this storm, not a fixed material property.`),
      p("Mass removed per day","A treatment process removes the difference between inlet and outlet mass flow. With equal water flows, the difference in concentration sets the removal rate.",
        `Water flows at ${flow} m³/day. A suspended-solids concentration falls from 180 to 24 mg/L. How many kilograms of solids are removed daily?`,"kg/day",flow*156/1000,
        "There are 1,000 litres per m³ and one million milligrams per kilogram.",`The concentration drop is 156 mg/L. Multiply by ${flow*1000} L/day and divide by 1,000,000. This is mass per day, not a percentage.`),
      p("First-order decay","In an ideal well-mixed batch, a first-order loss process follows C(t) = C₀e^(−kt). Its rate slows as less material remains.",
        `A model starts at ${flow} mg/L with k = 0.18 per hour. How long does it take to reach 25 mg/L?`,"h",Math.log(flow/25)/.18,
        "Take the natural log of both sides and solve for t.",`The fraction remaining is 25/${flow}. Thus t = −ln(25/${flow})/0.18. The sign makes the elapsed time positive.`)
    ],[
      p("Digitize a sensor","An ideal analog-to-digital converter maps a voltage range to discrete codes. With N bits there are 2ᴺ equal-width bins in this model.",
        `An ideal ${pick(10,12)}-bit converter covers a range from 0 to 3.3 V. What is one bin’s width in millivolts?`,"mV",3300/2**pick(10,12),
        "Divide the full range in mV by the number of bins.",`Convert 3.3 V to 3,300 mV. Divide by 2^${pick(10,12)} = ${2**pick(10,12)}. This calculation uses bin width rather than the distance between two endpoint codes.`),
      p("Sensor data volume","A sampling system stores a fixed number of bits per channel per sample. Uncompressed storage grows with sample rate, duration and channel count.",
        `A wearable records ${channels} channels at ${freq} samples/s each, using 16 bits per sample. How much memory is required for 10 minutes? Use decimal MB and ignore headers.`,"MB",channels*freq*2*600/1e6,
        "Convert bits to bytes, minutes to seconds, then bytes to decimal MB.",`One reading uses 2 bytes. Multiply ${channels} × ${freq} × 2 × 600. Divide by 1,000,000 to convert the result to MB.`),
      p("Filter delay","A causal moving average of N successive samples introduces a group delay of (N − 1)/2 sample intervals for signals in its passband. Longer averaging can smooth noise while delaying the result.",
        `A sensor runs at ${freq} samples/s. A ${samples}-sample moving average precedes a display with another 20 ms of delay. What is the combined delay?`,"ms",(samples-1)/2/freq*1000+20,
        "Divide the delay in samples by the sample rate, then add the display delay.",`The filter delay is ${(samples-1)/2} sample periods. Multiply by 1,000/${freq} ms per sample, then add the 20 ms display delay.`)
    ],
    [
      p("Signed binary & overflow","In eight-bit two’s complement, the most significant bit has weight −128. The remaining seven positions have weights 64 down to 1. The range is −128 to 127. A byte has no built-in sign, so interpretation matters.",
        `A register holds ${byte.toString(2)}. Interpret it as an eight-bit two’s complement integer. What signed value does it represent?`,"integer",byte-256,
        "The high bit is set. First read the bits as unsigned, then subtract 2⁸.",`The unsigned value is ${byte}. Subtract 256 to get the signed result. As a check, add 128 to your answer and compare it with the lower seven bits. Adding two positive signed values that produce a negative result would indicate overflow.`),
      p("Critical path & clock speed","Between two registers, data must leave the first register, propagate through logic and settle before the next clock edge. The slowest path determines the minimum usable period in this simplified model.",
        `Clock-to-output delay is 0.4 ns. Logic takes ${logic} ns, setup takes 0.3 ns and timing margin is 0.5 ns. Find the maximum clock rate in MHz. Ignore other constraints.`,"MHz",1000/(1.2+logic),
        "The minimum period is the sum of all four delays. A 1 ns period equals 1,000 MHz.",`Tmin = 0.4 + ${logic} + 0.3 + 0.5 = ${(1.2+logic).toFixed(1)} ns. Compute 1,000/Tmin for MHz. The longest path sets the limit even if every other path is faster.`),
      p("Cache address mapping","A direct-mapped cache gives each memory block one possible cache line. The low address bits select a byte in a line, the next bits select the line, and the high bits form a tag that identifies the stored block.",
        `A byte-addressed machine has 32-bit addresses and a direct-mapped cache holding ${n} KiB of data. Lines contain 32 bytes. How many bits are in the tag? Ignore metadata in the capacity.`,"bits",32-Math.log2(n*1024),
        "Offset bits = log₂(bytes per line). Index bits = log₂(number of lines). The rest are tag bits.",`There are ${n} × 1,024 / 32 = ${n*32} lines. The offset needs 5 bits and the line index needs ${Math.log2(n*32)}. Subtract both widths from 32. Two addresses with the same index and different tags compete for one cache line.`),
      p("CPU execution time","Cycles per instruction (CPI) is a weighted average. Execution time is instruction count multiplied by average CPI, divided by clock frequency. Clock speed alone does not tell you how fast a program runs.",
        `A program executes 120 million instructions. 60% take one cycle, 30% take two and 10% take five. At ${rate} GHz, how many milliseconds does it take? Assume these costs already include stalls.`,"ms",120*1.7/rate,
        "Compute the weighted CPI, then the total clock cycles. One GHz is one million cycles per millisecond.",`CPI = 0.6 × 1 + 0.3 × 2 + 0.1 × 5 = 1.7. The program uses 204 million cycles. Divide by ${rate} million cycles per millisecond. A lower CPI would reduce runtime without changing the clock.`),
      p("Memory access latency","With one cache level, a lookup always costs the cache hit time. A miss adds a further penalty. The average memory access time (AMAT) weights that penalty by the fraction of failed lookups.",
        `A cache lookup takes 1.5 ns. ${hits}% of requests hit. Each miss adds 80 ns after the lookup. What is the mean access time?`,"ns",1.5+(100-hits)*.8,
        "AMAT = hit time + miss rate × additional miss penalty.",`The miss rate is ${100-hits}%. Average time is 1.5 + ${(100-hits)/100} × 80 ns. A one-percentage-point improvement to hit rate would save 0.8 ns per access here.`),
      p("Size a camera data link","An image sensor produces a stream of pixels. To avoid a growing backlog, the link must sustain the payload plus framing overhead. Buffering can absorb short bursts but cannot fix a sustained rate mismatch.",
        `A ${width} × ${height} sensor delivers 30 frames/s at 12 bits per pixel, tightly packed. Only 80% of the link rate carries image data. Find the minimum raw rate in decimal Mbit/s.`,"Mbit/s",width*height*30*12/.8/1e6,
        "First calculate the payload in bits per second. Divide by the useful fraction of the link.",`The sensor generates ${width*height} pixels per frame. Multiply by 12 bits and 30 frames/s for ${width*height*12*30} bits/s. Divide by 0.8, then by 1,000,000. Rounding down when selecting a real link could leave insufficient capacity.`)
    ]
  ];
}

const variants=[problemData(false),problemData(true)],sets=variants[0];
const problemCount=sets.flat().length;
const solvedCount=i=>sets[i].filter((_,k)=>data.solved.includes(i*10+k)).length;
const firstProblem=i=>i*10+Math.max(0,sets[i].findIndex((_,k)=>!data.solved.includes(i*10+k)));
function problemList(i){
  return sets[i].map((p,k)=>{
    const id=i*10+k,done=data.solved.includes(id);
    return action("problem",icon(done?"complete":"book")+p.title+"<small>"+(done?"Solved":"Practise")+"</small>",id,"lesson-row"+(done?" done":""));
  }).join("");
}
function practiceGrid(){
  const wasOpen=$$("#practice-grid details[open]").map(el=>el.dataset.field);
  $("#practice-count").textContent=data.solved.length+" / "+problemCount+" solved";
  $("#practice-grid").innerHTML=order.map(i=>`<details data-field="${i}" ${wasOpen.includes(String(i))?"open":""}><summary>${icon(fields[i].icon)}<span>${fields[i].name}</span><small>${solvedCount(i)}/${sets[i].length}</small>${icon("down")}</summary><div>${problemList(i)}</div></details>`).join("");
}
function problemView(id){
  const i=Math.floor(id/10),k=id%10,v=data.answers[id]?.variant||0;
  const p=variants[v][i][k];
  const asNumber=Number(p.answer.toFixed(4));
  const seen=data.answers[id]?.correct;
  const next=k+1<sets[i].length?id+1:firstProblem(i);
  show(fields[i].name+" · Problem "+(k+1)+" of "+sets[i].length,p.title,`
    <p class="lead">${p.concept}</p>
    <div class="callout brief"><b>Design brief · Set ${v?"B":"A"}</b><p>${p.question}</p></div>
    <form id="answer-form">
      <label for="numeric"><b>Your answer</b></label>
      <div class="numeric-line"><div><input type="text" inputmode="${p.answer<0?"text":"decimal"}" id="numeric" placeholder="Enter a value" autocomplete="off" required aria-describedby="rounding"><span>${p.unit}</span></div><button type="submit" class="btn primary">Check answer</button></div>
      <small id="rounding">${Number.isInteger(asNumber)?"Enter a whole number.":"Give at least two decimal places or the exact value."}</small>
      <div id="grade" aria-live="polite"></div>
    </form>
    <details class="explanation"><summary>Hint ${icon("down")}</summary><p>${p.hint}</p></details>
    <details class="explanation"><summary>Worked solution ${icon("down")}</summary><p>${p.solution}</p><div class="answer-box">${asNumber} ${p.unit}</div></details>
    <div class="actions">${action("variation","Change values",id)}${next!==id?action("next-problem","Next problem",next,"btn dark"):action("progress","View progress",0,"btn dark")}</div>
    <h3>In this set</h3><div id="current-set">${problemList(i)}</div>
  `);
  $("#answer-form").addEventListener("submit",e=>{e.preventDefault();gradeProblem()});
  $("#numeric").value=data.answers[id]?.value??"";
  if(seen)gradeProblem();
}
function newProblem(){
  const id=view.i;
  data.answers[id]={variant:data.answers[id]?.variant?0:1};
  save();problemView(id);$("#numeric").focus();
}
function gradeProblem(){
  const id=view.i,i=Math.floor(id/10),k=id%10,v=data.answers[id]?.variant||0,p=variants[v][i][k];
  let raw=$("#numeric").value.trim().replace("−","-");
  const out=$("#grade");
  if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(raw)||!Number.isFinite(+raw)){
    out.textContent="Enter a number without units or thousands separators.";return;
  }
  const correct=Math.abs(Number(raw)-p.answer)<(Number.isInteger(p.answer)?1e-8:.0050001);
  data.answers[id]={value:raw,correct,variant:v};
  if(correct){
    if(!data.solved.includes(id))data.solved.push(id);
    out.innerHTML=`<div class="callout good"><b>Correct · ${Number(p.answer.toFixed(4))} ${p.unit}</b><p>${p.solution}</p></div>`;
    practiceGrid();courseRender();$("#current-set").innerHTML=problemList(i);
  }else{
    const direction=Number(raw)<p.answer?"below":"above";
    out.innerHTML=`<div class="callout bad"><b>Your result is ${direction} the target.</b><p>${p.hint}</p></div>`;
  }
  save();
}

