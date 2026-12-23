'use strict';
if(/\/chair(?:\.html)?\/?$/.test(location.pathname)){
;
/* chair.js */
/* Conventional bond-line chair templates traced from the supplied reference.
   Atom identity and up/down configuration are independent of the drawing. */
(() => {
'use strict';
const $=id=>document.getElementById(id), NS='http://www.w3.org/2000/svg';
const groups={Me:['CH₃','H₃C'],Et:['CH₂CH₃','CH₃CH₂'],iPr:['CH(CH₃)₂','(CH₃)₂CH'],tBu:['C(CH₃)₃','(CH₃)₃C'],F:['F','F'],Cl:['Cl','Cl'],Br:['Br','Br']};
const names={Me:'methyl',Et:'ethyl',iPr:'isopropyl',tBu:'tert-butyl',F:'fluorine',Cl:'chlorine',Br:'bromine'};
const halogens=new Set(['F','Cl','Br']);
const bank=[];
const easyGroups=['Me','Et','F','Cl','Br'];
for(let n=0;n<20;n++){
 const c=n%6,up=Math.floor(n/5)%2===0,flip=Math.floor(n/10);
 bank.push({id:`easy-${n}`,level:'easy',flip,groups:[{c,up,g:easyGroups[n%easyGroups.length]}],target:0});
}
const moderatePatterns=[['Me','Me',1,true],['Me','Me',1,false],['Me','Et',2,true],['Me','F',3,false],['Et','Cl',1,false],['Me','Br',2,true],['Et','Me',3,false],['Cl','Me',1,true],['Br','Et',2,false],['Et','Et',3,true]];
for(let n=0;n<20;n++){
 const [g1,g2,c2,cis]=moderatePatterns[n%10],up=n%2===0,flip=n>=10?1:0;
 bank.push({id:`moderate-${n}`,level:'moderate',flip,groups:[{c:0,up,g:g1},{c:c2,up:cis?up:!up,g:g2}],target:n%2});
}
const hardPatterns=[
 [['tBu',0,true],['Me',2,false]],[['iPr',0,true],['F',2,true]],[['Et',0,false],['Br',3,true]],
 [['Me',0,true],['Me',2,true],['Cl',4,false]],[['Et',0,false],['Me',2,true],['F',4,false]],
 [['tBu',0,true],['Cl',3,false]],[['iPr',0,false],['Me',2,true],['Br',4,false]],
 [['Me',0,true],['Me',2,false],['Me',4,true]],[['Et',0,true],['Et',3,false],['Cl',4,true]],
 [['tBu',0,false],['Et',2,true],['F',4,false]]
];
for(let n=0;n<20;n++){
 const secondSet=n>=10,groupsForQuestion=hardPatterns[n%10].map(([g,c,up])=>({g,c:(c+(secondSet?1:0))%6,up:secondSet?!up:up}));
 bank.push({id:`hard-${n}`,level:'hard',flip:secondSet?1:0,groups:groupsForQuestion,target:n%groupsForQuestion.length});
}
const axialUp=(c,flip)=>((c+flip)%2===0);
const position=(g,flip)=>g.up===axialUp(g.c,flip)?'axial':'equatorial';
const axialPenalty={F:.25,Br:.38,Cl:.43,Me:1.7,Et:1.75,iPr:2.15,tBu:5.5};
function bestChairs(q){const cost=f=>q.groups.reduce((s,g)=>s+(position(g,f)==='axial'?axialPenalty[g.g]:0),0);const a=cost(0),b=cost(1);return Math.abs(a-b)<.01?[0,1]:[a<b?0:1]}
const chairVertices=[[132,-48],[78,48],[-30,18],[-132,48],[-78,-48],[30,-18]];
const equatorialVectors=[[108,30],[102,-30],[-54,96],[-108,-30],[-102,30],[54,-96]];
function geometry(c,flip){
 const mirror=flip?-1:1,sign=axialUp(c,flip)?1:-1;
 const [x,y]=chairVertices[c],p={x:320+x,y:200+mirror*y};
 const [ex,ey]=equatorialVectors[c],length=Math.hypot(ex,ey);
 const substituentLength=100;
 return {p,axial:{x:p.x,y:p.y-sign*substituentLength},equatorial:{x:p.x+substituentLength*ex/length,y:p.y+substituentLength*mirror*ey/length}};
}
function el(tag,attrs={},text){const e=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(text!==undefined)e.textContent=text;return e}
function line(svg,a,b){const node=el('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,class:'chair-bond'});svg.append(node);return node;}
function substituentBond(svg,a,b,ring,behindRing=false){
 // A crossing in a perspective chair is not another bonded atom.
 const cross=(u,v)=>u.x*v.y-u.y*v.x,r={x:b.x-a.x,y:b.y-a.y},crossings=[];
 for(let i=0;i<6;i++){const p=ring[i],q=ring[(i+1)%6],s={x:q.x-p.x,y:q.y-p.y},den=cross(r,s);if(Math.abs(den)<1e-6)continue;const v={x:p.x-a.x,y:p.y-a.y},t=cross(v,s)/den,u=cross(v,r)/den;if(t>.12&&t<.95&&u>.03&&u<.97)crossings.push({x:a.x+t*r.x,y:a.y+t*r.y,s})}
 const stroke=line(svg,a,b);
 if(behindRing)for(const hit of crossings){const length=Math.hypot(hit.s.x,hit.s.y),ux=hit.s.x/length,uy=hit.s.y/length;svg.append(el('circle',{cx:hit.x,cy:hit.y,r:5,fill:'white'}));svg.append(el('line',{x1:hit.x-8*ux,y1:hit.y-8*uy,x2:hit.x+8*ux,y2:hit.y+8*uy,class:'chair-bond'}))}
 return stroke;
}
function chairFormula(node,value){node.setAttribute('data-chemical-index','formula');const subs='₀₁₂₃₄₅₆₇₈₉';for(const c of value){const i=subs.indexOf(c);node.append(el('tspan',i<0?{}:{'baseline-shift':'sub','font-size':'16.56px'},i<0?c:String(i)));}return node;}
function atom(svg,p,g,left){const label=groups[g][left?1:0],node=el('g',{'data-chair-label':g});
 if(halogens.has(g))node.append(chairFormula(el('text',{x:p.x,y:p.y+8,'text-anchor':'middle',class:'chair-atom'}),label));
 else{const bound=left?label.lastIndexOf('C'):0;node.append(chairFormula(el('text',{x:p.x,y:p.y+8,'text-anchor':'middle',class:'chair-atom'}),'C'));if(bound)node.append(chairFormula(el('text',{x:p.x-8,y:p.y+8,'text-anchor':'end',class:'chair-atom'}),label.slice(0,bound)));if(bound<label.length-1)node.append(chairFormula(el('text',{x:p.x+8,y:p.y+8,'text-anchor':'start',class:'chair-atom'}),label.slice(bound+1)));}
 svg.append(node);return node;
}
function formulaWidth(text){return [...text].reduce((width,char)=>width+('₀₁₂₃₄₅₆₇₈₉'.includes(char)?10:'()'.includes(char)?8:15),0);}
function sizeChairLabels(svg,labels){
 const measurable=!!document.body?.appendChild&&!!svg.getBBox;
 if(measurable){svg.setAttribute('style','position:absolute;left:-10000px;top:0;width:640px;height:400px;visibility:hidden');document.body.appendChild(svg);}
 for(const item of labels){const {node,p,from,stroke,g,left,highlight}=item,label=groups[g][left?1:0],bound=left?label.lastIndexOf('C'):0;let box=halogens.has(g)?{x:p.x-formulaWidth(label)/2,y:p.y-18,width:formulaWidth(label),height:36}:{x:p.x-8-formulaWidth(label.slice(0,bound)),y:p.y-18,width:16+formulaWidth(label.slice(0,bound))+formulaWidth(label.slice(bound+1)),height:40};
  if(measurable){const measured=node.getBBox();if(measured.width>0)box=measured;}
  const dx=from.x-p.x,dy=from.y-p.y,length=Math.hypot(dx,dy),ux=dx/length,uy=dy/length,pad=8,reach=Math.min(ux>1e-6?(box.x+box.width+pad-p.x)/ux:ux< -1e-6?(box.x-pad-p.x)/ux:Infinity,uy>1e-6?(box.y+box.height+pad-p.y)/uy:uy< -1e-6?(box.y-pad-p.y)/uy:Infinity);
  stroke.setAttribute('x2',p.x+ux*reach);stroke.setAttribute('y2',p.y+uy*reach);
  if(highlight){const oval=el('ellipse',{cx:box.x+box.width/2,cy:box.y+box.height/2,rx:box.width/2+18,ry:box.height/2+13,class:'chair-target'});node.parentNode?node.parentNode.insertBefore(oval,node):svg.append(oval);}
 }
 if(measurable){svg.remove();svg.removeAttribute('style');}
}
const chairMappings=[1,-1].flatMap(direction=>[0,2,4].map(offset=>c=>(direction*c+offset+6)%6));
const candidateCarbons=q=>[...new Set(q.groups.flatMap(g=>chairMappings.map(map=>map(g.c))))];
function flipPlacementCorrect(q,targetFlip,placement){
 return chairMappings.some(map=>q.groups.every(g=>{const c=map(g.c),type=position({...g,c},targetFlip),token=placement[`${c}-${type}`];return token!==undefined&&q.groups[token]?.g===g.g}));
}
function drawChair(q,flip,{interactive=false,highlight=false}={}){
 const svg=el('svg',{viewBox:'0 0 640 400',class:'chair-svg',role:interactive?'group':'img','aria-label':interactive?'Flipped chair with substituent positions to fill':`Cyclohexane chair ${flip?'B':'A'}, ${q.groups.map(g=>`${names[g.g]}, ${position(g,flip)}, ${g.up?'up':'down'}`).join('; ')}`});
 const points=Array.from({length:6},(_,c)=>geometry(c,flip).p),labels=[];
 for(let c=0;c<6;c++)line(svg,points[c],points[(c+1)%6]);
 const entries=interactive?candidateCarbons(q).map(c=>({c})):q.groups;
 entries.forEach((g,i)=>{
  const geom=geometry(g.c,flip);
  for(const type of interactive?['axial','equatorial']:[position(g,flip)]){
   let p=geom[type],dx=p.x-geom.p.x,dy=p.y-geom.p.y,d=Math.hypot(dx,dy);
   const inwardAxial=type==='axial'&&((geom.p.y<200&&dy>0)||(geom.p.y>200&&dy<0));
   if(!interactive&&inwardAxial){p={x:p.x+30*dx/d,y:p.y+30*dy/d};dx=p.x-geom.p.x;dy=p.y-geom.p.y;d=Math.hypot(dx,dy)}
   const stroke=substituentBond(svg,geom.p,{x:p.x-dx/d*22,y:p.y-dy/d*22},points,type==='axial'&&dy>0);
   if(interactive){
    const key=`${g.c}-${type}`,token=placed[key];
    const node=el('g',{class:`chair-slot${token!==undefined?' filled':''}`,tabindex:0,role:'button','data-slot':key,'aria-label':`${type[0].toUpperCase()+type.slice(1)} position${token!==undefined?', occupied by '+names[q.groups[token].g]:''}`});
    node.append(el('circle',{cx:p.x,cy:p.y,r:20}));
    if(token!==undefined){const label=atom(node,p,q.groups[token].g,dx<-1);labels.push({node:label,p,from:geom.p,stroke,g:q.groups[token].g,left:dx<-1});}else node.append(el('text',{x:p.x,y:p.y+7,'text-anchor':'middle'},'+'));
    svg.append(node);
   }else{const label=atom(svg,p,g.g,dx<-1);labels.push({node:label,p,from:geom.p,stroke,g:g.g,left:dx<-1,highlight:highlight&&i===q.target});}
  }
 });sizeChairLabels(svg,labels);return svg;
}
let mode='identify',level='easy',index=0,answer={},placed={},selected=null;
const results=new Map();
const stableReplacements=[['Me','iPr',1,true],['Me','tBu',1,false],['Et','iPr',2,true],['Et','tBu',2,false],['iPr','Cl',3,true],['tBu','Br',1,true],['iPr','Br',2,false],['tBu','F',3,true],['Cl','Br',1,false],['iPr','iPr',3,false]];const list=()=>bank.filter(q=>q.level===level).map((q,i)=>mode==='stable'&&level==='moderate'&&i>=10?{...q,groups:[{c:0,up:true,g:stableReplacements[i-10][0]},{c:stableReplacements[i-10][2],up:stableReplacements[i-10][3],g:stableReplacements[i-10][1]}]}:q),current=()=>list()[index];
function button(text,attrs){const b=document.createElement('button');b.textContent=text;Object.entries(attrs).forEach(([k,v])=>b.setAttribute(k,v));return b}
function panel(title,svg){const p=document.createElement('div');p.className='chair-panel';const h=document.createElement('h3');h.textContent=title;p.append(h,svg);return p}
function feedback(text,state=''){const e=$('ch-feedback');e.textContent=text;e.dataset.state=state}
function reset(){answer={};placed={};selected=null;render();feedback('Choose your answer, then select Check answer.')}
function render(){
 const q=current(),g=q.groups[q.target];
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
 document.querySelectorAll('[data-level]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.level===level));
 $('ch-question').replaceChildren(...list().map((item,i)=>{const o=document.createElement('option');o.value=i;o.textContent=`Question ${i+1}`;return o}));$('ch-question').value=index;
 $('ch-count').textContent=`Question ${index+1} of 20`;
 const scores=[...results].filter(([key])=>key.startsWith(`${mode}/${level}/`));$('ch-score').textContent=`Score: ${scores.filter(([,v])=>v).length} / ${scores.length}`;$('ch-progress').style.width=`${scores.length/20*100}%`;
 const family=q.groups.length===1?'Monosubstituted cyclohexane':q.groups.length===2?'Disubstituted cyclohexane':'Trisubstituted cyclohexane';
 $('ch-family').textContent=level[0].toUpperCase()+level.slice(1)+' · '+family;
 $('ch-workspace').replaceChildren();$('ch-controls').replaceChildren();
 if(mode==='identify'){
  $('ch-prompt').textContent=`Describe the highlighted ${names[g.g]} group.`;
  $('ch-note').textContent='Choose its position and whether it points above or below the ring.';
  const p=panel('Chair conformation',drawChair(q,q.flip,{highlight:true}));p.classList.add('chair-single');$('ch-workspace').append(p);
  for(const [key,title,options] of [['position','Position',['Axial','Equatorial']],['direction','Direction',['Up','Down']]]){const row=document.createElement('div');row.className='chair-answer-row';const label=document.createElement('strong');label.textContent=title;row.append(label,...options.map(v=>button(v,{'data-answer':key,'data-value':v.toLowerCase(),'aria-pressed':answer[key]===v.toLowerCase()})));$('ch-controls').append(row)}
 }else if(mode==='flip'){
  $('ch-prompt').textContent='Place the substituents on the flipped chair.';
  $('ch-note').textContent='Redraw the ring clockwise or anticlockwise. Each group changes axial/equatorial and keeps its up/down direction; either correct rotation is accepted.';
  const grid=document.createElement('div');grid.className='chair-grid';grid.append(panel('Starting chair',drawChair(q,q.flip)),panel('Your flipped chair',drawChair(q,1-q.flip,{interactive:true})));$('ch-workspace').append(grid);
  const help=document.createElement('p');help.className='chair-help';help.textContent='Select or drag a group to a + position. Select an occupied position to return it.';const pieces=document.createElement('div');pieces.className='chair-pieces';
  q.groups.forEach((g,i)=>{const b=button(groups[g.g][0],{'data-piece':i,draggable:'true','aria-pressed':selected===i});b.disabled=Object.values(placed).includes(i);pieces.append(b)});$('ch-controls').append(help,pieces);
 }else{
  $('ch-prompt').textContent='Which chair conformation is more stable?';
  $('ch-note').textContent='Compare the positions of the substituents. Both drawings represent the same stereoisomer.';
  const grid=document.createElement('div');grid.className='chair-grid';for(let f=0;f<2;f++){const b=button('',{'data-answer':'stable','data-value':String(f),'aria-pressed':answer.stable===String(f),class:'chair-choice'});const title=document.createElement('strong');title.textContent=`Chair ${f?'B':'A'}`;b.append(title,drawChair(q,f));grid.append(b)}$('ch-workspace').append(grid);
  const row=document.createElement('div');row.className='chair-answer-row';row.append(button('Equally stable',{'data-answer':'stable','data-value':'equal','aria-pressed':answer.stable==='equal'}));$('ch-controls').append(row);
 }
}
function place(key){if(placed[key]!==undefined){delete placed[key];render();return}if(selected===null)return;for(const old of Object.keys(placed))if(placed[old]===selected)delete placed[old];placed[key]=selected;selected=null;render();feedback('Select Check answer when all groups are placed.')}
function check(){const q=current(),g=q.groups[q.target];let correct=false,explanation='',retryHint='';
 if(mode==='identify'){if(!answer.position||!answer.direction)return feedback('Choose both a position and a direction.');correct=answer.position===position(g,q.flip)&&answer.direction===(g.up?'up':'down');explanation=`The highlighted group is ${position(g,q.flip)} and ${g.up?'up':'down'}.`}
 if(mode==='flip'){if(Object.keys(placed).length!==q.groups.length)return feedback('Place every substituent before checking.');correct=flipPlacementCorrect(q,1-q.flip,placed);explanation='Clockwise and anticlockwise redrawings are both accepted. Each group swaps axial/equatorial and preserves up/down: '+q.groups.map(g=>`${groups[g.g][0]} becomes ${position(g,1-q.flip)} ${g.up?'up':'down'}`).join('; ')+'.'}
 if(mode==='stable'){if(answer.stable===undefined)return feedback('Select Chair A, Chair B, or Equally stable.');const best=bestChairs(q);correct=best.length===2?answer.stable==='equal':answer.stable===String(best[0]);explanation=best.length===2?'Both chairs have the same total axial steric demand.':`Chair ${best[0]?'B':'A'} is more stable because its larger substituents are equatorial, reducing axial steric strain.`;}
 retryHint=mode==='identify'?'Axial bonds are vertical; equatorial bonds point outward. Then decide whether the bond points above or below the ring.':mode==='flip'?'Each substituent must keep its up/down direction while changing between axial and equatorial.':'Compare the axial substituents in both chairs and give the bulkiest groups the greatest weight.';
 results.set(`${mode}/${level}/${q.id}`,correct);render();feedback(correct?`Correct. ${explanation}`:`Incorrect — try again. Hint: ${retryHint}`,correct?'correct':'incorrect');
}
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-slot]');if(!b)return;
 if(b.dataset.mode){mode=b.dataset.mode;index=0;reset()}else if(b.dataset.level){level=b.dataset.level;index=0;reset()}else if(b.dataset.answer){answer[b.dataset.answer]=b.dataset.value;render();feedback('Select Check answer when ready.')}else if(b.dataset.piece!==undefined){selected=Number(b.dataset.piece);render()}else if(b.dataset.slot){place(b.dataset.slot)}else if(b.id==='ch-check')check();else if(b.id==='ch-clear')reset();else if(b.id==='ch-next'||b.id==='ch-previous'){index=(index+(b.id==='ch-next'?1:19))%20;reset()}else if(b.id==='ch-hint'){feedback(mode==='identify'?'Axial bonds are vertical and alternate up/down around the ring. The equatorial bond at each carbon points to the opposite face.':mode==='flip'?'You may redraw the ring clockwise or anticlockwise. In either case, up stays up and down stays down; axial becomes equatorial and equatorial becomes axial.':'Axial substituents have 1,3-diaxial interactions. Favour the chair that keeps the bulkiest substituents equatorial.')}
});
document.addEventListener('keydown',e=>{const slot=e.target.closest('[data-slot]');if(slot&&(e.key==='Enter'||e.key===' ')){e.preventDefault();place(slot.dataset.slot)}});
document.addEventListener('dragstart',e=>{const b=e.target.closest('[data-piece]');if(b){selected=Number(b.dataset.piece);e.dataTransfer.setData('text/plain',b.dataset.piece)}});
document.addEventListener('dragover',e=>{if(e.target.closest('[data-slot]'))e.preventDefault()});
document.addEventListener('drop',e=>{const b=e.target.closest('[data-slot]');if(b){e.preventDefault();place(b.dataset.slot)}});
$('ch-question').addEventListener('change',e=>{index=Number(e.target.value);reset()});
globalThis.practiceHintContext=()=>({question:current(),type:'chair',mode,chair:{groups:current().groups.map(g=>({name:names[g.g],up:g.up,position:position(g,current().flip)}))},detail:bestChairs(current()).length===2?'Both chairs have equal total axial steric demand.':'Compare the complete axial substituent sets; the lower total steric demand is favoured.'});
reset();
;(() => {
const name = 'chair';
const ownBindings=new Set(["$", "NS", "answer", "atom", "axialPenalty", "axialUp", "bank", "bestChairs", "button", "candidateCarbons", "chairFormula", "chairMappings", "chairVertices", "check", "current", "drawChair", "easyGroups", "el", "equatorialVectors", "feedback", "flipPlacementCorrect", "formulaWidth", "geometry", "groups", "halogens", "hardPatterns", "index", "level", "line", "list", "mode", "moderatePatterns", "n", "names", "panel", "place", "placed", "position", "render", "reset", "results", "selected", "sizeChairLabels", "stableReplacements", "substituentBond"]);
const own=k=>ownBindings.has(k)||name==='alcohols'&&safe(()=>mechanism)&&['level','index','placed','selected','locked','done','questions','current','begin','draw'].includes(k);
const safe = fn => { try { return fn(); } catch { return undefined; } };
const st = () => own('state') && typeof state === 'object' && state ? state : {};
const getList = () => safe(() => {
 if (name==='prediction') return qs();
 if (['hydrohalogenation-choice','alkene-stability','zaitsev-hofmann','e2-orientation'].includes(name)) return bank;
 if (name==='alcohols' && !mechanism) return qs();
 if (name==='newman'&&mode==='energy') return active().map((q,j)=>({...q,energyGoal:j%2===0?'lowest':'highest',energyConversion:j%4<2}));
 if (own('active') && typeof active === 'function') return active();
 if (own('activeBank') && typeof activeBank === 'function') return activeBank();
 if (own('questions') && typeof questions === 'function') return questions();
 if (own('list') && typeof list === 'function') return list();
 if (own('qs') && typeof qs === 'function') return qs();
 if (name === 'mechanism') return MECHANISM_BANK[state.level];
 if (name === 'functional-groups') return bank.map((_, i) => bank[mode === 'identify' ? i : findOrder[i]]);
 if (own('questions') && typeof questions !== 'undefined' && Array.isArray(questions)) return questions;
 if (own('bank') && typeof bank !== 'undefined' && Array.isArray(bank)) return bank;
 return [];
}) || [];
const getQuestion = () => safe(() => {
 if (own('whole') && typeof whole === 'function') return whole();
 if (own('baseQuestion') && typeof baseQuestion === 'function') return baseQuestion();
 if (name === 'alcohols' && !mechanism) return q();
 if (own('current') && typeof current === 'function') return current();
 return getList()[own('index') && typeof index === 'number' ? index : st().index || 0];
});
const context = () => ({
 task:safe(() => own('task') && typeof task !== 'undefined' ? task : undefined),
 mode:safe(() => own('mode') && typeof mode !== 'undefined' ? mode : st().mode),
 topic:safe(() => own('topic') && typeof topic !== 'undefined' ? topic : undefined),
 family:safe(() => own('family') && typeof family === 'string' ? family : undefined),
 level:safe(() => own('difficulty') && typeof difficulty === 'string' ? difficulty : undefined)||safe(() => own('lev') && typeof lev === 'string' ? lev : undefined)||safe(() => own('level') && typeof level === 'string' ? level : undefined)||st().level,
 index:safe(() => name === 'alcohols' && !mechanism ? pos : own('index') && typeof index === 'number' ? index : st().index || 0)
});
const correct = () => safe(() => {
 const q=getQuestion(), id=q?.id, c=context(), keys=[id,c.mode+':'+id,c.mode+'/'+c.level+'/'+id];
 for(const set of [safe(()=>own('done')?done:null),safe(()=>own('completed')?completed:null),safe(()=>own('finished')?finished:null),st().solved,safe(()=>own('solved')?solved:null)])
  if(set instanceof Set && keys.some(k=>set.has(k))) return true;
 if(own('results') && typeof results !== 'undefined' && results instanceof Map && keys.some(k=>results.get(k)===true)) return true;
 if(own('answered') && typeof answered === 'boolean') return answered;
 return false;
}) || false;
const refresh = () => safe(() => {
 if (own('beginQuestion') && typeof beginQuestion === 'function') return beginQuestion(context().index);
 if (own('begin') && typeof begin === 'function') return name==='radicals' ? begin() : begin(context().index);
 if (own('show') && typeof show === 'function') return show(context().index);
 if (own('update') && typeof update === 'function') return update();
 if (own('render') && typeof render === 'function') return render();
 if (own('draw') && typeof draw === 'function') return draw();
});
const api={name, question:getQuestion, list:getList, context, correct, refresh};
api.quizGo=(quizLevel,raw,quizContext={})=>{safe(()=>{if(quizContext.mode&&own('mode')&&typeof mode==='string')mode=quizContext.mode;});safe(()=>{if(quizContext.topic&&own('topic')&&typeof topic==='string')topic=quizContext.topic;});safe(()=>{if(quizContext.mode&&own('state')&&typeof state==='object'&&state&&'mode'in state)state.mode=quizContext.mode;});safe(()=>{if(own('level')&&typeof level==='string')level=quizLevel;});safe(()=>{if(own('lev')&&typeof lev==='string')lev=quizLevel;});safe(()=>{if(own('difficulty')&&typeof difficulty==='string')difficulty=quizLevel;});safe(()=>{if(own('state')&&typeof state==='object'&&state&&'level'in state)state.level=quizLevel;});const i=getList().findIndex(q=>String(q.id)===raw||globalThis.OrgoProgress?.id(q,context())?.endsWith('/'+raw));if(i<0)return false;safe(()=>{if(own('index')&&typeof index==='number')index=i;});safe(()=>{if(own('pos')&&typeof pos==='number')pos=i;});safe(()=>{if(own('state')&&typeof state==='object'&&state&&'index'in state)state.index=i;});refresh();return true;};
api.quizPaint=()=>{if(name==='newman')safe(()=>renderSlots());if(name==='naming')safe(()=>renderCanvas());if(name==='chirality-geometry-v14'){safe(()=>answerButtons());safe(()=>renderCountSelections());}};
api.quizChoices=()=>safe(()=>{const q=getQuestion();let list;if(own('choices')&&Array.isArray(choices))list=choices;if(['alcohol-preparation','williamson'].includes(name)&&!isDrawing&&!isMechanism)list=A.options(q,task);if(!list&&Array.isArray(q.options))list=q.options;if(!list)return null;const model=globalThis.OrgoQuizChoice.model(list,q.answer);return model.some(o=>o.correct)?model:null;});
const env={get results(){return own('results')?safe(()=>results):undefined},set results(v){safe(()=>{results=v})},get done(){return own('done')?safe(()=>done):undefined},get completed(){return own('completed')?safe(()=>completed):undefined},get finished(){return own('finished')?safe(()=>finished):undefined},get additionLayout(){return safe(()=>additionLayout)},set additionLayout(v){safe(()=>{additionLayout=v})},get additionMarkup(){return safe(()=>additionMarkup)},set additionMarkup(v){safe(()=>{additionMarkup=v})},get answer(){return own('answer')?safe(()=>answer):undefined},set answer(v){safe(()=>{answer=v})},get fischerControls(){return safe(()=>fischerControls)},set fischerControls(v){safe(()=>{fischerControls=v})},get layoutGraph(){return safe(()=>layoutGraph)},set layoutGraph(v){safe(()=>{layoutGraph=v})},get priorityControls(){return safe(()=>priorityControls)},set priorityControls(v){safe(()=>{priorityControls=v})},get renderMechanism(){return safe(()=>renderMechanism)},set renderMechanism(v){safe(()=>{renderMechanism=v})},get renderReaction(){return safe(()=>renderReaction)},set renderReaction(v){safe(()=>{renderReaction=v})},name,getQuestion,context,refresh,st, get checkRoles(){return safe(()=>checkRoles)},get select(){return safe(()=>select)},get identify(){return safe(()=>identify)},get check(){return safe(()=>check)},get locKey(){return safe(()=>locKey)},get targetForMove(){return safe(()=>targetForMove)},get current(){return safe(()=>current)},set current(v){safe(()=>{current=v})},get state(){return own('state')?safe(()=>state):undefined},set state(v){safe(()=>{state=v})},get selected(){return own('selected')?safe(()=>selected):undefined},set selected(v){safe(()=>{selected=v})},get placed(){return own('placed')?safe(()=>placed):undefined},set placed(v){safe(()=>{placed=v})},get solved(){return own('solved')?safe(()=>own('solved')?solved:null):undefined},set solved(v){safe(()=>{solved=v})},get rolesDone(){return own('rolesDone')?safe(()=>rolesDone):undefined},set rolesDone(v){safe(()=>{rolesDone=v})},get hintMark(){return safe(()=>hintMark)},set hintMark(v){safe(()=>{hintMark=v})},get board(){return safe(()=>board)},set board(v){safe(()=>{board=v})},get layouts(){return safe(()=>layouts)},set layouts(v){safe(()=>{layouts=v})},get draw(){return safe(()=>draw)},set draw(v){safe(()=>{draw=v})},get render(){return safe(()=>render)},set render(v){safe(()=>{render=v})},get additionBondMoves(){return safe(()=>additionBondMoves)},set additionBondMoves(v){safe(()=>{additionBondMoves=v})},get mechanism(){return safe(()=>mechanism)},set mechanism(v){safe(()=>{mechanism=v})},get isDrawing(){return safe(()=>isDrawing)},set isDrawing(v){safe(()=>{isDrawing=v})},get isStart(){return safe(()=>isStart)},set isStart(v){safe(()=>{isStart=v})},get isMechanism(){return safe(()=>isMechanism)},set isMechanism(v){safe(()=>{isMechanism=v})},get A(){return safe(()=>A)},set A(v){safe(()=>{A=v})},get model(){return safe(()=>model)},set model(v){safe(()=>{model=v})},get drawMechanism(){return safe(()=>drawMechanism)},set drawMechanism(v){safe(()=>{drawMechanism=v})},get mechanismState(){return safe(()=>mechanismState)},set mechanismState(v){safe(()=>{mechanismState=v})},get mechanismModel(){return safe(()=>mechanismModel)},set mechanismModel(v){safe(()=>{mechanismModel=v})},get task(){return safe(()=>task)},set task(v){safe(()=>{task=v})},get mode(){return safe(()=>mode)},set mode(v){safe(()=>{mode=v})},get expected(){return safe(()=>expected)},set expected(v){safe(()=>{expected=v})},get correctEnergy(){return safe(()=>correctEnergy)},set correctEnergy(v){safe(()=>{correctEnergy=v})},get drawSawhorse(){return safe(()=>drawSawhorse)},set drawSawhorse(v){safe(()=>{drawSawhorse=v})},get drawNewman(){return safe(()=>drawNewman)},set drawNewman(v){safe(()=>{drawNewman=v})},get energyTarget(){return safe(()=>energyTarget)},set energyTarget(v){safe(()=>{energyTarget=v})},get drawChair(){return safe(()=>drawChair)},set drawChair(v){safe(()=>{drawChair=v})},get bestChairs(){return safe(()=>bestChairs)},set bestChairs(v){safe(()=>{bestChairs=v})},get position(){return safe(()=>position)},set position(v){safe(()=>{position=v})},get info(){return safe(()=>info)},set info(v){safe(()=>{info=v})},get members(){return safe(()=>members)},set members(v){safe(()=>{members=v})},get key(){return safe(()=>key)},set key(v){safe(()=>{key=v})},get markup(){return safe(()=>markup)},set markup(v){safe(()=>{markup=v})},get priorityText(){return safe(()=>priorityText)},set priorityText(v){safe(()=>{priorityText=v})},get fischerExpectedAnswers(){return safe(()=>fischerExpectedAnswers)},set fischerExpectedAnswers(v){safe(()=>{fischerExpectedAnswers=v})},get countStage(){return own('countStage')?safe(()=>countStage):undefined},set countStage(v){safe(()=>{countStage=v})},get selectedCenters(){return own('selectedCenters')?safe(()=>selectedCenters):undefined},set selectedCenters(v){safe(()=>{selectedCenters=v})},get renderCountSelections(){return safe(()=>renderCountSelections)},set renderCountSelections(v){safe(()=>{renderCountSelections=v})},get molecularGraph(){return safe(()=>molecularGraph)},set molecularGraph(v){safe(()=>{molecularGraph=v})},get identified(){return own('identified')?safe(()=>identified):undefined},set identified(v){safe(()=>{identified=v})},get level(){return safe(()=>level)},set level(v){safe(()=>{level=v})},get reverse(){return safe(()=>reverse)},set reverse(v){safe(()=>{reverse=v})},get choices(){return safe(()=>choices)},set choices(v){safe(()=>{choices=v})},get drafts(){return own('drafts')?safe(()=>drafts):undefined},set drafts(v){safe(()=>{drafts=v})},get answers(){return own('answers')?safe(()=>answers):undefined},set answers(v){safe(()=>{answers=v})},get responses(){return own('responses')?safe(()=>responses):undefined},set responses(v){safe(()=>{responses=v})},get selections(){return own('selections')?safe(()=>selections):undefined},set selections(v){safe(()=>{selections=v})},get states(){return own('states')?safe(()=>states):undefined},set states(v){safe(()=>{states=v})},get fresh(){return safe(()=>fresh)},set fresh(v){safe(()=>{fresh=v})},get answered(){return own('answered')?safe(()=>answered):undefined},set answered(v){safe(()=>{answered=v})},get locked(){return own('locked')?safe(()=>locked):undefined},set locked(v){safe(()=>{locked=v})},get nodes(){return own('nodes')?safe(()=>nodes):undefined},set nodes(v){safe(()=>{nodes=v})},get edges(){return own('edges')?safe(()=>edges):undefined},set edges(v){safe(()=>{edges=v})},get editor(){return safe(()=>editor)},set editor(v){safe(()=>{editor=v})},get sn2Drawing(){return safe(()=>sn2Drawing)},set sn2Drawing(v){safe(()=>{sn2Drawing=v})}};
globalThis.OrgoProgress?.installAnswer(api,env);if(globalThis.__ORGO_TEST__)api.testEnvironment=env;
globalThis.OrgoChoiceOrder?.install(api);
if (globalThis.OrgoProgress) globalThis.OrgoProgress.register(api);
globalThis.OrgoQuizEngine?.register(api,env);
})();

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
function arrowStart(step){const m=step.moves?.[0],g=step.start||{},atoms=g.atoms||[],a=m?.from?.type==='lp'?atoms.find(a=>a.id===m.from.id):null;if(a)return 'Begin the first arrow at a lone pair on '+(a.element==='R'?(a.label||'the donor'):a.element)+', not at its charge. Identify the atom gaining a bond.';if(m?.from?.type==='bond'){const els=[m.from.a,m.from.b].map(id=>atoms.find(a=>a.id===id)?.element||'atom');const bond=(g.bonds||[]).find(b=>(b.a===m.from.a&&b.b===m.from.b)||(b.b===m.from.a&&b.a===m.from.b));return 'Begin at the '+(els.every(e=>e==='C')&&bond?.order===2?'C=C π':els.join('–'))+' bond whose electron pair moves. Check where that pair ends up.';}return 'Start at the electrons that move: a lone pair or an existing bond, rather than an empty atom position.';}
function reagentHints(q,family){
const raw=q.start||q.alkene||q.substrate||q.reactant||{},g=raw.graph||raw,ps=q.products||q.product&&[q.product]||[],gs=ps.map(p=>p.graph||p).filter(p=>p.atoms),atoms=g.atoms||[],bonds=g.bonds||[],end=gs.flatMap(p=>p.atoms),eb=gs.flatMap(p=>p.bonds||[]),el=(id,as)=>as.find(a=>a.id===id)?.element,count=(as,e)=>as.filter(a=>a.element===e).length,pi=bonds.find(b=>b.order===2&&el(b.a,atoms)==='C'&&el(b.b,atoms)==='C'),triple=bonds.some(b=>b.order===3),carbonyl=eb.some(b=>b.order===2&&[el(b.a,end),el(b.b,end)].includes('O'));
const first=gs[0]?.atoms||[],startCO=bonds.some(b=>b.order===2&&[el(b.a,atoms),el(b.b,atoms)].includes('O'));let observation='Locate the reactive functional group and compare its bond orders with the target.',constraint='Choose conditions that give the target connectivity while preserving the other functional groups.';
if(q.method==='cleavage'||gs.length>1&&carbonyl){observation='The target contains carbonyl groups where the multiple bond was; follow both original multiple-bond carbons.';constraint='The carbon–carbon connection at the original multiple bond is broken. Account for every carbonyl fragment and its oxidation level.';}
else if(carbonyl&&triple){observation='The triple bond has been replaced by a carbonyl group. Identify whether the target is an aldehyde or ketone.';constraint='Compare the carbonyl position and substitution with the two ends of the original triple bond.';}
else if(carbonyl){observation='An alcohol-bearing carbon becomes a carbonyl carbon. Count how many carbon groups remain attached to it.';constraint='Distinguish a target aldehyde or ketone from a carboxylic acid; choose the required oxidation level.';}
else if(startCO&&!carbonyl){observation='The carbonyl becomes an alcohol. Compare the carbon groups attached to the reacting carbon before and after the reaction.';constraint=count(first,'C')>count(atoms,'C')?'The product contains a new carbon–carbon bond at the former carbonyl carbon. Identify the carbon fragment that must be supplied.':'The carbon skeleton is retained. Check which carbonyl groups react and which other multiple bonds or functional groups remain unchanged.';}
else if(count(end,'O')>count(atoms,'O')&&pi){observation='Oxygen-containing groups have been added across the alkene. Compare which original alkene carbon carries each group.';constraint=q.shift||q.rearrangement?'The carbon skeleton rearranges before oxygen bonds to it. Choose a pathway that can form and rearrange a carbocation.':q.method==='syn'||q.method==='anti'?'Compare whether the two oxygen groups lie on the same face or opposite faces. Preserve the alkene stereochemical relationship.':'Compare the substituted and less substituted alkene carbons and check for a change in the carbon skeleton.';}
else if(count(end,'O')<count(atoms,'O')){observation='The starting alcohol loses its oxygen-containing group. Check whether the target contains a new double bond or a halogen.';constraint=eb.some(b=>b.order===2)?'Compare the possible alkene positions and their substitution. The target fixes which beta hydrogen must be removed.':'Compare the identity of the new halogen and the configuration at the carbon that originally carried OH.';}
else if(family==='protection'){observation='Compare the oxygen substituents: is the O–H group free or bonded to a protecting group?';constraint='Track when the alcohol must be masked and when the free OH must be restored; retain the carbon skeleton.';}
else if(triple){observation='Compare the original triple bond with the target: has its bond order changed, or has the carbon chain grown?';constraint=eb.some(b=>b.order===3)?'The triple bond remains. Locate the new carbon–carbon bond and identify which partner supplied each carbon.':'Check the extent of addition and any cis/trans geometry in the target before choosing a sequence.';}
else if(pi){const hal=end.find(a=>['Cl','Br','I'].includes(a.element));observation=hal?'A halogen is added at the original alkene. Locate its carbon and compare the substitution of the two alkene carbons.':'Compare the alkene carbons with the target and count new bonds to hydrogen or heteroatoms.';constraint=q.peroxide?'The halogen ends up on the less substituted carbon. Choose conditions consistent with that regioselectivity.':'Use the target regiochemistry and any wedge/dash relationship to eliminate incompatible additions.';}
if(pi&&gs[0]){const out=gs[0],degree=id=>bonds.filter(b=>b.a===id||b.b===id).map(b=>el(b.a===id?b.b:b.a,atoms)).filter(e=>['C','Ph','R'].includes(e)).length,addedO=id=>(out.bonds||[]).some(b=>(b.a===id||b.b===id)&&el(b.a===id?b.b:b.a,out.atoms)==='O')&&!bonds.some(b=>(b.a===id||b.b===id)&&el(b.a===id?b.b:b.a,atoms)==='O'),oa=addedO(pi.a),ob=addedO(pi.b);if(oa!==ob&&degree(pi.a)!==degree(pi.b)){const id=oa?pi.a:pi.b,other=oa?pi.b:pi.a;constraint='The oxygen group ends up on the '+(degree(id)>degree(other)?'more':'less')+' substituted original alkene carbon. '+(q.shift||q.rearrangement?'The carbon skeleton also rearranges.':'Check whether the carbon skeleton is retained before comparing reagent choices.');}}
return ['Compare the given starting material and product. Which bonds were added, removed or changed in order?',observation,constraint];} 
function build(c,tier,stepIndex=0){const q=c.question||{},type=c.type||'',task=c.task||'',step=c.steps?.[stepIndex]||q;
if(c.mechanism&&c.orientation===false)return ['Check the conformation before choosing electron-flow arrows.','Locate the beta hydrogen and leaving group. Their bonds must point in opposite directions.','Rotate all three groups on a carbon together until the reactive hydrogen and leaving group are antiperiplanar; keep every group attached to its original carbon.'][tier-1];
if(c.mechanism){return [firstStep(step),arrowStart(step),clean(step.hint||q.hint||q.explanation||'Account for every bond and charge change in this step.')][tier-1];}
if(task==='reagents')return reagentHints(q,c.family)[tier-1];
if(type==='chair'){const cs=c.chair,focus=cs?.groups?.[q.target||0],name=focus?.name||'highlighted substituent';if(c.mode==='stable')return ['Compare the sizes of '+cs.groups.map(g=>g.name).join(', ')+'. Which carries the greatest axial penalty?','Compare how many of the larger substituents are axial in Chair A and Chair B.',clean(c.detail||q.hint||'Compare the total axial steric demand; count all substituents, not just one.')][tier-1];return ['Follow the '+name+' bond relative to the vertical bonds of the chair.','Separate two decisions: axial/equatorial describes bond position; up/down describes the face. '+(c.mode==='flip'?'A flip changes only the first of these.':''),c.mode==='flip'?cs.groups.map(g=>g.name+' keeps its '+(g.up?'up':'down')+' direction and changes axial/equatorial position.').join(' '):'The highlighted '+name+' group is '+focus?.position+' and '+(focus?.up?'up':'down')+'.'][tier-1];}
if(type==='thermo'){if(c.mode==='entropy'){const r=q.molecules?.reactants?.length||0,p=q.molecules?.products?.length||0;return ['Count independently moving molecules, including small molecules; a ring is not an extra molecule.',`This reaction shows ${r} reactant ${r===1?'molecule':'molecules'} and ${p} product ${p===1?'molecule':'molecules'}. Compare those counts before deciding the sign.`,clean(q.explanation||q.hint)][tier-1];}return [c.mode==='products'?'Identify which pathway has the lower barrier, separately from which product is lower in energy.':'Read the energy difference from the relevant reactant minimum, rather than from the bottom of the page.',clean(q.hint),clean(q.explanation||q.hint)][tier-1];}
if(type==='mechanism101'){const g=q.graph||q.donor||{},a=(g.atoms||[]).find(a=>a.id===q.marked),e=a?.e||a?.element;return [q.kind==='classify'?'Inspect the marked '+(e||'')+' site: does it have available electrons or space to accept them?':'Examine the two partners separately. Which has an available electron pair, and which has an electron-poor site?',clean(q.hint),clean(q.explanation||q.hint)][tier-1];}
if(type==='prediction')return ['Consider the substrate, the strength and size of the nucleophile or base, and the temperature before choosing substitution or elimination.',feature(q),clean((c.identified?'':('These conditions favour '+q.family+'. '))+(q.explanation||q.scope||q.hint||''))][tier-1];
if(c.family==='oxidation'){const reverse=/start/.test(task);return [reverse?'Work backwards: identify the two neighbouring carbons that supplied the oxygen-containing groups.':'Locate the alkene. Decide whether the conditions keep its carbon–carbon connection or break it.',q.method==='cleavage'?'Track the two alkene carbons separately. Each becomes a carbonyl carbon; count every organic fragment.':'The new oxygen groups occupy the two original alkene carbons. Now compare how the reagents approach the two faces.',clean(q.explanation)][tier-1];}
const start=/start/.test(task);return [start?'Work backwards from the given product. Identify the functional group or bond that the starting material must supply.':feature(q),c.family==='epoxide-reactions'?(q.acid?'Identify the epoxide carbons before comparing acid activation and substitution.':'Compare access to the two epoxide carbons; the nucleophile must approach from the back side.'):c.family==='williamson'?'Distinguish the alkoxide partner from the carbon bearing the leaving group. The new bond joins those two partners.':type==='alkoxide'?'Compare the available acidic sites. Preserve bonds that are unaffected by the amount of base shown.':'Apply the stated conditions to the reactive site, then check connectivity, charge and stereochemistry separately.',clean(q.hint||q.explanation||'Check all bond changes, charges and stereochemistry before choosing an answer.')][tier-1];}
globalThis.PracticeHints={clean,build,feature};
if(typeof document==='undefined'||!document.addEventListener)return;
const states=new Map();let touchedStep=null,touchedQuestion=null;document.addEventListener('pointerdown',e=>{const n=e.target.closest?.('[data-mechanism-stage],[data-prep-board],[data-step]');if(n){touchedStep=Number(n.dataset.mechanismStage??n.dataset.prepBoard??n.dataset.step);touchedQuestion=globalThis.practiceHintContext?.()?.question?.id;}},true);
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||!/(?:^|-)hint$/.test(b.id)||!globalThis.practiceHintContext)return;const c=practiceHintContext();if(!c?.question)return;e.preventDefault();e.stopImmediatePropagation();const q=c.question,key=[q.id,c.task,c.mode,c.family].join('/');if(!states.has(key))states.set(key,{tiers:new Map(),step:null});const s=states.get(key),steps=c.steps||[];let step=s.step;if(step===null){const counts=c.arrowCounts||steps.map((_,i)=>(c.placed||[]).filter(a=>a.step===i).length),first=steps.findIndex((x,i)=>counts[i]<(x.moves?.length||0));const selected=c.selectedStep;step=touchedQuestion===q.id&&touchedStep!==null&&touchedStep<steps.length?touchedStep:selected!=null&&selected<steps.length&&counts[selected]<(steps[selected].moves?.length||0)?selected:first<0?Math.max(0,steps.length-1):first;}const k=c.mechanism?step:0,tier=Math.min(3,(s.tiers.get(k)||0)+1);s.tiers.set(k,tier);const targets={'s-hint':'s-feedback','a-hint':'a-feedback','reverse-hint':'reverse-feedback','pr-hint':c.identified?'pr-feedback':'pr-type-feedback','ch-hint':'ch-feedback','m-hint':'m-feedback','th-hint':'th-feedback'};const out=document.getElementById(targets[b.id]||b.id.replace(/hint$/,'feedback'));if(!out)return;out.textContent='Hint '+tier+'/3'+(c.mechanism?' · Step '+(step+1):'')+': '+clean(build(c,tier,step));out.dataset.state='hint';if(c.mechanism&&steps.length>1){const label=document.createElement('label');label.className='hint-step-picker';label.append(document.createTextNode('Hint for step '));const select=document.createElement('select');select.setAttribute('aria-label','Hint for mechanism step');steps.forEach((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=(i+1)+'. '+(v.title||v.stepName||'Intermediate '+(i+1));select.append(o);});select.value=String(step);select.onchange=()=>{s.step=Number(select.value);touchedStep=s.step;b.click();};label.append(select);out.append(label);}},true);
})();


}
if(/\/newman(?:\.html)?\/?$/.test(location.pathname)){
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
Q("hard","3,3,4-Trimethylheptane viewed along C3–C4","staggered",["CH₂CH₃", "CH₃", "CH₃"],["CH₂CH₂CH₃", "CH₃", "H"]),
Q("hard","2,2,3,4-Tetramethylpentane","staggered",["C(CH₃)₃", "CH₃", "H"],["CH₃", "CH₃", "H"]),
Q("hard","3-Ethyl-4-methylheptane","staggered",["CH₂CH₃", "CH₂CH₃", "H"],["CH₂CH₂CH₃", "CH₃", "H"]),
Q("hard","3,4-Diethylheptane","staggered",["CH₂CH₃", "CH₂CH₃", "H"],["CH₂CH₂CH₃", "CH₂CH₃", "H"]),
Q("hard","2,2,3-Trimethylpentane (view along C3–C4)","staggered",["C(CH₃)₃", "CH₃", "H"],["CH₃", "H", "H"]),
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
;(() => {
const name = 'newman';
const ownBindings=new Set(["$", "NS", "Q", "active", "addSlots", "angles", "answered", "assign", "attempts", "bestPairingScore", "chemicalContent", "compoundName", "convertedValues", "correct", "correctEnergy", "difficulty", "drawNewman", "drawSawhorse", "drawTarget", "energyConversion", "energyGoal", "energySource", "energyTarget", "expected", "feedback", "fill", "groupLabel", "groupText", "hintLevel", "index", "l", "labelGeometry", "leftFacingLabels", "level", "m", "mode", "newmanLabelPoints", "newmanLayout", "newmanPoints", "pieces", "placed", "point", "questions", "render", "renderSlots", "rtlQuestions", "sameGroups", "sawPoints", "score", "selected", "slotEnd", "slotNames", "sourceValues", "stereoBond", "stericRank", "svgEl", "text", "viewingArrow"]);
const own=k=>ownBindings.has(k)||name==='alcohols'&&safe(()=>mechanism)&&['level','index','placed','selected','locked','done','questions','current','begin','draw'].includes(k);
const safe = fn => { try { return fn(); } catch { return undefined; } };
const st = () => own('state') && typeof state === 'object' && state ? state : {};
const getList = () => safe(() => {
 if (name==='prediction') return qs();
 if (['hydrohalogenation-choice','alkene-stability','zaitsev-hofmann','e2-orientation'].includes(name)) return bank;
 if (name==='alcohols' && !mechanism) return qs();
 if (name==='newman'&&mode==='energy') return active().map((q,j)=>({...q,energyGoal:j%2===0?'lowest':'highest',energyConversion:j%4<2}));
 if (own('active') && typeof active === 'function') return active();
 if (own('activeBank') && typeof activeBank === 'function') return activeBank();
 if (own('questions') && typeof questions === 'function') return questions();
 if (own('list') && typeof list === 'function') return list();
 if (own('qs') && typeof qs === 'function') return qs();
 if (name === 'mechanism') return MECHANISM_BANK[state.level];
 if (name === 'functional-groups') return bank.map((_, i) => bank[mode === 'identify' ? i : findOrder[i]]);
 if (own('questions') && typeof questions !== 'undefined' && Array.isArray(questions)) return questions;
 if (own('bank') && typeof bank !== 'undefined' && Array.isArray(bank)) return bank;
 return [];
}) || [];
const getQuestion = () => safe(() => {
 if (own('whole') && typeof whole === 'function') return whole();
 if (own('baseQuestion') && typeof baseQuestion === 'function') return baseQuestion();
 if (name === 'alcohols' && !mechanism) return q();
 if (own('current') && typeof current === 'function') return current();
 return getList()[own('index') && typeof index === 'number' ? index : st().index || 0];
});
const context = () => ({
 task:safe(() => own('task') && typeof task !== 'undefined' ? task : undefined),
 mode:safe(() => own('mode') && typeof mode !== 'undefined' ? mode : st().mode),
 topic:safe(() => own('topic') && typeof topic !== 'undefined' ? topic : undefined),
 family:safe(() => own('family') && typeof family === 'string' ? family : undefined),
 level:safe(() => own('difficulty') && typeof difficulty === 'string' ? difficulty : undefined)||safe(() => own('lev') && typeof lev === 'string' ? lev : undefined)||safe(() => own('level') && typeof level === 'string' ? level : undefined)||st().level,
 index:safe(() => name === 'alcohols' && !mechanism ? pos : own('index') && typeof index === 'number' ? index : st().index || 0)
});
const correct = () => safe(() => {
 const q=getQuestion(), id=q?.id, c=context(), keys=[id,c.mode+':'+id,c.mode+'/'+c.level+'/'+id];
 for(const set of [safe(()=>own('done')?done:null),safe(()=>own('completed')?completed:null),safe(()=>own('finished')?finished:null),st().solved,safe(()=>own('solved')?solved:null)])
  if(set instanceof Set && keys.some(k=>set.has(k))) return true;
 if(own('results') && typeof results !== 'undefined' && results instanceof Map && keys.some(k=>results.get(k)===true)) return true;
 if(own('answered') && typeof answered === 'boolean') return answered;
 return false;
}) || false;
const refresh = () => safe(() => {
 if (own('beginQuestion') && typeof beginQuestion === 'function') return beginQuestion(context().index);
 if (own('begin') && typeof begin === 'function') return name==='radicals' ? begin() : begin(context().index);
 if (own('show') && typeof show === 'function') return show(context().index);
 if (own('update') && typeof update === 'function') return update();
 if (own('render') && typeof render === 'function') return render();
 if (own('draw') && typeof draw === 'function') return draw();
});
const api={name, question:getQuestion, list:getList, context, correct, refresh};
api.quizGo=(quizLevel,raw,quizContext={})=>{safe(()=>{if(quizContext.mode&&own('mode')&&typeof mode==='string')mode=quizContext.mode;});safe(()=>{if(quizContext.topic&&own('topic')&&typeof topic==='string')topic=quizContext.topic;});safe(()=>{if(quizContext.mode&&own('state')&&typeof state==='object'&&state&&'mode'in state)state.mode=quizContext.mode;});safe(()=>{if(own('level')&&typeof level==='string')level=quizLevel;});safe(()=>{if(own('lev')&&typeof lev==='string')lev=quizLevel;});safe(()=>{if(own('difficulty')&&typeof difficulty==='string')difficulty=quizLevel;});safe(()=>{if(own('state')&&typeof state==='object'&&state&&'level'in state)state.level=quizLevel;});const i=getList().findIndex(q=>String(q.id)===raw||globalThis.OrgoProgress?.id(q,context())?.endsWith('/'+raw));if(i<0)return false;safe(()=>{if(own('index')&&typeof index==='number')index=i;});safe(()=>{if(own('pos')&&typeof pos==='number')pos=i;});safe(()=>{if(own('state')&&typeof state==='object'&&state&&'index'in state)state.index=i;});refresh();return true;};
api.quizPaint=()=>{if(name==='newman')safe(()=>renderSlots());if(name==='naming')safe(()=>renderCanvas());if(name==='chirality-geometry-v14'){safe(()=>answerButtons());safe(()=>renderCountSelections());}};
api.quizChoices=()=>safe(()=>{const q=getQuestion();let list;if(own('choices')&&Array.isArray(choices))list=choices;if(['alcohol-preparation','williamson'].includes(name)&&!isDrawing&&!isMechanism)list=A.options(q,task);if(!list&&Array.isArray(q.options))list=q.options;if(!list)return null;const model=globalThis.OrgoQuizChoice.model(list,q.answer);return model.some(o=>o.correct)?model:null;});
const env={get results(){return own('results')?safe(()=>results):undefined},set results(v){safe(()=>{results=v})},get done(){return own('done')?safe(()=>done):undefined},get completed(){return own('completed')?safe(()=>completed):undefined},get finished(){return own('finished')?safe(()=>finished):undefined},get additionLayout(){return safe(()=>additionLayout)},set additionLayout(v){safe(()=>{additionLayout=v})},get additionMarkup(){return safe(()=>additionMarkup)},set additionMarkup(v){safe(()=>{additionMarkup=v})},get answer(){return own('answer')?safe(()=>answer):undefined},set answer(v){safe(()=>{answer=v})},get fischerControls(){return safe(()=>fischerControls)},set fischerControls(v){safe(()=>{fischerControls=v})},get layoutGraph(){return safe(()=>layoutGraph)},set layoutGraph(v){safe(()=>{layoutGraph=v})},get priorityControls(){return safe(()=>priorityControls)},set priorityControls(v){safe(()=>{priorityControls=v})},get renderMechanism(){return safe(()=>renderMechanism)},set renderMechanism(v){safe(()=>{renderMechanism=v})},get renderReaction(){return safe(()=>renderReaction)},set renderReaction(v){safe(()=>{renderReaction=v})},name,getQuestion,context,refresh,st, get checkRoles(){return safe(()=>checkRoles)},get select(){return safe(()=>select)},get identify(){return safe(()=>identify)},get check(){return safe(()=>check)},get locKey(){return safe(()=>locKey)},get targetForMove(){return safe(()=>targetForMove)},get current(){return safe(()=>current)},set current(v){safe(()=>{current=v})},get state(){return own('state')?safe(()=>state):undefined},set state(v){safe(()=>{state=v})},get selected(){return own('selected')?safe(()=>selected):undefined},set selected(v){safe(()=>{selected=v})},get placed(){return own('placed')?safe(()=>placed):undefined},set placed(v){safe(()=>{placed=v})},get solved(){return own('solved')?safe(()=>own('solved')?solved:null):undefined},set solved(v){safe(()=>{solved=v})},get rolesDone(){return own('rolesDone')?safe(()=>rolesDone):undefined},set rolesDone(v){safe(()=>{rolesDone=v})},get hintMark(){return safe(()=>hintMark)},set hintMark(v){safe(()=>{hintMark=v})},get board(){return safe(()=>board)},set board(v){safe(()=>{board=v})},get layouts(){return safe(()=>layouts)},set layouts(v){safe(()=>{layouts=v})},get draw(){return safe(()=>draw)},set draw(v){safe(()=>{draw=v})},get render(){return safe(()=>render)},set render(v){safe(()=>{render=v})},get additionBondMoves(){return safe(()=>additionBondMoves)},set additionBondMoves(v){safe(()=>{additionBondMoves=v})},get mechanism(){return safe(()=>mechanism)},set mechanism(v){safe(()=>{mechanism=v})},get isDrawing(){return safe(()=>isDrawing)},set isDrawing(v){safe(()=>{isDrawing=v})},get isStart(){return safe(()=>isStart)},set isStart(v){safe(()=>{isStart=v})},get isMechanism(){return safe(()=>isMechanism)},set isMechanism(v){safe(()=>{isMechanism=v})},get A(){return safe(()=>A)},set A(v){safe(()=>{A=v})},get model(){return safe(()=>model)},set model(v){safe(()=>{model=v})},get drawMechanism(){return safe(()=>drawMechanism)},set drawMechanism(v){safe(()=>{drawMechanism=v})},get mechanismState(){return safe(()=>mechanismState)},set mechanismState(v){safe(()=>{mechanismState=v})},get mechanismModel(){return safe(()=>mechanismModel)},set mechanismModel(v){safe(()=>{mechanismModel=v})},get task(){return safe(()=>task)},set task(v){safe(()=>{task=v})},get mode(){return safe(()=>mode)},set mode(v){safe(()=>{mode=v})},get expected(){return safe(()=>expected)},set expected(v){safe(()=>{expected=v})},get correctEnergy(){return safe(()=>correctEnergy)},set correctEnergy(v){safe(()=>{correctEnergy=v})},get drawSawhorse(){return safe(()=>drawSawhorse)},set drawSawhorse(v){safe(()=>{drawSawhorse=v})},get drawNewman(){return safe(()=>drawNewman)},set drawNewman(v){safe(()=>{drawNewman=v})},get energyTarget(){return safe(()=>energyTarget)},set energyTarget(v){safe(()=>{energyTarget=v})},get drawChair(){return safe(()=>drawChair)},set drawChair(v){safe(()=>{drawChair=v})},get bestChairs(){return safe(()=>bestChairs)},set bestChairs(v){safe(()=>{bestChairs=v})},get position(){return safe(()=>position)},set position(v){safe(()=>{position=v})},get info(){return safe(()=>info)},set info(v){safe(()=>{info=v})},get members(){return safe(()=>members)},set members(v){safe(()=>{members=v})},get key(){return safe(()=>key)},set key(v){safe(()=>{key=v})},get markup(){return safe(()=>markup)},set markup(v){safe(()=>{markup=v})},get priorityText(){return safe(()=>priorityText)},set priorityText(v){safe(()=>{priorityText=v})},get fischerExpectedAnswers(){return safe(()=>fischerExpectedAnswers)},set fischerExpectedAnswers(v){safe(()=>{fischerExpectedAnswers=v})},get countStage(){return own('countStage')?safe(()=>countStage):undefined},set countStage(v){safe(()=>{countStage=v})},get selectedCenters(){return own('selectedCenters')?safe(()=>selectedCenters):undefined},set selectedCenters(v){safe(()=>{selectedCenters=v})},get renderCountSelections(){return safe(()=>renderCountSelections)},set renderCountSelections(v){safe(()=>{renderCountSelections=v})},get molecularGraph(){return safe(()=>molecularGraph)},set molecularGraph(v){safe(()=>{molecularGraph=v})},get identified(){return own('identified')?safe(()=>identified):undefined},set identified(v){safe(()=>{identified=v})},get level(){return safe(()=>level)},set level(v){safe(()=>{level=v})},get reverse(){return safe(()=>reverse)},set reverse(v){safe(()=>{reverse=v})},get choices(){return safe(()=>choices)},set choices(v){safe(()=>{choices=v})},get drafts(){return own('drafts')?safe(()=>drafts):undefined},set drafts(v){safe(()=>{drafts=v})},get answers(){return own('answers')?safe(()=>answers):undefined},set answers(v){safe(()=>{answers=v})},get responses(){return own('responses')?safe(()=>responses):undefined},set responses(v){safe(()=>{responses=v})},get selections(){return own('selections')?safe(()=>selections):undefined},set selections(v){safe(()=>{selections=v})},get states(){return own('states')?safe(()=>states):undefined},set states(v){safe(()=>{states=v})},get fresh(){return safe(()=>fresh)},set fresh(v){safe(()=>{fresh=v})},get answered(){return own('answered')?safe(()=>answered):undefined},set answered(v){safe(()=>{answered=v})},get locked(){return own('locked')?safe(()=>locked):undefined},set locked(v){safe(()=>{locked=v})},get nodes(){return own('nodes')?safe(()=>nodes):undefined},set nodes(v){safe(()=>{nodes=v})},get edges(){return own('edges')?safe(()=>edges):undefined},set edges(v){safe(()=>{edges=v})},get editor(){return safe(()=>editor)},set editor(v){safe(()=>{editor=v})},get sn2Drawing(){return safe(()=>sn2Drawing)},set sn2Drawing(v){safe(()=>{sn2Drawing=v})}};
globalThis.OrgoProgress?.installAnswer(api,env);if(globalThis.__ORGO_TEST__)api.testEnvironment=env;
globalThis.OrgoChoiceOrder?.install(api);
if (globalThis.OrgoProgress) globalThis.OrgoProgress.register(api);
globalThis.OrgoQuizEngine?.register(api,env);
})();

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
function arrowStart(step){const m=step.moves?.[0],g=step.start||{},atoms=g.atoms||[],a=m?.from?.type==='lp'?atoms.find(a=>a.id===m.from.id):null;if(a)return 'Begin the first arrow at a lone pair on '+(a.element==='R'?(a.label||'the donor'):a.element)+', not at its charge. Identify the atom gaining a bond.';if(m?.from?.type==='bond'){const els=[m.from.a,m.from.b].map(id=>atoms.find(a=>a.id===id)?.element||'atom');const bond=(g.bonds||[]).find(b=>(b.a===m.from.a&&b.b===m.from.b)||(b.b===m.from.a&&b.a===m.from.b));return 'Begin at the '+(els.every(e=>e==='C')&&bond?.order===2?'C=C π':els.join('–'))+' bond whose electron pair moves. Check where that pair ends up.';}return 'Start at the electrons that move: a lone pair or an existing bond, rather than an empty atom position.';}
function reagentHints(q,family){
const raw=q.start||q.alkene||q.substrate||q.reactant||{},g=raw.graph||raw,ps=q.products||q.product&&[q.product]||[],gs=ps.map(p=>p.graph||p).filter(p=>p.atoms),atoms=g.atoms||[],bonds=g.bonds||[],end=gs.flatMap(p=>p.atoms),eb=gs.flatMap(p=>p.bonds||[]),el=(id,as)=>as.find(a=>a.id===id)?.element,count=(as,e)=>as.filter(a=>a.element===e).length,pi=bonds.find(b=>b.order===2&&el(b.a,atoms)==='C'&&el(b.b,atoms)==='C'),triple=bonds.some(b=>b.order===3),carbonyl=eb.some(b=>b.order===2&&[el(b.a,end),el(b.b,end)].includes('O'));
const first=gs[0]?.atoms||[],startCO=bonds.some(b=>b.order===2&&[el(b.a,atoms),el(b.b,atoms)].includes('O'));let observation='Locate the reactive functional group and compare its bond orders with the target.',constraint='Choose conditions that give the target connectivity while preserving the other functional groups.';
if(q.method==='cleavage'||gs.length>1&&carbonyl){observation='The target contains carbonyl groups where the multiple bond was; follow both original multiple-bond carbons.';constraint='The carbon–carbon connection at the original multiple bond is broken. Account for every carbonyl fragment and its oxidation level.';}
else if(carbonyl&&triple){observation='The triple bond has been replaced by a carbonyl group. Identify whether the target is an aldehyde or ketone.';constraint='Compare the carbonyl position and substitution with the two ends of the original triple bond.';}
else if(carbonyl){observation='An alcohol-bearing carbon becomes a carbonyl carbon. Count how many carbon groups remain attached to it.';constraint='Distinguish a target aldehyde or ketone from a carboxylic acid; choose the required oxidation level.';}
else if(startCO&&!carbonyl){observation='The carbonyl becomes an alcohol. Compare the carbon groups attached to the reacting carbon before and after the reaction.';constraint=count(first,'C')>count(atoms,'C')?'The product contains a new carbon–carbon bond at the former carbonyl carbon. Identify the carbon fragment that must be supplied.':'The carbon skeleton is retained. Check which carbonyl groups react and which other multiple bonds or functional groups remain unchanged.';}
else if(count(end,'O')>count(atoms,'O')&&pi){observation='Oxygen-containing groups have been added across the alkene. Compare which original alkene carbon carries each group.';constraint=q.shift||q.rearrangement?'The carbon skeleton rearranges before oxygen bonds to it. Choose a pathway that can form and rearrange a carbocation.':q.method==='syn'||q.method==='anti'?'Compare whether the two oxygen groups lie on the same face or opposite faces. Preserve the alkene stereochemical relationship.':'Compare the substituted and less substituted alkene carbons and check for a change in the carbon skeleton.';}
else if(count(end,'O')<count(atoms,'O')){observation='The starting alcohol loses its oxygen-containing group. Check whether the target contains a new double bond or a halogen.';constraint=eb.some(b=>b.order===2)?'Compare the possible alkene positions and their substitution. The target fixes which beta hydrogen must be removed.':'Compare the identity of the new halogen and the configuration at the carbon that originally carried OH.';}
else if(family==='protection'){observation='Compare the oxygen substituents: is the O–H group free or bonded to a protecting group?';constraint='Track when the alcohol must be masked and when the free OH must be restored; retain the carbon skeleton.';}
else if(triple){observation='Compare the original triple bond with the target: has its bond order changed, or has the carbon chain grown?';constraint=eb.some(b=>b.order===3)?'The triple bond remains. Locate the new carbon–carbon bond and identify which partner supplied each carbon.':'Check the extent of addition and any cis/trans geometry in the target before choosing a sequence.';}
else if(pi){const hal=end.find(a=>['Cl','Br','I'].includes(a.element));observation=hal?'A halogen is added at the original alkene. Locate its carbon and compare the substitution of the two alkene carbons.':'Compare the alkene carbons with the target and count new bonds to hydrogen or heteroatoms.';constraint=q.peroxide?'The halogen ends up on the less substituted carbon. Choose conditions consistent with that regioselectivity.':'Use the target regiochemistry and any wedge/dash relationship to eliminate incompatible additions.';}
if(pi&&gs[0]){const out=gs[0],degree=id=>bonds.filter(b=>b.a===id||b.b===id).map(b=>el(b.a===id?b.b:b.a,atoms)).filter(e=>['C','Ph','R'].includes(e)).length,addedO=id=>(out.bonds||[]).some(b=>(b.a===id||b.b===id)&&el(b.a===id?b.b:b.a,out.atoms)==='O')&&!bonds.some(b=>(b.a===id||b.b===id)&&el(b.a===id?b.b:b.a,atoms)==='O'),oa=addedO(pi.a),ob=addedO(pi.b);if(oa!==ob&&degree(pi.a)!==degree(pi.b)){const id=oa?pi.a:pi.b,other=oa?pi.b:pi.a;constraint='The oxygen group ends up on the '+(degree(id)>degree(other)?'more':'less')+' substituted original alkene carbon. '+(q.shift||q.rearrangement?'The carbon skeleton also rearranges.':'Check whether the carbon skeleton is retained before comparing reagent choices.');}}
return ['Compare the given starting material and product. Which bonds were added, removed or changed in order?',observation,constraint];} 
function build(c,tier,stepIndex=0){const q=c.question||{},type=c.type||'',task=c.task||'',step=c.steps?.[stepIndex]||q;
if(c.mechanism&&c.orientation===false)return ['Check the conformation before choosing electron-flow arrows.','Locate the beta hydrogen and leaving group. Their bonds must point in opposite directions.','Rotate all three groups on a carbon together until the reactive hydrogen and leaving group are antiperiplanar; keep every group attached to its original carbon.'][tier-1];
if(c.mechanism){return [firstStep(step),arrowStart(step),clean(step.hint||q.hint||q.explanation||'Account for every bond and charge change in this step.')][tier-1];}
if(task==='reagents')return reagentHints(q,c.family)[tier-1];
if(type==='chair'){const cs=c.chair,focus=cs?.groups?.[q.target||0],name=focus?.name||'highlighted substituent';if(c.mode==='stable')return ['Compare the sizes of '+cs.groups.map(g=>g.name).join(', ')+'. Which carries the greatest axial penalty?','Compare how many of the larger substituents are axial in Chair A and Chair B.',clean(c.detail||q.hint||'Compare the total axial steric demand; count all substituents, not just one.')][tier-1];return ['Follow the '+name+' bond relative to the vertical bonds of the chair.','Separate two decisions: axial/equatorial describes bond position; up/down describes the face. '+(c.mode==='flip'?'A flip changes only the first of these.':''),c.mode==='flip'?cs.groups.map(g=>g.name+' keeps its '+(g.up?'up':'down')+' direction and changes axial/equatorial position.').join(' '):'The highlighted '+name+' group is '+focus?.position+' and '+(focus?.up?'up':'down')+'.'][tier-1];}
if(type==='thermo'){if(c.mode==='entropy'){const r=q.molecules?.reactants?.length||0,p=q.molecules?.products?.length||0;return ['Count independently moving molecules, including small molecules; a ring is not an extra molecule.',`This reaction shows ${r} reactant ${r===1?'molecule':'molecules'} and ${p} product ${p===1?'molecule':'molecules'}. Compare those counts before deciding the sign.`,clean(q.explanation||q.hint)][tier-1];}return [c.mode==='products'?'Identify which pathway has the lower barrier, separately from which product is lower in energy.':'Read the energy difference from the relevant reactant minimum, rather than from the bottom of the page.',clean(q.hint),clean(q.explanation||q.hint)][tier-1];}
if(type==='mechanism101'){const g=q.graph||q.donor||{},a=(g.atoms||[]).find(a=>a.id===q.marked),e=a?.e||a?.element;return [q.kind==='classify'?'Inspect the marked '+(e||'')+' site: does it have available electrons or space to accept them?':'Examine the two partners separately. Which has an available electron pair, and which has an electron-poor site?',clean(q.hint),clean(q.explanation||q.hint)][tier-1];}
if(type==='prediction')return ['Consider the substrate, the strength and size of the nucleophile or base, and the temperature before choosing substitution or elimination.',feature(q),clean((c.identified?'':('These conditions favour '+q.family+'. '))+(q.explanation||q.scope||q.hint||''))][tier-1];
if(c.family==='oxidation'){const reverse=/start/.test(task);return [reverse?'Work backwards: identify the two neighbouring carbons that supplied the oxygen-containing groups.':'Locate the alkene. Decide whether the conditions keep its carbon–carbon connection or break it.',q.method==='cleavage'?'Track the two alkene carbons separately. Each becomes a carbonyl carbon; count every organic fragment.':'The new oxygen groups occupy the two original alkene carbons. Now compare how the reagents approach the two faces.',clean(q.explanation)][tier-1];}
const start=/start/.test(task);return [start?'Work backwards from the given product. Identify the functional group or bond that the starting material must supply.':feature(q),c.family==='epoxide-reactions'?(q.acid?'Identify the epoxide carbons before comparing acid activation and substitution.':'Compare access to the two epoxide carbons; the nucleophile must approach from the back side.'):c.family==='williamson'?'Distinguish the alkoxide partner from the carbon bearing the leaving group. The new bond joins those two partners.':type==='alkoxide'?'Compare the available acidic sites. Preserve bonds that are unaffected by the amount of base shown.':'Apply the stated conditions to the reactive site, then check connectivity, charge and stereochemistry separately.',clean(q.hint||q.explanation||'Check all bond changes, charges and stereochemistry before choosing an answer.')][tier-1];}
globalThis.PracticeHints={clean,build,feature};
if(typeof document==='undefined'||!document.addEventListener)return;
const states=new Map();let touchedStep=null,touchedQuestion=null;document.addEventListener('pointerdown',e=>{const n=e.target.closest?.('[data-mechanism-stage],[data-prep-board],[data-step]');if(n){touchedStep=Number(n.dataset.mechanismStage??n.dataset.prepBoard??n.dataset.step);touchedQuestion=globalThis.practiceHintContext?.()?.question?.id;}},true);
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||!/(?:^|-)hint$/.test(b.id)||!globalThis.practiceHintContext)return;const c=practiceHintContext();if(!c?.question)return;e.preventDefault();e.stopImmediatePropagation();const q=c.question,key=[q.id,c.task,c.mode,c.family].join('/');if(!states.has(key))states.set(key,{tiers:new Map(),step:null});const s=states.get(key),steps=c.steps||[];let step=s.step;if(step===null){const counts=c.arrowCounts||steps.map((_,i)=>(c.placed||[]).filter(a=>a.step===i).length),first=steps.findIndex((x,i)=>counts[i]<(x.moves?.length||0));const selected=c.selectedStep;step=touchedQuestion===q.id&&touchedStep!==null&&touchedStep<steps.length?touchedStep:selected!=null&&selected<steps.length&&counts[selected]<(steps[selected].moves?.length||0)?selected:first<0?Math.max(0,steps.length-1):first;}const k=c.mechanism?step:0,tier=Math.min(3,(s.tiers.get(k)||0)+1);s.tiers.set(k,tier);const targets={'s-hint':'s-feedback','a-hint':'a-feedback','reverse-hint':'reverse-feedback','pr-hint':c.identified?'pr-feedback':'pr-type-feedback','ch-hint':'ch-feedback','m-hint':'m-feedback','th-hint':'th-feedback'};const out=document.getElementById(targets[b.id]||b.id.replace(/hint$/,'feedback'));if(!out)return;out.textContent='Hint '+tier+'/3'+(c.mechanism?' · Step '+(step+1):'')+': '+clean(build(c,tier,step));out.dataset.state='hint';if(c.mechanism&&steps.length>1){const label=document.createElement('label');label.className='hint-step-picker';label.append(document.createTextNode('Hint for step '));const select=document.createElement('select');select.setAttribute('aria-label','Hint for mechanism step');steps.forEach((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=(i+1)+'. '+(v.title||v.stepName||'Intermediate '+(i+1));select.append(o);});select.value=String(step);select.onchange=()=>{s.step=Number(select.value);touchedStep=s.step;b.click();};label.append(select);out.append(label);}},true);
})();


}
