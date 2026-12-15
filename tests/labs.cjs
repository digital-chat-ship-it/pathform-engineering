const assert=require("node:assert/strict"),fs=require("fs");
const [m,l]=new Function(["lab-models","lab-course"].map(x=>fs.readFileSync(require('node:path').join(__dirname,'..',x+'.js'),'utf8')).join("\n")+";return [StudioModel,StudioCourse]")();
const test=(n,c)=>l[n].checks(c,m.run[n](c)).every(a=>a[1]);
const passing=[{text:m.fastProgram},{ways:2,line:16},{tone:900,rate:2200},{z:.8,w:10},{batch:16,bypass:1,ways:2}];
for(let k=0;k<5;k++){
 const cfg=m.initial[k];assert(!test(k,cfg)); assert(test(k,{...cfg,...passing[k]}));
}
assert.deepEqual(l.map(x=>x.predict[3]),[3+4+1,Math.floor(244/8)%4,2000-1720,(92-80)/80*100,16/2500*1000]);
l.map(x=>x.review[3]).forEach((v,k)=>assert(Math.abs(v-[(15/1.8)/(9/1.35),1.5+.125*80,2*2200*2*30,2*.8*Math.sqrt(2*200),Math.floor(.8*2e6*16/2200-11296)][k])<1e-7));
let schedules=0,valid=0;
function permute(lines,seq=[]){
 if(lines.length)return lines.forEach((v,i)=>permute(lines.filter((_,j)=>i!==j),[...seq,v]));
 const cfg={...m.initial[0],text:seq.join('\n')},r=m.run[0](cfg);
 schedules++;
 if(test(0,cfg)){valid++;assert.equal(r.regs[7],18);assert.equal(r.cycles,9)}
}
permute(m.program.split('\n'));
assert(valid>0);assert(valid<20);
assert.equal(m.run[0]({...m.initial[0],bypass:0}).cycles,15);
assert.throws(()=>m.run[0]({...m.initial[0],text:"LD R0, 4"}));
assert.throws(()=>m.run[1]({...m.initial[1],text:"65536"}));
assert.deepEqual(m.run[1]({...m.initial[1],text:"0 0x40 0 128 64",ways:2}).trace.map(t=>t.hit),[false,false,true,false,false]);
let traces=0;
for(let tone=50;tone<=1500;tone+=25)for(let rate=250;rate<=5000;rate+=50){
 let {folded}=m.run[2]({tone,rate,bits:12});assert(folded<=rate/2);
 for(let j=0;j<=10;j++)assert(Math.abs(Math.cos(2*Math.PI*j*tone/rate)-Math.cos(2*Math.PI*j*folded/rate))<1e-9);traces++;
}
for(let z of [.1,.3,.72,.8,.99,1,1.01,1.5])for(let w of [2,8,10,20]){
 const r=m.run[3]({z,w});assert(Math.abs(r.y(0))<1e-8);assert(Math.abs(r.y(r.settle)-1)<=.02);
 assert(Math.abs(r.y(r.settle-.001)-1)>.02);
 if(r.peak)assert(Math.abs(r.over/100+1-r.y(r.peak))<1e-8);
 assert(Math.abs(r.y(40)-1)<.001)
}
const presets=[];
for(let rate=1800;rate<=3000;rate+=200)for(let batch of [8,16,32,64])for(let mhz of [1,2,4,8])for(let bypass of [0,1])for(let ways of [1,2]){
 const c={rate,batch,mhz,bypass,ways};if(test(4,c))presets.push(c)
}
assert(presets.length>0);console.log("Validated all 15 checkpoints.",{schedules,valid,traces,presets});

