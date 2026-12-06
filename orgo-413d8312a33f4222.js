;
/* newman.js */
(()=>{
const $=s=>document.querySelector(s),NS='http://www.w3.org/2000/svg';
const Q=(level,name,conf,f,b)=>({level,name,conf,f,b});
const questions=[
Q("easy","Butane — anti","staggered",["CH₃", "H", "H"],["CH₃", "H", "H"]),
Q("easy","Butane — gauche","staggered",["CH₃", "H", "H"],["H", "CH₃", "H"]),
Q("easy","Pentane viewed along C2–C3","staggered",["CH₃", "H", "H"],["CH₂CH₃", "H", "H"]),
Q("easy","Pentane viewed along C3–C4","staggered",["CH₂CH₃", "H", "H"],["CH₃", "H", "H"]),
Q("easy","Hexane viewed along C3–C4","staggered",["CH₂CH₃", "H", "H"],["CH₂CH₃", "H", "H"]),
Q("easy","2-Methylbutane","staggered",["CH₃", "CH₃", "H"],["CH₃", "H", "H"]),
Q("easy","2-Methylpentane","staggered",["CH₃", "CH₃", "H"],["CH₂CH₃", "H", "H"]),
Q("easy","3-Methylpentane","staggered",["CH₃", "H", "H"],["CH₂CH₃", "CH₃", "H"]),
Q("easy","2,3-Dimethylbutane","staggered",["CH₃", "CH₃", "H"],["CH₃", "CH₃", "H"]),
Q("easy","3-Ethylpentane","staggered",["CH₃", "H", "H"],["CH₂CH₃", "CH₂CH₃", "H"]),
Q("easy","Heptane viewed along C3–C4","staggered",["CH₂CH₃", "H", "H"],["CH₂CH₂CH₃", "H", "H"]),
Q("easy","Heptane viewed along C2–C3","staggered",["CH₃", "H", "H"],["CH₂CH₂CH₂CH₃", "H", "H"]),
Q("easy","2-Methylhexane","staggered",["CH₃", "CH₃", "H"],["CH₂CH₂CH₃", "H", "H"]),
Q("easy","3-Methylhexane","staggered",["CH₂CH₃", "H", "H"],["CH₂CH₃", "CH₃", "H"]),
Q("easy","2,4-Dimethylpentane","staggered",["CH₃", "CH₃", "H"],["CH(CH₃)₂", "H", "H"]),
Q("easy","3-Ethylhexane","staggered",["CH₂CH₃", "H", "H"],["CH₂CH₃", "CH₂CH₃", "H"]),
Q("easy","2,3-Dimethylpentane","staggered",["CH₃", "CH₃", "H"],["CH₂CH₃", "CH₃", "H"]),
Q("easy","Octane viewed along C4–C5","staggered",["CH₂CH₂CH₃", "H", "H"],["CH₂CH₂CH₃", "H", "H"]),
Q("easy","2-Methylpentane — alternate staggered conformer","staggered",["CH₃", "H", "CH₃"],["CH₂CH₃", "H", "H"]),
Q("easy","3-Methylpentane — alternate staggered conformer","staggered",["CH₃", "H", "H"],["H", "CH₃", "CH₂CH₃"]),
Q("moderate","3-Methylheptane","staggered",["CH₂CH₃", "CH₃", "H"],["CH₂CH₂CH₃", "H", "H"]),
Q("moderate","2,3-Dimethylheptane","staggered",["CH(CH₃)₂", "CH₃", "H"],["CH₂CH₂CH₃", "H", "H"]),
Q("moderate","2,4-Dimethylheptane","staggered",["CH(CH₃)₂", "H", "H"],["CH₂CH₂CH₃", "CH₃", "H"]),
Q("moderate","3-Ethylheptane","staggered",["CH₂CH₃", "CH₂CH₃", "H"],["CH₂CH₂CH₃", "H", "H"]),
Q("moderate","2-Methylheptane","staggered",["CH₃", "CH₃", "H"],["CH₂CH₂CH₂CH₃", "H", "H"]),
Q("moderate","4-Methylheptane","staggered",["CH₂CH₃", "H", "H"],["CH₂CH₂CH₃", "CH₃", "H"]),
Q("moderate","2,5-Dimethylhexane","staggered",["CH(CH₃)₂", "H", "H"],["CH(CH₃)₂", "H", "H"]),
Q("moderate","3,3-Dimethylpentane","staggered",["CH₃", "H", "H"],["CH₂CH₃", "CH₃", "CH₃"]),
Q("moderate","2,2,3-Trimethylbutane","staggered",["CH₃", "CH₃", "CH₃"],["CH₃", "CH₃", "H"]),
Q("moderate","Nonane viewed along C4–C5","staggered",["CH₂CH₂CH₃", "H", "H"],["CH₂CH₂CH₂CH₃", "H", "H"]),
Q("moderate","3,4-Dimethylheptane","staggered",["CH₂CH₃", "CH₃", "H"],["CH₂CH₂CH₃", "CH₃", "H"]),
Q("moderate","2,3,4-Trimethylpentane","staggered",["CH(CH₃)₂", "CH₃", "H"],["CH₃", "CH₃", "H"]),
Q("moderate","3-Ethyl-2-methylpentane","staggered",["CH₃", "CH₃", "H"],["CH₂CH₃", "CH₂CH₃", "H"]),
Q("moderate","3,4-Dimethylhexane","staggered",["CH₂CH₃", "CH₃", "H"],["CH₂CH₃", "CH₃", "H"]),
Q("moderate","2,2,3-Trimethylpentane","staggered",["CH₃", "CH₃", "CH₃"],["CH₂CH₃", "CH₃", "H"]),
Q("moderate","3-Ethyl-2-methylhexane","staggered",["CH₃", "CH₃", "H"],["CH₂CH₃", "CH₂CH₂CH₃", "H"]),
Q("moderate","2,4-Dimethylhexane","staggered",["CH(CH₃)₂", "H", "H"],["CH₂CH₃", "CH₃", "H"]),
Q("moderate","3,3-Diethylpentane","staggered",["CH₃", "H", "H"],["CH₂CH₃", "CH₂CH₃", "CH₂CH₃"]),
Q("moderate","2,2,4-Trimethylpentane","staggered",["CH₃", "CH₃", "CH₃"],["CH(CH₃)₂", "H", "H"]),
Q("moderate","3-Ethyl-2,4-dimethylpentane","staggered",["CH(CH₃)₂", "CH₂CH₃", "H"],["CH₃", "CH₃", "H"]),
Q("hard","3,4-Dimethylheptane","staggered",["CH₂CH₃", "CH₃", "H"],["CH₂CH₂CH₃", "CH₃", "H"]),
Q("hard","2,2,3,4-Tetramethylpentane","staggered",["C(CH₃)₃", "CH₃", "H"],["CH₃", "CH₃", "H"]),
Q("hard","3-Ethyl-4-methylheptane","staggered",["CH₂CH₃", "CH₂CH₃", "H"],["CH₂CH₂CH₃", "CH₃", "H"]),
Q("hard","3,4-Diethylheptane","staggered",["CH₂CH₃", "CH₂CH₃", "H"],["CH₂CH₂CH₃", "CH₂CH₃", "H"]),
Q("hard","2,2,3-Trimethylpentane","staggered",["C(CH₃)₃", "CH₃", "H"],["CH₃", "H", "H"]),
Q("hard","3,4-Diethylhexane","staggered",["CH₂CH₃", "CH₂CH₃", "H"],["CH₂CH₃", "CH₂CH₃", "H"]),
Q("hard","2,3-Dimethylhexane","staggered",["CH(CH₃)₂", "CH₃", "H"],["CH₂CH₃", "H", "H"]),
Q("hard","2,2,3,3-Tetramethylbutane","staggered",["CH₃", "CH₃", "CH₃"],["CH₃", "CH₃", "CH₃"]),
Q("hard","3-Ethyl-2,2-dimethylpentane","staggered",["C(CH₃)₃", "CH₂CH₃", "H"],["CH₃", "H", "H"]),
Q("hard","4-Ethyl-2,3-dimethylhexane","staggered",["CH(CH₃)₂", "CH₃", "H"],["CH₂CH₃", "CH₂CH₃", "H"]),
Q("hard","2,2,3,4,4-Pentamethylpentane","staggered",["CH₃", "CH₃", "CH₃"],["C(CH₃)₃", "CH₃", "H"]),
Q("hard","3,4-Diethyl-2,5-dimethylhexane","staggered",["CH(CH₃)₂", "CH₂CH₃", "H"],["CH(CH₃)₂", "CH₂CH₃", "H"]),
Q("hard","3-Ethyl-2,2,4-trimethylpentane","staggered",["C(CH₃)₃", "CH₂CH₃", "H"],["CH₃", "CH₃", "H"]),
Q("hard","3,4-Diethyl-2-methylhexane","staggered",["CH(CH₃)₂", "CH₂CH₃", "H"],["CH₂CH₃", "CH₂CH₃", "H"]),
Q("hard","2,2,3,4-Tetramethylhexane","staggered",["C(CH₃)₃", "CH₃", "H"],["CH₂CH₃", "CH₃", "H"]),
Q("hard","3,3,4-Trimethylhexane","staggered",["CH₂CH₃", "CH₃", "CH₃"],["CH₂CH₃", "CH₃", "H"]),
Q("hard","3,4-Diethyl-2,2-dimethylhexane","staggered",["C(CH₃)₃", "CH₂CH₃", "H"],["CH₂CH₃", "CH₂CH₃", "H"]),
Q("hard","2,3,3,4-Tetramethylpentane","staggered",["CH₃", "CH₃", "H"],["CH(CH₃)₂", "CH₃", "CH₃"]),
Q("hard","4-Ethyl-2,2,3-trimethylhexane","staggered",["C(CH₃)₃", "CH₃", "H"],["CH₂CH₃", "CH₂CH₃", "H"]),
Q("hard","2,2,3,4-Tetramethylheptane","staggered",["C(CH₃)₃", "CH₃", "H"],["CH₂CH₂CH₃", "CH₃", "H"])];
const rtlQuestions=new Set([1,3,4,6,9,10,12,15,17,18]);
for(const difficulty of ['easy','moderate','hard'])questions.filter(q=>q.level===difficulty).forEach((q,i)=>q.dir=rtlQuestions.has(i)?'rtl':'ltr');
let mode='to',level='easy',index=0,score=0,attempts=0,selected=null,placed=Array(6).fill(null),hintLevel=0,answered=false;
const active=()=>questions.filter(x=>x.level===level),svgEl=(tag,a={})=>{const e=document.createElementNS(NS,tag);for(const[k,v]of Object.entries(a))e.setAttribute(k,v);return e};
const angles=(conf,front)=>front?[-90,30,150]:(conf==='staggered'?[90,210,-30]:[-65,55,175]);
function point(cx,cy,r,d){const a=d*Math.PI/180;return{x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r}}
function slotNames(item,type){if(type==='newman')return item.conf==='staggered'?['front top','front lower right','front lower left','back bottom','back upper left','back upper right']:['front top','front lower right','front lower left','back beside top','back beside lower right','back beside lower left'];return item.conf==='staggered'?['front carbon in-plane upper bond','front carbon hashed-wedge bond','front carbon solid-wedge bond','back carbon in-plane lower bond','back carbon solid-wedge bond','back carbon hashed-wedge bond']:['front carbon in-plane upper bond','front carbon hashed-wedge bond','front carbon solid-wedge bond','back carbon in-plane upper bond','back carbon solid-wedge bond','back carbon hashed-wedge bond']}
function chemicalContent(t,value,subSize=17){t.replaceChildren();const sub='₀₁₂₃₄₅₆₇₈₉';for(const c of value){const i=sub.indexOf(c);if(i<0)t.append(document.createTextNode(c));else{const s=svgEl('tspan',{'baseline-shift':'sub','font-size':subSize});s.textContent=i;t.append(s)}}}
function text(svg,x,y,value,cls='projection-label'){const t=svgEl('text',{x,y,class:cls,'text-anchor':'middle','dominant-baseline':'central'});chemicalContent(t,value);svg.append(t)}
function labelGeometry(center,ux,uy,value,gap=6){const halfW=value==='H'?12:11,halfH=16,reach=Math.min(Math.abs(ux)>1e-6?halfW/Math.abs(ux):Infinity,Math.abs(uy)>1e-6?halfH/Math.abs(uy):Infinity),clearance=value==='H'?Math.max(gap,6):Math.max(4,Math.min(gap,7));return{end:{x:center.x-ux*(reach+clearance),y:center.y-uy*(reach+clearance)}}}
const groupLabel=value=>({'CH₂CH₂CH₃':'n-Pr','CH₂CH₂CH₂CH₃':'n-Bu'}[value]||value);
const leftFacingLabels={'CH₂CH₂CH₃':'CH₃CH₂CH₂','CH₂CH₂CH₂CH₃':'CH₃CH₂CH₂CH₂','CH₃':'H₃C','CH₂CH₃':'CH₃CH₂','CH(CH₃)₂':'(CH₃)₂HC','C(CH₃)₃':'(CH₃)₃C'};
function groupText(svg,center,value,ux){
 if(value==='H'){text(svg,center.x,center.y,value);return}
 const left=ux<-.28,shown=groupLabel(value)!==value?groupLabel(value):left?(leftFacingLabels[value]||value):value;
 const t=svgEl('text',{x:left?center.x+8:center.x-8,y:center.y,class:'projection-label','dominant-baseline':'central','text-anchor':left?'end':'start'});
 chemicalContent(t,shown);svg.append(t)
}
function slotEnd(center,ux,uy){const reach=Math.min(Math.abs(ux)>1e-6?57/Math.abs(ux):Infinity,Math.abs(uy)>1e-6?22/Math.abs(uy):Infinity);return{x:center.x-ux*(reach+7),y:center.y-uy*(reach+7)}}
// One layout owns bonds, labels and hit targets in every state.
// The rear angular offset is illustrative only; eclipsed pairs retain slot i/i+3.
function newmanLayout(item){
 const radius=item.conf==='eclipsed'?128:150;
 return [true,false].flatMap(front=>angles(item.conf,front).map((angle,i)=>{
  const u=point(0,0,1,angle),slot=(front?0:3)+i;
  return {slot,u,center:point(320,180,radius,angle),start:point(320,180,front?0:64,angle),textUx:item.conf==='eclipsed'&&slot===0?-1:u.x};
 }));
}
function newmanPoints(item){return newmanLayout(item).map(p=>p.center)}
function newmanLabelPoints(item){return newmanPoints(item)}
function drawNewman(svg,item,values=null){
 svg.replaceChildren();
 const layout=newmanLayout(item),names=slotNames(item,'newman');
 const valueAt=i=>values?values[i]:placed[i]?.label;
 const bond=p=>{
  const value=valueAt(p.slot),end=value?labelGeometry(p.center,p.u.x,p.u.y,value).end:{x:p.center.x-p.u.x*24,y:p.center.y-p.u.y*24};
  svg.append(svgEl('line',{x1:p.start.x,y1:p.start.y,x2:end.x,y2:end.y,class:'projection-bond '+(p.slot<3?'newman-front-bond':'newman-rear-bond'),'data-slot':p.slot}));
 };
 layout.slice(3).forEach(bond);
 svg.append(svgEl('circle',{cx:320,cy:180,r:64,class:'newman-back'}));
 layout.slice(0,3).forEach(bond);
 svg.append(svgEl('circle',{cx:320,cy:180,r:2,class:'newman-front'}));
 layout.forEach(p=>{
  const value=valueAt(p.slot);
  if(values){groupText(svg,p.center,value,p.textUx);return}
  const g=svgEl('g',{class:'np-slot np-newman-slot'+(value?' filled':''),'data-slot':p.slot,tabindex:0,role:'button','aria-label':value?names[p.slot]+': '+value+'. Select to remove.':'Empty '+names[p.slot]});
  // Compact circular targets sit exactly where the atom label will appear.
  g.append(svgEl('circle',{cx:p.center.x,cy:p.center.y,r:22}));
  if(value){groupText(g,p.center,value,p.textUx)}
  else{const t=svgEl('text',{x:p.center.x,y:p.center.y,'text-anchor':'middle','dominant-baseline':'central'});t.textContent='+';g.append(t)}
  svg.append(g);
 });
}
function sawPoints(item){const a={x:270,y:180},b={x:390,y:180};if(item.dir==='rtl'){const front=[[85,-85],[25,125],[115,55]],back=[[-85,85],[-115,-55],[-25,-125]];return[...front.map(([x,y])=>({x:b.x+x,y:b.y+y})),...back.map(([x,y])=>({x:a.x+x,y:a.y+y}))]}const front=[[-85,-85],[-25,125],[-115,55]],back=[[85,85],[115,-55],[25,-125]];return[...front.map(([x,y])=>({x:a.x+x,y:a.y+y})),...back.map(([x,y])=>({x:b.x+x,y:b.y+y}))]}
function stereoBond(svg,c,p,type){if(type==='line'){svg.append(svgEl('line',{x1:c.x,y1:c.y,x2:p.x,y2:p.y,class:'projection-bond'}));return}const dx=p.x-c.x,dy=p.y-c.y,n=Math.hypot(dx,dy),px=-dy/n,py=dx/n;if(type==='wedge'){svg.append(svgEl('path',{d:`M ${c.x} ${c.y} L ${p.x+px*11} ${p.y+py*11} L ${p.x-px*11} ${p.y-py*11} Z`,class:'stereo-wedge'}));return}for(let i=1;i<=7;i++){const t=i/8,x=c.x+dx*t,y=c.y+dy*t,w=1+i*1.25;svg.append(svgEl('line',{x1:x-px*w,y1:y-py*w,x2:x+px*w,y2:y+py*w,class:'stereo-hash'}))}}
function viewingArrow(svg,item){if(item.dir==='rtl')svg.append(svgEl('line',{x1:572,y1:180,x2:438,y2:180,class:'view-arrow'}),svgEl('path',{d:'M 422 180 L 438 172 L 438 188 Z',class:'view-arrowhead'}));else svg.append(svgEl('line',{x1:68,y1:180,x2:222,y2:180,class:'view-arrow'}),svgEl('path',{d:'M 238 180 L 222 172 L 222 188 Z',class:'view-arrowhead'}))}
function drawSawhorse(svg,item,values=null){svg.replaceChildren();const a={x:270,y:180},b={x:390,y:180},pts=sawPoints(item),types=['line','dash','wedge','line','wedge','dash'],frontCarbon=item.dir==='rtl'?b:a,backCarbon=item.dir==='rtl'?a:b;svg.append(svgEl('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,class:'projection-bond central'}));viewingArrow(svg,item);pts.forEach((p,i)=>{const c=i<3?frontCarbon:backCarbon,dx=p.x-c.x,dy=p.y-c.y,n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n,answerValue=values?null:placed[i]?.label,g=values?labelGeometry(p,ux,uy,values[i],types[i]==='line'?10:15):answerValue?labelGeometry(p,ux,uy,answerValue,types[i]==='line'?10:15):{end:slotEnd(p,ux,uy)};stereoBond(svg,c,g.end,types[i]);if(values)groupText(svg,p,values[i],ux)});if(!values)addSlots(svg,item,'sawhorse')}
function addSlots(svg,item,type){const pts=type==='newman'?newmanPoints(item):sawPoints(item),labelPts=type==='newman'&&item.conf==='eclipsed'?newmanLabelPoints(item):pts,names=slotNames(item,type),a={x:270,y:180},b={x:390,y:180},frontCarbon=item.dir==='rtl'?b:a,backCarbon=item.dir==='rtl'?a:b;pts.forEach((p,i)=>{const c=type==='newman'?{x:320,y:180}:i<3?frontCarbon:backCarbon,dx=p.x-c.x,dy=p.y-c.y,n=Math.hypot(dx,dy),textUx=type==='newman'&&item.conf==='eclipsed'&&i===0?-1:dx/n,g=svgEl('g',{class:'np-slot','data-slot':i,'data-position':names[i],'data-x':p.x,'data-y':p.y,'data-label-x':labelPts[i].x,'data-label-y':labelPts[i].y,'data-ux':textUx,tabindex:0,role:'button','aria-label':names[i]});g.append(svgEl('rect',{x:p.x-57,y:p.y-22,width:114,height:44,rx:12}),svgEl('text',{x:p.x,y:p.y,'text-anchor':'middle','dominant-baseline':'central'}));svg.append(g)});renderSlots()}
function renderSlots(){document.querySelectorAll('.np-slot').forEach(g=>{const i=+g.dataset.slot,v=placed[i],t=g.querySelector('text'),where=g.dataset.position;g.querySelectorAll('.projection-label').forEach(x=>x.remove());if(v){t.textContent='';groupText(g,{x:+g.dataset.labelX,y:+g.dataset.labelY},v.label,+g.dataset.ux)}else t.textContent='+';g.classList.toggle('filled',!!v);g.setAttribute('aria-label',v?`${where}: ${v.label}. Select to remove.`:`Empty ${where}`)})}
const energyGoal=()=>index%2===0?'lowest':'highest';
const energyConversion=()=>index%4<2;
const energyTarget=item=>({...item,conf:energyGoal()==='lowest'?'staggered':'eclipsed'});
const energySource=item=>({...item,conf:energyGoal()==='lowest'?'eclipsed':'staggered'});
const compoundName=item=>item.name.replace(/\s+—.*$/,'');
function drawTarget(){const item=active()[index];if(mode==='to')drawNewman($('#np-target'),item);else if(mode==='from')drawSawhorse($('#np-target'),item);else drawNewman($('#np-target'),energyTarget(item))}
function pieces(item){const box=$('#np-pieces'),vals=expected(item);box.replaceChildren();vals.forEach((label,i)=>{const b=document.createElement('button');b.textContent=groupLabel(label);b.title=label;b.dataset.piece=i;b.draggable=true;b.className='np-piece';b.setAttribute('aria-pressed','false');b.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',i)});box.append(b)})}
function assign(piece,slot){const prior=placed.findIndex(x=>x&&x.id===piece.id);if(prior>=0)placed[prior]=null;if(placed[slot])$('#np-pieces').querySelector(`[data-piece="${placed[slot].id}"]`).disabled=false;placed[slot]=piece;$('#np-pieces').querySelector(`[data-piece="${piece.id}"]`).disabled=true;selected=null;document.querySelectorAll('.np-piece').forEach(x=>x.setAttribute('aria-pressed','false'));drawTarget()}
function sourceValues(item){return[...item.f,...item.b]}
function convertedValues(item){return item.dir==='rtl'?sourceValues(item):[item.f[0],item.f[2],item.f[1],item.b[0],item.b[2],item.b[1]]}
function expected(item){return mode==='energy'?sourceValues(item):convertedValues(item)}
const stericRank={'CH₂CH₂CH₃':3,'CH₂CH₂CH₂CH₃':3,'H':1,'CH₃':2,'CH₂CH₃':3,'CH(CH₃)₂':4,'C(CH₃)₃':5};
const sameGroups=(a,b)=>a.slice().sort().join('|')===b.slice().sort().join('|');
function bestPairingScore(front,back){const a=front.map(x=>stericRank[x]).sort((x,y)=>x-y),b=back.map(x=>stericRank[x]).sort((x,y)=>x-y);return a.reduce((sum,x,i)=>sum+x*b[i],0)}
function correctEnergy(item,got){const front=got.slice(0,3),back=got.slice(3);if(!sameGroups(front,item.f)||!sameGroups(back,item.b))return false;const score=front.reduce((sum,x,i)=>sum+stericRank[x]*stericRank[back[i]],0);return score===bestPairingScore(item.f,item.b)}
function correct(item){const got=placed.map(x=>x?.label);if(got.some(x=>!x))return false;if(mode==='energy')return correctEnergy(item,got);const want=expected(item);if(mode==='from')return got.every((v,i)=>v===want[i]);for(let k=0;k<3;k++){let ok=true;for(let side=0;side<2;side++)for(let i=0;i<3;i++)if(got[side*3+i]!==want[side*3+(i+k)%3])ok=false;if(ok)return true}return false}
function feedback(s,state=''){const e=$('#np-feedback');e.dataset.state=state;e.textContent=s}
function render(){const item=active()[index],total=active().length,goal=energyGoal(),conversion=energyConversion(),target=energyTarget(item),lowest=goal==='lowest';placed=Array(6).fill(null);selected=null;hintLevel=0;answered=false;if(mode==='energy'){$('#np-family').textContent=conversion?`${level[0].toUpperCase()+level.slice(1)} · Conversion · ${lowest?'Eclipsed → staggered':'Staggered → eclipsed'}`:`${level[0].toUpperCase()+level.slice(1)} · ${lowest?'Lowest energy · Staggered':'Highest energy · Eclipsed'}`;$('#np-prompt').textContent=conversion?`Convert the ${lowest?'highest-energy eclipsed':'lowest-energy staggered'} conformation of ${compoundName(item)} into its ${lowest?'lowest-energy staggered':'highest-energy eclipsed'} conformation.`:`Build the ${goal}-energy conformation of ${compoundName(item)}.`;$('#np-view-note').textContent=`Keep each group attached to its original front or back carbon. ${lowest?'Arrange the largest groups anti.':'Arrange the largest groups so they eclipse one another.'}`;$('#np-source-title').textContent=conversion?(lowest?'Highest-energy eclipsed conformation':'Lowest-energy staggered conformation'):'Starting Newman projection';$('#np-target-title').textContent=conversion?(lowest?'Your lowest-energy staggered conformation':'Your highest-energy eclipsed conformation'):`Your ${goal}-energy conformation`;drawNewman($('#np-source'),energySource(item),sourceValues(item));drawNewman($('#np-target'),target)}else{$('#np-family').textContent=`${level[0].toUpperCase()+level.slice(1)} · ${item.conf[0].toUpperCase()+item.conf.slice(1)} · View ${item.dir==='rtl'?'right → left':'left → right'}`;$('#np-prompt').textContent=mode==='to'?'Build the Newman projection shown by this perspective drawing.':'Build the perspective drawing represented by this Newman projection.';$('#np-view-note').textContent='View along the indicated C–C bond in the direction of the arrow. The carbon nearest the arrow is the front carbon.';$('#np-source-title').textContent=mode==='to'?'Perspective drawing':'Newman projection';$('#np-target-title').textContent=mode==='to'?'Your Newman projection':'Your perspective drawing';if(mode==='to'){drawSawhorse($('#np-source'),item,sourceValues(item));drawNewman($('#np-target'),item)}else{drawNewman($('#np-source'),item,sourceValues(item));drawSawhorse($('#np-target'),item)}}if([...item.f,...item.b].some(v=>groupLabel(v)!==v))$('#np-view-note').textContent+=' n-Pr = CH₂CH₂CH₃; n-Bu = CH₂CH₂CH₂CH₃.';pieces(item);$('#np-count').textContent=`${level.toUpperCase()} · QUESTION ${index+1} / ${total}`;$('#np-progress').style.width=`${((index+1)/total)*100}%`;$('#np-question').value=index;feedback('Place all six groups before checking your answer.')}
function fill(){const s=$('#np-question');s.replaceChildren();active().forEach((_,i)=>{const o=document.createElement('option');o.value=i;o.textContent=`Question ${i+1}`;s.append(o)});render()}
document.addEventListener('click',e=>{const p=e.target.closest('.np-piece');if(p&&!p.disabled){selected=+p.dataset.piece;document.querySelectorAll('.np-piece').forEach(x=>x.setAttribute('aria-pressed',String(x===p)));return}const slot=e.target.closest('.np-slot');if(!slot)return;const i=+slot.dataset.slot;if(placed[i]){const id=placed[i].id;placed[i]=null;$('#np-pieces').querySelector(`[data-piece="${id}"]`).disabled=false;drawTarget()}else if(selected!==null){const label=expected(active()[index])[selected];assign({id:selected,label},i)}});$('#np-target').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('.np-slot')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});$('#np-target').addEventListener('dragover',e=>e.preventDefault());$('#np-target').addEventListener('drop',e=>{e.preventDefault();const slot=e.target.closest('.np-slot');if(!slot)return;const id=+e.dataTransfer.getData('text/plain'),label=expected(active()[index])[id];assign({id,label},+slot.dataset.slot)});
$('#np-check').onclick=()=>{if(answered)return;attempts++;const item=active()[index];if(correct(item)){score++;answered=true;feedback('Correct.','correct')}else feedback(placed.some(x=>!x)?'Incorrect — try again. Hint: place all six groups before checking.':mode==='energy'?'Incorrect — try again. Hint: keep each group on its original carbon, then check the relationship between the largest groups.':'Incorrect — try again. Hint: check which groups are attached to the front and back carbons, then compare their relative positions.','incorrect');$('#np-score').textContent=`Score: ${score} / ${attempts}`};$('#np-hint').onclick=()=>{const item=active()[index],goal=energyGoal();hintLevel=Math.min(3,hintLevel+1);if(mode==='energy')feedback(hintLevel===1?'Hint 1/3: Keep the three front-carbon groups on the front carbon and the three back-carbon groups on the back carbon.':hintLevel===2?`Hint 2/3: Use an ${goal==='lowest'?'anti, staggered':'eclipsed'} arrangement for the largest group on each carbon.`:`Hint 3/3: The front carbon carries ${item.f.join(', ')}; the back carbon carries ${item.b.join(', ')}.`);else feedback(hintLevel===1?'Hint 1/3: The carbon nearest the viewing arrow is the front carbon; the other is the back carbon.':hintLevel===2?`Hint 2/3: The conformation is ${item.conf}. Keep the three groups on each carbon 120° apart.`:`Hint 3/3: The front carbon carries ${item.f.join(', ')}; the back carbon carries ${item.b.join(', ')}.`)};$('#np-clear').onclick=()=>render();$('#np-previous').onclick=()=>{const total=active().length;index=(index+total-1)%total;render()};$('#np-next').onclick=()=>{const total=active().length;index=(index+1)%total;render()};$('#np-question').onchange=e=>{index=+e.target.value;render()};
for(const m of ['to','from','energy'])$('#np-mode-'+m).onclick=()=>{mode=m;index=0;for(const x of ['to','from','energy'])$('#np-mode-'+x).setAttribute('aria-pressed',String(x===m));fill()};for(const l of ['easy','moderate','hard'])$('#np-level-'+l).onclick=()=>{level=l;index=0;for(const x of ['easy','moderate','hard'])$('#np-level-'+x).setAttribute('aria-pressed',String(x===l));fill()};fill();
})();

;
/* chemical-typography.js */
/* Presentation only: preserve question data, answers, graph coordinates and input values. */
(()=>{'use strict';const subs='₀₁₂₃₄₅₆₇₈₉',supers='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ',normal='0123456789+-n',pattern=/([₀₁₂₃₄₅₆₇₈₉]+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+)/g;
function parts(value){const result=[];let end=0;for(const m of value.matchAll(pattern)){if(m.index>end)result.push({text:value.slice(end,m.index)});const sub=subs.includes(m[0][0]);result.push({kind:sub?'sub':'sup',text:[...m[0]].map(c=>sub?String(subs.indexOf(c)):normal[supers.indexOf(c)]).join('')});end=m.index+m[0].length;}if(end<value.length)result.push({text:value.slice(end)});return result;}
globalThis.ChemTypography={parts};if(typeof MutationObserver==='undefined'||!document.body||!document.createTreeWalker)return;
const svgNS='http://www.w3.org/2000/svg',skip='script,style,textarea,input,select,option,code,pre,sub,sup,[contenteditable]:not([contenteditable="false"]),[data-chemical-index],tspan[baseline-shift]';
function format(node){const parent=node.parentElement;if(!parent||parent.closest(skip)||!/[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]/.test(node.nodeValue))return;const svg=parent.namespaceURI===svgNS;if(svg&&!['text','tspan'].includes(parent.localName))return;const fragment=document.createDocumentFragment();for(const part of parts(node.nodeValue)){if(!part.kind){fragment.appendChild(document.createTextNode(part.text));continue;}const el=svg?document.createElementNS(svgNS,'tspan'):document.createElement(part.kind);el.setAttribute('data-chemical-index',part.kind);if(svg)el.setAttribute('baseline-shift',part.kind==='sub'?'sub':'super');el.textContent=part.text;fragment.appendChild(el);}node.replaceWith(fragment);}
function scan(root){if(root.nodeType===3){format(root);return;}if(root.nodeType!==1||root.closest(skip))return;const walker=document.createTreeWalker(root,4),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(format);}
scan(document.body);new MutationObserver(records=>{const roots=new Set();for(const record of records){if(record.type==='characterData')roots.add(record.target);else for(const node of record.addedNodes)roots.add(node);}for(const root of roots)if(root.isConnected)scan(root);}).observe(document.body,{childList:true,subtree:true,characterData:true});})();

;
/* practice-hints.js */
/* Progressive, question-specific hints. Detailed arrow instructions are the final tier. */
(()=>{'use strict';
function clean(text){return String(text||'').replace(/\ba ethanol\b/gi,'an ethanol').replace(/\b(lone pair)\s+\d+\s+on\s+/gi,'a lone pair on ').replace(/\b(cl|br|si|na|li|mg)\b/gi,s=>s[0].toUpperCase()+s.slice(1).toLowerCase()).replace(/\b(o|n|c|h|s|p)\b/g,s=>s.toUpperCase()).replace(/\bMe atom\s*\d+/g,'CH₃ carbon').replace(/\batom\s+\d+\b/gi,'atom').replace(/\bforming\s+/gi,'new ').replace(/\bC[23]\b/g,'the adjacent carbon').replace(/^([a-z])/,s=>s.toUpperCase());}
const graph=q=>q.start||q.graph||q.reactants||q.product;
function feature(q){const g=graph(q),atoms=Array.isArray(g?.atoms)?g.atoms:[],bonds=g?.bonds||[],element=id=>atoms.find(a=>a.id===id)?.element;const leaving=atoms.find(a=>['Cl','Br','I'].includes(a.element||a.e));if(leaving){const id=leaving.id,c=bonds.find(b=>b.a===id||b.b===id),owner=c&&(c.a===id?c.b:c.a),degree=owner?bonds.filter(b=>b.a===owner||b.b===owner).map(b=>element(b.a===owner?b.b:b.a)).filter(e=>e==='C'||e==='R'||e==='Ph').length:0;return 'The leaving group is attached to '+({1:'a primary',2:'a secondary',3:'a tertiary'}[degree]||'an alkyl')+' carbon.';}if(bonds.some(b=>b.order===3))return 'Locate the triple bond and check whether it has a terminal hydrogen.';if(bonds.some(b=>b.order===2&&[element(b.a),element(b.b)].includes('O')))return 'Locate the carbonyl group; distinguish its carbon and oxygen before choosing a change.';if(atoms.some(a=>(a.element||a.e)==='O'))return 'Distinguish the oxygen-containing functional groups; not every oxygen reacts in the same way.';return 'Keep the carbon skeleton in view while identifying the bonds that change.';}
function firstStep(step){const title=(step.title||step.stepName||step.topic||step.kind||'').toLowerCase();if(/proton|deproton/.test(title))return 'This step transfers a proton. Identify the proton donor and the species that can accept it.';if(/leav|ionization|ionisation|collapse/.test(title))return 'This step breaks a bond. Decide which atom can take the bonding electron pair.';if(/attack|addition|sn2|formation/.test(title))return 'This step forms a bond. Identify an electron-pair donor and an electron-poor atom.';return 'Compare this intermediate with the next one. Which bond or formal charge changes first?';}
function arrowStart(step){const m=step.moves?.[0],g=step.start||{},atoms=g.atoms||[],a=m?.from?.type==='lp'?atoms.find(a=>a.id===m.from.id):null;if(a)return 'Begin the first arrow at a lone pair on '+(a.element==='R'?(a.label||'the donor'):a.element)+', not at its charge. Identify the atom gaining a bond.';if(m?.from?.type==='bond'){const els=[m.from.a,m.from.b].map(id=>atoms.find(a=>a.id===id)?.element||'atom');return 'Begin at the '+els.join('–')+' bond whose electron pair moves. Check where that pair ends up.';}return 'Start at the electrons that move: a lone pair or an existing bond, rather than an empty atom position.';}
function build(c,tier,stepIndex=0){const q=c.question||{},type=c.type||'',task=c.task||'',step=c.steps?.[stepIndex]||q;
if(c.mechanism&&c.orientation===false)return ['Check the conformation before choosing electron-flow arrows.','Locate the beta hydrogen and leaving group. Their bonds must point in opposite directions.','Rotate all three groups on a carbon together until the reactive hydrogen and leaving group are antiperiplanar; keep every group attached to its original carbon.'][tier-1];
if(c.mechanism){return [firstStep(step),arrowStart(step),clean(step.hint||q.hint||q.explanation||'Account for every bond and charge change in this step.')][tier-1];}
if(task==='reagents'){return ["Compare the given starting material and product. Which bonds were added, removed or changed in order?","Use the observed functional-group change, placement of new groups, stereochemistry and any rearrangement to distinguish the choices.",q.products?.some(p=>(p.graph||p).bonds?.some(b=>b.stereo))?'The product drawings specify stereochemistry. Eliminate any reagent sequence with incompatible stereochemical or regiochemical behaviour.':'Eliminate choices that would change a different functional group, give a different oxidation level, or leave the starting material unchanged.'][tier-1];}
if(type==='chair'){const cs=c.chair,focus=cs?.groups?.[q.target||0],name=focus?.name||'highlighted substituent';if(c.mode==='stable')return ['Compare the sizes of '+cs.groups.map(g=>g.name).join(', ')+'. Which carries the greatest axial penalty?','Compare how many of the larger substituents are axial in Chair A and Chair B.',clean(c.detail||q.hint||'Compare the total axial steric demand; count all substituents, not just one.')][tier-1];return ['Follow the '+name+' bond relative to the vertical bonds of the chair.','Separate two decisions: axial/equatorial describes bond position; up/down describes the face. '+(c.mode==='flip'?'A flip changes only the first of these.':''),c.mode==='flip'?cs.groups.map(g=>g.name+' keeps its '+(g.up?'up':'down')+' direction and changes axial/equatorial position.').join(' '):'The highlighted '+name+' group is '+focus?.position+' and '+(focus?.up?'up':'down')+'.'][tier-1];}
if(type==='thermo'){if(c.mode==='entropy'){const r=q.molecules?.reactants?.length||0,p=q.molecules?.products?.length||0;return ['Count independently moving molecules, including small molecules; a ring is not an extra molecule.',`This reaction shows ${r} reactant molecule(s) and ${p} product molecule(s). Compare those counts before deciding the sign.`,clean(q.explanation||q.hint)][tier-1];}return [c.mode==='products'?'Identify which pathway has the lower barrier, separately from which product is lower in energy.':'Read the energy difference from the relevant reactant minimum, rather than from the bottom of the page.',clean(q.hint),clean(q.explanation||q.hint)][tier-1];}
if(type==='mechanism101'){const g=q.graph||q.donor||{},a=(g.atoms||[]).find(a=>a.id===q.marked),e=a?.e||a?.element;return [q.kind==='classify'?'Inspect the marked '+(e||'')+' site: does it have available electrons or space to accept them?':'Examine the two partners separately. Which has an available electron pair, and which has an electron-poor site?',clean(q.hint),clean(q.explanation||q.hint)][tier-1];}
if(type==='prediction')return [feature(q),'Now combine that substrate classification with '+(q.bulky?'the bulky base':'the reagent strength and size')+' and the '+(q.temp||'shown temperature')+' conditions. Decide whether substitution or elimination is more plausible.',clean(q.hint||q.explanation)][tier-1];
const start=/start/.test(task);return [start?'Work backwards from the given product. Identify the functional group or bond that the starting material must supply.':feature(q),c.family==='epoxide-reactions'?(q.acid?'Identify the epoxide carbons before comparing acid activation and substitution.':'Compare access to the two epoxide carbons; the nucleophile must approach from the back side.'):c.family==='williamson'?'Distinguish the alkoxide partner from the carbon bearing the leaving group. The new bond joins those two partners.':type==='alkoxide'?'Compare the available acidic sites. Preserve bonds that are unaffected by the amount of base shown.':'Apply the stated conditions to the reactive site, then check connectivity, charge and stereochemistry separately.',clean(q.hint||q.explanation||'Check all bond changes, charges and stereochemistry before choosing an answer.')][tier-1];}
globalThis.PracticeHints={clean,build,feature};
if(typeof document==='undefined'||!document.addEventListener)return;
const states=new Map();let touchedStep=null,touchedQuestion=null;document.addEventListener('pointerdown',e=>{const n=e.target.closest?.('[data-mechanism-stage],[data-prep-board],[data-step]');if(n){touchedStep=Number(n.dataset.mechanismStage??n.dataset.prepBoard??n.dataset.step);touchedQuestion=globalThis.practiceHintContext?.()?.question?.id;}},true);
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||!/(?:^|-)hint$/.test(b.id)||!globalThis.practiceHintContext)return;const c=practiceHintContext();if(!c?.question)return;e.preventDefault();e.stopImmediatePropagation();const q=c.question,key=[q.id,c.task,c.mode,c.family].join('/');if(!states.has(key))states.set(key,{tiers:new Map(),step:null});const s=states.get(key),steps=c.steps||[];let step=s.step;if(step===null){const counts=c.arrowCounts||steps.map((_,i)=>(c.placed||[]).filter(a=>a.step===i).length),first=steps.findIndex((x,i)=>counts[i]<(x.moves?.length||0));const selected=c.selectedStep;step=touchedQuestion===q.id&&touchedStep!==null&&touchedStep<steps.length?touchedStep:selected!=null&&selected<steps.length&&counts[selected]<(steps[selected].moves?.length||0)?selected:first<0?Math.max(0,steps.length-1):first;}const k=c.mechanism?step:0,tier=Math.min(3,(s.tiers.get(k)||0)+1);s.tiers.set(k,tier);const targets={'s-hint':'s-feedback','a-hint':'a-feedback','reverse-hint':'reverse-feedback','pr-hint':c.identified?'pr-feedback':'pr-type-feedback','ch-hint':'ch-feedback','m-hint':'m-feedback','th-hint':'th-feedback'};const out=document.getElementById(targets[b.id]||b.id.replace(/hint$/,'feedback'));if(!out)return;out.textContent='Hint '+tier+'/3'+(c.mechanism?' · Step '+(step+1):'')+': '+clean(build(c,tier,step));out.dataset.state='hint';if(c.mechanism&&steps.length>1){const label=document.createElement('label');label.className='hint-step-picker';label.append(document.createTextNode('Hint for step '));const select=document.createElement('select');select.setAttribute('aria-label','Hint for mechanism step');steps.forEach((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=(i+1)+'. '+(v.title||v.stepName||'Intermediate '+(i+1));select.append(o);});select.value=String(step);select.onchange=()=>{s.step=Number(select.value);touchedStep=s.step;b.click();};label.append(select);out.append(label);}},true);
})();

