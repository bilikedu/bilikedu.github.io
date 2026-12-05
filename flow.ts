export type NType="start"|"end"|"input"|"output"|"process"|"decision";
export type FNode={id:number;type:NType;text:string;x:number;y:number};
export type FEdge={from:number;to:number;label?:string};
const BAD=/constructor|window|document|process|import|eval|Function|this|__|fetch|globalThis/;
const OK=/^[\w\s+\-*/%().<>=!&|,"'?:]*$/;
function ev(expr:string,v:Record<string,any>){
 if(!OK.test(expr)||BAD.test(expr))throw new Error("Qadağan olunmuş ifadə: "+expr);
 const e=expr.replace(/\band\b/g,"&&").replace(/\bor\b/g,"||").replace(/\bnot\b/g,"!");
 return new Function("v",`with(v){return (${e})}`)(v);}
export function validate(n:FNode[],e:FEdge[]){const errs:string[]=[];
 if(n.filter(x=>x.type==="start").length!==1)errs.push("Dəqiq bir 'Başlanğıc' bloku olmalıdır.");
 if(!n.some(x=>x.type==="end"))errs.push("'Son' bloku yoxdur.");
 for(const x of n){const o=e.filter(a=>a.from===x.id).length,i=e.filter(a=>a.to===x.id).length;
  if(x.type!=="end"&&o===0)errs.push(`«${x.text}» blokundan çıxan ox yoxdur.`);
  if(x.type!=="start"&&i===0)errs.push(`«${x.text}» blokuna daxil olan ox yoxdur.`);
  if(x.type==="decision"&&o<2)errs.push(`Şərt «${x.text}» üçün Bəli və Xeyr oxları lazımdır.`);}
 return errs;}
export async function run(n:FNode[],e:FEdge[],ask:(name:string)=>Promise<string>,say:(s:string)=>void,step:(id:number)=>void){
 const errs=validate(n,e);if(errs.length)throw new Error(errs.join("\n"));
 const v:Record<string,any>={};let cur=n.find(x=>x.type==="start")!,count=0;
 while(cur.type!=="end"){
  if(++count>10000)throw new Error("Sonsuz dövr aşkarlandı (10000 addım).");
  step(cur.id);await new Promise(r=>setTimeout(r,0));
  const out=e.filter(a=>a.from===cur.id);let nx=out[0];
  if(cur.type==="input"){const s=await ask(cur.text);v[cur.text.trim()]=isNaN(Number(s))?s:Number(s);}
  else if(cur.type==="output")say(String(ev(cur.text,v)));
  else if(cur.type==="process"){const m=cur.text.match(/^\s*(\w+)\s*=(?!=)(.*)$/);if(!m)throw new Error("Əməliyyat 'x = ifadə' formatında olmalıdır: "+cur.text);v[m[1]]=ev(m[2],v);}
  else if(cur.type==="decision"){const r=!!ev(cur.text,v);nx=out.find(a=>(a.label==="Bəli")===r)||out[0];}
  cur=n.find(x=>x.id===nx.to)!;}
 return v;}
