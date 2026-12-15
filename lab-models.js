// Pure, deterministic teaching models shared by the instruments and the final design.
const StudioModel=(()=>{
  const program="LD R1, 0\nADD R2, R1, R3\nLD R4, 4\nSUB R5, R4, R6\nADD R7, R2, R5";
  const fastProgram="LD R1, 0\nLD R4, 4\nADD R2, R1, R3\nSUB R5, R4, R6\nADD R7, R2, R5";
  const accesses="0 64 4 68 0 64 4 68 8 72 12 76 8 72 12 76";
  const initial=[
    {text:program,bypass:1,clock:1350},
    {text:accesses,ways:1,line:8,penalty:40},
    {tone:750,rate:1000,bits:12},
    {z:0.3,w:8},
    {rate:2200,batch:32,mhz:2,bypass:0,ways:1}
  ];
  function decode(text){
    const lines=text.toUpperCase().split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
    if(!lines.length||lines.length>8)throw Error('Use one to eight instructions, one on each line.');
    return lines.map((line,i)=>{
      const l=line.match(/^LD\s+R([1-7])\s*,\s*(0|4|8|12)$/);
      if(l)return {op:'LD',d:+l[1],src:[],addr:+l[2],name:'LD R'+l[1]+', '+l[2]};
      const a=line.match(/^(ADD|SUB)\s+R([1-7])\s*,\s*R([0-7])\s*,\s*R([0-7])$/);
      if(a)return {op:a[1],d:+a[2],src:[+a[3],+a[4]],name:a[1]+' R'+a[2]+', R'+a[3]+', R'+a[4]};
      throw Error('Check instruction '+(i+1)+'. Try LD R1, 0 or ADD R2, R1, R3. R0 is read-only.');
    });
  }
  function pipeline({text,bypass,clock}){
    const rows=decode(text),regs=[0,0,0,2,0,0,1,0],mem=[12,5,9,3],writer={};
    let next=3;
    for(const [i,r] of rows.entries()){
      let start=next;
      for(const reg of r.src){
        const p=writer[reg];
        if(!p)continue;
        // WB occurs before ID reads in the same cycle. Forward only to EX.
        const ready=p.ex+(bypass?(p.op==='LD'?2:1):3);
        if(ready>start){start=ready;r.waitFor=p;r.reg=reg}
      }
      r.fetch=next-2;r.ex=start;r.stalls=start-next;r.id=i+1;
      const [a,b]=r.src.map(k=>regs[k]);
      r.value=r.op==='LD'?mem[r.addr/4]:r.op==='ADD'?a+b:a-b;
      regs[r.d]=r.value;writer[r.d]=r;next=start+1;
    }
    const cycles=next+1,stalls=cycles-rows.length-4,ns=cycles*1000/clock;
    const equivalent=rows.map(r=>r.name).sort().join('|')===program.split('\n').sort().join('|')&&regs.join()==='0,12,14,2,5,4,1,18';
    return {rows,cycles,stalls,ns,regs,equivalent,cpi:cycles/rows.length};
  }
  function memory({text,ways,line,penalty}){
    const raw=text.trim().split(/[\s,]+/);
    if(!text.trim()||raw.length>24||raw.some(t=>!(/^(?:\d+|0x[0-9a-f]+)$/i.test(t))||Number(t)>65535))throw Error('Enter 1–24 byte addresses from 0 to 65535, separated by spaces. Hex values like 0x40 also work.');
    const sets=64/(ways*line),state=Array.from({length:sets},()=>[]),seen=new Set();
    let hits=0;
    const trace=raw.map((t,i)=>{
      const addr=Number(t),block=Math.floor(addr/line),set=block%sets,tag=Math.floor(block/sets),offset=addr%line;
      const group=state[set],index=group.indexOf(tag),hit=index>=0,first=!seen.has(block);
      seen.add(block);
      let evicted=null;
      if(hit){hits++;group.splice(index,1)}else if(group.length===ways)evicted=group.pop();
      group.unshift(tag);
      return {addr,block,set,tag,offset,hit,first,evicted,group:[...group],hits,step:i+1};
    });
    const count=trace.length,ratio=hits/count;
    return {sets,hits,count,ratio,trace,avg:1+penalty*(1-ratio),original:trace.map(t=>t.addr).join(' ')===accesses};
  }
  function sampling({tone,rate,bits}){
    const folded=Math.abs(tone-rate*Math.round(tone/rate));
    return {folded,nyquist:rate/2,margin:rate/2-tone,stream:2*rate*bits/1000};
  }
  function response({z,w}){
    const root=Math.sqrt(Math.abs(1-z*z));
    const y=t=>{
      const x=w*t;
      if(z===1)return 1-(1+x)*Math.exp(-x);
      if(z<1)return 1-Math.exp(-z*x)*(Math.cos(root*x)+z/root*Math.sin(root*x));
      const a=z+root,b=z-root;
      return 1-(a*Math.exp(-b*x)-b*Math.exp(-a*x))/(2*root);
    };
    const over=z<1?100*Math.exp(-Math.PI*z/root):0;
    const peak=z<1?Math.PI/(w*root):null;
    // All allowed parameters settle before 40 s. Search backwards at 1 ms.
    let ms=40000;
    while(ms>0 && Math.abs(y(ms/1000)-1)<=0.02)ms--;
    const settle=(ms+1)/1000;
    return {y,over,peak,settle,span:Math.ceil(Math.max(1,1.25*settle)*2)/2};
  }
  function recorder({rate,batch,mhz,bypass,ways}){
    const cpu=pipeline({text:bypass?fastProgram:program,bypass,clock:mhz});
    const mem=memory({text:accesses,ways,line:16,penalty:40});
    const per=40*cpu.cycles+mem.count*mem.avg;
    const cost=2*mhz+2*bypass+2*(ways-1);
    const cycles=4000+batch*per;
    const collect=batch*1000/rate,work=cycles/(mhz*1000);
    return {instructions:cpu.cycles,hit:mem.ratio,per,cycles,cost,collect,work,latency:collect+work,load:work/collect*100,bytes:64+8*batch};
  }
  return {initial,program,fastProgram,accesses,run:[pipeline,memory,sampling,response,recorder]};
})();
