;
/* addition-bank.js */
/* One elementary nucleophilic addition step. Products are derived from electron-pair moves. */
const clone=x=>JSON.parse(JSON.stringify(x)),keyBond=(a,b)=>[a,b].sort().join('~');
const LP=id=>({type:'lp',id}),BD=(a,b)=>({type:'bond',a,b}),move=(from,to)=>({from,to});
function formal(g,a){if(a.element==='R')return 0;return {H:1,C:4,N:5,O:6,S:6,F:7,Cl:7,Br:7,I:7}[a.element]-2*a.lp-a.h-g.bonds.filter(b=>b.a===a.id||b.b===a.id).reduce((s,b)=>s+b.order,0);}
function apply(g,moves){const p=clone(g);for(const m of moves)for(const [loc,delta]of [[m.from,-1],[m.to,1]]){if(loc.type==='lp')p.atoms.find(a=>a.id===loc.id).lp+=delta;else{let b=p.bonds.find(b=>keyBond(b.a,b.b)===keyBond(loc.a,loc.b));if(!b){b={a:loc.a,b:loc.b,order:0};p.bonds.push(b);}b.order+=delta;}}p.bonds=p.bonds.filter(b=>b.order>0);return p;}
const ADDITION_BANK=[];
function additionQuestion(level,index,type,donorType,r='Me'){
 if(donorType==='alcohol')donorType='alkoxide';
 const g={atoms:[],bonds:[]},a=(id,element,x,y,h=0,lp=0,label)=>{g.atoms.push({id,element,x,y,h,lp,label:label||element});return id;},b=(a,b,order=1)=>g.bonds.push({a,b,order}),group=(id,label,x,y,center)=>{a(id,'R',x,y,0,0,label);b(center,id);};
 const donorSpec={bromide:['Br',0,4],chloride:['Cl',0,4],hydroxide:['O',1,3],alkoxide:['O',0,3],water:['O',2,2],alcohol:['O',1,2],ammonia:['N',3,1],amine:['N',2,1],secondaryAmine:['N',1,1],cyanide:['C',0,1],carbanion:['C',3,1]}[donorType];
 a('nu',donorSpec[0],130,220,donorSpec[1],donorSpec[2]);
 if(['alkoxide','alcohol','amine','secondaryAmine'].includes(donorType))group('nu-r','Me',34.737,275,'nu');
 if(donorType==='secondaryAmine')group('nu-r2','Me',34.737,165,'nu');
 if(donorType==='cyanide'){a('nu-n','N',20,220,0,1);b('nu','nu-n',3);}
 const c=a('c','C',460,220,type==='secondaryCation'||type==='aldehyde'?1:0);
 let piAtom;
 if(type==='tertiaryCation'){group('r1',r,460,110,c);group('r2','Me',555.263,275,c);group('r3','Me',364.737,275,c);}
 else if(type==='secondaryCation'){group('r1',r,460,110,c);group('r2','Me',555.263,275,c);}
 else if(type==='nitrile'){a('x','N',460,110,0,1);b(c,'x',3);group('r1',r,460,330,c);piAtom='x';}
 else{
  const imine=type==='imine'||type==='iminium';a('x',imine?'N':'O',460,110,type==='imine'?1:0,type==='iminium'?0:imine?1:2);b(c,'x',2);piAtom='x';group('r1',r,555.263,275,c);
  if(type==='iminium'){group('n-r1','Me',364.737,55,'x');group('n-r2','Me',555.263,55,'x');}
  if(type!=='aldehyde'){
   if(type==='acylChloride'){a('r2','Cl',364.737,275,0,3);b(c,'r2');}
   else if(type==='ester'){a('r2','O',364.737,275,0,2);b(c,'r2');group('ester-r','Me',364.737,385,'r2');}
   else group('r2','Me',364.737,275,c);
  }
 }
 if(donorType==='amine'&&['aldehyde','secondaryCation'].includes(type))for(const atom of g.atoms.filter(a=>!a.id.startsWith('nu')))atom.x=920-atom.x;
 const moves=[move(LP('nu'),BD('nu','c'))];if(piAtom)moves.push(move(BD('c',piAtom),LP(piAtom)));
 const product=apply(g,moves),get=id=>product.atoms.find(a=>a.id===id);
 // Keep the electrophile in its original orientation: only the incoming nucleophile moves.
 // The original carbonyl/imine heteroatom and existing carbon skeleton retain their coordinates.
 if(type==='aldehyde'||type==='secondaryCation'||type==='nitrile'){
  get('nu').x=364.737;get('nu').y=275;
 }else {get('nu').x=460;get('nu').y=330;}
 // A nitrile changes from linear to trigonal on addition; retain nitrogen above carbon
 // and rotate the existing substituent into the lower-right sector by the required 60 degrees.
 if(type==='nitrile'){get('r1').x=555.263;get('r1').y=275;}
 // Leave a clear side for the inline NH2 label and attach all carbon bonds at N.
 if(donorType==='amine'){
  if(type==='nitrile'){get('nu').x=555.263;get('nu').y=275;get('r1').x=364.737;get('r1').y=275;}
  else if(['aldehyde','secondaryCation'].includes(type)){get('nu').x=555.263;get('nu').y=275;}
  else {get('nu').x=460;get('nu').y=330;}
 }
 if(get('nu-r2')&&r==='iPr'&&type!=='nitrile'&&type!=='aldehyde'&&type!=='secondaryCation')get('nu').y=385;
 if(get('nu-r')){const nu=get('nu'),c=get('c'),angle=Math.atan2(c.y-nu.y,c.x-nu.x)+(get('nu-r2')||(donorType==='amine'&&['aldehyde','secondaryCation'].includes(type))?1:-1)*2*Math.PI/3;get('nu-r').x=nu.x+110*Math.cos(angle);get('nu-r').y=nu.y+110*Math.sin(angle);}
 if(get('nu-r2')){const nu=get('nu'),c=get('c'),angle=Math.atan2(c.y-nu.y,c.x-nu.x)-2*Math.PI/3;get('nu-r2').x=nu.x+110*Math.cos(angle);get('nu-r2').y=nu.y+110*Math.sin(angle);}
 if(get('nu-n')){const nu=get('nu'),c=get('c');get('nu-n').x=nu.x+(nu.x-c.x);get('nu-n').y=nu.y+(nu.y-c.y);}
 expandAdditionGroups(g);expandAdditionGroups(product);
 // Vary the side of the incoming nucleophile without changing atom mapping.
 const mirrorX=index%2===1&&!(donorType==='amine'&&['aldehyde','secondaryCation','nitrile'].includes(type));
 for(const graph of [g,product])if(mirrorX)for(const atom of graph.atoms)atom.x=590-atom.x;
 const explanation=piAtom?'The nucleophile donates a lone pair to carbon. At the same time, one π pair moves to '+(get(piAtom).element==='O'?'oxygen':'nitrogen')+', so carbon does not exceed an octet. This is the addition intermediate; no proton transfer or leaving-group loss is included.':'A lone pair forms the new bond to the carbocation. Carbon gains an octet and the total formal charge is conserved.';
 ADDITION_BANK.push({id:`addition-${level}-${index+1}`,topic:'addition',level,type,donorType,start:g,product,moves,donor:'nu',acceptor:'c',piAtom,title:'Draw the curly arrow(s) for this addition step.',explanation,hint:piAtom?'Form the new bond from a nucleophilic lone pair. Carbon already has an octet, so a second arrow must move one π pair to the heteroatom.':'Begin at a nucleophilic lone pair and end at the positively charged carbon.',productLabel:piAtom?'Addition Intermediate':'Addition Product'});
}
function expandAdditionGroups(g){
 for(const a of [...g.atoms]){
  if(a.element!=='R'||!['Et','iPr'].includes(a.label))continue;
  const label=a.label,bond=g.bonds.find(b=>b.a===a.id||b.b===a.id),parent=g.atoms.find(n=>n.id===(bond.a===a.id?bond.b:bond.a));
  const angle=Math.atan2(a.y-parent.y,a.x-parent.x),add=(id,x,y,h)=>{g.atoms.push({id,element:'C',label:'C',x,y,h,lp:0});},join=(x,y,order=1)=>g.bonds.push({a:x,b:y,order});
  a.element='C';a.label='C';a.lp=0;
  if(label==='Et'){a.h=2;const t=angle+(Math.sin(angle)>=0?-Math.PI/3:Math.PI/3);add(a.id+'-2',a.x+110*Math.cos(t),a.y+110*Math.sin(t),3);join(a.id,a.id+'-2');}
  if(label==='iPr'){a.h=1;for(const [i,t]of [angle-Math.PI/3,angle+Math.PI/3].entries()){const id=a.id+'-'+(i+2);add(id,a.x+110*Math.cos(t),a.y+110*Math.sin(t),3);join(a.id,id);}}
 }
}
const easyDonors=['bromide','chloride','hydroxide','alkoxide','water','alcohol','ammonia','amine','cyanide','carbanion'];
for(let i=0;i<20;i++)additionQuestion('easy',i,i<10?'tertiaryCation':'secondaryCation',easyDonors[i%10],['Me','Et','iPr','Ph'][i%4]);
const moderateDonors=['hydroxide','alkoxide','water','alcohol','ammonia','amine','secondaryAmine','cyanide','carbanion','alcohol'];
// Begin the two-arrow set with methoxide addition to an acyl chloride.
// Only the addition step is shown: chloride remains attached and no proton is transferred.
for(let i=0;i<20;i++)additionQuestion('moderate',i,i===0?'acylChloride':i%2?'aldehyde':'ketone',i===0?'alcohol':moderateDonors[i%10],['Me','Et','iPr','Ph'][i%4]);
const hardTypes=['ketone','aldehyde','nitrile','imine','iminium','acylChloride','ester'];
for(let i=0;i<20;i++)additionQuestion('hard',i,hardTypes[i%hardTypes.length],['alkoxide','cyanide','amine','carbanion','alcohol'][i%5],['Et','Ph','iPr','Me'][i%4]);
// Change only the later copies named in the report; draw larger carbon groups explicitly.
for(const [level,indices]of [['moderate',[9,13,11,19]],['hard',[1]]])for(const [j,i]of indices.entries()){const q=ADDITION_BANK.filter(q=>q.level===level)[i];for(const g of[q.start,q.product]){const a=g.atoms.find(a=>a.id==='r1'),c=g.atoms.find(a=>a.id==='c');if(!a)continue;const remove=new Set(g.atoms.filter(n=>n.id.startsWith('r1-')).map(n=>n.id));g.atoms=g.atoms.filter(n=>!remove.has(n.id));g.bonds=g.bonds.filter(b=>!remove.has(b.a)&&!remove.has(b.b));if(j===0){a.element='R';a.h=0;a.lp=0;a.label='t-Bu';continue;}const t=Math.atan2(a.y-c.y,a.x-c.x),u={x:Math.cos(t),y:Math.sin(t)},v={x:-u.y,y:u.x};a.element='C';a.label='C';a.h=j===3?2:1;a.lp=0;if(j===3){g.atoms.push({id:'review-ph',element:'R',label:'Ph',h:0,lp:0,x:a.x+110*u.x,y:a.y+110*u.y});g.bonds.push({a:a.id,b:'review-ph',order:1});continue;}const n=j===1?3:6,ids=[a.id],radius=110/(2*Math.sin(Math.PI/n)),cx=a.x+radius*u.x,cy=a.y+radius*u.y;for(let k=1;k<n;k++){const angle=t+Math.PI+k*2*Math.PI/n,id='review-ring'+k;ids.push(id);g.atoms.push({id,element:'C',label:'C',h:2,lp:0,x:cx+radius*Math.cos(angle),y:cy+radius*Math.sin(angle)});g.bonds.push({a:ids[k-1],b:id,order:1});}g.bonds.push({a:ids[n-1],b:a.id,order:1});}q.hint='Identify the electron-rich donor and the electron-poor reaction centre; preserve the shown carbon groups.';}
if(typeof module!=='undefined')module.exports={ADDITION_BANK,formal,apply,keyBond};

;
/* geometry.js */

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pretty=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]).replace(/\+/g,'⁺');
const chemistryTopic=q=>q.chemistryTopic||q.topic;
const locKey=l=>l.type==='lp'?'lp:'+l.id:'bond:'+keyBond(l.a,l.b);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
let atomMeasure;function labelWidth(text){
 if(typeof document==='undefined')return [...text].reduce((n,c)=>n+(/\d/.test(c)?9:/[()]/.test(c)?8:c===c.toLowerCase()?12:17),0);
 atomMeasure||=document.createElement('canvas').getContext('2d');let w=0;for(const part of String(text).split(/(\d+)/).filter(Boolean)){atomMeasure.font=/^\d+$/.test(part)?'17px Arial':'26px Arial';w+=atomMeasure.measureText(part).width;}return w;
}
function chemicalText(text){return esc(text).replace(/(\d+)/g,'<tspan baseline-shift="sub" font-size="17">$1</tspan>')}
function orientedGroupLabel(label,neighborX,groupX){
 label=({'H3C':'CH3','CH3CH2':'CH2CH3','CH3CH2CH2':'CH2CH2CH3','(CH3)2HC':'CH(CH3)2','(CH3)3C':'C(CH3)3','H2N':'NH2','HO':'OH'}[label]||label);
 if(neighborX<=groupX)return label;
 return ({CH3:'H3C',CH2CH3:'CH3CH2',CH2CH2CH3:'CH3CH2CH2','CH(CH3)2':'(CH3)2HC','C(CH3)3':'(CH3)3C','NH2':'H2N','OH':'HO'}[label]||label);
}
function rectRadius(a,dx,dy,pad=0){const len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;return Math.min(Math.abs(ux)>1e-6?((ux<0?a.left:a.right)+pad)/Math.abs(ux):Infinity,Math.abs(uy)>1e-6?(a.halfH+pad)/Math.abs(uy):Infinity)}
function bondLabelRadius(a,dx,dy){if(a.compactOxygenBond)return 1/Math.sqrt((dx/10.5)**2+(dy/12)**2)+3;return rectRadius(a,dx,dy,5);}
function bondSegments(b){if(b.ringCenter&&b.order===2){const mid={x:(b.start.x+b.end.x)/2,y:(b.start.y+b.end.y)/2},sign=((b.ringCenter.x-mid.x)*(-b.uy)+(b.ringCenter.y-mid.y)*b.ux)>0?1:-1,ox=-b.uy*7*sign,oy=b.ux*7*sign;const ta=b.start.skeletal?0:bondLabelRadius(b.start,b.ux,b.uy),tb=b.end.skeletal?0:bondLabelRadius(b.end,-b.ux,-b.uy);return [{a:{x:b.start.x+b.ux*ta,y:b.start.y+b.uy*ta},b:{x:b.end.x-b.ux*tb,y:b.end.y-b.uy*tb},off:0},{a:{x:b.start.x+b.ux*Math.max(12,ta+8)+ox,y:b.start.y+b.uy*Math.max(12,ta+8)+oy},b:{x:b.end.x-b.ux*Math.max(12,tb+8)+ox,y:b.end.y-b.uy*Math.max(12,tb+8)+oy},off:7*sign}];}const ta=b.start.skeletal?0:bondLabelRadius(b.start,b.ux,b.uy),tb=b.end.skeletal?0:bondLabelRadius(b.end,-b.ux,-b.uy);return(b.order===1?[0]:b.order===2?[-5,5]:[-7,0,7]).map(off=>({a:{x:b.start.x+b.ux*ta-b.uy*off,y:b.start.y+b.uy*ta+b.ux*off},b:{x:b.end.x-b.ux*tb-b.uy*off,y:b.end.y-b.uy*tb+b.ux*off},off}))}
function coreRadius(a,angle){if(a.skeletal)return a.arrowGap??6;const halfW=a.element.length===2?16:10,halfH=13,gap=a.arrowGap??3,dx=Math.cos(angle),dy=Math.sin(angle);return Math.min(Math.abs(dx)>1e-7?(halfW+gap)/Math.abs(dx):Infinity,Math.abs(dy)>1e-7?(halfH+gap)/Math.abs(dy):Infinity)}
function LPsvg(s){const dx=(s.orthogonal?-Math.round(Math.sin(s.angle)):-Math.sin(s.angle))*3.6,dy=(s.orthogonal?Math.round(Math.cos(s.angle)):Math.cos(s.angle))*3.6;return `<g class="lone-pair"><circle cx="${s.x-dx}" cy="${s.y-dy}" r="2.25"/><circle cx="${s.x+dx}" cy="${s.y+dy}" r="2.25"/></g>`}
function markRingBonds(g){for(const bond of g.bonds){const queue=[[bond.a]],seen=new Set([bond.a]);let path;while(queue.length&&!path){const p=queue.shift(),id=p.at(-1);for(const b of g.bonds){if(b===bond||b.a!==id&&b.b!==id)continue;const next=b.a===id?b.b:b.a;if(next===bond.b){path=[...p,next];break;}if(!seen.has(next)){seen.add(next);queue.push([...p,next]);}}}if(path){const atoms=path.map(id=>g.atoms.find(a=>a.id===id));bond.ringCenter={x:atoms.reduce((n,a)=>n+a.x,0)/atoms.length,y:atoms.reduce((n,a)=>n+a.y,0)/atoms.length};}}}

function readableSkeleton(raw){
 const g={...raw,atoms:raw.atoms.map(a=>({...a})),bonds:raw.bonds.map(b=>({...b}))};
 const at=id=>g.atoms.find(a=>a.id===id),edges=id=>g.bonds.filter(b=>b.a===id||b.b===id),other=(b,id)=>at(b.a===id?b.b:b.a);
 const side=(root,blocked)=>{const seen=new Set([blocked]),out=[],queue=[root];while(queue.length){const id=queue.shift();if(seen.has(id))continue;seen.add(id);out.push(id);for(const b of edges(id))queue.push(other(b,id).id);}return out;};
 const rotate=(ids,p,t)=>{for(const id of ids){const a=at(id),x=a.x-p.x,y=a.y-p.y;a.x=p.x+x*Math.cos(t)-y*Math.sin(t);a.y=p.y+x*Math.sin(t)+y*Math.cos(t);}};
 // Carbon-bound methyl branches use the same bond-line ends as other methyls.
 for(const a of g.atoms)if(a.element==='R'&&a.label==='Me'&&!a.lp&&!a.charge&&edges(a.id).length===1&&other(edges(a.id)[0],a.id).element==='C'){a.element='C';a.h=3;a.lp=0;a.skeletal=true;delete a.label;}
 markRingBonds(g);
 // A substituent on a ring points away from that ring's centroid.
 for(const b of g.bonds.filter(b=>!b.ringCenter&&b.order===1))for(const id of [b.a,b.b]){
  const rings=edges(id).filter(e=>e.ringCenter);if(rings.length<2)continue;
  const p=at(id),n=other(b,id),centre=rings[0].ringCenter;
  if((n.x-p.x)*(p.x-centre.x)+(n.y-p.y)*(p.y-centre.y)>=0)continue;
  const ids=side(n.id,id);if(ids.some(v=>rings.some(e=>other(e,id).id===v)))continue;
  const outward=Math.atan2(p.y-centre.y,p.x-centre.x),dirs=edges(id).filter(e=>e!==b).map(e=>{const a=other(e,id);return Math.atan2(a.y-p.y,a.x-p.x);}),gap=t=>Math.min(...dirs.map(u=>Math.abs(Math.atan2(Math.sin(t-u),Math.cos(t-u))))),target=[0,Math.PI/6,-Math.PI/6,Math.PI/3,-Math.PI/3].map(t=>outward+t).sort((a,b)=>gap(b)-gap(a))[0];rotate(ids,p,target-Math.atan2(n.y-p.y,n.x-p.x));
 }
 for(const triple of g.bonds.filter(b=>b.order===3&&!b.ringCenter))for(const [id,opposite]of [[triple.a,triple.b],[triple.b,triple.a]]){const p=at(id),n=at(opposite),target=Math.atan2(p.y-n.y,p.x-n.x);for(const b of edges(id).filter(e=>e!==triple)){const a=other(b,id),ids=side(a.id,id);if(!ids.includes(opposite))rotate(ids,p,target-Math.atan2(a.y-p.y,a.x-p.x));}}
 for(let pass=0;pass<3;pass++)for(const p of g.atoms){
  const bs=edges(p.id);if(p.element!=='C'||bs.length!==2||bs.some(b=>b.order===3||b.ringCenter)||bs.every(b=>b.order===2))continue;
  const a=other(bs[0],p.id),b=other(bs[1],p.id),u=Math.atan2(a.y-p.y,a.x-p.x),v=Math.atan2(b.y-p.y,b.x-p.x);
  if(Math.cos(u-v)>-.995)continue;
  const ids=side(b.id,p.id);if(ids.includes(a.id))continue;
  const moving=new Set(ids),fixed=g.atoms.filter(a=>a.id!==p.id&&!moving.has(a.id));
  const score=t=>Math.min(...ids.flatMap(id=>{const a=at(id),x=a.x-p.x,y=a.y-p.y,px=p.x+x*Math.cos(t)-y*Math.sin(t),py=p.y+x*Math.sin(t)+y*Math.cos(t);return fixed.map(b=>Math.hypot(px-b.x,py-b.y));}));
  const t=score(Math.PI/3)>=score(-Math.PI/3)?Math.PI/3:-Math.PI/3;rotate(ids,p,t);
 }
 return g;
}

// Pack disconnected mechanism fragments without letting the collision optimiser
// push separate molecules arbitrarily far apart. Input graphs remain untouched.
function compactMechanismGraph(input){
 const by=new Map(input.atoms.map(a=>[a.id,a])),adj=new Map(input.atoms.map(a=>[a.id,[]]));for(const b of input.bonds){adj.get(b.a).push(b.b);adj.get(b.b).push(b.a);}
 const seen=new Set(),parts=[];for(const a of input.atoms){if(seen.has(a.id))continue;const ids=new Set(),todo=[a.id];while(todo.length){const id=todo.pop();if(seen.has(id))continue;seen.add(id);ids.add(id);todo.push(...adj.get(id));}const part={...input,atoms:input.atoms.filter(a=>ids.has(a.id)).map(a=>({...a})),bonds:input.bonds.filter(b=>ids.has(b.a)&&ids.has(b.b)).map(b=>({...b}))};parts.push(globalThis.OrgoFragmentLayout?OrgoFragmentLayout.clean(part):part);}
 parts.sort((a,b)=>b.atoms.length-a.atoms.length);if(!parts.length)return input;const main=parts[0],anchor=main.atoms.find(a=>a.id==='proton')||main.atoms.find(a=>['acid','o','c'].includes(a.id))||main.atoms[0],lengths=main.bonds.map(b=>{const a=main.atoms.find(a=>a.id===b.a),c=main.atoms.find(a=>a.id===b.b);return Math.hypot(a.x-c.x,a.y-c.y);}).sort((a,b)=>a-b),L=lengths[Math.floor(lengths.length/2)]||110;let edge=Math.max(...main.atoms.map(a=>a.x));
 const placed=[...main.atoms];
 for(const part of parts.slice(1)){const ref=part.atoms.find(a=>a.id==='proton')||part.atoms[0];let best=null;for(const radius of [1.5,1.9,2.3,2.8]){for(const angle of [0,-Math.PI/3,Math.PI/3,-2*Math.PI/3,2*Math.PI/3,Math.PI,-Math.PI/2,Math.PI/2]){const dx=anchor.x+L*radius*Math.cos(angle)-ref.x,dy=anchor.y+L*radius*Math.sin(angle)-ref.y,points=part.atoms.map(a=>({...a,x:a.x+dx,y:a.y+dy})),clear=Math.min(...points.flatMap(a=>placed.map(b=>Math.hypot(a.x-b.x,a.y-b.y))));if(clear<L*.85)continue;const all=new Map([...placed,...points].map(a=>[a.id,a])),edges=input.bonds.filter(b=>all.has(b.a)&&all.has(b.b));if(points.some(a=>edges.some(b=>!part.atoms.some(p=>p.id===b.a)&&segmentDistance(a,all.get(b.a),all.get(b.b))<L*.55)))continue;const score=Math.min(...points.flatMap(a=>placed.filter(b=>b.id!==anchor.id).map(b=>Math.hypot(a.x-b.x,a.y-b.y))));if(!best||score>best.score)best={dx,dy,score};}if(best)break;}if(!best)best={dx:edge+L*1.15-Math.min(...part.atoms.map(a=>a.x)),dy:anchor.y-ref.y};for(const a of part.atoms){a.x+=best.dx;a.y+=best.dy;}placed.push(...part.atoms);edge=Math.max(...placed.map(a=>a.x));}

 const g={...input,atoms:parts.flatMap(p=>p.atoms),bonds:input.bonds.map(b=>({...b}))};globalThis.OrgoFragmentLayout?.preserveStereo(input,g);return g;
}

function layoutGraph(g,pairPadding=8.5,options={}){
const originalGraph=g;g=readableSkeleton(g);
 if(globalThis.OrgoFragmentLayout&&!options.preserveUserCoordinates){g=options.compactComponents?compactMechanismGraph(g):OrgoFragmentLayout.clean(g);OrgoFragmentLayout.preserveStereo(originalGraph,g);}
g={...g,bonds:g.bonds.map(b=>({...b}))};markRingBonds(g);
const atoms=g.atoms.map(n=>{const a={...n};const neighbors=g.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>g.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a)));a.hSide=neighbors.reduce((s,n)=>s+n.x-a.x,0)>=0?-1:1;a.halfH=15;if(a.element==='R'){a.displayLabel=orientedGroupLabel(a.label,neighbors[0]?.x??a.x,a.x);const text=a.displayLabel,reverse=/^(?:\(CH3\)[23]|CH3CH2|H[23]C)/.test(text),core=/^H[23]?N$/.test(text)?text.indexOf('N'):text==='HO'?1:reverse?text.lastIndexOf('C'):Math.max(0,text.search(/[A-Z]/));a.labelOffset=labelWidth(text.slice(0,core))+labelWidth(text[core]||'C')/2;a.left=a.labelOffset;a.right=labelWidth(text)-a.labelOffset}else{a.left=a.right=a.element.length===2?16:11;if(a.h){if(a.hSide<0)a.left+=a.h>1?29:20;else a.right+=a.h>1?29:20}}if(a.skeletal){a.left=a.right=a.halfH=0;}else if(a.displayCarbon){a.left=a.right=labelWidth(a.displayCarbon)/2;}if(a.condensedMe){a.condensedMeSide=neighbors.filter(n=>!n.hidden).some(n=>n.x>a.x+1)?-1:1;if(a.h&&!a.hAbove){a.hSide=-a.condensedMeSide;a.left=a.right=a.element.length===2?16:11;if(a.hSide<0)a.left+=a.h>1?29:20;else a.right+=a.h>1?29:20;}if(a.condensedMeSide<0)a.left=50;else a.right=50;}if(a.condensedSuffix){a.hSide=1;a.left=11;a.right=13+labelWidth(a.condensedSuffix);}if(a.condensedPrefix){a.hSide=-1;a.left=13+labelWidth(a.condensedPrefix);a.right=11;}if(a.hAbove){a.left=a.right=a.element.length===2?16:11;a.halfH=15;}if(a.condensedAlcohol){a.condensedMeSide=-1;a.left=50;a.right=33;}a.compactOxygenBond=options.compactOxygenBonds&&a.element==='O'&&!a.h&&!a.condensedMe&&!a.condensedAlcohol;a.charge=formal(g,n);a.directions=neighbors.map(n=>a.condensedAlcohol&&n.element==='H'?0:(a.condensedMe||a.condensedSuffix||a.condensedPrefix)&&n.hidden?(a.condensedMeSide<0||a.condensedPrefix?Math.PI:0):Math.atan2(n.y-a.y,n.x-a.x));if(a.h&&!a.skeletal&&!a.displayCarbon)a.directions.push(a.hAbove?(a.hLabelDy>0?Math.PI/2:-Math.PI/2):a.hSide<0?Math.PI:0);return a}).filter(a=>!a.hidden);
const sources=[],targets=[];atoms.forEach(a=>targets.push({key:'atom:'+a.id,id:a.id,x:a.x,y:a.y,label:a.element==='R'?a.label:a.element+' atom',atom:a}));
function gap(t,dirs){return dirs.length?Math.min(...dirs.map(d=>Math.abs(Math.atan2(Math.sin(t-d),Math.cos(t-d))))):Math.PI}
for(const a of atoms){const dirs=[...a.directions];for(let n=0;n<(a.hideLonePairs?0:a.lp);n++){let angle=0,best=-1;for(let i=0;i<(a.condensedMe||options.cardinalPairs?4:24);i++){const t=i*Math.PI/(a.condensedMe||options.cardinalPairs?2:12),score=gap(t,dirs);if(score>best+1e-5){angle=t;best=score}}dirs.push(angle);const rad=rectRadius(a,Math.cos(angle),Math.sin(angle),a.pairPadding??pairPadding);sources.push({key:'lp:'+a.id,id:'lp:'+a.id+':'+n,loc:LP(a.id),x:a.x+Math.cos(angle)*rad,y:a.y+Math.sin(angle)*rad,angle,orthogonal:options.cardinalPairs,type:'lp',owner:a.id,label:'Lone pair '+(n+1)+' on '+a.element});}}
const bonds=g.bonds.filter(b=>atoms.some(a=>a.id===b.a)&&atoms.some(a=>a.id===b.b)).map(b=>{const a=atoms.find(a=>a.id===b.a),c=atoms.find(a=>a.id===b.b),len=dist(a,c),ux=(c.x-a.x)/len,uy=(c.y-a.y)/len;return{...b,start:a,end:c,ux,uy,len,key:'bond:'+keyBond(b.a,b.b)}});
for(const b of bonds){const segments=bondSegments(b),segment=segments[0],mid={x:(segment.a.x+segment.b.x)/2,y:(segment.a.y+segment.b.y)/2};const center={x:mid.x+b.uy*segment.off,y:mid.y-b.ux*segment.off};sources.push({key:b.key,id:b.key,loc:BD(b.a,b.b),x:mid.x,y:mid.y,type:'bond',bond:b,segment,label:(b.order>1?'π':'σ')+' pair in '+b.start.element+'–'+b.end.element+' bond'});targets.push({key:b.key,...center,label:b.start.element+'–'+b.end.element+' bond',bond:b})}

const charges=[];for(const a of atoms.filter(a=>a.charge)){let best;const tightO=options.tightPositiveOxygen&&a.element==='O'&&a.charge>0;for(const padding of (tightO?[8.5,10.5,13,15.5,18,21,24,28,32]:options.chargePaddingChoices||(options.chargePairClearance?[10.5,13,15.5,18,21,24]:[10.5,13,15.5,18])))for(let i=0;i<48;i++){const t=-Math.PI+i*Math.PI/24;if(tightO&&Math.sin(t)>-.8)continue;if((a.condensedSuffix&&(Math.cos(t)>-0.15||Math.sin(t)>-0.15))||(options.cardinalPairs&&a.h&&!a.hAbove&&Math.cos(t)*a.hSide>0)||(a.condensedMe&&!tightO&&(Math.cos(t)*a.condensedMeSide>-0.15||Math.sin(t)>-0.15))||(options.negativeChargeAbove&&a.charge<0&&Math.sin(t)>-0.5))continue;const rad=rectRadius(a,Math.cos(t),Math.sin(t))+padding,p={x:a.x+Math.cos(t)*rad,y:a.y+Math.sin(t)*rad};if(options.raisedNegativeCharges&&a.charge<0&&a.element!=='C'&&(p.y>a.y-25||Math.abs(p.x-a.x)<18))continue;let score=(padding-10.5)*10+(p.y>a.y?8:0)+Math.abs(t+Math.PI/4)*.5;
for(const pair of sources.filter(s=>s.type==='lp')){score+=Math.max(0,17-dist(p,pair))*80;if(options.chargePairClearance){const dx=-Math.sin(pair.angle)*3.6,dy=Math.cos(pair.angle)*3.6;for(const sign of [-1,1])score+=Math.max(0,options.chargePairClearance-dist(p,{x:pair.x+sign*dx,y:pair.y+sign*dy}))*2000;}}
for(const other of atoms){if(other.hAbove){const hx=Math.max(Math.abs(p.x-other.x)-(other.h>1?16:11),0),hy=Math.max(Math.abs(p.y-(other.y+(other.hLabelDy??-29)))-15,0);score+=Math.max(0,12-Math.hypot(hx,hy))*200;}const dx=Math.max(other.x-other.left-p.x,0,p.x-other.x-other.right),dy=Math.max(other.y-other.halfH-p.y,0,p.y-other.y-other.halfH);score+=Math.max(0,(tightO&&other.id===a.id?10:12)-Math.hypot(dx,dy))*100;if(other.id!==a.id&&dist(p,other)<dist(p,a)+8)score+=1000;}
for(const bond of bonds)for(const seg of bondSegments(bond))score+=Math.max(0,12-segmentDistance(p,seg.a,seg.b))*80;
for(const c of charges)score+=Math.max(0,24-dist(p,c))*100;
if(!best||score<best.score)best={...p,score};}
if(a.positiveChargeClearN){
 const side=a.condensedPrefix?1:-1;for(const [dx,dy] of [[0,-27],[side*19,-20],[side*21,-22],[side*23,-24]]){const p={x:a.x+dx,y:a.y+dy};if(!bonds.every(b=>bondSegments(b).every(seg=>segmentDistance(p,seg.a,seg.b)>=12)))continue;if(!atoms.every(other=>Math.hypot(Math.max(other.x-other.left-p.x,0,p.x-other.x-other.right),Math.max(other.y-other.halfH-p.y,0,p.y-other.y-other.halfH))>=10))continue;best={...p,score:0};break;}
}
if(a.positiveChargeNearO){
 const side=a.h?-a.hSide:1;
 for(const offset of [19,22,24]){let found=false;for(const sign of [side,-side]){
  if(a.h&&sign*a.hSide>0)continue;
  const p={x:a.x+sign*offset,y:a.y-(offset+1)},clearLabel=other=>Math.hypot(Math.max(other.x-other.left-p.x,0,p.x-other.x-other.right),Math.max(other.y-other.halfH-p.y,0,p.y-other.y-other.halfH))>=(other.id===a.id?9:11);
  if(!atoms.every(clearLabel)||!bonds.every(b=>bondSegments(b).every(seg=>segmentDistance(p,seg.a,seg.b)>=12))||!charges.every(c=>dist(p,c)>=24))continue;
  if(!sources.filter(s=>s.type==='lp').every(pair=>[-1,1].every(sign=>dist(p,{x:pair.x-sign*Math.sin(pair.angle)*3.6,y:pair.y+sign*Math.cos(pair.angle)*3.6})>=17)))continue;
  best={...p,score:0};found=true;break;
 }if(found)break;}
}
if(a.acidTightPositiveO){
 for(const [dx,dy] of [[0,-27],[19,-25],[-19,-25],[21,-27],[-21,-27]]){const p={x:a.x+dx,y:a.y+dy};
  if(!atoms.every(other=>Math.hypot(Math.max(other.x-other.left-p.x,0,p.x-other.x-other.right),Math.max(other.y-other.halfH-p.y,0,p.y-other.y-other.halfH))>=9.5))continue;
  if(!bonds.every(b=>bondSegments(b).every(seg=>segmentDistance(p,seg.a,seg.b)>=12)))continue;
  if(!sources.filter(s=>s.type==='lp').every(pair=>[-1,1].every(sign=>dist(p,{x:pair.x-sign*Math.sin(pair.angle)*3.6,y:pair.y+sign*Math.cos(pair.angle)*3.6})>=17)))continue;
  best={...p,score:0};break;
 }
}
charges.push({...best,value:a.charge,owner:a.id,r:8.5})}

const xs=atoms.flatMap(a=>[a.x-a.left,a.x+a.right]).concat(sources.map(s=>s.x),charges.map(a=>a.x)),ys=atoms.flatMap(a=>[a.y-a.halfH,a.y+a.halfH]).concat(atoms.filter(a=>a.hAbove).flatMap(a=>[a.y+(a.hLabelDy??-29)-15,a.y+(a.hLabelDy??-29)+15]),sources.map(s=>s.y),charges.map(a=>a.y));return{atoms,bonds,sources,targets,charges,bounds:{x:Math.min(...xs)-28,y:Math.min(...ys)-32,w:Math.max(...xs)-Math.min(...xs)+56,h:Math.max(...ys)-Math.min(...ys)+64}};
}
function answerMoveSets(q){return[q.moves,...(q.alternativeMoves||[])]}
function sourceMoves(q,s){return answerMoveSets(q).flat().filter(m=>locKey(m.from)===s.key)}
function targetForMove(q,m){if(m.to.type==='lp')return'atom:'+m.to.id;const k=locKey(m.to);if(q.start.bonds.some(b=>'bond:'+keyBond(b.a,b.b)===k))return k;if(q.topic==='rearrangement')return'atom:'+q.acceptor;if(m.from.type==='lp')return'atom:'+(m.to.a===m.from.id?m.to.b:m.to.a);throw Error('Unsupported destination')}
function goodArrow(q,a){return answerMoveSets(q).some(set=>set.some(m=>locKey(m.from)===a.source.key&&targetForMove(q,m)===a.target.key))}
function bezier(s,c1,c2,e,t){const u=1-t;return{x:u*u*u*s.x+3*u*u*t*c1.x+3*u*t*t*c2.x+t*t*t*e.x,y:u*u*u*s.y+3*u*u*t*c1.y+3*u*t*t*c2.y+t*t*t*e.y}}
function segmentDistance(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy)));return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)}
const ARROW_HEAD_LENGTH=23,ARROW_HEAD_HALF_WIDTH=9.2;
function routeArrow(l,s,target,q){
 // Reuse obstacle geometry for every candidate curve; none changes during routing.
 const pairs=l.sources.filter(a=>a.type==='lp'),otherPairs=pairs.filter(a=>a.id!==s.id),obstacles=l.bonds.map(b=>({key:b.key,segments:bondSegments(b)})),sourceSegments=s.bond?bondSegments(s.bond):[],condensedOwners=new Set(l.atoms.filter(a=>a.condensedMe).map(a=>a.id));
 const source=s,resonance=chemistryTopic(q)==='resonance';let best;const direct=Math.atan2(s.y-target.y,s.x-target.x);
 const hardResonance=chemistryTopic(q)==='resonance'&&q.level==='hard';
 const angles=target.approachAngles|| (target.atom?[direct,direct-.7,direct+.7,direct-1.2,direct+1.2,-Math.PI/2,Math.PI/2,0,Math.PI]:[Math.atan2(target.bond.ux,-target.bond.uy),Math.atan2(-target.bond.ux,target.bond.uy)]);
 const startDirections=s.type==='lp'?(target.startAngles||[s.angle,s.angle-.75,s.angle+.75]).map(a=>({x:Math.cos(a),y:Math.sin(a)})):[{x:s.bond.uy,y:-s.bond.ux},{x:-s.bond.uy,y:s.bond.ux}];
 for(const angle of angles){const out={x:Math.cos(angle),y:Math.sin(angle)},radius=target.atom?coreRadius(target.atom,angle)+7:(target.arrowGap??(resonance?(target.bond.order===1?5:target.bond.order===2?10:12):2.5)),e={x:target.x+out.x*radius,y:target.y+out.y*radius};
 const leadChoices=target.leadChoices||(target.approachAngles?[50,92,160,240,320]:hardResonance?[38,58,82,108,135]:[32,50,70,92]),endChoices=target.endChoices||(target.approachAngles?[70,115,160,220,280]:hardResonance?[58,82,108,135]:[50,70,92,115]);
 for(const startDirection of startDirections)for(const lead of leadChoices)for(const endLead of endChoices){
 let startGap=resonance?(source.type==='lp'?7:5):0;if(resonance&&source.type==='bond')while(startGap<25&&sourceSegments.some(seg=>segmentDistance({x:source.x+startDirection.x*startGap,y:source.y+startDirection.y*startGap},seg.a,seg.b)<5-1e-8))startGap+=4;const s={...source,x:source.x+startDirection.x*startGap,y:source.y+startDirection.y*startGap};
 const c1={x:s.x+startDirection.x*lead,y:s.y+startDirection.y*lead},c2={x:e.x+out.x*endLead,y:e.y+out.y*endLead};let score=(lead+endLead)*.012;
 // Keep short electron transfers visibly curved instead of almost straight.
 const shortLength=dist(s,e);if(shortLength<120&&shortLength>1){const nx=-(e.y-s.y)/shortLength,ny=(e.x-s.x)/shortLength,mid=bezier(s,c1,c2,e,.5),height=(mid.x-(s.x+e.x)/2)*nx+(mid.y-(s.y+e.y)/2)*ny;if(Math.abs(height)<24){const direction=height<0?-1:1,extra=(24-Math.abs(height))/.75*direction;c1.x+=nx*extra;c1.y+=ny*extra;c2.x+=nx*extra;c2.y+=ny*extra;}}
 const chord={x:e.x-s.x,y:e.y-s.y},side1=chord.x*(c1.y-s.y)-chord.y*(c1.x-s.x),side2=chord.x*(c2.y-s.y)-chord.y*(c2.x-s.x);
 if(side1*side2<0)score+=target.smoothBow||resonance?1000000:120;
 score+=Math.max(0,dist(s,c1)+dist(c1,c2)+dist(c2,e)-dist(s,e)*1.45)*1.25;
 if(resonance){const mid=bezier(s,c1,c2,e,.5),chordLength=dist(s,e)||1,bow=Math.abs(chord.x*(mid.y-s.y)-chord.y*(mid.x-s.x))/chordLength;score+=Math.max(0,(hardResonance?38:24)-bow)*10+Math.max(0,bow-82)*2;}
 if(target.atom)for(const dir of target.atom.directions){const gap=Math.abs(Math.atan2(Math.sin(angle-dir),Math.cos(angle-dir)));score+=Math.max(0,.65-gap)*40}const points=[];
 for(let i=1;i<30;i++){const p=bezier(s,c1,c2,e,i/30);points.push(p);if(l.plus&&dist(p,l.plus)<15)score+=target.approachAngles?3000:30;
 for(const a of l.atoms){if(a.hAbove&&Math.abs(p.x-a.x)<(a.h>1?18:13)&&Math.abs(p.y-(a.y+(a.hLabelDy??-29)))<17)score+=3000;const dx=Math.max(a.x-a.left-p.x,0,p.x-a.x-a.right),dy=Math.max(a.y-a.halfH-p.y,0,p.y-a.y-a.halfH),clearance=Math.hypot(dx,dy);if(clearance<2)score+=target.approachAngles?3000:50;score+=Math.max(0,30-clearance)*3}
 for(const pair of otherPairs)if(dist(p,pair)<7)score+=15;
 if(target.avoidPoints?.some(other=>dist(p,other)<10))score+=10000;
 for(const ch of l.charges)if(dist(p,ch)<14)score+=target.approachAngles||condensedOwners.has(ch.owner)?5000:60;
 for(const b of obstacles){if((b.key===s.key&&dist(p,s)<8)||(b.key===target.key&&dist(p,e)<8))continue;for(const seg of b.segments)if(segmentDistance(p,seg.a,seg.b)<(target.approachAngles?5:3))score+=target.approachAngles?3000:12}
 }
 // Include arrowhead wings, not only the curve, in the clearance check.
 const tangent=Math.hypot(e.x-c2.x,e.y-c2.y)||1,tx=(e.x-c2.x)/tangent,ty=(e.y-c2.y)/tangent;
 const wings=[{x:e.x-ARROW_HEAD_LENGTH*tx+ARROW_HEAD_HALF_WIDTH*ty,y:e.y-ARROW_HEAD_LENGTH*ty-ARROW_HEAD_HALF_WIDTH*tx},{x:e.x-ARROW_HEAD_LENGTH*tx-ARROW_HEAD_HALF_WIDTH*ty,y:e.y-ARROW_HEAD_LENGTH*ty+ARROW_HEAD_HALF_WIDTH*tx}];
 for(const p of wings){if(target.avoidPoints?.some(other=>dist(p,other)<10))score+=10000;for(const a of l.atoms)if(p.x>a.x-a.left-1&&p.x<a.x+a.right+1&&p.y>a.y-a.halfH&&p.y<a.y+a.halfH)score+=80;for(const pair of pairs)if(dist(p,pair)<6)score+=20;for(const ch of l.charges)if(dist(p,ch)<13)score+=target.approachAngles||condensedOwners.has(ch.owner)?5000:80}
 if(target.visibleRouteScore&&(!best||score<best.score))score+=target.visibleRouteScore({start:s,c1,c2,e});
 if(!best||score<best.score)best={score,start:{x:s.x,y:s.y},c1,c2,e,points,wings,d:`M${s.x} ${s.y} C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${e.x} ${e.y}`};
 }}return best;
}

const layoutCache=new Map();
// Keep explicit C–H bonds attached to C, clear of condensed hydrogen labels.
function acidDisplayGraph(graph,product=false,resonance=false){
 const g={...graph,atoms:graph.atoms.map(a=>({...a})),bonds:graph.bonds.map(b=>({...b}))};
 // Condense the newly added proton on O/N in the product, as in Proton Transfer.
 if(product){const proton=g.atoms.find(a=>a.id==='proton'),bond=g.bonds.find(b=>b.a==='proton'||b.b==='proton'),owner=bond&&g.atoms.find(a=>a.id===(bond.a==='proton'?bond.b:bond.a));if(owner&&['O','N'].includes(owner.element)){owner.h+=1;proton.hidden=true;g.bonds=g.bonds.filter(b=>b!==bond);}}
 // Draw longer alkyl groups out, retain Me and Ph as compact labels.
 for(const a of [...g.atoms].filter(a=>a.element==='R')){
  if(a.label==='C6H5')a.label='Ph';
  else if(a.label==='CH3')a.label='Me';
  else if(['CH2CH3','CH3CH2'].includes(a.label)){const bond=g.bonds.find(b=>b.a===a.id||b.b===a.id),owner=g.atoms.find(n=>n.id===(bond.a===a.id?bond.b:bond.a)),angle=Math.atan2(a.y-owner.y,a.x-owner.x),turn=angle<0?Math.PI/3:-Math.PI/3,id=a.id+'-ethyl-end';a.element='C';a.h=2;a.lp=0;delete a.label;g.atoms.push({id,element:'C',x:a.x+110*Math.cos(angle+turn),y:a.y+110*Math.sin(angle+turn),h:3,lp:0});g.bonds.push({a:a.id,b:id,order:1});}
 }
 for(const a of g.atoms.filter(a=>['O','N'].includes(a.element))){
  const neighbors=g.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>g.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a))),methyls=neighbors.filter(n=>n.element==='R'&&n.label==='Me'),h=neighbors.find(n=>n.element==='H');
  if(!resonance&&a.element==='N'&&methyls.length){methyls.forEach(n=>n.hidden=true);const label=(a.h?'H'+(a.h>1?a.h:''):'')+'Me'+(methyls.length>1?methyls.length:'');if(h&&h.x>a.x)a.condensedPrefix=label;else a.condensedSuffix=label;a.positiveChargeClearN=true;}
  if(a.element==='O'&&!a.h&&methyls.length===1){methyls[0].hidden=true;a.condensedSuffix='Me';}
  if(a.element==='O'&&a.h&&methyls.length===1){const heavy=methyls[0],side=heavy.x>=a.x?1:-1;heavy.x=a.x+side*55;heavy.y=a.y-95.2627944163;}
  // Three bonds at oxygen: give the explicit H its own 120-degree sector.
  if(a.element==='O'&&a.h===1&&h&&neighbors.filter(n=>n.element!=='H').length===1){const heavy=neighbors.find(n=>n.element!=='H'),side=heavy.x>=a.x?1:-1;heavy.x=a.x+side*55;heavy.y=a.y-95.2627944163;h.x=a.x+side*55;h.y=a.y+95.2627944163;}
  if(formal(g,a)>0){a.hideLonePairs=true;if(a.element==='O'){a.positiveChargeNearO=true;a.acidTightPositiveO=true;}}
 }

 for(const a of g.atoms.filter(a=>a.element==='C'&&a.h)){
  const neighbors=g.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>g.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a))),hydrogens=neighbors.filter(n=>n.element==='H'),heavy=neighbors.filter(n=>n.element!=='H');
  if(!hydrogens.length||g.bonds.some(b=>b.order===3&&(b.a===a.id||b.b===a.id)))continue;
  if(heavy.length===1&&hydrogens.length===1){
   const h=hydrogens[0],angle=Math.atan2(heavy[0].y-a.y,heavy[0].x-a.x),choices=[angle+2*Math.PI/3,angle-2*Math.PI/3],direction=choices.sort((x,y)=>resonance?Math.abs(Math.atan2(Math.sin(x-Math.atan2(h.y-a.y,h.x-a.x)),Math.cos(x-Math.atan2(h.y-a.y,h.x-a.x))))-Math.abs(Math.atan2(Math.sin(y-Math.atan2(h.y-a.y,h.x-a.x)),Math.cos(y-Math.atan2(h.y-a.y,h.x-a.x)))):Math.sin(y)-Math.sin(x))[0],length=dist(a,h);h.x=a.x+Math.cos(direction)*length;h.y=a.y+Math.sin(direction)*length;
  }else{
   const angles=neighbors.map(n=>Math.atan2(n.y-a.y,n.x-a.x)),clearance=t=>Math.min(...angles.map(d=>Math.abs(Math.atan2(Math.sin(t-d),Math.cos(t-d)))));
   a.hAbove=true;a.hLabelDy=clearance(Math.PI/2)>=clearance(-Math.PI/2)?34:-34;
  }
 }

 // Use consistent lengths and standard 30/60-degree drawing directions.
 const positions=new Map(g.atoms.map(a=>[a.id,{x:a.x,y:a.y}])),visited=new Set();for(const root of [...g.atoms].sort((a,b)=>(['base','acid'].includes(b.id)?1:0)-(['base','acid'].includes(a.id)?1:0))){if(visited.has(root.id)||root.hidden)continue;visited.add(root.id);const queue=[root];while(queue.length){const parent=queue.shift();for(const bond of g.bonds.filter(b=>b.a===parent.id||b.b===parent.id)){const child=g.atoms.find(a=>a.id===(bond.a===parent.id?bond.b:bond.a));if(visited.has(child.id))continue;const angle=Math.round(Math.atan2(positions.get(child.id).y-positions.get(parent.id).y,positions.get(child.id).x-positions.get(parent.id).x)/(Math.PI/6))*Math.PI/6;child.x=parent.x+110*Math.cos(angle);child.y=parent.y+110*Math.sin(angle);visited.add(child.id);queue.push(child);}}}
 // Each sp center and its substituent lie on one straight axis. Rotate the
 // entire attached branch so its internal bond angles are preserved.
 for(const triple of g.bonds.filter(b=>b.order===3))for(const [id,otherId] of [[triple.a,triple.b],[triple.b,triple.a]]){
  const center=g.atoms.find(a=>a.id===id),other=g.atoms.find(a=>a.id===otherId),axis=Math.atan2(center.y-other.y,center.x-other.x);
  for(const bond of g.bonds.filter(b=>(b.a===id||b.b===id)&&b!==triple)){
   const child=g.atoms.find(a=>a.id===(bond.a===id?bond.b:bond.a)),turn=axis-Math.atan2(child.y-center.y,child.x-center.x),seen=new Set([id,otherId]),queue=[child];
   while(queue.length){const atom=queue.shift();if(seen.has(atom.id))continue;seen.add(atom.id);const dx=atom.x-center.x,dy=atom.y-center.y;atom.x=center.x+dx*Math.cos(turn)-dy*Math.sin(turn);atom.y=center.y+dx*Math.sin(turn)+dy*Math.cos(turn);for(const edge of g.bonds.filter(b=>b.a===atom.id||b.b===atom.id))queue.push(g.atoms.find(a=>a.id===(edge.a===atom.id?edge.b:edge.a)));}
  }
 }
 const ring=g.atoms.filter(a=>a.id==='base'||/^bn[1-5]$/.test(a.id));if(ring.length===6&&ring.find(a=>a.id==='base').element==='N'){const center={x:ring.reduce((v,a)=>v+a.x,0)/6,y:ring.reduce((v,a)=>v+a.y,0)/6},ids=new Set(ring.map(a=>a.id));for(const b of g.bonds)if(ids.has(b.a)&&ids.has(b.b))b.ringCenter=center;}
 for(const a of g.atoms){if(a.element==='C'&&a.h===3&&g.bonds.filter(b=>b.a===a.id||b.b===a.id).length===1){a.element='R';a.label='Me';}if(a.element==='C'){a.skeletal=true;delete a.hAbove;delete a.hLabelDy;if(a.lp)a.pairPadding=18;}if(['F','Cl','Br','I'].includes(a.element))a.pairPadding=3;}
 return g;
}
// Rotate complete acyclic substituents into conventional trigonal sectors.
function resonanceAngles(g){const by=new Map(g.atoms.map(a=>[a.id,a])),adj=new Map(g.atoms.map(a=>[a.id,[]]));for(const b of g.bonds){adj.get(b.a).push(b);adj.get(b.b).push(b);}const other=(b,id)=>b.a===id?b.b:b.a;
 for(const p of g.atoms){const es=(adj.get(p.id)||[]).filter(b=>!by.get(other(b,p.id)).hidden);if(!['C','N','O'].includes(p.element)||![2,3].includes(es.length)||es.some(b=>b.order===3)||es.every(b=>b.order===2))continue;const branches=es.map(e=>{const root=other(e,p.id),seen=new Set([p.id]),todo=[root],ids=[];while(todo.length){const id=todo.pop();if(seen.has(id))continue;seen.add(id);ids.push(id);for(const b of adj.get(id)||[])todo.push(other(b,id));}return{root,ids,angle:Math.atan2(by.get(root).y-p.y,by.get(root).x-p.x)};});if(branches.some((a,i)=>branches.some((b,j)=>j>i&&a.ids.some(id=>b.ids.includes(id)))))continue;branches.sort((a,b)=>b.ids.length-a.ids.length);const base=branches[0].angle,wrap=t=>Math.atan2(Math.sin(t),Math.cos(t));if(branches.length===2){const b=branches[1],target=[base+2*Math.PI/3,base-2*Math.PI/3].sort((a,z)=>Math.abs(wrap(a-b.angle))-Math.abs(wrap(z-b.angle)))[0],t=wrap(target-b.angle);for(const id of b.ids){const a=by.get(id),x=a.x-p.x,y=a.y-p.y;a.x=p.x+x*Math.cos(t)-y*Math.sin(t);a.y=p.y+x*Math.sin(t)+y*Math.cos(t);}}else{const slots=[[1,2],[2,1]].sort((a,b)=>a.reduce((n,k,i)=>n+wrap(base+k*2*Math.PI/3-branches[i+1].angle)**2,0)-b.reduce((n,k,i)=>n+wrap(base+k*2*Math.PI/3-branches[i+1].angle)**2,0))[0];for(let i=1;i<branches.length;i++){const b=branches[i],t=wrap(base+slots[i-1]*2*Math.PI/3-b.angle);for(const id of b.ids){const a=by.get(id),x=a.x-p.x,y=a.y-p.y;a.x=p.x+x*Math.cos(t)-y*Math.sin(t);a.y=p.y+x*Math.sin(t)+y*Math.cos(t);}}}}
 return g;
}
// Resonance uses the same presentation rules while retaining the atom framework.
function resonanceDisplayGraph(graph,reference){
 const g=clone(graph),cycles=[];
 for(const a of [...g.atoms].filter(a=>a.element==='R')){
  if(!['CH2CH2CH3','CH(CH3)2','C6H11'].includes(a.label))continue;
  const edge=g.bonds.find(b=>b.a===a.id||b.b===a.id),owner=g.atoms.find(n=>n.id===(edge.a===a.id?edge.b:edge.a)),angle=Math.round(Math.atan2(a.y-owner.y,a.x-owner.x)/(Math.PI/6))*Math.PI/6,label=a.label;
  a.element='C';a.lp=0;a.h=label==='CH2CH2CH3'?2:1;delete a.label;
  const add=(id,from,theta,h)=>{const parent=g.atoms.find(a=>a.id===from);g.atoms.push({id,element:'C',h,lp:0,x:parent.x+110*Math.cos(theta),y:parent.y+110*Math.sin(theta)});g.bonds.push({a:from,b:id,order:1});};
  if(label==='CH2CH2CH3'){const turn=Math.sin(angle)>0?-Math.PI/3:Math.PI/3;add(a.id+'-propyl-middle',a.id,angle+turn,2);add(a.id+'-propyl-end',a.id+'-propyl-middle',angle,3);}
  if(label==='CH(CH3)2')for(const sign of[-1,1])add(a.id+'-branch-'+sign,a.id,angle+sign*Math.PI/3,3);
  if(label==='C6H11'){const center={x:a.x+110*Math.cos(angle),y:a.y+110*Math.sin(angle)},ids=[a.id];for(let i=1;i<6;i++){const id=a.id+'-cyclo-'+i;ids.push(id);g.atoms.push({id,element:'C',h:2,lp:0,x:center.x+110*Math.cos(angle+Math.PI+i*Math.PI/3),y:center.y+110*Math.sin(angle+Math.PI+i*Math.PI/3)});g.bonds.push({a:ids[i-1],b:id,order:1});}g.bonds.push({a:ids[5],b:a.id,order:1});cycles.push(ids);}
 }
 const display=resonanceAngles(acidDisplayGraph(g,false,true));
 // Contributors share exactly the same coordinates, including expanded groups.
 if(reference)for(const a of display.atoms){const original=reference.atoms.find(n=>n.id===a.id);if(original){a.x=original.x;a.y=original.y;}}
 const aromatic=display.atoms.filter(a=>/^c[0-5]$/.test(a.id));if(aromatic.length===6)cycles.push(aromatic.map(a=>a.id));
 for(const ids of cycles){const atoms=ids.map(id=>display.atoms.find(a=>a.id===id)),center={x:atoms.reduce((v,a)=>v+a.x,0)/atoms.length,y:atoms.reduce((v,a)=>v+a.y,0)/atoms.length};for(const b of display.bonds)if(ids.includes(b.a)&&ids.includes(b.b))b.ringCenter=center;}
 for(const a of display.atoms.filter(a=>a.element==='N'&&formal(display,a)>0))a.positiveChargeClearN=true;
 return display;
}
// Spread each acid–base pair across the same two columns as the role controls.
function spaceAcidCompounds(graph){
 const g=clone(graph),layout=layoutGraph(g,7,{cardinalPairs:true}),roots=['base','acid'].sort((a,b)=>g.atoms.find(n=>n.id===a).x-g.atoms.find(n=>n.id===b).x);
 roots.forEach((root,i)=>{const ids=new Set(),queue=[root];while(queue.length){const id=queue.shift();if(ids.has(id))continue;ids.add(id);for(const b of g.bonds)if(b.a===id||b.b===id)queue.push(b.a===id?b.b:b.a);}const atoms=layout.atoms.filter(a=>ids.has(a.id)),center=(Math.min(...atoms.map(a=>a.x-a.left))+Math.max(...atoms.map(a=>a.x+a.right)))/2,dx=(i?525:175)-center;for(const a of g.atoms)if(ids.has(a.id))a.x+=dx;for(const b of g.bonds)if(b.ringCenter&&ids.has(b.a)&&ids.has(b.b))b.ringCenter={...b.ringCenter,x:b.ringCenter.x+dx};});
 return g;
}
// Locate separators in the visible gaps, using the same graph as the drawing.
function componentInk(layout,ids){const atoms=layout.atoms.filter(a=>ids.has(a.id)),points=atoms.flatMap(a=>[{x:a.x-a.left,y:a.y-a.halfH},{x:a.x+a.right,y:a.y+a.halfH}]).concat(layout.sources.filter(s=>s.type==='lp'&&ids.has(s.owner)).flatMap(s=>[{x:s.x-6,y:s.y-6},{x:s.x+6,y:s.y+6}]),layout.charges.filter(c=>ids.has(c.owner)).flatMap(c=>[{x:c.x-13,y:c.y-13},{x:c.x+13,y:c.y+13}]));return{left:Math.min(...points.map(p=>p.x)),right:Math.max(...points.map(p=>p.x)),top:Math.min(...points.map(p=>p.y)),bottom:Math.max(...points.map(p=>p.y))};}
function translateLayout(layout,ids,dx,dy){const move=p=>{p.x+=dx;p.y+=dy;};for(const a of layout.atoms)if(ids.has(a.id))move(a);for(const s of layout.sources)if(ids.has(s.owner||s.atom?.id||s.bond?.a)){move(s);if(s.segment){move(s.segment.a);move(s.segment.b);}}for(const t of layout.targets)if(ids.has(t.atom?.id||t.bond?.a))move(t);for(const c of layout.charges)if(ids.has(c.owner))move(c);for(const c of new Set(layout.bonds.filter(b=>ids.has(b.a)&&b.ringCenter).map(b=>b.ringCenter)))move(c);}
function acidSeparators(layout,graph){const parts=['base','acid'].map(root=>{const ids=new Set(),todo=[root];while(todo.length){const id=todo.pop();if(ids.has(id))continue;ids.add(id);for(const b of graph.bonds)if(b.a===id||b.b===id)todo.push(b.a===id?b.b:b.a);}return{ids,box:componentInk(layout,ids)};}).sort((a,b)=>a.box.left-b.box.left);let x=36;for(const p of parts){translateLayout(layout,p.ids,x-p.box.left,220-(p.box.top+p.box.bottom)/2);p.box=componentInk(layout,p.ids);x=p.box.right+120;}const ranges=parts.map(p=>p.box);layout.compounds=ranges;layout.plus={x:(ranges[0].right+ranges[1].left)/2,y:220};const top=Math.min(...ranges.map(b=>b.top)),bottom=Math.max(...ranges.map(b=>b.bottom));layout.bounds={x:ranges[0].left-28,y:top-28,w:ranges.at(-1).right-ranges[0].left+56,h:bottom-top+56};}

// Translate complete components together: electron-pair hit targets follow their atoms.
function centerReactionComponents(layout){
 const pending=new Set(layout.atoms.map(a=>a.id)),parts=[];
 while(pending.size){const ids=new Set(),todo=[pending.values().next().value];while(todo.length){const id=todo.pop();if(ids.has(id))continue;ids.add(id);pending.delete(id);for(const b of layout.bonds)if(b.a===id||b.b===id)todo.push(b.a===id?b.b:b.a);}parts.push({ids,box:componentInk(layout,ids)});}
 parts.sort((a,b)=>a.box.left-b.box.left);let x=36;
 for(const p of parts){translateLayout(layout,p.ids,x-p.box.left,220-(p.box.top+p.box.bottom)/2);p.box=componentInk(layout,p.ids);x=p.box.right+120;}
 const boxes=parts.map(p=>p.box),top=Math.min(...boxes.map(b=>b.top)),bottom=Math.max(...boxes.map(b=>b.bottom));
 layout.bounds={x:boxes[0].left-28,y:top-28,w:boxes.at(-1).right-boxes[0].left+56,h:bottom-top+56};
 layout.rowExtent={min:boxes[0].left,max:boxes.at(-1).right};
 if(boxes.length>1)layout.plus={x:(boxes[0].right+boxes[1].left)/2,y:220};
}
function centerAdditionReaction(ls,q){
 if(ls.orgoCentered||['proton','leaving','rearrangement'].includes(q.topic))return ls;
 centerReactionComponents(ls.start);centerReactionComponents(ls.product);ls.routes.clear();ls.bounds={...ls.start.bounds};
 const include=p=>{const r=Math.max(ls.bounds.x+ls.bounds.w,p.x+24),b=Math.max(ls.bounds.y+ls.bounds.h,p.y+24);ls.bounds.x=Math.min(ls.bounds.x,p.x-24);ls.bounds.y=Math.min(ls.bounds.y,p.y-24);ls.bounds.w=r-ls.bounds.x;ls.bounds.h=b-ls.bounds.y;};
 for(const source of ls.start.sources){const m=sourceMoves(q,source)[0];if(!m)continue;const target=ls.start.targets.find(t=>t.key===targetForMove(q,m));if(!target)continue;const route=additionRoute(ls.start,source,target,q);ls.routes.set(source.id+'>'+target.key,route);for(const p of [route.start,...route.points,route.e,...route.wings])include(p);}
 ls.orgoCentered=true;return ls;
}

function layouts(q){if(layoutCache.has(q.id))return layoutCache.get(q.id);const acid=chemistryTopic(q)==='acid',resonance=chemistryTopic(q)==='resonance',styled=acid||resonance,startGraph=acid?spaceAcidCompounds(acidDisplayGraph(q.start)):resonance?resonanceDisplayGraph(q.start):q.start,productGraph=acid?spaceAcidCompounds(acidDisplayGraph(q.product,true)):resonance?resonanceDisplayGraph(q.product,startGraph):q.product,options=styled?{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,cardinalPairs:true,preserveUserCoordinates:resonance}:{},start=layoutGraph(startGraph,styled?7:8.5,options),product=layoutGraph(productGraph,styled?7:8.5,options),routes=new Map();if(chemistryTopic(q)==='acid'){acidSeparators(start,startGraph);acidSeparators(product,productGraph);}const all=[start.bounds,product.bounds];for(const s of start.sources){const m=sourceMoves(q,s)[0];if(!m)continue;const t=start.targets.find(t=>t.key===targetForMove(q,m));if(!t)throw Error('No target '+q.id);const r=routeArrow(start,s,t,q);routes.set(s.id+'>'+t.key,r);const pts=[s,...r.points,r.e];all.push({x:Math.min(...pts.map(p=>p.x))-15,y:Math.min(...pts.map(p=>p.y))-15,w:Math.max(...pts.map(p=>p.x))-Math.min(...pts.map(p=>p.x))+30,h:Math.max(...pts.map(p=>p.y))-Math.min(...pts.map(p=>p.y))+30})}let x=Math.min(...all.map(b=>b.x)),y=Math.min(...all.map(b=>b.y)),right=Math.max(...all.map(b=>b.x+b.w)),bottom=Math.max(...all.map(b=>b.y+b.h));if(acid){x=Math.min(0,x);right=Math.max(700,right);}const view={x,y,w:right-x,h:bottom-y};const result={start,product,routes,view};layoutCache.set(q.id,result);return result}
function molecule(l,q){let html='';for(const b of l.bonds)for(const segment of bondSegments(b))html+=`<line class="bond" x1="${segment.a.x}" y1="${segment.a.y}" x2="${segment.b.x}" y2="${segment.b.y}"/>`;

for(const a of l.atoms){if(a.skeletal)continue;if(a.displayCarbon){html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${esc(a.displayCarbon)}</text>`;continue;}if(a.element==='R'){html+=`<text class="atom-label" style="text-anchor:start" x="${a.x-(a.labelOffset||0)}" y="${a.y}">${chemicalText(a.displayLabel||a.label)}</text>`}else{html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${a.element}</text>`;if(a.condensedMe)html+=`<text class="atom-label" style="text-anchor:${a.condensedMeSide<0?'end':'start'}" x="${a.x+a.condensedMeSide*13}" y="${a.y}">Me</text>`;if(a.condensedAlcohol)html+=`<text class="atom-label" style="text-anchor:start" x="${a.x+13}" y="${a.y}">H</text>`;if(a.condensedPrefix)html+=`<text class="atom-label" style="text-anchor:end" x="${a.x-13}" y="${a.y}">${chemicalText(a.condensedPrefix)}</text>`;if(a.condensedSuffix)html+=`<text class="atom-label" style="text-anchor:start" x="${a.x+13}" y="${a.y}">${chemicalText(a.condensedSuffix)}</text>`;else if(!a.condensedPrefix&&a.hAbove)html+=`<text class="atom-label" x="${a.x}" y="${a.y+(a.hLabelDy??-29)}">H${a.h>1?`<tspan baseline-shift="sub" font-size="17">${a.h}</tspan>`:''}</text>`;else if(!a.condensedPrefix&&a.h)html+=`<text class="atom-label" style="text-anchor:${a.hSide<0?'end':'start'}" x="${a.x+a.hSide*13}" y="${a.y}">H${a.h>1?`<tspan baseline-shift="sub" font-size="17">${a.h}</tspan>`:''}</text>`}}
html+=l.sources.filter(s=>s.type==='lp').map(LPsvg).join('');html+=l.charges.map(c=>`<g class="charge-symbol" data-charge-owner="${esc(c.owner)}" role="img" aria-label="${c.value>0?'Positive':'Negative'} formal charge on ${esc(l.atoms.find(a=>a.id===c.owner).element)}"><circle cx="${c.x}" cy="${c.y}" r="8.5"/><path d="M${c.x-3.8} ${c.y} H${c.x+3.8}${c.value>0?` M${c.x} ${c.y-3.8} V${c.y+3.8}`:''}"/></g>`).join('');if(chemistryTopic(q)==='acid')html+=`<text class="reaction-plus" x="${l.plus?.x??295}" y="${l.plus?.y??180}">+</text>`;return html}
function relationArrow(acid){return `<svg viewBox="0 0 112 40" aria-hidden="true">${acid?'<path d="M5 13H107L96 5 M107 27H5L16 35" fill="none" stroke="#111" stroke-width="2.1" stroke-linecap="butt" stroke-linejoin="miter"/>':'<path d="M11 20H101" fill="none" stroke="#111" stroke-width="2.1"/><path d="M3 20L18 13L14 20L18 27Z M109 20L94 13L98 20L94 27Z" fill="#111"/>'}</svg>`}

function arrowPath(route){return cleanArrow(route.start,route.c1,route.c2,route.e)}
function cleanArrow(s,c1,c2,e,preview=false){
 const tangentLength=Math.hypot(e.x-c2.x,e.y-c2.y)||1,ux=(e.x-c2.x)/tangentLength,uy=(e.y-c2.y)/tangentLength;
 let t=.99;while(t>.05&&dist(bezier(s,c1,c2,e,t),e)<16)t-=.005;
 const mix=(a,b,n)=>({x:a.x+(b.x-a.x)*n,y:a.y+(b.y-a.y)*n}),a=mix(s,c1,t),b=mix(c1,c2,t),c=mix(c2,e,t),d=mix(a,b,t),f=mix(b,c,t),shaftEnd=mix(d,f,t);
 const left={x:e.x-ARROW_HEAD_LENGTH*ux-ARROW_HEAD_HALF_WIDTH*uy,y:e.y-ARROW_HEAD_LENGTH*uy+ARROW_HEAD_HALF_WIDTH*ux},right={x:e.x-ARROW_HEAD_LENGTH*ux+ARROW_HEAD_HALF_WIDTH*uy,y:e.y-ARROW_HEAD_LENGTH*uy-ARROW_HEAD_HALF_WIDTH*ux};
 return `<g class="electron-arrow"><path class="curly${preview?' preview':''}" d="M${s.x} ${s.y} C${a.x} ${a.y} ${d.x} ${d.y} ${shaftEnd.x} ${shaftEnd.y}"/><path class="electron-arrowhead" d="M${e.x} ${e.y} L${left.x} ${left.y} L${right.x} ${right.y} Z"/></g>`
}

function previewPath(s,t){const dx=t.x-s.x,dy=t.y-s.y,d=Math.hypot(dx,dy)||1,lead=Math.min(40,Math.max(12,d*.32));const out=s.type==='lp'?{x:Math.cos(s.angle),y:Math.sin(s.angle)}:{x:s.bond.uy,y:-s.bond.ux};const c1={x:s.x+out.x*lead,y:s.y+out.y*lead},bend=Math.min(20,d*.15),c2={x:t.x-dx*.25-dy/d*bend,y:t.y-dy*.25+dx/d*bend};return cleanArrow(s,c1,c2,t,true)}

// A single shared drawing surface keeps both sides on the same scale and baseline.
function mountReaction(startMarkup,ls,q){
 const v=ls.view,acid=chemistryTopic(q)==='acid',gap=acid?150:170,total=2*v.w+gap,styled=acid||chemistryTopic(q)==='resonance',size=styled?`class="reaction-canvas practice-reaction acid-reaction" style="width:${acid?'100%':total*.82+'px'};height:${v.h*.82}px"`:'class="reaction-canvas"';
 const center=acid?ls.start.plus.y-v.y:(ls.start.bounds.y+ls.start.bounds.h/2+ls.product.bounds.y+ls.product.bounds.h/2)/2-v.y;
 const arrowX=v.w+gap/2;
 // One shared coordinate system keeps bonds, electron arrows and separators together.
 const connector=relationArrow(acid).replace(/<svg[^>]*>/,`<g class="scheme-connector" transform="translate(${arrowX-56} ${center-20})" aria-hidden="true">`).replace('</svg>','</g>');
 $('drawing').innerHTML=`<svg ${size} data-left-label-x="${ls.start.bounds.x+ls.start.bounds.w/2-v.x}" data-right-label-x="${v.w+gap+ls.product.bounds.x+ls.product.bounds.w/2-v.x}" data-connector-gap="${gap}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${v.h}" role="group" aria-label="${esc(q.title)}"><g id="board" transform="translate(${-v.x} ${-v.y})" role="group" aria-label="Starting structure: answer here">${startMarkup}</g>${connector}<g transform="translate(${v.w+gap-v.x} ${-v.y})" role="img" aria-label="Target structure">${molecule(ls.product,q)}</g></svg>`;
 $('product-drawing').innerHTML='';
}

;

/* addition.js */
'use strict';
const PRACTICE_BANK=globalThis.REARRANGEMENT_BANK||globalThis.PROTON_BANK||globalThis.LEAVING_BANK||ADDITION_BANK;
const $=id=>document.getElementById(id),done=new Set();let level='easy',index=0,placed=[],selected=null,drag=null,locked=false;
const questions=()=>PRACTICE_BANK.filter(q=>q.level===level),current=()=>questions()[index];
function tell(text,state='hint'){$('a-feedback').textContent=text;$('a-feedback').dataset.state=state;}
function additionMarkup(layout,q){return (molecule(layout,q)+(layout.orgoVerticalPluses||[]).map(p=>`<text x="${p.x}" y="${p.y}" text-anchor="middle" font-size="26" font-family="Arial">+</text>`).join('')).replace(/class="bond"/g,'class="bond" stroke="#172532" stroke-width="2"').replace(/class="atom-label"/g,'class="atom-label" font-family="Arial,sans-serif" font-size="26" text-anchor="middle" dominant-baseline="central" fill="#172532"').replace(/class="lone-pair"/g,'class="lone-pair" fill="#172532"').replace(/class="charge-symbol"/g,'class="charge-symbol" stroke="#172532" stroke-width="1.5" fill="white"').replace(/<path d="M/g,'<path fill="none" d="M');}
function lonePairTailGap(route,source){
 
 const dx=-Math.sin(source.angle)*3.6,dy=Math.cos(source.angle)*3.6;
 const dots=source.type==='lp'?[{x:source.x-dx,y:source.y-dy},{x:source.x+dx,y:source.y+dy}]:[{x:source.x,y:source.y}];
 // Allow for the dot radius and the round shaft cap, leaving at least 5 SVG units of visible white space.
 let t=0;while(t<.5&&(dots.some(dot=>dist(bezier(route.start,route.c1,route.c2,route.e,t),dot)<8.5)||(source.type==='bond'&&bondSegments(source.bond).some(seg=>segmentDistance(bezier(route.start,route.c1,route.c2,route.e,t),seg.a,seg.b)<7.2))))t+=.002;
 const mix=(a,b)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
 const a=mix(route.start,route.c1),b=mix(route.c1,route.c2),c=mix(route.c2,route.e),d=mix(a,b),f=mix(b,c);
 // Exact subdivision preserves the original curve and its destination tangent.
 return {...route,start:mix(d,f),c1:f,c2:c};
}
function additionHeadGeometry(route){
 const {start:s,c1,c2,e}=route,mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
 let low=0,high=1;for(let i=0;i<40;i++){const t=(low+high)/2;if(dist(bezier(s,c1,c2,e,t),e)>(route.headLength??ARROW_HEAD_LENGTH))low=t;else high=t;}
 const t=(low+high)/2,a=mix(s,c1,t),b=mix(c1,c2,t),c=mix(c2,e,t),d=mix(a,b,t),f=mix(b,c,t),base=mix(d,f,t);
 const len=dist(base,e)||1,ux=(e.x-base.x)/len,uy=(e.y-base.y)/len,lead=dist(d,base);
 const joinControl={x:base.x-ux*lead,y:base.y-uy*lead};
 return {s,a,base,joinControl,e,left:{x:base.x-uy*(route.headHalfWidth??ARROW_HEAD_HALF_WIDTH),y:base.y+ux*(route.headHalfWidth??ARROW_HEAD_HALF_WIDTH)},right:{x:base.x+uy*(route.headHalfWidth??ARROW_HEAD_HALF_WIDTH),y:base.y-ux*(route.headHalfWidth??ARROW_HEAD_HALF_WIDTH)}};
}
function centeredAdditionArrow(route){const g=additionHeadGeometry(route);return `<g class="electron-arrow"><path class="curly" d="M${g.s.x} ${g.s.y} C${g.a.x} ${g.a.y} ${g.joinControl.x} ${g.joinControl.y} ${g.base.x} ${g.base.y}"/><path class="electron-arrowhead" d="M${g.e.x} ${g.e.y} L${g.left.x} ${g.left.y} L${g.right.x} ${g.right.y} Z"/></g>`;}
function additionArrow(route,source){return centeredAdditionArrow(lonePairTailGap(route,source)).replace(/class="curly"/g,'class="curly" stroke="#c62828" stroke-width="2.35" stroke-linecap="round" fill="none"').replace(/class="electron-arrowhead"/g,'class="electron-arrowhead" fill="#c62828"');}
function additionPreview(source,p){
 const dx=p.x-source.x,dy=p.y-source.y,d=Math.hypot(dx,dy)||1,lead=Math.min(40,Math.max(12,d*.32));
 const out=source.type!=='bond'?{x:Math.cos(source.angle),y:Math.sin(source.angle)}:{x:source.bond.uy,y:-source.bond.ux},bend=Math.min(20,d*.15);
 return additionArrow({start:source,c1:{x:source.x+out.x*lead,y:source.y+out.y*lead},c2:{x:p.x-dx*.25-dy/d*bend,y:p.y-dy*.25+dx/d*bend},e:p},source);
}
function visibleAdditionBondScore(layout,source,route){
 const g=additionHeadGeometry(lonePairTailGap(route,source));let score=0;
 const segments=layout.bonds.flatMap(b=>bondSegments(b));
 const check=p=>{for(const a of layout.atoms)if(p.x>a.x-a.left-1&&p.x<a.x+a.right+1&&p.y>a.y-a.halfH-1&&p.y<a.y+a.halfH+1)score+=1000000;for(const c of layout.charges)if(dist(p,c)<14)score+=1000000;for(const seg of segments){const d=segmentDistance(p,seg.a,seg.b);if(d<6)score+=(6-d)*10000;}};
 for(let i=0;i<=100;i++)check(bezier(g.s,g.a,g.joinControl,g.base,i/100));
 for(let i=0;i<=20;i++)for(const edge of [g.left,g.right])check({x:g.e.x+(edge.x-g.e.x)*i/20,y:g.e.y+(edge.y-g.e.y)*i/20});
 return score;
}
function visibleArrowSamples(route,source,count=60){const g=additionHeadGeometry(lonePairTailGap(route,source)),points=Array.from({length:count+1},(_,i)=>bezier(g.s,g.a,g.joinControl,g.base,i/count));for(let i=0;i<=20;i++)for(const edge of [g.left,g.right])points.push({x:g.e.x+(edge.x-g.e.x)*i/20,y:g.e.y+(edge.y-g.e.y)*i/20});return points;}
function companionArrowScore(route,source,others){if(!others.length)return 0;let score=0;for(const p of visibleArrowSamples(route,source,70))for(const other of others){const d=dist(p,other);if(d<9)score+=(9-d)*1000000;}return score;}
function visibleLonePairScore(layout,source,r){const g=additionHeadGeometry(lonePairTailGap(r,source)),dots=layout.sources.filter(s=>s.type==='lp').flatMap(s=>[-1,1].map(sign=>({x:s.x-sign*Math.sin(s.angle)*3.6,y:s.y+sign*Math.cos(s.angle)*3.6})));let score=0;const check=p=>{for(const dot of dots){const d=dist(p,dot);if(d<8)score+=(8-d)*100000;}};for(let i=0;i<=100;i++)check(bezier(g.s,g.a,g.joinControl,g.base,i/100));for(let i=0;i<=20;i++)for(const edge of [g.left,g.right])check({x:g.e.x+(edge.x-g.e.x)*i/20,y:g.e.y+(edge.y-g.e.y)*i/20});return score;}
function incorrectArrowRoute(layout,source,target,options={}){
 let best;
 // One quadratic bow converted exactly to a cubic cannot form an S bend or hairpin.
 const dx=target.x-source.x,dy=target.y-source.y,length=Math.hypot(dx,dy)||40,nx=-dy/(Math.hypot(dx,dy)||1),ny=dx/(Math.hypot(dx,dy)||1);
 for(const side of [-1,1])for(const bend of (options.bends||[24,40,65,Math.min(110,Math.max(45,length*.45))])){
 const control={x:(source.x+target.x)/2+nx*bend*side,y:(source.y+target.y)/2+ny*bend*side};
 let start={x:source.x,y:source.y};
 if(source.type==='atom'){const angle=Math.atan2(control.y-source.y,control.x-source.x),r=rectRadius(source.atom,Math.cos(angle),Math.sin(angle),6);start={x:source.x+Math.cos(angle)*r,y:source.y+Math.sin(angle)*r};}
 if(source.type==='charge'){const angle=Math.atan2(control.y-source.y,control.x-source.x);start={x:source.x+Math.cos(angle)*14,y:source.y+Math.sin(angle)*14};}
 const angle=Math.atan2(control.y-target.y,control.x-target.x),rad=target.atom?coreRadius(target.atom,angle):9,e={x:target.x+Math.cos(angle)*rad,y:target.y+Math.sin(angle)*rad};
 if(dist(start,e)<22)continue;
 const c1={x:start.x+(control.x-start.x)*2/3,y:start.y+(control.y-start.y)*2/3},c2={x:e.x+(control.x-e.x)*2/3,y:e.y+(control.y-e.y)*2/3},r={start,c1,c2,e,...options};
 const score=visibleAdditionBondScore(layout,source,r)+visibleLonePairScore(layout,source,r)+bend;
 if(!best||score<best.score)best={...r,score};
 }
 if(!best){const start={x:source.x-20,y:source.y},e={x:target.x+20,y:target.y};best={start,e,c1:{x:start.x,y:start.y-50},c2:{x:e.x,y:e.y-50}};}
 best.points=Array.from({length:29},(_,i)=>bezier(best.start,best.c1,best.c2,best.e,(i+1)/30));const head=additionHeadGeometry(lonePairTailGap(best,source));best.wings=[head.left,head.right];return best;
}
function additionRoute(layout,source,target,q){if(q.topic==='rearrangement')return rearrangementRoute(layout,source,target,q);if(!goodArrow(q,{source,target}))return incorrectArrowRoute(layout,source,target);if(q.topic==='proton'||q.topic==='leaving'||q.topic==='rearrangement')return leavingRoute(layout,source,target,q);
 // A fixed, smooth semicircular route keeps the pi-pair arrow on the open side of C=O/C=N.
 // Imines with an N-H label use the established collision-aware router.
 if(source.type==='bond'&&source.bond.order>1&&target.atom&&source.key==='bond:'+keyBond('c',q.piAtom)&&!target.atom.h){
  const side=target.atom.element==='O'||target.atom.condensedSuffix?-1:q.start.atoms.find(a=>a.id==='nu').x<q.start.atoms.find(a=>a.id==='c').x?-1:1;const e={x:target.x+side*15,y:target.y},c1={x:source.x+side*60,y:source.y},c2={x:e.x+side*60,y:e.y};const start={x:source.x,y:source.y},points=Array.from({length:29},(_,i)=>bezier(start,c1,c2,e,(i+1)/30)),wings=[{x:e.x+side*ARROW_HEAD_LENGTH,y:e.y-ARROW_HEAD_HALF_WIDTH},{x:e.x+side*ARROW_HEAD_LENGTH,y:e.y+ARROW_HEAD_HALF_WIDTH}];
  return {start,c1,c2,e,points,wings,d:`M${start.x} ${start.y} C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${e.x} ${e.y}`};
 }
 // Route carbonyl attack against the visible companion arrow as well as the molecule.
 const carbonylAttack=source.key==='lp:nu'&&target.key==='atom:c'&&q.piAtom;
 let avoidPoints=[];
 if(carbonylAttack){const piSource=layout.sources.find(s=>s.key==='bond:'+keyBond('c',q.piAtom)),piTarget=layout.targets.find(t=>t.key==='atom:'+q.piAtom);if(piSource&&piTarget){const pi=additionHeadGeometry(lonePairTailGap(additionRoute(layout,piSource,piTarget,q),piSource));avoidPoints=Array.from({length:61},(_,i)=>bezier(pi.s,pi.a,pi.joinControl,pi.base,i/60));for(let i=0;i<=20;i++){const t=i/20;for(const edge of [pi.left,pi.right])avoidPoints.push({x:pi.e.x+(edge.x-pi.e.x)*t,y:pi.e.y+(edge.y-pi.e.y)*t});}}}
 const routingSource=source.type==='atom'||source.type==='charge'?{...source,type:'lp'}:source;const destination={...target,...(target.atom?{approachAngles:[0,Math.PI,-Math.PI/2,Math.PI/2,-Math.PI/4,-3*Math.PI/4,Math.PI/4,3*Math.PI/4]}:{}),...(carbonylAttack?{...(q.start.atoms.find(a=>a.id===q.piAtom).element==='O'?{approachAngles:[Math.PI/2]}:{}),avoidPoints}:{}),...(source.type==='lp'?{startAngles:[source.angle,source.angle-.75,source.angle+.75,source.angle-1.57,source.angle+1.57,source.angle-2.1,source.angle+2.1]}:{}),visibleRouteScore:route=>visibleAdditionBondScore(layout,source,route)+visibleLonePairScore(layout,source,route)+companionArrowScore(route,source,avoidPoints)};const route=routeArrow(layout,routingSource,destination,q),angle=Math.atan2(route.e.y-target.y,route.e.x-target.x),offset=0;
 const shift={x:Math.cos(angle)*offset,y:Math.sin(angle)*offset};route.e={x:route.e.x+shift.x,y:route.e.y+shift.y};route.c2={x:route.c2.x+shift.x,y:route.c2.y+shift.y};
 route.points=Array.from({length:29},(_,i)=>bezier(route.start,route.c1,route.c2,route.e,(i+1)/30));
 const d=dist(route.e,route.c2),ux=(route.e.x-route.c2.x)/d,uy=(route.e.y-route.c2.y)/d;route.wings=[{x:route.e.x-ARROW_HEAD_LENGTH*ux+ARROW_HEAD_HALF_WIDTH*uy,y:route.e.y-ARROW_HEAD_LENGTH*uy-ARROW_HEAD_HALF_WIDTH*ux},{x:route.e.x-ARROW_HEAD_LENGTH*ux-ARROW_HEAD_HALF_WIDTH*uy,y:route.e.y-ARROW_HEAD_LENGTH*uy+ARROW_HEAD_HALF_WIDTH*ux}];return route;
}
function condensedMethoxyGraph(g){
 const graph=clone(g);
 // Keep methylated amines compact, with N as the bond and electron-pair anchor.
 for(const atom of graph.atoms.filter(a=>a.element==='N')){const methyls=graph.bonds.map(b=>b.a===atom.id?graph.atoms.find(a=>a.id===b.b):b.b===atom.id?graph.atoms.find(a=>a.id===b.a):null).filter(a=>a?.element==='R'&&a.label==='Me');if(methyls.length){atom.condensedSuffix=(atom.h?'H'+(atom.h>1?atom.h:''):'')+'Me'+(methyls.length>1?methyls.length:'');for(const methyl of methyls)methyl.hidden=true;}}
 for(const atom of graph.atoms)if(atom.element==='O'||atom.element==='N')atom.pairPadding=4;
 for(const atom of graph.atoms.filter(a=>a.element==='O'&&a.h===0)){
  const methylBond=graph.bonds.find(b=>{const other=graph.atoms.find(a=>a.id===(b.a===atom.id?b.b:b.b===atom.id?b.a:null));return other?.element==='R'&&other.label==='Me';});
  if(methylBond){atom.condensedMe=true;graph.atoms.find(a=>a.id===(methylBond.a===atom.id?methylBond.b:methylBond.a)).hidden=true;}
 }
 return graph;
}
const cache=new Map();
function additionLayout(q){if(q.topic==='rearrangement')return rearrangementLayout(q);if(q.topic==='proton')return protonLayout(q);if(q.topic==='leaving')return leavingLayout(q);if(cache.has(q.id))return cache.get(q.id);const displayStart=condensedMethoxyGraph(q.start);for(const a of displayStart.atoms)if(a.element==='C'){if(a.h===3&&a.lp)a.displayCarbon='Me';else a.skeletal=true;}for(const a of displayStart.atoms)a.arrowGap=a.skeletal?10:5;for(const a of displayStart.atoms)if(a.element==='Cl')a.pairPadding=3;const start=layoutGraph(displayStart,7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true}),displayProduct=condensedMethoxyGraph(q.product);for(const a of displayProduct.atoms)if(a.id==='nu'&&q.donorType==='carbanion'&&a.element==='C'&&a.h===3&&formal(q.product,a)===0){a.element='R';a.h=0;a.label='Me';}for(const a of displayProduct.atoms)if(a.element==='C')a.skeletal=true;for(const a of displayProduct.atoms)if(a.element==='Cl')a.pairPadding=3;const product=layoutGraph(displayProduct,7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true});start.plus={x:285,y:220};for(const atom of start.atoms)start.sources.push({id:'origin:'+atom.id,key:'origin:'+atom.id,type:'atom',atom,x:atom.x,y:atom.y,angle:-Math.PI/2,label:'Start at '+(atom.skeletal?'carbon':atom.displayLabel||atom.element)+' atom'});for(const charge of start.charges.filter(c=>c.value>0))start.sources.push({id:'charge:'+charge.owner,key:'charge:'+charge.owner,type:'charge',atom:start.atoms.find(a=>a.id===charge.owner),x:charge.x,y:charge.y,angle:-Math.PI/2,label:'Start at positive charge'});const routes=new Map(),bounds={...start.bounds};
 const include=p=>{const right=Math.max(bounds.x+bounds.w,p.x+24),bottom=Math.max(bounds.y+bounds.h,p.y+24);bounds.x=Math.min(bounds.x,p.x-24);bounds.y=Math.min(bounds.y,p.y-24);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;};
 for(const source of start.sources){const m=sourceMoves(q,source)[0];if(!m)continue;const target=start.targets.find(t=>t.key===targetForMove(q,m)),route=additionRoute(start,source,target,q);routes.set(source.id+'>'+target.key,route);for(const p of [route.start,...route.points,route.e,...route.wings])include(p);}
 const result={start,product,routes,bounds};cache.set(q.id,result);return result;
}
function renderReaction(q,showArrows=true,interactive=true){const ls=centerAdditionReaction(additionLayout(q),q),left={...(['proton','rearrangement'].includes(q.topic)?ls.start.bounds:ls.bounds)};if(showArrows)for(const arrow of placed){const key=arrow.source.id+'>'+arrow.target.key;let route=ls.routes.get(key);if(!route){route=additionRoute(ls.start,arrow.source,arrow.target,q);ls.routes.set(key,route);}for(const p of [route.start,...route.points,route.e,...route.wings]){const right=Math.max(left.x+left.w,p.x+24),bottom=Math.max(left.y+left.h,p.y+24);left.x=Math.min(left.x,p.x-24);left.y=Math.min(left.y,p.y-24);left.w=right-left.x;left.h=bottom-left.y;}}const right=ls.product.bounds,anchor=220,top=Math.max(anchor-left.y,anchor-right.y),bottom=Math.max(left.y+left.h-anchor,right.y+right.h-anchor),h=top+bottom+30,gap=70,w=left.w+gap+right.w;let markup=additionMarkup(ls.start,q)+(['leaving','rearrangement'].includes(q.topic)?'':`<text x="${ls.start.plus.x}" y="${ls.start.plus.y}" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-size="24" fill="#172532">+</text>`);
 if(showArrows)for(const arrow of placed){const k=arrow.source.id+'>'+arrow.target.key;let route=ls.routes.get(k);if(!route){route=additionRoute(ls.start,arrow.source,arrow.target,q);ls.routes.set(k,route);}markup+=additionArrow(route,arrow.source);}
 if(interactive&&!locked){
  if(selected){markup+=ls.start.targets.map(t=>`<circle fill="#fff" fill-opacity="0" class="a-hit" data-destination="${t.key}" cx="${t.x}" cy="${t.y}" r="18" role="button" tabindex="0" aria-label="Destination: ${esc(t.label)}"/>`).join('');markup+=`<circle class="a-selected" cx="${selected.x}" cy="${selected.y}" r="10" fill="none" stroke="#163d68" stroke-width="1.5"/><g id="a-live"></g>`;}
  else markup+=ls.start.sources.map(s=>`<circle fill="#fff" fill-opacity="0" class="a-hit" data-source="${s.id}" cx="${s.x}" cy="${s.y}" r="13" role="button" tabindex="0" aria-label="${esc(s.label)}"/>`).join('');
 }
 const displayScale=q.kind==='nitro-aromatic'?.78:1,connectorX=q.topic==='proton'?((ls.start.rowExtent.max-left.x)+(left.w+gap+ls.product.rowExtent.min-right.x))/2-23:left.w+12,connectorY=15+top,connector=q.topic==='proton'?'<g class="reaction-equilibrium" role="img" aria-label="Equilibrium"><path d="M '+connectorX+' '+(connectorY-4)+' H '+(connectorX+46)+' L '+(connectorX+38)+' '+(connectorY-10)+' M '+(connectorX+46)+' '+(connectorY+4)+' H '+connectorX+' L '+(connectorX+8)+' '+(connectorY+10)+'" stroke="#172532" stroke-width="1.8" fill="none"/></g>':'<path d="M '+connectorX+' '+connectorY+' H '+(connectorX+46)+' M '+(connectorX+38)+' '+(connectorY-5)+' L '+(connectorX+46)+' '+connectorY+' L '+(connectorX+38)+' '+(connectorY+5)+'" stroke="#172532" stroke-width="1.8" fill="none"/>';return `<svg xmlns="http://www.w3.org/2000/svg" class="addition-canvas${q.kind==='nitro-aromatic'?' aromatic-canvas':q.topic==='proton'?' proton-canvas':q.topic==='rearrangement'?' rearrangement-canvas':''}" width="${w*displayScale}" height="${h*displayScale}" viewBox="0 0 ${w} ${h}" style="width:${w*displayScale}px;max-width:100%" role="group" aria-label="Draw electron-flow arrows on the reactants to form the product shown."><svg id="a-board" x="0" y="${15+top-(anchor-left.y)}" width="${left.w}" height="${left.h}" viewBox="${left.x} ${left.y} ${left.w} ${left.h}" overflow="visible">${markup}</svg>${connector}<svg x="${left.w+gap}" y="${15+top-(anchor-right.y)}" width="${right.w}" height="${right.h}" viewBox="${right.x} ${right.y} ${right.w} ${right.h}" role="img" aria-label="${q.productLabel}">${additionMarkup(ls.product,q)}${['leaving','proton'].includes(q.topic)?`<text x="${ls.product.plus.x}" y="${ls.product.plus.y}" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-size="24" fill="#172532">+</text>`:''}</svg></svg>`;
}
function draw(){const q=current();$('a-drawing').innerHTML=renderReaction(q);const board=$('a-board');board.addEventListener('pointerdown',pointerDown);board.addEventListener('pointermove',pointerMove);board.addEventListener('pointerup',pointerUp);board.addEventListener('pointercancel',()=>{drag=null;});board.addEventListener('keydown',keyDown);$('a-check').disabled=locked;$('a-undo').disabled=locked||!placed.length;$('a-clear').disabled=locked||(!placed.length&&!selected);}
function begin(n=0){index=n;placed=[];selected=null;drag=null;locked=false;const q=current();$('a-count').textContent=`Question ${index+1} of ${questions().length}`;$('a-score').textContent=`Completed: ${done.size} / ${PRACTICE_BANK.length}`;$('a-progress').style.width=100*questions().filter(q=>done.has(q.id)).length/questions().length+'%';$('a-question').value=index;$('a-title').textContent=`Question ${index+1}: ${q.title}`;$('a-prev').disabled=index===0;$('a-next').disabled=index===questions().length-1;tell('');draw();}
function choose(nextLevel){level=nextLevel;document.querySelectorAll('[data-a-level]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.aLevel===level)));$('a-question').innerHTML=questions().map((q,i)=>`<option value="${i}">Question ${i+1}</option>`).join('');begin();}
function selectSource(id){if(locked)return;const source=additionLayout(current()).start.sources.find(s=>s.id===id);if(!source)return;selected=source;drag=null;tell('Choose the destination for this electron pair.');draw();}
function destination(key){if(!selected||locked)return;const target=additionLayout(current()).start.targets.find(t=>t.key===key);if(!target)return;placed.push({source:selected,target});selected=null;drag=null;tell(`${placed.length} arrow${placed.length===1?'':'s'} placed.`);draw();}
function point(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform($('a-board').getScreenCTM().inverse());}
function nearestTarget(p){return additionLayout(current()).start.targets.map(t=>({t,d:dist(t,p)})).filter(x=>x.d<25).sort((a,b)=>a.d-b.d)[0]?.t;}
function pointerDown(e){if(locked||e.button>0)return;if(e.target.dataset.source){const id=e.pointerId,start=point(e);selectSource(e.target.dataset.source);drag={id,start,moved:false};$('a-board').setPointerCapture?.(id);e.preventDefault();}else if(e.target.dataset.destination){destination(e.target.dataset.destination);e.preventDefault();}}
function pointerMove(e){if(!drag||drag.id!==e.pointerId||!selected)return;const p=point(e);if(!drag.moved&&dist(p,drag.start)<5)return;drag.moved=true;const target=nearestTarget(p),ls=additionLayout(current());$('a-live').innerHTML=target?additionArrow(ls.routes.get(selected.id+'>'+target.key)||additionRoute(ls.start,selected,target,current()),selected):additionPreview(selected,p);}
function pointerUp(e){if(!drag||drag.id!==e.pointerId)return;const moved=drag.moved;drag=null;if(moved){const target=nearestTarget(point(e));if(target)destination(target.key);else tell('Release on an atom or bond, or click a destination.');}}
function keyDown(e){if(e.key==='Escape'){selected=null;drag=null;tell('Selection cleared.');draw();return;}if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();if(e.target.dataset.source){selectSource(e.target.dataset.source);$('a-board').querySelector('[data-destination]')?.focus();}else if(e.target.dataset.destination)destination(e.target.dataset.destination);}
function grade(q,arrows){const keys=arrows.map(a=>a.source.key+'>'+a.target.key);return new Set(keys).size===keys.length&&q.moves.length===arrows.length&&answerMoveSets(q).some(plan=>plan.every(m=>arrows.some(a=>a.source.key===locKey(m.from)&&a.target.key===targetForMove(q,m))));}
function check(){if(locked)return;const q=current();selected=null;drag=null;if(grade(q,placed)){locked=true;done.add(q.id);$('a-score').textContent=`Completed: ${done.size} / ${PRACTICE_BANK.length}`;$('a-progress').style.width=100*questions().filter(q=>done.has(q.id)).length/questions().length+'%';tell('Correct. '+q.explanation,'correct');}else{const wrong=placed.find(a=>!goodArrow(q,a));tell('Incorrect—try again. Hint: '+(['leaving','proton','rearrangement'].includes(q.topic)? (wrong?.source.type==='charge'?'A positive charge is not an electron source. ':wrong?.source.type==='atom'?'An atom label is not an electron source. ':'')+(q.competingMoves?.find(option=>wrong?.source.key===locKey(option.move.from)&&wrong?.target.key===targetForMove(q,option.move))?.feedback||q.hint):(wrong?(wrong.source.key==='lp:nu'?'Direct the nucleophilic lone pair to the electrophilic carbon. ':wrong.source.key==='bond:'+keyBond('c',q.piAtom)?'Move the π pair onto the heteroatom, not onto carbon. ':wrong.source.type==='charge'?'A positive charge is not an electron source. Start at a lone pair or bond. ':wrong.source.type==='atom'?'An atom label is not an electron source. Select its lone pair or a bond. ':'That electron pair does not move in this step. '):placed.length>q.moves.length?'Remove any extra or repeated arrows. ':'')+q.hint),'incorrect');}draw();}
if(!globalThis.PRODUCT_PRACTICE_MODE){
;(() => {
const name = 'addition';
const ownBindings=new Set(["$", "PRACTICE_BANK", "additionArrow", "additionHeadGeometry", "additionLayout", "additionMarkup", "additionPreview", "additionRoute", "begin", "cache", "centeredAdditionArrow", "check", "choose", "companionArrowScore", "condensedMethoxyGraph", "current", "destination", "done", "drag", "draw", "grade", "incorrectArrowRoute", "index", "keyDown", "level", "locked", "lonePairTailGap", "mechanismPromptSVG", "nearestTarget", "placed", "point", "pointerDown", "pointerMove", "pointerUp", "questions", "renderReaction", "selectSource", "selected", "tell", "visibleAdditionBondScore", "visibleArrowSamples", "visibleLonePairScore"]);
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

$('a-check').addEventListener('click',check);$('a-hint').addEventListener('click',()=>tell('Hint: '+current().hint));$('a-undo').addEventListener('click',()=>{placed.pop();selected=null;drag=null;tell('Last arrow removed.');draw();});$('a-clear').addEventListener('click',()=>{placed=[];selected=null;drag=null;tell('Arrows cleared.');draw();});$('a-prev').addEventListener('click',()=>{if(index>0)begin(index-1);});$('a-next').addEventListener('click',()=>{if(index<questions().length-1)begin(index+1);});$('a-question').addEventListener('change',e=>begin(Number(e.target.value)));document.querySelectorAll('[data-a-level]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.aLevel)));
if(globalThis.__ADDITION_TEST__)globalThis.additionApi={incorrectArrowRoute,lonePairTailGap,additionHeadGeometry,additionLayout,renderReaction,grade,choose,begin,selectSource,destination,check,getState:()=>({placed,selected,locked,level,index}),getBank:()=>PRACTICE_BANK};
choose('easy');

}

function mechanismPromptSVG(q){
 const ls=additionLayout(q),layout=ls.start,bounds={...layout.bounds},include=p=>{const right=Math.max(bounds.x+bounds.w,p.x+18),bottom=Math.max(bounds.y+bounds.h,p.y+18);bounds.x=Math.min(bounds.x,p.x-18);bounds.y=Math.min(bounds.y,p.y-18);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;};
 let markup=additionMarkup(layout,q);
 if(layout.plus)markup+=`<text x="${layout.plus.x}" y="${layout.plus.y}" font-family="Arial,sans-serif" font-size="24" text-anchor="middle" dominant-baseline="central" fill="#172532">+</text>`;
 for(const m of q.moves){const source=layout.sources.find(s=>s.key===locKey(m.from)),target=layout.targets.find(t=>t.key===targetForMove(q,m)),route=ls.routes.get(source.id+'>'+target.key)||additionRoute(layout,source,target,q);for(const p of [route.start,...route.points,route.e,...route.wings])include(p);markup+=additionArrow(route,source);}
 return `<svg class="product-prompt-svg" xmlns="http://www.w3.org/2000/svg" viewBox="${bounds.x-18} ${bounds.y-18} ${bounds.w+36} ${bounds.h+36}" role="img" aria-label="Starting structures with the electron-pair arrows for one elementary step">${markup}</svg>`;
}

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

