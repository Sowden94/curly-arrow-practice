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

