'use strict';
if(location.pathname.endsWith("/alcohols.html")){
;
/* startup */
var PRODUCT_PRACTICE_MODE=true;
;
/* addition-bank.js */
/* One elementary nucleophilic addition step. Products are derived from electron-pair moves. */
const clone=x=>JSON.parse(JSON.stringify(x)),keyBond=(a,b)=>[a,b].sort().join('~');
const LP=id=>({type:'lp',id}),BD=(a,b)=>({type:'bond',a,b}),move=(from,to)=>({from,to});
function formal(g,a){if(a.element==='R')return 0;return {H:1,C:4,N:5,O:6,Cl:7,Br:7,I:7}[a.element]-2*a.lp-a.h-g.bonds.filter(b=>b.a===a.id||b.b===a.id).reduce((s,b)=>s+b.order,0);}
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
if(typeof module!=='undefined')module.exports={ADDITION_BANK,formal,apply,keyBond};

;
/* products-core.js */
/* Molecular answers are marked by chemistry, independently of drawing coordinates. */
(()=>{
'use strict';
const copy=x=>JSON.parse(JSON.stringify(x)),key=(a,b)=>[a,b].sort().join('~'),electrons={H:1,C:4,N:5,O:6,Cl:7,Br:7,I:7};
function bondOrder(g,id){return g.bonds.filter(b=>b.a===id||b.b===id).reduce((n,b)=>n+b.order,0);}
function hydrogens(g,a){if(a.element==='H'||a.element==='Ph')return 0;const capacity=a.element==='C'?4-Math.abs(a.charge||0):a.element==='N'?3+(a.charge||0):a.element==='O'?2+(a.charge||0):1+(a.charge||0);return Math.max(0,capacity-bondOrder(g,a.id));}
function fromChemical(g){return {atoms:g.atoms.map(a=>({id:a.id,element:a.element==='R'?a.label==='Me'?'C':a.label:a.element,charge:a.element==='R'?0:formal(g,a),x:a.x,y:a.y})),bonds:g.bonds.map(b=>({a:b.a,b:b.b,order:b.order}))};}
function normalized(g){
 const bonds=g.bonds.map(b=>({...b})),atoms=g.atoms.map(a=>({...a,h:hydrogens(g,a),charge:a.charge||0})),byId=new Map(atoms.map(a=>[a.id,a])),removed=new Set();
 for(const a of atoms.filter(a=>a.element==='H'&&!a.charge)){const attached=bonds.filter(b=>b.a===a.id||b.b===a.id);if(attached.length===1&&attached[0].order===1){const neighbor=byId.get(attached[0].a===a.id?attached[0].b:attached[0].a);if(neighbor.element!=='H'&&neighbor.element!=='Ph'){neighbor.h++;removed.add(a.id);}}}
 return {atoms:atoms.filter(a=>!removed.has(a.id)),bonds:bonds.filter(b=>!removed.has(b.a)&&!removed.has(b.b))};
}
function chemicalExpected(g){
 // Retain the specified hydrogen counts before folding explicitly drawn H atoms.
 const atoms=g.atoms.map(a=>({id:a.id,element:a.element==='R'?(a.label==='Me'?'C':a.label):a.element,charge:a.element==='R'?0:formal(g,a),h:a.element==='R'?(a.label==='Me'?3:0):a.h||0,x:a.x,y:a.y})),bonds=g.bonds.map(b=>({...b})),byId=new Map(atoms.map(a=>[a.id,a])),removed=new Set();
 for(const a of atoms.filter(a=>a.element==='H'&&!a.charge)){const attached=bonds.filter(b=>b.a===a.id||b.b===a.id);if(attached.length===1&&attached[0].order===1){const neighbor=byId.get(attached[0].a===a.id?attached[0].b:attached[0].a);if(neighbor.element!=='H'&&neighbor.element!=='Ph'){neighbor.h++;removed.add(a.id);}}}
 return {atoms:atoms.filter(a=>!removed.has(a.id)),bonds:bonds.filter(b=>!removed.has(b.a)&&!removed.has(b.b))};
}
function components(g){const remaining=new Set(g.atoms.map(a=>a.id)),out=[];while(remaining.size){const start=remaining.values().next().value,ids=new Set([start]),queue=[start];remaining.delete(start);while(queue.length){const id=queue.shift();for(const b of g.bonds.filter(b=>b.a===id||b.b===id)){const other=b.a===id?b.b:b.a;if(remaining.has(other)){remaining.delete(other);ids.add(other);queue.push(other);}}}out.push({atoms:g.atoms.filter(a=>ids.has(a.id)),bonds:g.bonds.filter(b=>ids.has(b.a)&&ids.has(b.b))});}return out;}
function label(a){return [a.element,a.charge||0,a.h||0].join(':');}
function isomorphic(a,b){
 if(a.atoms.length!==b.atoms.length||a.bonds.length!==b.bonds.length)return false;
 const maps=g=>{const adj=new Map(g.atoms.map(a=>[a.id,new Map()]));for(const e of g.bonds){adj.get(e.a).set(e.b,e.order);adj.get(e.b).set(e.a,e.order);}return adj;},aa=maps(a),bb=maps(b),signature=(g,adj,atom)=>label(atom)+'/'+[...adj.get(atom.id).values()].sort().join(','),as=a.atoms.map(x=>signature(a,aa,x)),bs=b.atoms.map(x=>signature(b,bb,x));
 if([...as].sort().join('|')!==[...bs].sort().join('|'))return false;
 const order=a.atoms.map((atom,i)=>({atom,i})).sort((x,y)=>bs.filter(s=>s===as[x.i]).length-bs.filter(s=>s===as[y.i]).length||aa.get(y.atom.id).size-aa.get(x.atom.id).size),mapped=new Map(),used=new Set();
 function visit(n){if(n===order.length)return true;const{atom,i}=order[n];for(let j=0;j<b.atoms.length;j++){const target=b.atoms[j];if(used.has(target.id)||as[i]!==bs[j])continue;let ok=true;for(const[id,to]of mapped)if((aa.get(atom.id).get(id)||0)!==(bb.get(target.id).get(to)||0)){ok=false;break;}if(!ok)continue;mapped.set(atom.id,target.id);used.add(target.id);if(visit(n+1))return true;mapped.delete(atom.id);used.delete(target.id);}return false;}
 return visit(0);
}
function inventory(g){const counts={};for(const a of g.atoms){counts[a.element]=(counts[a.element]||0)+1;if(a.h)counts.H=(counts.H||0)+a.h;}return Object.keys(counts).sort().map(k=>k+counts[k]).join(',');}
function validation(g){
 const ids=new Set();for(const a of g.atoms){if(ids.has(a.id))return'Duplicate atom.';ids.add(a.id);if(!['C','O','N','H','Cl','Br','I','Ph'].includes(a.element))return'Choose an atom from the toolbar.';if(a.element==='Ph'&&a.charge)return'Ph represents a neutral phenyl group. Place a charge on the appropriate atom.';if(!Number.isInteger(a.charge||0)||Math.abs(a.charge||0)>1)return'This set uses formal charges of +1, 0 or −1.';}
 const seen=new Set();for(const b of g.bonds){if(b.a===b.b||!ids.has(b.a)||!ids.has(b.b)||![1,2,3].includes(b.order)||seen.has(key(b.a,b.b)))return'Check the bonds in your drawing.';seen.add(key(b.a,b.b));}
 for(const a of g.atoms){const bo=bondOrder(g,a.id),capacity=a.element==='Ph'?1:a.element==='H'?(a.charge?0:1):a.element==='C'?4-Math.abs(a.charge||0):a.element==='N'?3+(a.charge||0):a.element==='O'?2+(a.charge||0):1+(a.charge||0);if(bo>capacity)return`Check the valence of ${a.element}: it has too many bonds for its charge.`;}
 return'';
}
function check(q,drawing){
 if(!drawing.atoms.length)return{correct:false,message:q.mainProductOnly?'Draw the main product before checking.':'Draw the product/s before checking.'};const invalid=validation(drawing);if(invalid)return{correct:false,message:invalid};
 const actual=normalized(drawing),expected=chemicalExpected(q.product);if(isomorphic(actual,expected))return{correct:true,message:'Correct. '+q.explanation};
 const charge=g=>g.atoms.reduce((sum,a)=>sum+(a.charge||0),0);
 if(charge(actual)!==charge(expected))return{correct:false,message:q.mainProductOnly?'Check the formal charges on the main product. The other species will be added automatically.':'Check the formal charges. Total charge must be conserved across this step.'};
 if(inventory(actual)!==inventory(expected))return{correct:false,message:q.mainProductOnly?'Draw only the main product, with the correct atoms and hydrogens. Leave out counterions and small by-products; these are added automatically.':'Check that every atom and hydrogen is present in the products. Hydrogens are added automatically from each atom’s bonds and formal charge.'};
 if(components(actual).length!==components(expected).length)return{correct:false,message:q.mainProductOnly?'Draw just the main product. The remaining species appear once it is correct.':'Check how many separate products form. Include the leaving group or the other proton-transfer product where applicable.'};
 return{correct:false,message:'Check the bonds and the positions of the charges. Follow every shown arrow, including any change in bond order.'};
}
// The drawing task follows the substrate; small coproducts remain part of the
// balanced answer but are supplied only after the student's main product is right.
function forDrawing(q){
 const parts=components(q.product),organic=id=>parts.find(c=>c.atoms.some(a=>a.id===id)&&c.atoms.some(a=>a.element==='C'||a.element==='R'));
 const chosen=q.drawingProductAnchor?parts.find(c=>c.atoms.some(a=>a.id===q.drawingProductAnchor)):q.topic==='proton'?(organic(q.acid||'acid')||parts.find(c=>c.atoms.some(a=>a.id===(q.donor||'base')))):parts.find(c=>c.atoms.some(a=>a.id===(q.acceptor||'c')));
 if(!chosen)throw Error('Missing main drawing product: '+q.id);
 return{...q,product:copy(chosen),mainProductOnly:true};
}
function checkMain(q,drawing){return check(forDrawing(q),drawing);}
// Measure what is actually visible, including label width, lone pairs and charges.
function visualBounds(g,layout){
 const ids=new Set(g.atoms.map(a=>a.id));if(!layout&&typeof layoutGraph==='function')layout=layoutGraph(display(g),7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true});
 const atoms=layout?layout.atoms.filter(a=>ids.has(a.id)):display(g).atoms.filter(a=>!a.hidden).map(a=>({...a,left:a.condensedMe?31:20,right:a.condensedMe?50:20,halfH:15})),pairs=layout?layout.sources.filter(a=>a.type==='lp'&&ids.has(a.owner)):[],charges=layout?layout.charges.filter(a=>ids.has(a.owner)):[],xs=atoms.flatMap(a=>[a.x-a.left,a.x+a.right]).concat(pairs.flatMap(a=>[a.x-6,a.x+6]),charges.flatMap(a=>[a.x-9,a.x+9])),ys=atoms.flatMap(a=>[a.y-a.halfH,a.y+a.halfH]).concat(pairs.flatMap(a=>[a.y-6,a.y+6]),charges.flatMap(a=>[a.y-9,a.y+9]));
 const pi=g.bonds.find(b=>b.order===2&&[b.a,b.b].every(id=>g.atoms.find(a=>a.id===id)?.element==='C')),baseline=pi?(g.atoms.find(a=>a.id===pi.a).y+g.atoms.find(a=>a.id===pi.b).y)/2:(Math.min(...atoms.map(a=>a.y))+Math.max(...atoms.map(a=>a.y)))/2;
 return{left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...ys),bottom:Math.max(...ys),baseline};
}
function completeDrawing(q,drawing){
 const main=forDrawing(q),mainIds=new Set(main.product.atoms.map(a=>a.id)),extras=components(q.product).filter(c=>!c.atoms.some(a=>mainIds.has(a.id))),out=copy(drawing);
 const lengths=drawing.bonds.map(b=>{const a=drawing.atoms.find(a=>a.id===b.a),n=drawing.atoms.find(a=>a.id===b.b);return Math.hypot(a.x-n.x,a.y-n.y);}).filter(n=>n>10).sort((a,b)=>a-b),scale=(lengths.length?lengths[Math.floor(lengths.length/2)]:80)/110;
 const gap=Math.max(90,90*scale),mainBox=visualBounds(out);let edge=mainBox.right+gap;const cy=mainBox.baseline;
 extras.forEach((part,i)=>{const raw=fromChemical(part);raw.bonds=copy(part.bonds);const implicit=new Set(raw.atoms.filter(a=>a.element==='H'&&!a.charge&&raw.bonds.some(b=>(b.a===a.id||b.b===a.id)&&b.order===1&&raw.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a)).element!=='H')).map(a=>a.id));raw.atoms=raw.atoms.filter(a=>!implicit.has(a.id));raw.bonds=raw.bonds.filter(b=>!implicit.has(b.a)&&!implicit.has(b.b));for(const a of raw.atoms){a.x*=scale;a.y*=scale;}const box=visualBounds(raw),dx=edge-box.left,dy=cy-box.baseline,ids=new Map();for(const a of raw.atoms){let id='auto-'+i+'-'+a.id;while(out.atoms.some(n=>n.id===id))id+='-';ids.set(a.id,id);a.id=id;a.x+=dx;a.y+=dy;}for(const b of raw.bonds){b.a=ids.get(b.a);b.b=ids.get(b.b);if(b.stereoFrom)b.stereoFrom=ids.get(b.stereoFrom);}out.atoms.push(...raw.atoms);out.bonds.push(...raw.bonds);edge=box.right+dx+gap;});
 return out;
}
function display(g){
 const graph={atoms:g.atoms.map(a=>{const h=hydrogens(g,a),bo=bondOrder(g,a.id),lp=a.element==='Ph'?0:(electrons[a.element]-(a.charge||0)-bo-h)/2;return{id:a.id,element:a.element==='Ph'?'R':a.element,label:a.element==='Ph'?'Ph':a.element,x:a.x,y:a.y,h,lp,skeletal:a.element==='C'&&bo>0,arrowGap:a.element==='C'?10:5,hideLonePairs:!Number.isInteger(lp)||lp<0||['O','N'].includes(a.element)&&(a.charge||0)>0,pairPadding:['Cl','Br','I'].includes(a.element)?3:undefined};}),bonds:copy(g.bonds)};
 for(const a of graph.atoms.filter(a=>a.element==='O'||a.element==='N')){const methyls=graph.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>graph.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a))).filter(n=>n.element==='C'&&hydrogens(g,g.atoms.find(x=>x.id===n.id))===3&&bondOrder(g,n.id)===1);if(methyls.length){if(a.element==='O'&&methyls.length===1){a.condensedMe=true;}else{const label=(a.h?'H'+(a.h>1?a.h:''):'')+'Me'+(methyls.length>1?methyls.length:'');const visible=graph.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>graph.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a))).filter(n=>!methyls.includes(n));if(visible.reduce((sum,n)=>sum+n.x-a.x,0)>0)a.condensedPrefix=label;else a.condensedSuffix=label;}for(const m of methyls)m.hidden=true;}if(a.element==='N'&&(g.atoms.find(n=>n.id===a.id).charge||0)>0)a.positiveChargeClearN=true;}
 return graph;
}
const api={copy,key,hydrogens,bondOrder,fromChemical,normalized,chemicalExpected,components,isomorphic,inventory,validation,check,forDrawing,checkMain,completeDrawing,visualBounds,display};globalThis.ProductChem=api;if(typeof module!=='undefined')module.exports=api;
})();

;
/* geometry.js */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pretty=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]).replace(/\+/g,'⁺');
const chemistryTopic=q=>q.chemistryTopic||q.topic;
const locKey=l=>l.type==='lp'?'lp:'+l.id:'bond:'+keyBond(l.a,l.b);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function labelWidth(text){return [...text].reduce((n,c)=>n+(/\d/.test(c)?9:/[()]/.test(c)?8:c===c.toLowerCase()?12:17),0)}
function chemicalText(text){return esc(text).replace(/(\d+)/g,'<tspan baseline-shift="sub" font-size="17">$1</tspan>')}
function orientedGroupLabel(label,neighborX,groupX){
 if(neighborX<=groupX)return label;
 return ({CH3:'H3C',CH2CH3:'CH3CH2',CH2CH2CH3:'CH3CH2CH2','CH(CH3)2':'(CH3)2HC'}[label]||label);
}
function rectRadius(a,dx,dy,pad=0){const len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;return Math.min(Math.abs(ux)>1e-6?((ux<0?a.left:a.right)+pad)/Math.abs(ux):Infinity,Math.abs(uy)>1e-6?(a.halfH+pad)/Math.abs(uy):Infinity)}
function bondLabelRadius(a,dx,dy){if(a.compactOxygenBond)return 1/Math.sqrt((dx/10.5)**2+(dy/12)**2)+3;return rectRadius(a,dx,dy,5);}
function bondSegments(b){if(b.ringCenter&&b.order===2){const mid={x:(b.start.x+b.end.x)/2,y:(b.start.y+b.end.y)/2},sign=((b.ringCenter.x-mid.x)*(-b.uy)+(b.ringCenter.y-mid.y)*b.ux)>0?1:-1,ox=-b.uy*7*sign,oy=b.ux*7*sign;const ta=b.start.skeletal?0:bondLabelRadius(b.start,b.ux,b.uy),tb=b.end.skeletal?0:bondLabelRadius(b.end,-b.ux,-b.uy);return [{a:{x:b.start.x+b.ux*ta,y:b.start.y+b.uy*ta},b:{x:b.end.x-b.ux*tb,y:b.end.y-b.uy*tb},off:0},{a:{x:b.start.x+b.ux*Math.max(12,ta+8)+ox,y:b.start.y+b.uy*Math.max(12,ta+8)+oy},b:{x:b.end.x-b.ux*Math.max(12,tb+8)+ox,y:b.end.y-b.uy*Math.max(12,tb+8)+oy},off:7*sign}];}const ta=b.start.skeletal?0:bondLabelRadius(b.start,b.ux,b.uy),tb=b.end.skeletal?0:bondLabelRadius(b.end,-b.ux,-b.uy);return(b.order===1?[0]:b.order===2?[-5,5]:[-7,0,7]).map(off=>({a:{x:b.start.x+b.ux*ta-b.uy*off,y:b.start.y+b.uy*ta+b.ux*off},b:{x:b.end.x-b.ux*tb-b.uy*off,y:b.end.y-b.uy*tb+b.ux*off},off}))}
function coreRadius(a,angle){if(a.skeletal)return a.arrowGap??6;const halfW=a.element.length===2?16:10,halfH=13,gap=a.arrowGap??3,dx=Math.cos(angle),dy=Math.sin(angle);return Math.min(Math.abs(dx)>1e-7?(halfW+gap)/Math.abs(dx):Infinity,Math.abs(dy)>1e-7?(halfH+gap)/Math.abs(dy):Infinity)}
function LPsvg(s){const dx=(s.orthogonal?-Math.round(Math.sin(s.angle)):-Math.sin(s.angle))*3.6,dy=(s.orthogonal?Math.round(Math.cos(s.angle)):Math.cos(s.angle))*3.6;return `<g class="lone-pair"><circle cx="${s.x-dx}" cy="${s.y-dy}" r="2.25"/><circle cx="${s.x+dx}" cy="${s.y+dy}" r="2.25"/></g>`}
function markRingBonds(g){for(const bond of g.bonds){const queue=[[bond.a]],seen=new Set([bond.a]);let path;while(queue.length&&!path){const p=queue.shift(),id=p.at(-1);for(const b of g.bonds){if(b===bond||b.a!==id&&b.b!==id)continue;const next=b.a===id?b.b:b.a;if(next===bond.b){path=[...p,next];break;}if(!seen.has(next)){seen.add(next);queue.push([...p,next]);}}}if(path){const atoms=path.map(id=>g.atoms.find(a=>a.id===id));bond.ringCenter={x:atoms.reduce((n,a)=>n+a.x,0)/atoms.length,y:atoms.reduce((n,a)=>n+a.y,0)/atoms.length};}}}
function layoutGraph(g,pairPadding=8.5,options={}){
g={...g,bonds:g.bonds.map(b=>({...b}))};markRingBonds(g);
const atoms=g.atoms.map(n=>{const a={...n};const neighbors=g.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>g.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a)));a.hSide=neighbors.reduce((s,n)=>s+n.x-a.x,0)>=0?-1:1;a.halfH=15;if(a.element==='R'){a.displayLabel=orientedGroupLabel(a.label,neighbors[0]?.x??a.x,a.x);a.left=a.right=labelWidth(a.displayLabel)/2}else{a.left=a.right=a.element.length===2?16:11;if(a.h){if(a.hSide<0)a.left+=a.h>1?29:20;else a.right+=a.h>1?29:20}}if(a.skeletal){a.left=a.right=a.halfH=0;}else if(a.displayCarbon){a.left=a.right=labelWidth(a.displayCarbon)/2;}if(a.condensedMe){a.condensedMeSide=neighbors.filter(n=>!n.hidden).some(n=>n.x>a.x+1)?-1:1;if(a.h&&!a.hAbove){a.hSide=-a.condensedMeSide;a.left=a.right=a.element.length===2?16:11;if(a.hSide<0)a.left+=a.h>1?29:20;else a.right+=a.h>1?29:20;}if(a.condensedMeSide<0)a.left=50;else a.right=50;}if(a.condensedSuffix){a.hSide=1;a.left=11;a.right=13+labelWidth(a.condensedSuffix);}if(a.condensedPrefix){a.hSide=-1;a.left=13+labelWidth(a.condensedPrefix);a.right=11;}if(a.hAbove){a.left=a.right=a.element.length===2?16:11;a.halfH=15;}if(a.condensedAlcohol){a.condensedMeSide=-1;a.left=50;a.right=33;}a.compactOxygenBond=options.compactOxygenBonds&&a.element==='O'&&!a.h&&!a.condensedMe&&!a.condensedAlcohol;a.charge=formal(g,n);a.directions=neighbors.map(n=>a.condensedAlcohol&&n.element==='H'?0:(a.condensedMe||a.condensedSuffix||a.condensedPrefix)&&n.hidden?(a.condensedMeSide<0||a.condensedPrefix?Math.PI:0):Math.atan2(n.y-a.y,n.x-a.x));if(a.h&&!a.skeletal&&!a.displayCarbon)a.directions.push(a.hAbove?(a.hLabelDy>0?Math.PI/2:-Math.PI/2):a.hSide<0?Math.PI:0);return a}).filter(a=>!a.hidden);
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
const ARROW_HEAD_LENGTH=20,ARROW_HEAD_HALF_WIDTH=8;
function routeArrow(l,s,target,q){
 // Reuse obstacle geometry for every candidate curve; none changes during routing.
 const pairs=l.sources.filter(a=>a.type==='lp'),otherPairs=pairs.filter(a=>a.id!==s.id),obstacles=l.bonds.map(b=>({key:b.key,segments:bondSegments(b)})),sourceSegments=s.bond?bondSegments(s.bond):[],condensedOwners=new Set(l.atoms.filter(a=>a.condensedMe).map(a=>a.id));
 const source=s,resonance=chemistryTopic(q)==='resonance';let best;const direct=Math.atan2(s.y-target.y,s.x-target.x);
 const hardResonance=chemistryTopic(q)==='resonance'&&q.level==='hard';
 const angles=target.approachAngles|| (target.atom?[direct,direct-.7,direct+.7,direct-1.2,direct+1.2,-Math.PI/2,Math.PI/2,0,Math.PI]:[Math.atan2(target.bond.ux,-target.bond.uy),Math.atan2(-target.bond.ux,target.bond.uy)]);
 const startDirections=s.type==='lp'?(target.startAngles||[s.angle,s.angle-.75,s.angle+.75]).map(a=>({x:Math.cos(a),y:Math.sin(a)})):[{x:s.bond.uy,y:-s.bond.ux},{x:-s.bond.uy,y:s.bond.ux}];
 for(const angle of angles){const out={x:Math.cos(angle),y:Math.sin(angle)},radius=target.atom?coreRadius(target.atom,angle):(target.arrowGap??(resonance?(target.bond.order===1?5:target.bond.order===2?10:12):2.5)),e={x:target.x+out.x*radius,y:target.y+out.y*radius};
 const leadChoices=target.leadChoices||(target.approachAngles?[50,92,160,240,320]:hardResonance?[38,58,82,108,135]:[32,50,70,92]),endChoices=target.endChoices||(target.approachAngles?[70,115,160,220,280]:hardResonance?[58,82,108,135]:[50,70,92,115]);
 for(const startDirection of startDirections)for(const lead of leadChoices)for(const endLead of endChoices){
 let startGap=resonance?(source.type==='lp'?7:5):0;if(resonance&&source.type==='bond')while(startGap<25&&sourceSegments.some(seg=>segmentDistance({x:source.x+startDirection.x*startGap,y:source.y+startDirection.y*startGap},seg.a,seg.b)<5-1e-8))startGap+=4;const s={...source,x:source.x+startDirection.x*startGap,y:source.y+startDirection.y*startGap};
 const c1={x:s.x+startDirection.x*lead,y:s.y+startDirection.y*lead},c2={x:e.x+out.x*endLead,y:e.y+out.y*endLead};let score=(lead+endLead)*.012;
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
 const tx=(e.x-c2.x)/endLead,ty=(e.y-c2.y)/endLead;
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
   const h=hydrogens[0],angle=Math.atan2(heavy[0].y-a.y,heavy[0].x-a.x),choices=[angle+2*Math.PI/3,angle-2*Math.PI/3],direction=choices.sort((x,y)=>Math.sin(y)-Math.sin(x))[0],length=dist(a,h);h.x=a.x+Math.cos(direction)*length;h.y=a.y+Math.sin(direction)*length;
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
 const display=acidDisplayGraph(g,false,true);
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
function acidSeparators(layout,graph){
 const ranges=['base','acid'].map(root=>{const ids=new Set(),queue=[root];while(queue.length){const id=queue.shift();if(ids.has(id))continue;ids.add(id);for(const b of graph.bonds)if(b.a===id||b.b===id)queue.push(b.a===id?b.b:b.a);}
 const atoms=layout.atoms.filter(a=>ids.has(a.id)),pairs=layout.sources.filter(s=>s.type==='lp'&&ids.has(s.owner)),charges=layout.charges.filter(c=>ids.has(c.owner));
 return {left:Math.min(...atoms.map(a=>a.x-a.left),...pairs.map(s=>s.x-6),...charges.map(c=>c.x-9)),right:Math.max(...atoms.map(a=>a.x+a.right),...pairs.map(s=>s.x+6),...charges.map(c=>c.x+9))};}).sort((a,b)=>a.left-b.left);
 layout.compounds=ranges;layout.plus={x:(ranges[0].right+ranges[1].left)/2,y:180};
}
function layouts(q){if(layoutCache.has(q.id))return layoutCache.get(q.id);const acid=chemistryTopic(q)==='acid',resonance=chemistryTopic(q)==='resonance',styled=acid||resonance,startGraph=acid?spaceAcidCompounds(acidDisplayGraph(q.start)):resonance?resonanceDisplayGraph(q.start):q.start,productGraph=acid?spaceAcidCompounds(acidDisplayGraph(q.product,true)):resonance?resonanceDisplayGraph(q.product,startGraph):q.product,options=styled?{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,cardinalPairs:true}:{},start=layoutGraph(startGraph,styled?7:8.5,options),product=layoutGraph(productGraph,styled?7:8.5,options),routes=new Map();if(chemistryTopic(q)==='acid'){acidSeparators(start,startGraph);acidSeparators(product,productGraph);}const all=[start.bounds,product.bounds];for(const s of start.sources){const m=sourceMoves(q,s)[0];if(!m)continue;const t=start.targets.find(t=>t.key===targetForMove(q,m));if(!t)throw Error('No target '+q.id);const r=routeArrow(start,s,t,q);routes.set(s.id+'>'+t.key,r);const pts=[s,...r.points,r.e];all.push({x:Math.min(...pts.map(p=>p.x))-15,y:Math.min(...pts.map(p=>p.y))-15,w:Math.max(...pts.map(p=>p.x))-Math.min(...pts.map(p=>p.x))+30,h:Math.max(...pts.map(p=>p.y))-Math.min(...pts.map(p=>p.y))+30})}let x=Math.min(...all.map(b=>b.x)),y=Math.min(...all.map(b=>b.y)),right=Math.max(...all.map(b=>b.x+b.w)),bottom=Math.max(...all.map(b=>b.y+b.h));if(acid){x=Math.min(0,x);right=Math.max(700,right);}const view={x,y,w:right-x,h:bottom-y};const result={start,product,routes,view};layoutCache.set(q.id,result);return result}
function molecule(l,q){let html='';for(const b of l.bonds)for(const segment of bondSegments(b))html+=`<line class="bond" x1="${segment.a.x}" y1="${segment.a.y}" x2="${segment.b.x}" y2="${segment.b.y}"/>`;

for(const a of l.atoms){if(a.skeletal)continue;if(a.displayCarbon){html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${esc(a.displayCarbon)}</text>`;continue;}if(a.element==='R'){html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${chemicalText(a.displayLabel||a.label)}</text>`}else{html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${a.element}</text>`;if(a.condensedMe)html+=`<text class="atom-label" style="text-anchor:${a.condensedMeSide<0?'end':'start'}" x="${a.x+a.condensedMeSide*13}" y="${a.y}">Me</text>`;if(a.condensedAlcohol)html+=`<text class="atom-label" style="text-anchor:start" x="${a.x+13}" y="${a.y}">H</text>`;if(a.condensedPrefix)html+=`<text class="atom-label" style="text-anchor:end" x="${a.x-13}" y="${a.y}">${chemicalText(a.condensedPrefix)}</text>`;if(a.condensedSuffix)html+=`<text class="atom-label" style="text-anchor:start" x="${a.x+13}" y="${a.y}">${chemicalText(a.condensedSuffix)}</text>`;else if(!a.condensedPrefix&&a.hAbove)html+=`<text class="atom-label" x="${a.x}" y="${a.y+(a.hLabelDy??-29)}">H${a.h>1?`<tspan baseline-shift="sub" font-size="17">${a.h}</tspan>`:''}</text>`;else if(!a.condensedPrefix&&a.h)html+=`<text class="atom-label" style="text-anchor:${a.hSide<0?'end':'start'}" x="${a.x+a.hSide*13}" y="${a.y}">H${a.h>1?`<tspan baseline-shift="sub" font-size="17">${a.h}</tspan>`:''}</text>`}}
html+=l.sources.filter(s=>s.type==='lp').map(LPsvg).join('');html+=l.charges.map(c=>`<g class="charge-symbol" data-charge-owner="${esc(c.owner)}" role="img" aria-label="${c.value>0?'Positive':'Negative'} formal charge on ${esc(l.atoms.find(a=>a.id===c.owner).element)}"><circle cx="${c.x}" cy="${c.y}" r="8.5"/><path d="M${c.x-3.8} ${c.y} H${c.x+3.8}${c.value>0?` M${c.x} ${c.y-3.8} V${c.y+3.8}`:''}"/></g>`).join('');if(chemistryTopic(q)==='acid')html+=`<text class="reaction-plus" x="${l.plus?.x??295}" y="${l.plus?.y??180}">+</text>`;return html}
function relationArrow(acid){return `<svg viewBox="0 0 48 30" aria-hidden="true">${acid?'<path d="M4 10 H44 L36 4 M44 20 H4 L12 26" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="butt" stroke-linejoin="miter"/>':'<path d="M10 15 H38" fill="none" stroke="#111" stroke-width="1.8"/><path d="M3 15 L13 11 L11 15 L13 19 Z M45 15 L35 11 L37 15 L35 19 Z" fill="#111"/>'}</svg>`}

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
 const v=ls.view,acid=chemistryTopic(q)==='acid',gap=acid?0:130,total=2*v.w+gap,styled=acid||chemistryTopic(q)==='resonance',size=styled?`class="reaction-canvas practice-reaction acid-reaction" style="width:${acid?'100%':total*.82+'px'};height:${v.h*.82}px"`:'class="reaction-canvas"';
 const center=acid?ls.start.plus.y-v.y:v.h/2;
 const arrowX=acid&&ls.start.compounds&&ls.product.compounds?(ls.start.compounds[1].right-v.x+v.w+ls.product.compounds[0].left-v.x)/2:v.w+gap/2;
 // One shared coordinate system keeps bonds, electron arrows and separators together.
 const connector=relationArrow(acid).replace(/<svg[^>]*>/,`<g class="scheme-connector" transform="translate(${arrowX-28.8} ${center-18}) scale(1.2)" aria-hidden="true">`).replace('</svg>','</g>');
 $('drawing').innerHTML=`<svg ${size} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${v.h}" role="group" aria-label="${esc(q.title)}"><g id="board" transform="translate(${-v.x} ${-v.y})" role="group" aria-label="Starting structure: answer here">${startMarkup}</g>${connector}<g transform="translate(${v.w+gap-v.x} ${-v.y})" role="img" aria-label="Target structure">${molecule(ls.product,q)}</g></svg>`;
 $('product-drawing').innerHTML='';
}

;
/* alcohol-bank.js */
/* Alcohol deprotonation: the carbon skeleton is preserved; no covalent O–metal bond. */
(()=>{'use strict';const P=ProductChem,cp=P.copy,bank=[];
function atom(g,id,element,x,y,charge=0){g.atoms.push({id,element,x,y,charge});}function bond(g,a,b,order=1){g.bonds.push({a,b,order});}
function chain(n,oh,branch=-1,length=0){const g={atoms:[],bonds:[]};for(let i=0;i<n;i++){atom(g,'c'+i,'C',i*95.2628,i%2?-55:0);if(i)bond(g,'c'+(i-1),'c'+i);}const c=g.atoms[oh],dy=oh%2?-110:110;atom(g,'acid','O',c.x,c.y+dy);bond(g,c.id,'acid');if(branch>=0){const b=g.atoms[branch],sign=(branch%2?-1:1)*(branch===oh?-1:1);for(let j=0;j<length;j++){atom(g,'branch'+j,'C',b.x+(j?95.2628:0),b.y+sign*(j?165:110));bond(g,j?'branch'+(j-1):b.id,'branch'+j);}}return g;}
function ring(n,side,methyl){const g={atoms:[],bonds:[]},r=110/(2*Math.sin(Math.PI/n));for(let i=0;i<n;i++){const t=-Math.PI/2+i*2*Math.PI/n;atom(g,'c'+i,'C',r*Math.cos(t),r*Math.sin(t));if(i)bond(g,'c'+(i-1),'c'+i);}bond(g,'c'+(n-1),'c0');let owner='c0';for(let i=0;i<side;i++){const a=g.atoms.find(a=>a.id===owner);atom(g,'side'+i,'C',a.x+95.2628,a.y-55);bond(g,owner,'side'+i);owner='side'+i;}const a=g.atoms.find(a=>a.id===owner);atom(g,'acid','O',a.x,a.y-110);bond(g,owner,'acid');if(methyl){const c=g.atoms[2],t=Math.atan2(c.y,c.x);atom(g,'methyl','C',c.x+110*Math.cos(t),c.y+110*Math.sin(t));bond(g,'c2','methyl');}return g;}
function add(level,start){const i=bank.filter(q=>q.level===level).length,metal=['Na','K','Li','Na','K'][i%5],reagent=['NaH','K','Li','Na','KH'][i%5],product=cp(start);product.atoms.find(a=>a.id==='acid').charge=-1;bank.push({id:'alkoxide-'+level+'-'+i,level,start,product,metal,reagent,explanation:'Deprotonation replaces O–H with O⁻; the carbon skeleton stays unchanged. '+metal+'⁺ is a separate counterion, not covalently bonded to oxygen.',hint:'Keep every carbon–carbon and carbon–oxygen bond. Remove the O–H proton and put a negative charge on oxygen.'});}
for(let n=1;n<=8;n++)for(let oh=0;oh<Math.ceil(n/2);oh++)if(bank.length<20)add('easy',chain(n,oh));
for(let n=4;n<=8;n++)for(let k=0;k<4;k++){const oh=k<2?0:1,branch=n-2;add('moderate',chain(n,oh,branch,k%2+1));}
for(let n=4;n<=8;n++)for(let k=0;k<4;k++)add('hard',ring(n,k%2,k>=2));
bank.filter(q=>q.level==='easy').slice(-2).forEach((q,i)=>{q.start=chain(3+i,1,1,1);q.product=cp(q.start);q.product.atoms.find(a=>a.id==='acid').charge=-1;});
[bank[0],bank[1]]=[bank[1],bank[0]];
// Explicit H⁻ plus O–H makes both electron-pair origins unambiguous.
const mechanisms=bank.map((q,i)=>{const g=P.display(q.start);g.atoms.forEach(a=>{delete a.condensedMe;delete a.hidden;});const o=g.atoms.find(a=>a.id==='acid'),dy=o.y<g.atoms.find(a=>a.id===g.bonds.find(b=>b.a==='acid'||b.b==='acid').a).y?-1:1;
// Move the complete alcohol so O has a consistent accessible position; retain all internal geometry.
const ox=o.x,oy=o.y,neighbor=g.atoms.find(a=>a.id===(g.bonds.find(b=>b.a==='acid'||b.b==='acid').a==='acid'?g.bonds.find(b=>b.a==='acid'||b.b==='acid').b:g.bonds.find(b=>b.a==='acid'||b.b==='acid').a)),theta=Math.PI/2-Math.atan2(neighbor.y-oy,neighbor.x-ox);for(const a of g.atoms){const x=a.x-ox,y=a.y-oy;a.x=360+x*Math.cos(theta)-y*Math.sin(theta);a.y=220+x*Math.sin(theta)+y*Math.cos(theta);if(a.element==='C')a.skeletal=true;}
o.h=0;g.atoms.push({id:'proton',element:'H',label:'H',x:455.263,y:165,h:0,lp:0,arrowGap:6});g.bonds.push({a:'acid',b:'proton',order:1});g.atoms.push({id:'base',element:'H',label:'H',x:650,y:165,h:0,lp:1,arrowGap:6});const moves=[move(LP('base'),BD('base','proton')),move(BD('acid','proton'),LP('acid'))],product=apply(g,moves);const hp=product.atoms.find(a=>a.id==='proton');hp.x=555;hp.y=220;product.atoms.find(a=>a.id==='base').y=220;return{id:q.id+'-mechanism',level:q.level,topic:'proton',acidType:'alcohol',baseType:'hydride',metal:i%2?'K':'Na',start:g,product,moves,donor:'base',acid:'acid',proton:'proton',title:'Draw the curly arrows for alkoxide formation.',productLabel:'Alkoxide and hydrogen',hint:'Start at the hydride lone pair and end on the O–H hydrogen. Move the O–H bond pair onto oxygen. Use two full-headed arrows.',explanation:'Hydride forms H–H while the O–H electron pair stays on oxygen, giving an alkoxide and H₂. The metal cation is a spectator.'};});
function check(q,g){const err=P.validation(g);if(err)return{correct:false,message:err};const correct=P.isomorphic(P.normalized(q.product),P.normalized(g));return{correct,message:correct?'Correct. '+q.explanation:'Keep the original skeleton and C–O bond, and give oxygen a −1 charge. Draw only the organic alkoxide; omit the metal ion and H₂.'};}
globalThis.AlcoholChem={bank,mechanisms,check};globalThis.PROTON_BANK=mechanisms;
})();

;
/* addition.js */
'use strict';
const PRACTICE_BANK=globalThis.REARRANGEMENT_BANK||globalThis.PROTON_BANK||globalThis.LEAVING_BANK||ADDITION_BANK;
const $=id=>document.getElementById(id),done=new Set();let level='easy',index=0,placed=[],selected=null,drag=null,locked=false;
const questions=()=>PRACTICE_BANK.filter(q=>q.level===level),current=()=>questions()[index];
function tell(text,state='hint'){$('a-feedback').textContent=text;$('a-feedback').dataset.state=state;}
function additionMarkup(layout,q){return molecule(layout,q).replace(/class="bond"/g,'class="bond" stroke="#172532" stroke-width="2"').replace(/class="atom-label"/g,'class="atom-label" font-family="Arial,sans-serif" font-size="26" text-anchor="middle" dominant-baseline="central" fill="#172532"').replace(/class="lone-pair"/g,'class="lone-pair" fill="#172532"').replace(/class="charge-symbol"/g,'class="charge-symbol" stroke="#172532" stroke-width="1.5" fill="white"').replace(/<path d="M/g,'<path fill="none" d="M');}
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
function renderReaction(q,showArrows=true,interactive=true){const ls=additionLayout(q),left={...(['proton','rearrangement'].includes(q.topic)?ls.start.bounds:ls.bounds)};if(showArrows)for(const arrow of placed){const key=arrow.source.id+'>'+arrow.target.key;let route=ls.routes.get(key);if(!route){route=additionRoute(ls.start,arrow.source,arrow.target,q);ls.routes.set(key,route);}for(const p of [route.start,...route.points,route.e,...route.wings]){const right=Math.max(left.x+left.w,p.x+24),bottom=Math.max(left.y+left.h,p.y+24);left.x=Math.min(left.x,p.x-24);left.y=Math.min(left.y,p.y-24);left.w=right-left.x;left.h=bottom-left.y;}}const right=ls.product.bounds,anchor=['leaving','proton','rearrangement'].includes(q.topic)?220:ls.start.atoms.find(a=>a.id==='c').y,top=Math.max(anchor-left.y,anchor-right.y),bottom=Math.max(left.y+left.h-anchor,right.y+right.h-anchor),h=top+bottom+30,gap=70,w=left.w+gap+right.w;let markup=additionMarkup(ls.start,q)+(['leaving','rearrangement'].includes(q.topic)?'':`<text x="${ls.start.plus.x}" y="${ls.start.plus.y}" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-size="24" fill="#172532">+</text>`);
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
/* leaving.js */
/* Uses the reviewed SVG labels, arrowheads, tail gaps and input controls from addition.js. */
function leavingDisplayGraph(g,showHalogenPairs=false){const graph=condensedMethoxyGraph(g);for(const a of graph.atoms){a.hideLonePairs=(!showHalogenPairs&&['F','Cl','Br','I'].includes(a.element))||(a.element!=='C'&&a.element!=='R'&&formal(graph,a)>0);if(a.element==='C'){a.skeletal=true;if(a.lp){a.displayCarbon='';a.pairPadding=18;}}a.arrowGap=a.skeletal?10:5;if(['Cl','Br','I'].includes(a.element))a.pairPadding=3;}const h=graph.atoms.find(a=>a.id==='lg-h'),o=graph.atoms.find(a=>a.id==='lg');if(h&&o&&!graph.bonds.some(b=>keyBond(b.a,b.b)==='c~lg')){h.hidden=true;o.condensedAlcohol=true;}return graph;}
function leavingLayout(q){
 if(cache.has(q.id))return cache.get(q.id);
 const start=layoutGraph(leavingDisplayGraph(q.start,['collapse','nitro-aromatic'].includes(q.kind)),7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]}),product=layoutGraph(leavingDisplayGraph(q.product,['collapse','nitro-aromatic'].includes(q.kind)),7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]});
 for(const a of start.atoms)start.sources.push({id:'origin:'+a.id,key:'origin:'+a.id,type:'atom',atom:a,x:a.x,y:a.y,angle:-Math.PI/2,label:'Start at '+(a.skeletal?'carbon':a.element)+' atom'});
 for(const c of start.charges.filter(c=>c.value>0))start.sources.push({id:'charge:'+c.owner,key:'charge:'+c.owner,type:'charge',atom:start.atoms.find(a=>a.id===c.owner),x:c.x,y:c.y,angle:-Math.PI/2,label:'Start at positive charge'});
 const routes=new Map(),bounds={...start.bounds};const include=p=>{const right=Math.max(bounds.x+bounds.w,p.x+24),bottom=Math.max(bounds.y+bounds.h,p.y+24);bounds.x=Math.min(bounds.x,p.x-24);bounds.y=Math.min(bounds.y,p.y-24);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;};
 const companions=[];
 // Bond shifts have one origin; route these first, then every equivalent lone pair
 // around the same reserved arrows. The result is independent of placement order.
 const moveGroups=new Map();for(const plan of answerMoveSets(q))for(let i=0;i<plan.length;i++){if(!moveGroups.has(i))moveGroups.set(i,[]);const group=moveGroups.get(i),m=plan[i];if(!group.some(other=>locKey(other.from)===locKey(m.from)&&locKey(other.to)===locKey(m.to)))group.push(m);}
 for(const group of [...moveGroups.values()].sort((a,b)=>(a[0].from.type==='lp')-(b[0].from.type==='lp'))){const samples=[];
  for(const m of group)for(const s of start.sources.filter(s=>s.key===locKey(m.from))){const t=start.targets.find(t=>t.key===targetForMove(q,m)),route=leavingRoute(start,s,t,q,companions);routes.set(s.id+'>'+t.key,route);samples.push(...visibleArrowSamples(route,s));for(const p of [route.start,...route.points,route.e,...route.wings])include(p);}
  companions.push(...samples);
 }
 product.plus={x:q.product.atoms.find(a=>a.id==='lg').x-110,y:220};
 const result={start,product,routes,bounds};cache.set(q.id,result);return result;
}
function leavingRoute(layout,source,target,q,companions=[]){
 const routingSource=source.type==='atom'||source.type==='charge'?{...source,type:'lp'}:source;
 const dest={...target,smoothBow:true,leadChoices:[24,38,55,80,120,180,260,320],endChoices:[28,42,60,90,140,220,280],arrowGap:9,avoidPoints:companions,startAngles:source.type==='lp'?[source.angle,source.angle-.75,source.angle+.75,source.angle-1.57,source.angle+1.57,source.angle-2.1,source.angle+2.1]:undefined,visibleRouteScore:r=>visibleAdditionBondScore(layout,source,r)+visibleLonePairScore(layout,source,r)+companionArrowScore(r,source,companions)};
 if(target.bond)dest.approachAngles=[Math.atan2(target.bond.ux,-target.bond.uy),Math.atan2(-target.bond.ux,target.bond.uy)];
 if(target.atom)dest.approachAngles=[-Math.PI/4,-3*Math.PI/4,Math.PI/4,3*Math.PI/4,-Math.PI/2,Math.PI/2,0,Math.PI];
 // Keep return arrows compact and clear of atom labels and charges.
 if(q.topic==='proton'&&source.key==='bond:'+keyBond('acid','proton')&&target.atom&&['O','N'].includes(target.atom.element)){
  const b=source.bond,normal={x:b.uy,y:-b.ux},neighbors=layout.bonds.filter(b=>b.a===target.atom.id||b.b===target.atom.id).map(b=>b.start.id===target.atom.id?b.end:b.start).filter(a=>a.id!=='proton');
  dest.leadChoices=[12,18,24,32,42,60,90];dest.endChoices=[12,18,24,32,42,60,90];
  const clearanceScore=dest.visibleRouteScore;dest.visibleRouteScore=r=>{const mid=visibleArrowSamples(r,source)[30],bow=Math.abs((mid.x-source.x)*normal.x+(mid.y-source.y)*normal.y);return clearanceScore(r)+Math.max(0,bow-28)*250;};
  const occupied=neighbors.reduce((sum,a)=>sum+(a.x-source.x)*normal.x+(a.y-source.y)*normal.y,0);
  if(neighbors.length&&Math.abs(occupied)>1){
   if((q.acidType==='iminium'?normal.y<0:occupied>0)){normal.x*=-1;normal.y*=-1;}
   const angle=Math.atan2(normal.y,normal.x),score=clearanceScore;
   dest.approachAngles=q.acidType==='iminium'?[source.x<target.x?(source.y>target.y?3*Math.PI/4:Math.PI):(source.y>target.y?Math.PI/4:0)]:[angle,angle-.45,angle+.45,angle-.85,angle+.85];
   dest.visibleRouteScore=r=>{const points=visibleArrowSamples(r,source),mid=points[Math.floor(60/2)],bow=(mid.x-source.x)*normal.x+(mid.y-source.y)*normal.y;return score(r)+points.reduce((sum,p)=>sum+Math.max(0,-((p.x-source.x)*normal.x+(p.y-source.y)*normal.y))*1000000,0)+Math.max(0,12-bow)*250+Math.max(0,bow-28)*250;};
  }
 }
 if(q.kind==='collapse'&&source.key==='bond:'+keyBond('c','lg')&&!target.atom?.condensedSuffix){const o=layout.atoms.find(a=>a.id==='o'),b=source.bond;let angle=Math.atan2(b.ux,-b.uy);if(Math.cos(angle)*(o.x-source.x)+Math.sin(angle)*(o.y-source.y)>0)angle+=Math.PI;dest.approachAngles=[-Math.PI/4,-3*Math.PI/4,Math.PI/4,3*Math.PI/4].filter(a=>Math.cos(a-angle)>.1);const score=dest.visibleRouteScore;dest.visibleRouteScore=r=>score(r)+visibleArrowSamples(r,source).reduce((sum,p)=>sum+Math.max(0,-((p.x-source.x)*Math.cos(angle)+(p.y-source.y)*Math.sin(angle)))*1000000,0);}
 const r=routeArrow(layout,routingSource,dest,q);r.points=Array.from({length:29},(_,i)=>bezier(r.start,r.c1,r.c2,r.e,(i+1)/30));return r;
}

;
/* proton.js */
/* Proton transfer reuses the reviewed labels, centered heads and collision-aware arcs. */
function protonDisplayGraph(g,q,product=false){
 const graph=clone(g);
 if(product){const base=graph.atoms.find(a=>a.id==='base'),h=graph.atoms.find(a=>a.id==='proton');h.hidden=true;if(base.element==='O'&&base.h===0&&q.baseType==='methoxide'){base.condensedAlcohol=true;}else{base.h+=1;graph.bonds=graph.bonds.filter(b=>keyBond(b.a,b.b)!==keyBond('base','proton'));}}
 const display=condensedMethoxyGraph(graph);
 for(const a of display.atoms){if(a.element==='C'){a.skeletal=true;if(a.lp)a.pairPadding=18;}if(['Cl','Br','I'].includes(a.element))a.pairPadding=3;a.arrowGap=a.skeletal?10:5;if(['O','N'].includes(a.element)&&formal(display,a)>0)a.hideLonePairs=true;if(a.element==='O'&&formal(display,a)>0)a.positiveChargeNearO=true;if(q.acidType==='iminium'&&a.id==='acid'){a.positiveChargeClearN=true;if(q.start.atoms.find(a=>a.id==='proton').x>q.start.atoms.find(a=>a.id==='acid').x){a.condensedPrefix=a.condensedSuffix;delete a.condensedSuffix;}}}
 return display;
}
function protonLayout(q){
 if(cache.has(q.id)){const result=cache.get(q.id);result.schedule?.();return result;}
 const options={compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]},start=compactProtonFragments(protonDisplayGraph(q.start,q),options),product=compactProtonFragments(protonDisplayGraph(q.product,q,true),options);
 for(const a of start.atoms)start.sources.push({id:'origin:'+a.id,key:'origin:'+a.id,type:'atom',atom:a,x:a.x,y:a.y,angle:-Math.PI/2,label:'Start at '+(a.skeletal?'carbon':a.element)+' atom'});
 for(const c of start.charges.filter(c=>c.value>0))start.sources.push({id:'charge:'+c.owner,key:'charge:'+c.owner,type:'charge',atom:start.atoms.find(a=>a.id===c.owner),x:c.x,y:c.y,angle:-Math.PI/2,label:'Start at positive charge'});
 const routes=new Map(),bounds={...start.bounds},companions=[];
 // Reserve the plus sign along with the companion arrows.
 for(const dx of [-8,-4,0,4,8])for(const dy of [-8,-4,0,4,8])companions.push({x:start.plus.x+dx,y:start.plus.y+dy});
 const include=p=>{const right=Math.max(bounds.x+bounds.w,p.x+24),bottom=Math.max(bounds.y+bounds.h,p.y+24);bounds.x=Math.min(bounds.x,p.x-24);bounds.y=Math.min(bounds.y,p.y-24);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;};
 // Defer collision-aware routing until idle time or an arrow is requested.
 // Process one origin per idle callback so changing questions never waits on every path.
 const plans=[...q.moves].sort((a,b)=>(a.from.type==='lp')-(b.from.type==='lp')).flatMap((m,group)=>start.sources.filter(s=>s.key===locKey(m.from)).map(source=>({source,target:start.targets.find(t=>t.key===targetForMove(q,m)),group})));
 let next=0,groupSamples=[],idle=null;
 function prepareNext(){if(next>=plans.length)return;const {source,target,group}=plans[next],route=leavingRoute(start,source,target,q,companions);Map.prototype.set.call(routes,source.id+'>'+target.key,route);groupSamples.push(...visibleArrowSamples(route,source));for(const p of [route.start,...route.points,route.e,...route.wings])include(p);next++;if(next===plans.length||plans[next].group!==group){companions.push(...groupSamples);groupSamples=[];}}
 routes.get=function(key){while(next<plans.length&&!Map.prototype.has.call(this,key))prepareNext();return Map.prototype.get.call(this,key);};
 const schedule=()=>{if(idle!==null||next>=plans.length||typeof requestIdleCallback!=='function')return;idle=requestIdleCallback(()=>{idle=null;if(typeof current==='function'&&current()?.id!==q.id)return;prepareNext();schedule();},{timeout:1500});};
 const result={start,product,routes,bounds,schedule};cache.set(q.id,result);schedule();return result;

}
function compactProtonFragments(graph,options){
 const baseId=id=>id==='base'||id.startsWith('base-me'),extent=(layout,base,rowOnly=false)=>{
  const xs=[];
  for(const a of layout.atoms.filter(a=>baseId(a.id)===base&&(!rowOnly||Math.abs(a.y-220)<=a.halfH+10)))xs.push(a.x-a.left,a.x+a.right);
  for(const s of layout.sources.filter(s=>s.type==='lp'&&baseId(s.owner)===base&&(!rowOnly||Math.abs(s.y-220)<=16)))xs.push(s.x-6,s.x+6);
  for(const c of layout.charges.filter(c=>baseId(c.owner)===base&&(!rowOnly||Math.abs(c.y-220)<=c.r+10)))xs.push(c.x-c.r,c.x+c.r);
  if(rowOnly)for(const bond of layout.bonds.filter(b=>baseId(b.a)===base&&baseId(b.b)===base))for(const seg of bondSegments(bond)){
   const dy=seg.b.y-seg.a.y;
   if(Math.abs(dy)<1e-8){if(Math.abs(seg.a.y-220)<=10)xs.push(seg.a.x,seg.b.x);}
   else{const t0=Math.max(0,Math.min((210-seg.a.y)/dy,(230-seg.a.y)/dy)),t1=Math.min(1,Math.max((210-seg.a.y)/dy,(230-seg.a.y)/dy));if(t0<=t1)xs.push(seg.a.x+t0*(seg.b.x-seg.a.x),seg.a.x+t1*(seg.b.x-seg.a.x));}
  }
  return {min:Math.min(...xs),max:Math.max(...xs)};
 };
 const framework=layoutGraph(graph,7,options).atoms.filter(a=>!baseId(a.id)&&a.element!=='H'),centre=(Math.min(...framework.map(a=>a.y-a.halfH))+Math.max(...framework.map(a=>a.y+a.halfH)))/2;
 for(const a of graph.atoms)if(!baseId(a.id))a.y+=220-centre;
 const initial=layoutGraph(graph,7,options),base=extent(initial,true),acid=extent(initial,false),onLeft=graph.atoms.find(a=>a.id==='base').x<graph.atoms.find(a=>a.id==='acid').x,gap=76,dx=onLeft?acid.min-gap-base.max:acid.max+gap-base.min;
 for(const a of graph.atoms)if(baseId(a.id))a.x+=dx;
 const layout=layoutGraph(graph,7,options),b=extent(layout,true,true),a=extent(layout,false,true);
 layout.plus={x:onLeft?(b.max+a.min)/2:(a.max+b.min)/2,y:220};
 layout.rowExtent={min:Math.min(b.min,a.min),max:Math.max(b.max,a.max)};
 return layout;
}

;
/* sn2-chemistry.js */
/* Compare stereochemistry under a connectivity mapping, rather than screen orientation. */
(()=>{'use strict';
function raw(g){const r=ProductChem.fromChemical(g);r.bonds=clone(g.bonds);return r;}
function volume(g,centre,ordered){const c=g.atoms.find(a=>a.id===centre),edges=g.bonds.filter(b=>b.a===centre||b.b===centre),hydrogen=edges.map(b=>g.atoms.find(a=>a.id===(b.a===centre?b.b:b.a))).find(a=>a.element==='H');
const vec=id=>{const a=g.atoms.find(a=>a.id===id),edge=edges.find(b=>b.a===id||b.b===id),length=Math.hypot(a.x-c.x,a.y-c.y)||1,z=edge?.stereo?(edge.stereo==='wedge'?1:-1)*(edge.stereoFrom===centre?1:-1):0;return[(a.x-c.x)/length,(a.y-c.y)/length,z];};
const v=ordered.map(id=>id==='@H'?hydrogen?vec(hydrogen.id):null:vec(id));const missing=v.indexOf(null);if(missing>=0)v[missing]=[0,1,2].map(k=>-v.filter(Boolean).reduce((sum,n)=>sum+n[k],0));const sub=(a,b)=>a.map((n,i)=>n-b[i]),a=sub(v[0],v[3]),b=sub(v[1],v[3]),d=sub(v[2],v[3]);return a[0]*(b[1]*d[2]-b[2]*d[1])-a[1]*(b[0]*d[2]-b[2]*d[0])+a[2]*(b[0]*d[1]-b[1]*d[0]);}
function stereoMatches(q,drawing){if(!q.stereocentre)return true;const e=ProductChem.chemicalExpected(q.product),a=ProductChem.normalized(drawing),eraw=raw(q.product),centre=q.stereocentre,neighbours=q.product.bonds.filter(b=>b.a===centre||b.b===centre).map(b=>q.product.atoms.find(n=>n.id===(b.a===centre?b.b:b.a))),order=neighbours.map(n=>n.element==='H'?'@H':n.id),ev=volume(eraw,centre,order);if(Math.abs(ev)<.01)throw Error('Degenerate reference stereocentre');
const adjacency=g=>{const m=new Map(g.atoms.map(n=>[n.id,new Map()]));for(const b of g.bonds){m.get(b.a).set(b.b,b.order);m.get(b.b).set(b.a,b.order);}return m;},ea=adjacency(e),aa=adjacency(a),sig=(n,adj)=>[n.element,n.charge||0,n.h||0,[...adj.get(n.id).values()].sort().join(',')].join(':'),ordered=[...e.atoms].sort((x,y)=>aa.size&&a.atoms.filter(n=>sig(n,aa)===sig(x,ea)).length-a.atoms.filter(n=>sig(n,aa)===sig(y,ea)).length),mapped=new Map(),used=new Set();
function visit(i){if(i===ordered.length){const av=volume(drawing,mapped.get(centre),order.map(id=>id==='@H'?id:mapped.get(id)));return Math.abs(av)>.01&&av*ev>0;}const n=ordered[i];for(const target of a.atoms){if(used.has(target.id)||sig(n,ea)!==sig(target,aa))continue;if([...mapped].some(([id,to])=>(ea.get(n.id).get(id)||0)!==(aa.get(target.id).get(to)||0)))continue;mapped.set(n.id,target.id);used.add(target.id);if(visit(i+1))return true;mapped.delete(n.id);used.delete(target.id);}return false;}return visit(0);}
function check(q,drawing){const result=ProductChem.check(q,drawing);if(!result.correct)return result;if(!stereoMatches(q,drawing))return{correct:false,message:'Check the stereochemistry at the reacting carbon. SN2 causes inversion. Use a wedge or dashed bond to show the product configuration.'};return result;}
globalThis.SN2Chem={raw,volume,stereoMatches,check};
})();

;
/* sn2-drawing.js */
(()=>{'use strict';const baseMarkup=additionMarkup,cache=new Map();
function wedge(b){const segment=bondSegments(b)[0],from=b.stereoFrom===b.b?segment.b:segment.a,to=b.stereoFrom===b.b?segment.a:segment.b,length=dist(from,to),ux=(to.x-from.x)/length,uy=(to.y-from.y)/length,width=7;if(b.stereo==='wedge')return `<path class="stereo-bond" d="M${from.x} ${from.y} L${to.x-uy*width} ${to.y+ux*width} L${to.x+uy*width} ${to.y-ux*width} Z" fill="#172532"/>`;return `<g class="stereo-bond" stroke="#172532" stroke-width="1.7">`+Array.from({length:8},(_,i)=>{const t=(i+1)/9,x=from.x+(to.x-from.x)*t,y=from.y+(to.y-from.y)*t,w=width*t;return `<path d="M${x-uy*w} ${y+ux*w} L${x+uy*w} ${y-ux*w}"/>`;}).join('')+'</g>';}
additionMarkup=function(l,q){return baseMarkup({...l,bonds:l.bonds.filter(b=>!b.stereo)},q)+l.bonds.filter(b=>b.stereo).map(wedge).join('');};
function graph(g){const d=ProductChem.display(SN2Chem.raw(g));for(const a of d.atoms){if(a.element==='C'){a.skeletal=true;if(a.id==='nu'&&a.lp){a.skeletal=false;a.displayCarbon='C';}}a.pairPadding=['Cl','Br','I'].includes(a.element)?3:4;a.arrowGap=a.skeletal?13:5;}return d;}
function bow(l,s,t,others=[]){let best;const scoreRoute=(r,penalty)=>{const samples=visibleArrowSamples(r,s,50),plusScore=l.plus?samples.reduce((n,p)=>n+Math.max(0,18-dist(p,l.plus))*100000,0):0;const clipped=l.frame?samples.filter(p=>p.x<l.frame.minX||p.x>l.frame.maxX||p.y<12||p.y>508).length:0;const score=visibleAdditionBondScore(l,s,r)+visibleLonePairScore(l,s,r)+companionArrowScore(r,s,others)+penalty+plusScore+clipped*100000000;if(!best||score<best.score)best={...r,score};};const dx=t.x-s.x,dy=t.y-s.y,length=Math.hypot(dx,dy)||1;
for(const side of[-1,1])for(const bend of[50,70,95,125,165,210,270]){const control={x:(s.x+t.x)/2-dy/length*bend*side,y:(s.y+t.y)/2+dx/length*bend*side},angle=Math.atan2(control.y-t.y,control.x-t.x),radius=t.atom?coreRadius(t.atom,angle):9,e={x:t.x+Math.cos(angle)*radius,y:t.y+Math.sin(angle)*radius};let start={x:s.x,y:s.y};if(s.type==='atom'||s.type==='charge'){const theta=Math.atan2(control.y-s.y,control.x-s.x),r=s.type==='charge'?14:rectRadius(s.atom,Math.cos(theta),Math.sin(theta),6);start={x:s.x+Math.cos(theta)*r,y:s.y+Math.sin(theta)*r};}scoreRoute({start,c1:{x:start.x+(control.x-start.x)*2/3,y:start.y+(control.y-start.y)*2/3},c2:{x:e.x+(control.x-e.x)*2/3,y:e.y+(control.y-e.y)*2/3},e,headLength:16,headHalfWidth:6},bend*.1);}
if(s.type==='lp')for(const startAngle of[s.angle,s.angle-.6,s.angle+.6])for(const lead of[60,120,200,320])for(const endAngle of[Math.PI/2,-Math.PI/2])for(const endLead of[100,180,240]){const radius=t.atom?coreRadius(t.atom,endAngle):9,e={x:t.x+Math.cos(endAngle)*radius,y:t.y+Math.sin(endAngle)*radius},start={x:s.x,y:s.y},c1={x:s.x+Math.cos(startAngle)*lead,y:s.y+Math.sin(startAngle)*lead},c2={x:e.x+Math.cos(endAngle)*endLead,y:e.y+Math.sin(endAngle)*endLead},chord={x:e.x-start.x,y:e.y-start.y},side1=chord.x*(c1.y-start.y)-chord.y*(c1.x-start.x),side2=chord.x*(c2.y-start.y)-chord.y*(c2.x-start.x);scoreRoute({start,c1,c2,e,headLength:16,headHalfWidth:6},(lead+endLead)*.08+(side1*side2<0?1000:0));}
best.points=visibleArrowSamples(best,s);return best;}

function range(l,choose){const xs=l.atoms.filter(a=>choose(a.id)).flatMap(a=>[a.x-a.left-2,a.x+a.right+2]).concat(l.sources.filter(s=>s.type==='lp'&&choose(s.owner)).flatMap(s=>[s.x-6,s.x+6]),l.charges.filter(s=>choose(s.owner)).flatMap(s=>[s.x-10,s.x+10]));return{min:Math.min(...xs),max:Math.max(...xs)};}
function verticalRange(l,choose){const ys=l.atoms.filter(a=>choose(a.id)).flatMap(a=>[a.y-a.halfH-2,a.y+a.halfH+2]).concat(l.sources.filter(s=>s.type==='lp'&&choose(s.owner)).flatMap(s=>[s.y-6,s.y+6]),l.charges.filter(s=>choose(s.owner)).flatMap(s=>[s.y-10,s.y+10]));return{min:Math.min(...ys),max:Math.max(...ys)};}
function models(q){if(cache.has(q.id))return cache.get(q.id);const options={compactOxygenBonds:true,tightPositiveOxygen:true,negativeChargeAbove:true,raisedNegativeCharges:true,chargePairClearance:17,cardinalPairs:true},displayStart=graph(q.start),displayProduct=graph(q.product),beforeStart=layoutGraph(displayStart,7,options),beforeProduct=layoutGraph(displayProduct,7,options),isNu=id=>['nu','nm','nn'].includes(id),a=range(beforeStart,id=>!isNu(id)),b=range(beforeProduct,id=>id!=='x'),nu=range(beforeStart,isNu),lg=range(beforeProduct,id=>id==='x'),left=q.start.atoms.find(a=>a.id==='nu').x<500,nearLeft=Math.min(a.min,b.min),nearRight=Math.max(a.max,b.max),dx=left?nearLeft-80-Math.max(nu.max,lg.max):nearRight+80-Math.min(nu.min,lg.min);
const av=verticalRange(beforeStart,id=>!isNu(id)),bv=verticalRange(beforeProduct,id=>id!=='x'),organicDy=260-(Math.min(av.min,bv.min)+Math.max(av.max,bv.max))/2;for(const atom of displayStart.atoms.filter(a=>!isNu(a.id)))atom.y+=organicDy;for(const atom of displayProduct.atoms.filter(a=>a.id!=='x'))atom.y+=organicDy;for(const atom of displayStart.atoms.filter(a=>isNu(a.id)))atom.x+=dx;displayProduct.atoms.find(a=>a.id==='x').x+=dx;const start=layoutGraph(displayStart,7,options),product=layoutGraph(displayProduct,7,options),lo=Math.min(a.min,b.min,nu.min+dx,lg.min+dx),hi=Math.max(a.max,b.max,nu.max+dx,lg.max+dx),tx=760-hi,productTx=40-lo,plusX=left?nearLeft-40:nearRight+40;start.plus={x:plusX,y:260};product.plus={...start.plus};start.frame={minX:12-tx,maxX:788-tx};

for(const atom of start.atoms)start.sources.push({id:'origin:'+atom.id,key:'origin:'+atom.id,type:'atom',atom,x:atom.x,y:atom.y,angle:-Math.PI/2,label:'Start at '+(atom.skeletal?'carbon':atom.displayLabel||atom.element)+' atom'});for(const charge of start.charges)start.sources.push({id:'charge:'+charge.owner,key:'charge:'+charge.owner,type:'charge',x:charge.x,y:charge.y,atom:start.atoms.find(a=>a.id===charge.owner),angle:-Math.PI/2,label:'Start at a charge'});
const routes=new Map(),departure=start.sources.find(s=>s.key==='bond:'+keyBond('c','x')),destination=start.targets.find(t=>t.key==='atom:x'),leaving=bow(start,departure,destination);routes.set(departure.id+'>'+destination.key,leaving);
const m={start,product,routes,tx,productTx,organicDy,width:hi-lo};cache.set(q.id,m);return m;}
function route(q,s,t,others=[]){const m=models(q),key=s.id+'>'+t.key;if(!m.routes.has(key)){let avoid=others;if(s.key==='lp:nu'&&t.key==='atom:c'){const dep=m.start.sources.find(a=>a.key==='bond:'+keyBond('c','x')),end=m.start.targets.find(a=>a.key==='atom:x'),leaving=m.routes.get(dep.id+'>'+end.key);avoid=visibleArrowSamples(leaving,dep);}m.routes.set(key,bow(m.start,s,t,avoid));}return m.routes.get(key);}
function contents(q,l){return additionMarkup(l,q)+`<text x="${l.plus.x}" y="260" text-anchor="middle" dominant-baseline="central" font-family="Arial" font-size="24" fill="#172532">+</text>`;}
function productSVG(q){return `<svg class="sn2-board" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" role="img" aria-label="SN2 substitution product and halide ion${q.stereocentre?', with inversion at the reacting carbon':''}"><g transform="translate(${models(q).productTx} 0)">${contents(q,models(q).product)}</g></svg>`;}
globalThis.SN2Drawing={models,route,bow,contents,productSVG,wedge};
})();

;
/* products-editor.js */
/* Small, dependency-free molecular sketcher. Answer chemistry lives in ProductChem. */
(()=>{'use strict';
const $=id=>document.getElementById(id),cp=ProductChem.copy;
class StructureEditor{
 constructor(onChange=()=>{}){this.board=$('p-board');this.onChange=onChange;this.graph={atoms:[],bonds:[]};this.tool='bond1';this.history=[];this.future=[];this.anchor=null;this.cursor={x:410,y:185};this.serial=0;this.locked=false;
 this.board.addEventListener('pointerdown',e=>this.down(e));this.board.addEventListener('pointermove',e=>this.motion(e));this.board.addEventListener('pointerup',e=>this.up(e));this.board.addEventListener('pointercancel',()=>{this.drag=null;$('p-preview').innerHTML='';});this.board.addEventListener('keydown',e=>this.keydown(e));
 document.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click',()=>this.setTool(b.dataset.tool)));
 for(const[name,fn]of Object.entries({undo:()=>this.undo(),redo:()=>this.redo(),clear:()=>this.setGraph({atoms:[],bonds:[]}),tidy:()=>this.tidy(),fit:()=>this.fit()}))$('p-'+name).addEventListener('click',()=>{if(!this.locked)fn();});this.render();}
 getGraph(){return cp(this.graph);} snapshot(){this.history.push(this.getGraph());if(this.history.length>100)this.history.shift();this.future=[];}
 changed(){this.render();this.onChange(this.getGraph());} setGraph(g,record=true){if(record)this.snapshot();this.graph=cp(g);this.anchor=null;this.drag=null;if(!record){this.history=[];this.future=[];}this.changed();this.fit();}
 undo(){if(!this.history.length)return;this.future.push(this.getGraph());this.graph=this.history.pop();this.anchor=null;this.changed();} redo(){if(!this.future.length)return;this.history.push(this.getGraph());this.graph=this.future.pop();this.anchor=null;this.changed();}
 setTool(tool){if(this.locked)return;this.tool=tool;this.anchor=null;this.render();} setLocked(value){this.locked=value;document.querySelectorAll('[data-tool],.editor-actions button').forEach(b=>b.disabled=value);this.render();}
 atom(id){return this.graph.atoms.find(a=>a.id===id);} addAtom(p,element='C'){let id;do{id='draw'+(++this.serial);}while(this.atom(id));const a={id,element,charge:0,x:p.x,y:p.y};this.graph.atoms.push(a);return a;}
 addBond(a,b,order){if(a===b)return;const existing=this.graph.bonds.find(e=>ProductChem.key(e.a,e.b)===ProductChem.key(a,b));if(existing)existing.order=order;else this.graph.bonds.push({a,b,order});}
 point(e){const r=this.board.getBoundingClientRect(),v=this.board.getAttribute('viewBox').split(/\s+/).map(Number),scale=Math.min(r.width/v[2],r.height/v[3]);return{x:v[0]+(e.clientX-r.left-(r.width-v[2]*scale)/2)/scale,y:v[1]+(e.clientY-r.top-(r.height-v[3]*scale)/2)/scale};}
 target(e,p){if(e.target.dataset.atom)return{atom:e.target.dataset.atom};if(e.target.dataset.bond)return{bond:Number(e.target.dataset.bond)};const near=this.graph.atoms.filter(a=>!this.hidden?.has(a.id)).map(a=>({a,d:Math.hypot(a.x-p.x,a.y-p.y)})).sort((a,b)=>a.d-b.d)[0];return near?.d<18?{atom:near.a.id}:{};}
 eraseTarget(p,t={}){const charge=this.layout.charges.find(c=>Math.hypot(c.x-p.x,c.y-p.y)<11);if(charge)return{charge:charge.owner};if(t.atom||t.bond!==undefined)return t;const atom=this.graph.atoms.find(a=>!this.hidden.has(a.id)&&Math.hypot(a.x-p.x,a.y-p.y)<15);if(atom)return{atom:atom.id};const bond=this.layout.bonds.find(b=>bondSegments(b).some(segment=>segmentDistance(p,segment.a,segment.b)<9));return bond?{bond:this.graph.bonds.findIndex(b=>ProductChem.key(b.a,b.b)===ProductChem.key(bond.a,bond.b))}:{};}
 eraseAt(p,t={},record=true){t=this.eraseTarget(p,t);if(!t.charge&&!t.atom&&t.bond===undefined)return false;if(record)this.snapshot();if(t.charge)this.atom(t.charge).charge=0;else if(t.atom){const ids=new Set([t.atom]);for(const b of this.graph.bonds)if(b.a===t.atom&&this.hidden.has(b.b))ids.add(b.b);else if(b.b===t.atom&&this.hidden.has(b.a))ids.add(b.a);this.graph.atoms=this.graph.atoms.filter(a=>!ids.has(a.id));this.graph.bonds=this.graph.bonds.filter(b=>!ids.has(b.a)&&!ids.has(b.b));}else this.graph.bonds.splice(t.bond,1);this.anchor=null;this.changed();return true;}
 eraseStroke(p,t={}){const d=this.drag;if(this.eraseAt(p,t,!d.erased))d.erased=true;}
 snapped(a,p){let angle=Math.atan2(p.y-a.y,p.x-a.x);angle=Math.round(angle/(Math.PI/6))*Math.PI/6;const label=a.element==='C'?0:a.element==='Ph'?17:12,length=60+label;return{x:a.x+Math.cos(angle)*length,y:a.y+Math.sin(angle)*length};}
 activate(p,t={}){if(this.locked)return;const a=this.atom(t.atom);if(this.tool.startsWith('bond')){const order=Number(this.tool.slice(-1));if(t.bond!==undefined){this.snapshot();this.graph.bonds[t.bond].order=order;this.anchor=null;this.changed();return;}if(!this.anchor){if(a)this.anchor=a.id;else{this.snapshot();this.anchor=this.addAtom(p).id;this.changed();}this.render();return;}if(a?.id===this.anchor){this.anchor=null;this.render();return;}this.snapshot();const start=this.atom(this.anchor),end=a||this.addAtom(this.snapped(start,p));this.addBond(start.id,end.id,order);this.anchor=end.id;this.changed();return;}
 if(this.tool==='move'){this.anchor=a?.id||null;this.render();return;}
 if(this.tool==='erase'){this.eraseAt(p,t);return;}
 if(['positive','negative','neutral'].includes(this.tool)){if(!a)return;if(a.element==='Ph'&&this.tool!=='neutral'){$('p-atom-status').textContent='Place a formal charge on an atom; Ph represents a phenyl group.';return;}this.snapshot();const charge=this.tool==='positive'?1:this.tool==='negative'?-1:0;a.charge=a.charge===charge?0:charge;this.changed();return;}
 this.snapshot();if(this.tool==='OMe'){const o=a||this.addAtom(p,'O');o.element='O';o.charge=0;const methyl=this.addAtom({x:o.x+72,y:o.y},'C');this.addBond(o.id,methyl.id,1);}else if(a){a.element=this.tool;a.charge=0;}else this.addAtom(p,this.tool);this.anchor=null;this.changed();}
 down(e){if(this.locked||e.button>0)return;e.preventDefault();const p=this.point(e),t=this.target(e,p);this.cursor=p;this.drag={p,t,id:e.pointerId,moved:false,before:this.getGraph(),shift:e.shiftKey,previous:p};this.board.setPointerCapture?.(e.pointerId);if(this.tool==='erase')this.eraseStroke(p,t);}
 motion(e){if(!this.drag||e.pointerId!==this.drag.id)return;const p=this.point(e),d=this.drag;if(this.tool==='erase'){const from=d.previous,steps=Math.max(1,Math.ceil(Math.hypot(p.x-from.x,p.y-from.y)/4));for(let i=1;i<=steps;i++)this.eraseStroke({x:from.x+(p.x-from.x)*i/steps,y:from.y+(p.y-from.y)*i/steps});d.previous=p;return;}if(Math.hypot(p.x-d.p.x,p.y-d.p.y)<5&&!d.moved)return;d.moved=true;if(this.tool==='move'&&d.t.atom){const comp=ProductChem.components(d.before).find(c=>c.atoms.some(a=>a.id===d.t.atom)),ids=new Set(d.shift?comp.atoms.map(a=>a.id):[d.t.atom]);this.graph=cp(d.before);for(const a of this.graph.atoms)if(ids.has(a.id)){a.x+=p.x-d.p.x;a.y+=p.y-d.p.y;}this.render();}else if(this.tool.startsWith('bond')&&d.t.bond===undefined){const start=this.atom(d.t.atom)||d.p,end=this.target(e,p).atom?this.atom(this.target(e,p).atom):this.snapped(start,p);$('p-preview').innerHTML=`<line x1="${start.x}" y1="${start.y}" x2="${end.x}" y2="${end.y}" stroke="#44849b" stroke-width="2" stroke-dasharray="5 3"/>`;}}
 up(e){const d=this.drag;if(!d||d.id!==e.pointerId)return;const p=this.point(e),t=this.target(e,p);if(this.tool==='erase'){this.motion(e);this.drag=null;return;}this.drag=null;$('p-preview').innerHTML='';if(d.moved&&this.tool==='move'&&d.t.atom){this.history.push(d.before);this.future=[];this.changed();}else if(d.moved&&this.tool.startsWith('bond')&&d.t.bond===undefined){this.snapshot();const start=this.atom(d.t.atom)||this.addAtom(d.p),end=this.atom(t.atom)||this.addAtom(this.snapped(start,p));this.addBond(start.id,end.id,Number(this.tool.slice(-1)));this.anchor=null;this.changed();}else this.activate(p,t);}
 keydown(e){if(this.locked)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?this.redo():this.undo();return;}if(e.key==='Escape'){this.anchor=null;this.render();return;}const shortcuts={c:'C',o:'O',n:'N',h:'H','1':'bond1','2':'bond2','3':'bond3','+':'positive','-':'negative','−':'negative',Delete:'erase',Backspace:'erase'};if(shortcuts[e.key]||shortcuts[e.key.toLowerCase()]){e.preventDefault();this.setTool(shortcuts[e.key]||shortcuts[e.key.toLowerCase()]);return;}if(e.key.startsWith('Arrow')){e.preventDefault();this.cursor.x+=e.key==='ArrowLeft'?-20:e.key==='ArrowRight'?20:0;this.cursor.y+=e.key==='ArrowUp'?-20:e.key==='ArrowDown'?20:0;this.render(true);}else if(e.key==='Enter'||e.key===' '){e.preventDefault();this.activate(this.cursor,e.target.dataset.atom?{atom:e.target.dataset.atom}:e.target.dataset.bond!==undefined?{bond:Number(e.target.dataset.bond)}:{});}}
 tidy(){if(!this.graph.atoms.length)return;this.snapshot();let offset=75;for(const comp of ProductChem.components(this.graph)){const used=new Set(),by=new Map(comp.atoms.map(a=>[a.id,a]));const root=comp.atoms.filter(a=>a.element==='C').sort((a,b)=>comp.bonds.filter(e=>e.a===b.id||e.b===b.id).length-comp.bonds.filter(e=>e.a===a.id||e.b===a.id).length)[0]||comp.atoms[0];root.x=offset;root.y=185;function visit(a,parent,angle){used.add(a.id);const next=comp.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>by.get(b.a===a.id?b.b:b.a)).filter(n=>!used.has(n.id));next.forEach((n,i)=>{const linear=comp.bonds.filter(b=>b.a===a.id||b.b===a.id).some(b=>b.order===3)||comp.bonds.filter(b=>(b.a===a.id||b.b===a.id)&&b.order===2).length===2;const theta=parent?angle+(next.length===1?(linear?0:Math.sin(angle)>0?-Math.PI/3:Math.PI/3):next.length===3?[-Math.PI/2,0,Math.PI/2][i]:[-Math.PI/3,Math.PI/3][i]):(next.length===4?[-Math.PI/4,Math.PI/4,3*Math.PI/4,5*Math.PI/4]:[-Math.PI/6,Math.PI/2,7*Math.PI/6])[i];const len=60+(a.element==='C'?0:a.element==='Ph'?17:12)+(n.element==='C'?0:n.element==='Ph'?17:12);n.x=a.x+Math.cos(theta)*len;n.y=a.y+Math.sin(theta)*len;visit(n,a,theta);});}visit(root,null,0);const min=Math.min(...comp.atoms.map(a=>a.x)),max=Math.max(...comp.atoms.map(a=>a.x));for(const a of comp.atoms)a.x+=offset-min;offset+=max-min+140;}this.anchor=null;this.changed();this.fit();}
 fit(){const a=this.graph.atoms;if(!a.length){this.board.setAttribute('viewBox','0 0 820 370');return;}const b=this.layout.bounds,w=Math.max(820,b.w+100),h=Math.max(370,b.h+100);const x=b.x+b.w/2-w/2,y=b.y+b.h/2-h/2;this.board.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);const background=$('p-grid-background');if(background)for(const[k,v]of Object.entries({x,y,width:w,height:h}))background.setAttribute(k,v);}
 render(cursor=false){this.board.dataset.tool=this.tool;const g=ProductChem.display(this.graph);this.hidden=new Set(g.atoms.filter(a=>a.hidden).map(a=>a.id));this.layout=layoutGraph(g,7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true});$('p-molecules').innerHTML=additionMarkup(this.layout,{topic:'product'});let hits='';for(let i=0;i<this.graph.bonds.length;i++){const b=this.graph.bonds[i];if(this.hidden.has(b.a)||this.hidden.has(b.b))continue;const a=this.atom(b.a),n=this.atom(b.b);hits+=`<line class="editor-hit" data-bond="${i}" tabindex="0" role="button" aria-label="${b.order===1?'Single':b.order===2?'Double':'Triple'} bond" x1="${a.x}" y1="${a.y}" x2="${n.x}" y2="${n.y}" style="stroke-width:16"/>`;}for(const a of this.layout.atoms)hits+=`<circle class="editor-hit" data-atom="${a.id}" tabindex="0" role="button" aria-label="${a.element==='R'?'Phenyl':a.element}, formal charge ${a.charge||0}" cx="${a.x}" cy="${a.y}" r="19"/>`;$('p-hit').innerHTML=hits;const s=this.atom(this.anchor);$('p-selection').innerHTML=s?`<circle cx="${s.x}" cy="${s.y}" r="12" fill="none" stroke="#44849b" stroke-width="1.5"/>`:cursor?`<path d="M ${this.cursor.x-8} ${this.cursor.y} h16 M ${this.cursor.x} ${this.cursor.y-8} v16" stroke="#44849b"/>`:'';
 const comps=ProductChem.components(this.graph).filter(c=>c.atoms.some(a=>!this.hidden.has(a.id))).sort((a,b)=>ProductChem.visualBounds(a,this.layout).left-ProductChem.visualBounds(b,this.layout).left),boxes=comps.map(c=>ProductChem.visualBounds(c,this.layout));for(let i=1;i<boxes.length;i++){const left=boxes[i-1].right,right=boxes[i].left;if(right-left>36)$('p-molecules').innerHTML+=`<text class="product-separator" x="${(left+right)/2}" y="${(boxes[i-1].baseline+boxes[i].baseline)/2}" text-anchor="middle" dominant-baseline="central" font-family="Arial" font-size="24" fill="#172532">+</text>`;}
 $('p-empty').hidden=!!this.graph.atoms.length;const names={bond1:'Single bond',bond2:'Double bond',bond3:'Triple bond',positive:'Positive charge',negative:'Negative charge',neutral:'Remove charge',move:'Move',erase:'Eraser'};$('p-tool-status').textContent=(names[this.tool]||this.tool+' atom')+(this.anchor&&this.tool.startsWith('bond')?' · choose the next atom or point':'');$('p-components').textContent=comps.length+' product'+(comps.length===1?'':'s')+' drawn';$('p-atom-status').textContent=ProductChem.validation(this.graph);$('p-undo').disabled=this.locked||!this.history.length;$('p-redo').disabled=this.locked||!this.future.length;document.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tool===this.tool)));}
}
globalThis.StructureEditor=StructureEditor;
})();

;
/* sn2-editor.js */
/* Wedge tools are local to SN2; the previously reviewed editor is unchanged. */
(()=>{'use strict';class SN2Editor extends StructureEditor{
target(e,p){const t=super.target(e,p);if(t.atom||t.bond!==undefined)return t;const nearest=this.layout.bonds.filter(b=>!this.hidden.has(b.a)&&!this.hidden.has(b.b)).map(b=>({b,d:Math.min(...bondSegments(b).map(segment=>segmentDistance(p,segment.a,segment.b)))})).filter(x=>x.d<10).sort((a,b)=>a.d-b.d)[0];return nearest?{bond:this.graph.bonds.findIndex(b=>ProductChem.key(b.a,b.b)===ProductChem.key(nearest.b.a,nearest.b.b))}:t;}
motion(e){if(this.tool!=='wedge'&&this.tool!=='hash')return super.motion(e);const tool=this.tool;this.tool='bond1';try{super.motion(e);}finally{this.tool=tool;}}
up(e){const d=this.drag;if(!d||d.id!==e.pointerId)return;if(!d.moved&&d.t.bond!==undefined&&this.tool!=='erase'){this.drag=null;document.getElementById('p-preview').innerHTML='';this.activate(d.p,d.t);return;}if((this.tool==='wedge'||this.tool==='hash')&&d.moved&&d.t.bond===undefined){const p=this.point(e),t=this.target(e,p);this.drag=null;document.getElementById('p-preview').innerHTML='';if(d.t.atom&&d.t.atom===t.atom)return;this.snapshot();const start=this.atom(d.t.atom)||this.addAtom(d.p),end=this.atom(t.atom)||this.addAtom(this.snapped(start,p));this.addBond(start.id,end.id,1);const b=this.graph.bonds.find(b=>ProductChem.key(b.a,b.b)===ProductChem.key(start.id,end.id));b.stereo=this.tool;b.stereoFrom=start.id;this.anchor=null;this.changed();return;}super.up(e);}

activate(p,t={}){if(this.locked)return;if(this.tool==='wedge'||this.tool==='hash'){if(t.bond===undefined){const tool=this.tool,from=this.anchor;this.tool='bond1';try{super.activate(p,t);}finally{this.tool=tool;}if(from&&this.anchor&&from!==this.anchor){const b=this.graph.bonds.find(b=>ProductChem.key(b.a,b.b)===ProductChem.key(from,this.anchor));if(b){b.stereo=tool;b.stereoFrom=from;}}this.changed();return;}const b=this.graph.bonds[t.bond];if(b.order!==1){document.getElementById('p-atom-status').textContent='Wedges and dashed bonds apply to single bonds.';return;}this.snapshot();const previous=b.stereo;b.stereo=this.tool;if(previous===this.tool)b.stereoFrom=b.stereoFrom===b.a?b.b:b.a;else b.stereoFrom=b.a;this.anchor=null;this.changed();return;}if(this.tool.startsWith('bond')&&t.bond!==undefined){this.snapshot();const b=this.graph.bonds[t.bond];b.order=Number(this.tool.slice(-1));delete b.stereo;delete b.stereoFrom;this.anchor=null;this.changed();return;}super.activate(p,t);}
addBond(a,b,order){super.addBond(a,b,order);const edge=this.graph.bonds.find(e=>ProductChem.key(e.a,e.b)===ProductChem.key(a,b));if(order!==1){delete edge.stereo;delete edge.stereoFrom;}}
snapped(a,p){const angle=Math.round(Math.atan2(p.y-a.y,p.x-a.x)/(Math.PI/6))*Math.PI/6;return{x:a.x+110*Math.cos(angle),y:a.y+110*Math.sin(angle)};}
fit(){if(!this.graph.atoms.length){this.board.setAttribute('viewBox','0 0 800 520');return;}const b=this.layout.bounds,w=Math.max(800,b.w+100),h=Math.max(520,b.h+100),x=b.x+b.w/2-w/2,y=b.y+b.h/2-h/2;this.board.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);const background=document.getElementById('p-grid-background');for(const[k,v]of Object.entries({x,y,width:w,height:h}))background.setAttribute(k,v);}
tidy(){document.getElementById('p-atom-status').textContent='Use Move to adjust the drawing. Keeping the current geometry preserves your wedge and dashed-bond configuration.';}
render(cursor=false){super.render(cursor);if(this.tool==='wedge'||this.tool==='hash')document.getElementById('p-tool-status').textContent=this.tool==='wedge'?'Solid wedge · click a bond or drag to draw; click again to reverse its taper':'Dashed bond · click a bond or drag to draw; click again to reverse its taper';}
}
globalThis.SN2Editor=SN2Editor;})();

;
/* alcohol-naming-core.js */
/* Alcohol suffix naming and stereochemistry, including diols and explicit H drawings. */
(()=>{'use strict';const stems={1:'meth',2:'eth',3:'prop',4:'but',5:'pent',6:'hex',7:'hept',8:'oct',9:'non',10:'dec'},copy=clone,at=(g,id)=>g.atoms.find(a=>a.id===id),ns=(g,id)=>g.bonds.filter(b=>b.a===id||b.b===id).map(b=>b.a===id?b.b:b.a);
function tree(g,id,parent){if(id==='@H')return[1,[]];const a=at(g,id),children=ns(g,id).filter(n=>n!==parent).map(n=>tree(g,n,id));for(let i=0;i<ProductChem.hydrogens(g,a);i++)children.push([1,[]]);children.sort((a,b)=>compare(b,a));return[{H:1,C:6,O:8}[a.element],children];}
function compare(a,b){if(a[0]!==b[0])return a[0]-b[0];for(let i=0;i<Math.max(a[1].length,b[1].length);i++){const d=(a[1][i]?.[0]||0)-(b[1][i]?.[0]||0);if(d)return d;}for(let i=0;i<a[1].length;i++){const d=compare(a[1][i],b[1][i]);if(d)return d;}return 0;}
function order(g,c){const groups=ns(g,c);for(let i=0;i<ProductChem.hydrogens(g,at(g,c));i++)groups.push('@H');return groups.sort((a,b)=>compare(tree(g,b,c),tree(g,a,c)));}
function configuration(g,c){const groups=order(g,c);if(groups.length!==4)return null;for(let i=1;i<4;i++)if(!compare(tree(g,groups[i-1],c),tree(g,groups[i],c)))return null;const v=SN2Chem.volume(g,c,groups);return Math.abs(v)<.01?null:v>0?'R':'S';}
function make(level,n,oh,subs=[],stereo={},common=[]){const source=[...oh.map(p=>[p,'Br']),...subs],base=HalideNaming.make(level,n,source),g=base.graph;for(const a of g.atoms)if(a.element==='Br')a.element='O';for(const[pos,rs]of Object.entries(stereo)){const c='c'+pos,b=g.bonds.find(b=>b.a===c&&b.b.startsWith('s'));b.stereo='wedge';b.stereoFrom=c;if(configuration(g,c)!==rs)b.stereo='hash';if(configuration(g,c)!==rs)throw Error('Bad alcohol stereo');}
const grouped={};for(const[p,t]of subs)(grouped[t]||=[]).push(p);const labels={Me:'methyl',Et:'ethyl'},prefix=Object.keys(grouped).sort((a,b)=>labels[a].localeCompare(labels[b])).map(t=>grouped[t].sort((a,b)=>a-b).join(',')+'-'+({2:'di',3:'tri',4:'tetra'}[grouped[t].length]||'')+labels[t]).join('-'),loc=[...oh].sort((a,b)=>a-b).join(','),parent=oh.length>1?stems[n]+'ane-'+loc+'-'+({2:'di',3:'tri'}[oh.length]||'')+'ol':n<3?stems[n]+'anol':stems[n]+'an-'+loc+'-ol',oldParent=oh.length>1?loc+'-'+stems[n]+'ane'+({2:'di',3:'tri'}[oh.length]||'')+'ol':n<3?stems[n]+'anol':loc+'-'+stems[n]+'anol',bare=prefix+parent,old=(prefix?prefix+'-':'')+oldParent,st=Object.entries(stereo).map(([p,s])=>p+s).join(','),start=st?'('+st+')-':'',aliases=[start+old];if(Object.keys(stereo).length===1){const rs=Object.values(stereo)[0];aliases.push('('+rs+')-'+bare,'('+rs+')-'+old);}aliases.push(...common);const actual=HalideNaming.centres(g).sort(),specified=Object.keys(stereo).map(p=>'c'+p).sort();if(JSON.stringify(actual)!==JSON.stringify(specified))throw Error('Unspecified alcohol stereochemistry: '+bare);return{level,n,oh,subs,stereo,graph:g,name:start+bare,aliases,id:level+'-'+start+bare};}
function validate(g){if(g.atoms.some(a=>!['C','H','O'].includes(a.element)))return'Use carbon, oxygen and hydrogen for these alcohols.';if(g.atoms.some(a=>a.charge))return'These alcohols are neutral.';if(g.bonds.some(b=>b.order!==1))return'These questions use single bonds.';return ProductChem.validation(g);}
function check(q,g){if(!g.atoms.length)return{correct:false,message:'Draw the complete named alcohol first.'};const error=validate(g);if(error)return{correct:false,message:error};const expected=ProductChem.normalized(q.graph),actual=ProductChem.normalized(g);if(!ProductChem.isomorphic(expected,actual))return{correct:false,message:'Check the longest chain containing OH, the OH positions and the branches.'};const centres=Object.keys(q.stereo).map(p=>'c'+p);if(!centres.length)return{correct:true,message:'Correct.'};const adjacency=g=>new Map(g.atoms.map(a=>[a.id,new Map(g.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>[b.a===a.id?b.b:b.a,b.order]))])),ea=adjacency(expected),aa=adjacency(actual),sig=(n,m)=>[n.element,n.h,n.charge||0,m.get(n.id).size].join(':'),sequence=[...expected.atoms].sort((x,y)=>ea.get(y.id).size-ea.get(x.id).size),map=new Map(),used=new Set();function visit(i){if(i===sequence.length)return centres.every(c=>{const refs=order(q.graph,c),ev=SN2Chem.volume(q.graph,c,refs),av=SN2Chem.volume(g,map.get(c),refs.map(id=>id==='@H'?id:map.get(id)));return Math.abs(av)>.01&&av*ev>0;});const n=sequence[i];for(const a of actual.atoms){if(used.has(a.id)||sig(n,ea)!==sig(a,aa)||[...map].some(([id,to])=>(ea.get(n.id).get(id)||0)!==(aa.get(a.id).get(to)||0)))continue;map.set(n.id,a.id);used.add(a.id);if(visit(i+1))return true;used.delete(a.id);map.delete(n.id);}return false;}return visit(0)?{correct:true,message:'Correct. The structure and absolute configuration match the name.'}:{correct:false,message:'The connectivity is correct. Check R/S at every named centre; use wedge/dashed bonds with the narrow end at the stereocentre.'};}
const norm=s=>s.trim().toLowerCase().replace(/[−–—]/g,'-').replace(/\s+/g,'');function nameCorrect(q,value){return[q.name,...q.aliases].some(n=>norm(n)===norm(value));}globalThis.AlcoholNaming={make,validate,check,nameCorrect,configuration,order};})();

;
/* addition-stereo.js */
/* Stereochemistry under complete connectivity mappings, including rings and meso products. */
(()=>{'use strict';const P=ProductChem,at=(g,id)=>g.atoms.find(a=>a.id===id),ns=(g,id)=>g.bonds.filter(b=>b.a===id||b.b===id).map(b=>b.a===id?b.b:b.a),same=(a,b)=>P.isomorphic(P.normalized(a),P.normalized(b));
function stereoMatch(expected,actual){const e=P.normalized(expected),a=P.normalized(actual);if(!same(expected,actual))return false;const centres=expected.centres||[];if(!centres.length)return true;const adjacency=g=>{const m=new Map(g.atoms.map(a=>[a.id,new Map()]));for(const b of g.bonds){m.get(b.a).set(b.b,b.order);m.get(b.b).set(b.a,b.order);}return m;},ea=adjacency(e),aa=adjacency(a),sig=(n,m)=>[n.element,n.charge||0,n.h||0,...[...m.get(n.id).values()].sort()].join(':'),sequence=[...e.atoms].sort((x,y)=>aa.size&&a.atoms.filter(n=>sig(n,aa)===sig(x,ea)).length-a.atoms.filter(n=>sig(n,aa)===sig(y,ea)).length),mapped=new Map(),used=new Set(),refs=centres.map(c=>{const ids=ns(expected,c).filter(id=>at(expected,id).element!=='H');if(ids.length===3)ids.push('@H');return{c,ids,volume:SN2Chem.volume(expected,c,ids)};});
function visit(i){if(i===sequence.length)return refs.every(r=>{const v=SN2Chem.volume(actual,mapped.get(r.c),r.ids.map(id=>id==='@H'?id:mapped.get(id)));return Math.abs(v)>.01&&v*r.volume>0;});const n=sequence[i];for(const target of a.atoms){if(used.has(target.id)||sig(n,ea)!==sig(target,aa)||[...mapped].some(([id,to])=>(ea.get(n.id).get(id)||0)!==(aa.get(target.id).get(to)||0)))continue;mapped.set(n.id,target.id);used.add(target.id);if(visit(i+1))return true;mapped.delete(n.id);used.delete(target.id);}return false;}return visit(0);}
function matchSet(expected,actual){if(expected.length!==actual.length)return false;const used=new Set();return expected.every(e=>{const i=actual.findIndex((a,j)=>!used.has(j)&&stereoMatch(e,a));if(i<0)return false;used.add(i);return true;});}
globalThis.AdditionStereo={stereoMatch,matchSet};})();

;
/* hydration-display.js */
(()=>{'use strict';
const baseDisplay=ProductChem.display;ProductChem.display=g=>{const d=baseDisplay(g);for(const a of d.atoms)a.hideLonePairs=true;return d;};

// Anchor every OH bond to oxygen with a close, consistent label clearance.
const alcoholBaseLayout=layoutGraph;layoutGraph=function(g,padding,options){const l=alcoholBaseLayout(g,padding,options);for(const a of l.atoms.filter(a=>a.element==='O'&&a.h===1&&!a.condensedMe)){const edge=g.bonds.find(b=>b.a===a.id||b.b===a.id),heavy=edge&&g.atoms.find(n=>n.id===(edge.a===a.id?edge.b:edge.a));a.compactOxygenBond=true;a.hSide=heavy&&heavy.x>a.x+20?-1:1;a.left=11+(a.hSide<0?20:0);a.right=11+(a.hSide>0?20:0);}const xs=l.atoms.flatMap(a=>[a.x-a.left,a.x+a.right]),ys=l.atoms.flatMap(a=>[a.y-a.halfH,a.y+a.halfH]);l.bounds={x:Math.min(...xs),y:Math.min(...ys),w:Math.max(...xs)-Math.min(...xs),h:Math.max(...ys)-Math.min(...ys)};return l;};
const alcoholBaseSegments=bondSegments;bondSegments=function(b){return alcoholBaseSegments(b).map(s=>({...s,a:{x:s.a.x+(b.start.compactOxygenBond?4*b.ux:0),y:s.a.y+(b.start.compactOxygenBond?4*b.uy:0)},b:{x:s.b.x-(b.end.compactOxygenBond?4*b.ux:0),y:s.b.y-(b.end.compactOxygenBond?4*b.uy:0)}}));};
const alcoholBaseMarkup=additionMarkup;additionMarkup=function(l,q){const ordinary=alcoholBaseMarkup({...l,bonds:l.bonds.filter(b=>b.stereo!=='hash')},q);return ordinary+l.bonds.filter(b=>b.stereo==='hash').map(b=>{const seg=bondSegments(b)[0],from=b.stereoFrom===b.b?seg.b:seg.a,to=b.stereoFrom===b.b?seg.a:seg.b,dx=to.x-from.x,dy=to.y-from.y,length=Math.hypot(dx,dy),ux=dx/length,uy=dy/length;return '<g class="stereo-bond" stroke="#172532" stroke-width="1.7">'+Array.from({length:8},(_,i)=>{const t=(i+1)/8,x=from.x+dx*t,y=from.y+dy*t,w=7*t;return `<path d="M${x-uy*w} ${y+ux*w} L${x+uy*w} ${y-ux*w}"/>`;}).join('')+'</g>';}).join('');};
})();

;
/* enantiomer-answer.js */
/* An enantiomer marker is an answer annotation, never an atom in the molecular graph. */
(()=>{'use strict';class EnantiomerEditor extends SN2Editor{
 markerHit(p){const m=this.graph.enantiomerMarker;return m&&Math.abs(p.x-m.x)<40&&Math.abs(p.y-m.y)<22;}
 activate(p,t={}){if(this.locked)return;if(this.tool==='en'){this.snapshot();this.graph.enantiomerMarker={x:p.x,y:p.y};this.anchor=null;this.changed();return;}return super.activate(p,t);}
 down(e){if(this.locked||e.button>0)return;const p=this.point(e);if(this.tool==='en'||this.tool==='move'&&this.markerHit(p)){e.preventDefault();this.snapshot();this.graph.enantiomerMarker={x:p.x,y:p.y};this.enDrag=e.pointerId;this.anchor=null;this.board.setPointerCapture?.(e.pointerId);this.changed();return;}super.down(e);}
 motion(e){if(this.enDrag===e.pointerId){this.graph.enantiomerMarker=this.point(e);this.render();return;}super.motion(e);}
 up(e){if(this.enDrag===e.pointerId){this.enDrag=null;this.changed();return;}super.up(e);}
 eraseAt(p,t={},record=true){if(this.markerHit(p)){if(record)this.snapshot();delete this.graph.enantiomerMarker;this.changed();return true;}return super.eraseAt(p,t,record);}
 render(cursor=false){super.render(cursor);const m=this.graph.enantiomerMarker;document.getElementById('p-enantiomer').innerHTML=m?`<text x="${m.x}" y="${m.y}" text-anchor="middle" dominant-baseline="central" fill="#163d68" font-family="Arial,sans-serif" font-size="27" font-weight="600">+ en</text>`:'';if(m){const b=this.layout.bounds,left=Math.min(b.x,m.x-40),top=Math.min(b.y,m.y-22);this.layout.bounds={x:left,y:top,w:Math.max(b.x+b.w,m.x+40)-left,h:Math.max(b.y+b.h,m.y+22)-top};}if(this.tool==='en')document.getElementById('p-tool-status').textContent='+ en · click beside your structure to place the other enantiomer marker';}
}
function create(editor){return{restore(){},value(){return!!editor.graph.enantiomerMarker;}};}
function check(q,drawing,marker,base,match){if(!q.products)return base(q,drawing);const error=ProductChem.validation(drawing);if(error)return{correct:false,message:error};if(!q.racemic&&marker)return{correct:false,message:'This product is achiral. Remove + en; there is no second enantiomer.'};const parts=ProductChem.components(drawing);if(q.racemic&&parts.length===1){const correct=q.products.some(expected=>match(expected,drawing));if(!correct)return{correct:false,message:'Check the OH position, carbon skeleton and wedge/dashed bonds.'+(q.ring?' H and OH must add syn.':'')};if(!marker)return{correct:false,message:'Your enantiomer is correct. Add + en beside the drawing to indicate the racemic pair.'};return{correct:true,message:'Correct. + en indicates the other enantiomer. '+q.explanation};}if(q.racemic&&marker&&parts.length!==1)return{correct:false,message:'With + en selected, draw just one enantiomer.'};return base(q,drawing);}
globalThis.EnantiomerEditor=EnantiomerEditor;globalThis.EnantiomerAnswer={create,check};})();

;
/* alcohols.js */
/* Shared sketcher, molecular matching and reviewed full-headed curly arrows. */
(()=>{'use strict';const el=id=>document.getElementById(id),mechanism=new URLSearchParams(location.search).get('task')==='mechanism',P=ProductChem,cp=P.copy;
el('alcohol-'+(mechanism?'mechanism':'product')+'-tab').setAttribute('aria-current','page');
el('reverse-family').textContent='Alcohols';document.title='Alkoxide Formation · Alcohols · Orgo 101';
document.querySelector('.reverse-card').hidden=mechanism;document.querySelector('.addition-app').hidden=!mechanism;document.querySelector('[data-reverse-level]').parentElement.hidden=mechanism;el('reverse-question').parentElement.hidden=mechanism;
const opts={compactOxygenBonds:true,negativeChargeAbove:true,raisedNegativeCharges:true,chargePairClearance:17,cardinalPairs:true};
function pictureLayout(g){const shown=cp(g),o=shown.atoms.find(a=>a.id==='acid'),link=shown.bonds.find(b=>b.a==='acid'||b.b==='acid'),c=shown.atoms.find(a=>a.id===(link.a==='acid'?link.b:link.a));if(c.id==='c0'&&shown.bonds.filter(b=>b.a===c.id||b.b===c.id).length<=2&&!shown.bonds.some(b=>b.a==='side0'||b.b==='side0')){o.x=c.x-95.2628;o.y=c.y-55;for(const a of shown.atoms)a.x=-a.x;}const graph=P.display(shown);for(const a of graph.atoms){delete a.condensedMe;delete a.hidden;if(a.element==='C')a.skeletal=true;}return layoutGraph(graph,7,opts);}
const pictureLayouts=AlcoholChem.bank.map(q=>pictureLayout(q.start)),pictureWidth=Math.ceil(Math.max(...pictureLayouts.map(l=>l.bounds.w))+50),pictureHeight=Math.ceil(Math.max(...pictureLayouts.map(l=>l.bounds.h))+50);
function picture(g,label){const l=pictureLayout(g),b=l.bounds,w=b.w+50,h=b.h+50;return `<svg class="oxidation-molecule-svg" viewBox="${b.x-25} ${b.y-25} ${w} ${h}" width="${w*.65}" height="${h*.65}" style="--alcohol-diagram-width:${w*.65}px;width:var(--alcohol-diagram-width)" role="img" aria-label="${label}">${additionMarkup(l,{topic:'product'})}</svg>`;}
const mechanismBounds=AlcoholChem.mechanisms.flatMap(q=>[q.start,q.product].map(g=>layoutGraph(cp(g),7,opts).bounds)),mechanismCell=Math.ceil(Math.max(...mechanismBounds.map(b=>b.w))+80),mechanismTop=Math.min(...mechanismBounds.map(b=>b.y))-140,mechanismBottom=Math.max(...mechanismBounds.map(b=>b.y+b.h))+50;
// Hydride products retain an explicit H–H bond. No proton-transfer condensation.
additionLayout=function(q){if(cache.has(q.id))return cache.get(q.id);const start=layoutGraph(cp(q.start),7,opts),product=layoutGraph(cp(q.product),7,opts);for(const a of start.atoms)start.sources.push({id:'origin:'+a.id,key:'origin:'+a.id,type:'atom',atom:a,x:a.x,y:a.y,angle:-Math.PI/2,label:'Start at '+(a.skeletal?'carbon':a.element)+' atom'});const routes=new Map(),bounds={...start.bounds},companions=[];for(const m of [...q.moves].reverse()){for(const s of start.sources.filter(s=>s.key===locKey(m.from))){const t=start.targets.find(t=>t.key===targetForMove(q,m)),r=leavingRoute(start,s,t,q,companions);routes.set(s.id+'>'+t.key,r);companions.push(...visibleArrowSamples(r,s));for(const p of [r.start,...r.points,r.e,...r.wings]){const right=Math.max(bounds.x+bounds.w,p.x+25),bottom=Math.max(bounds.y+bounds.h,p.y+25);bounds.x=Math.min(bounds.x,p.x-25);bounds.y=Math.min(bounds.y,p.y-25);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;}}}const result={start,product,routes,bounds};cache.set(q.id,result);return result;};
renderReaction=function(q,showArrows=true,interactive=true){const l=additionLayout(q),b={...l.bounds};let body=additionMarkup(l.start,q);if(showArrows)for(const a of placed){const key=a.source.id+'>'+a.target.key;let route=l.routes.get(key);if(!route){route=additionRoute(l.start,a.source,a.target,q);l.routes.set(key,route);}body+=additionArrow(route,a.source);for(const p of [route.start,...route.points,route.e,...route.wings]){const right=Math.max(b.x+b.w,p.x+25),bottom=Math.max(b.y+b.h,p.y+25);b.x=Math.min(b.x,p.x-25);b.y=Math.min(b.y,p.y-25);b.w=right-b.x;b.h=bottom-b.y;}}
if(interactive&&!locked){if(selected)body+=l.start.targets.map(t=>`<circle class="a-hit" fill="transparent" data-destination="${t.key}" cx="${t.x}" cy="${t.y}" r="18" role="button" tabindex="0" aria-label="Destination: ${esc(t.label)}"/>`).join('')+`<circle class="a-selected" cx="${selected.x}" cy="${selected.y}" r="10" fill="none" stroke="#163d68" stroke-width="1.5"/><g id="a-live"></g>`;else body+=l.start.sources.map(s=>`<circle class="a-hit" fill="transparent" data-source="${s.id}" cx="${s.x}" cy="${s.y}" r="13" role="button" tabindex="0" aria-label="${esc(s.label)}"/>`).join('');}
const p=l.product.bounds,top=Math.min(b.y,p.y)-100,bottom=Math.max(b.y+b.h,p.y+p.h)+50,h=bottom-top,cell=Math.max(b.w,p.w)+80,w=cell*2+160,sy=-top,px=cell+160+(cell-p.w)/2-p.x,sx=(cell-b.w)/2-b.x;
return`<svg class="addition-canvas proton-canvas" width="${w*.78}" height="${h*.78}" viewBox="0 0 ${w} ${h}" role="group" aria-label="Alcohol and hydride form alkoxide and hydrogen"><svg id="a-board" x="${sx+b.x}" y="${sy+b.y}" width="${b.w}" height="${b.h}" viewBox="${b.x} ${b.y} ${b.w} ${b.h}" overflow="visible">${body}</svg><path d="M${cell+30} ${sy+220}h100m-13 -8l13 8l-13 8" fill="none" stroke="#172532" stroke-width="2"/><g transform="translate(${px} ${sy})" role="img" aria-label="Alkoxide and H₂">${additionMarkup(l.product,q)}</g></svg>`;};
if(globalThis.__ALCOHOL_TEST__){globalThis.alcoholMechanismApi={layout:additionLayout,render:renderReaction,grade,picture};return;}
if(mechanism){const help=document.createElement('p');help.className='alcohol-spectator';help.textContent='NaH or KH is shown as H⁻. The metal cation is a separate spectator ion and is omitted from the mechanism.';el('a-drawing').after(help);el('a-check').addEventListener('click',check);el('a-hint').addEventListener('click',()=>tell('Hint: '+current().hint));el('a-undo').addEventListener('click',()=>{placed.pop();selected=null;drag=null;tell('Last arrow removed.');draw();});el('a-clear').addEventListener('click',()=>{placed=[];selected=null;drag=null;tell('Arrows cleared.');draw();});el('a-prev').addEventListener('click',()=>{if(index>0)begin(index-1);});el('a-next').addEventListener('click',()=>{if(index<questions().length-1)begin(index+1);});el('a-question').addEventListener('change',e=>begin(Number(e.target.value)));document.querySelectorAll('[data-a-level]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.aLevel)));choose('easy');return;}
class AlcoholEditor extends SN2Editor{fit(){const r=this.board.getBoundingClientRect();if(!r.width||!r.height)return;const b=this.layout.bounds,w=r.width/.65,h=r.height/.65,x=this.graph.atoms.length?b.x+b.w/2-w/2:0,y=this.graph.atoms.length?b.y+b.h/2-h/2:0;this.board.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);for(const[k,v]of Object.entries({x,y,width:w,height:h}))el('p-grid-background').setAttribute(k,v);}}
let lev='easy',pos=0,loading=false;const drafts=new Map(),completed=new Set(),qs=()=>AlcoholChem.bank.filter(q=>q.level===lev),q=()=>qs()[pos],editor=new AlcoholEditor(()=>{if(!loading&&q())drafts.set(q().id,editor.getGraph());});
for(const tool of ['wedge','hash','en','I','Ph','Cl','Br','bond3'])document.querySelector('[data-tool="'+tool+'"]').hidden=true;
el('reverse-hidden-start').hidden=true;el('reverse-options').hidden=true;el('reverse-editor').hidden=false;el('reverse-stereo-note').textContent='Draw only the organic alkoxide, including O⁻. Omit the metal counterion and H₂; there is no covalent O–metal bond.';
document.querySelector('.reverse-card').classList.add('oxidation-drawing');
function feedback(text,state=''){el('reverse-feedback').textContent=text;el('reverse-feedback').dataset.state=state;}
function show(n=0){pos=n;loading=true;editor.setLocked(false);editor.setGraph(drafts.get(q().id)||{atoms:[],bonds:[]},false);editor.setTool('bond1');editor.setLocked(completed.has(q().id));loading=false;el('reverse-question').innerHTML=qs().map((v,i)=>`<option value="${i}">Question ${i+1}</option>`).join('');el('reverse-question').value=pos;const count=qs().filter(v=>completed.has(v.id)).length;el('reverse-count').textContent=`Question ${pos+1} of ${qs().length}`;el('reverse-score').textContent=`Completed: ${count} / ${qs().length}`;el('reverse-progress').style.width=count/qs().length*100+'%';el('reverse-prompt').textContent='Draw the Alkoxide';el('reverse-help').textContent='Draw the organic product of the alcohol deprotonation.';el('reverse-products').innerHTML=picture(q().start,'Alcohol starting material');el('reverse-reagent').textContent=q().reagent;el('reverse-condition').textContent='';el('reverse-prev').disabled=pos===0;el('reverse-next').disabled=pos===qs().length-1;el('reverse-check').disabled=completed.has(q().id);document.querySelectorAll('[data-reverse-level]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.reverseLevel===lev)));feedback(completed.has(q().id)?'Correct. '+q().explanation:'',completed.has(q().id)?'correct':'');editor.fit();}
el('reverse-question').addEventListener('change',e=>show(+e.target.value));el('reverse-prev').onclick=()=>show(pos-1);el('reverse-next').onclick=()=>show(pos+1);el('reverse-hint').onclick=()=>feedback('Hint: '+q().hint,'hint');el('reverse-check').onclick=()=>{const r=AlcoholChem.check(q(),editor.getGraph());if(r.correct){completed.add(q().id);show(pos);}else feedback(r.message,'incorrect');};document.querySelectorAll('[data-reverse-level]').forEach(b=>b.onclick=()=>{lev=b.dataset.reverseLevel;show();});show();globalThis.alcoholProductApi={editor,show,current:q,check:()=>AlcoholChem.check(q(),editor.getGraph())};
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


}
if(location.pathname.endsWith("/alcohol-preparation.html")){
;
/* startup */
var PRODUCT_PRACTICE_MODE=true;
;
/* addition-bank.js */
/* One elementary nucleophilic addition step. Products are derived from electron-pair moves. */
const clone=x=>JSON.parse(JSON.stringify(x)),keyBond=(a,b)=>[a,b].sort().join('~');
const LP=id=>({type:'lp',id}),BD=(a,b)=>({type:'bond',a,b}),move=(from,to)=>({from,to});
function formal(g,a){if(a.element==='R')return 0;return {H:1,C:4,N:5,O:6,Cl:7,Br:7,I:7}[a.element]-2*a.lp-a.h-g.bonds.filter(b=>b.a===a.id||b.b===a.id).reduce((s,b)=>s+b.order,0);}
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
if(typeof module!=='undefined')module.exports={ADDITION_BANK,formal,apply,keyBond};

;
/* products-core.js */
/* Molecular answers are marked by chemistry, independently of drawing coordinates. */
(()=>{
'use strict';
const copy=x=>JSON.parse(JSON.stringify(x)),key=(a,b)=>[a,b].sort().join('~'),electrons={H:1,C:4,N:5,O:6,Cl:7,Br:7,I:7};
function bondOrder(g,id){return g.bonds.filter(b=>b.a===id||b.b===id).reduce((n,b)=>n+b.order,0);}
function hydrogens(g,a){if(a.element==='H'||a.element==='Ph')return 0;const capacity=a.element==='C'?4-Math.abs(a.charge||0):a.element==='N'?3+(a.charge||0):a.element==='O'?2+(a.charge||0):1+(a.charge||0);return Math.max(0,capacity-bondOrder(g,a.id));}
function fromChemical(g){return {atoms:g.atoms.map(a=>({id:a.id,element:a.element==='R'?a.label==='Me'?'C':a.label:a.element,charge:a.element==='R'?0:formal(g,a),x:a.x,y:a.y})),bonds:g.bonds.map(b=>({a:b.a,b:b.b,order:b.order}))};}
function normalized(g){
 const bonds=g.bonds.map(b=>({...b})),atoms=g.atoms.map(a=>({...a,h:hydrogens(g,a),charge:a.charge||0})),byId=new Map(atoms.map(a=>[a.id,a])),removed=new Set();
 for(const a of atoms.filter(a=>a.element==='H'&&!a.charge)){const attached=bonds.filter(b=>b.a===a.id||b.b===a.id);if(attached.length===1&&attached[0].order===1){const neighbor=byId.get(attached[0].a===a.id?attached[0].b:attached[0].a);if(neighbor.element!=='H'&&neighbor.element!=='Ph'){neighbor.h++;removed.add(a.id);}}}
 return {atoms:atoms.filter(a=>!removed.has(a.id)),bonds:bonds.filter(b=>!removed.has(b.a)&&!removed.has(b.b))};
}
function chemicalExpected(g){
 // Retain the specified hydrogen counts before folding explicitly drawn H atoms.
 const atoms=g.atoms.map(a=>({id:a.id,element:a.element==='R'?(a.label==='Me'?'C':a.label):a.element,charge:a.element==='R'?0:formal(g,a),h:a.element==='R'?(a.label==='Me'?3:0):a.h||0,x:a.x,y:a.y})),bonds=g.bonds.map(b=>({...b})),byId=new Map(atoms.map(a=>[a.id,a])),removed=new Set();
 for(const a of atoms.filter(a=>a.element==='H'&&!a.charge)){const attached=bonds.filter(b=>b.a===a.id||b.b===a.id);if(attached.length===1&&attached[0].order===1){const neighbor=byId.get(attached[0].a===a.id?attached[0].b:attached[0].a);if(neighbor.element!=='H'&&neighbor.element!=='Ph'){neighbor.h++;removed.add(a.id);}}}
 return {atoms:atoms.filter(a=>!removed.has(a.id)),bonds:bonds.filter(b=>!removed.has(b.a)&&!removed.has(b.b))};
}
function components(g){const remaining=new Set(g.atoms.map(a=>a.id)),out=[];while(remaining.size){const start=remaining.values().next().value,ids=new Set([start]),queue=[start];remaining.delete(start);while(queue.length){const id=queue.shift();for(const b of g.bonds.filter(b=>b.a===id||b.b===id)){const other=b.a===id?b.b:b.a;if(remaining.has(other)){remaining.delete(other);ids.add(other);queue.push(other);}}}out.push({atoms:g.atoms.filter(a=>ids.has(a.id)),bonds:g.bonds.filter(b=>ids.has(b.a)&&ids.has(b.b))});}return out;}
function label(a){return [a.element,a.charge||0,a.h||0].join(':');}
function isomorphic(a,b){
 if(a.atoms.length!==b.atoms.length||a.bonds.length!==b.bonds.length)return false;
 const maps=g=>{const adj=new Map(g.atoms.map(a=>[a.id,new Map()]));for(const e of g.bonds){adj.get(e.a).set(e.b,e.order);adj.get(e.b).set(e.a,e.order);}return adj;},aa=maps(a),bb=maps(b),signature=(g,adj,atom)=>label(atom)+'/'+[...adj.get(atom.id).values()].sort().join(','),as=a.atoms.map(x=>signature(a,aa,x)),bs=b.atoms.map(x=>signature(b,bb,x));
 if([...as].sort().join('|')!==[...bs].sort().join('|'))return false;
 const order=a.atoms.map((atom,i)=>({atom,i})).sort((x,y)=>bs.filter(s=>s===as[x.i]).length-bs.filter(s=>s===as[y.i]).length||aa.get(y.atom.id).size-aa.get(x.atom.id).size),mapped=new Map(),used=new Set();
 function visit(n){if(n===order.length)return true;const{atom,i}=order[n];for(let j=0;j<b.atoms.length;j++){const target=b.atoms[j];if(used.has(target.id)||as[i]!==bs[j])continue;let ok=true;for(const[id,to]of mapped)if((aa.get(atom.id).get(id)||0)!==(bb.get(target.id).get(to)||0)){ok=false;break;}if(!ok)continue;mapped.set(atom.id,target.id);used.add(target.id);if(visit(n+1))return true;mapped.delete(atom.id);used.delete(target.id);}return false;}
 return visit(0);
}
function inventory(g){const counts={};for(const a of g.atoms){counts[a.element]=(counts[a.element]||0)+1;if(a.h)counts.H=(counts.H||0)+a.h;}return Object.keys(counts).sort().map(k=>k+counts[k]).join(',');}
function validation(g){
 const ids=new Set();for(const a of g.atoms){if(ids.has(a.id))return'Duplicate atom.';ids.add(a.id);if(!['C','O','N','H','Cl','Br','I','Ph'].includes(a.element))return'Choose an atom from the toolbar.';if(a.element==='Ph'&&a.charge)return'Ph represents a neutral phenyl group. Place a charge on the appropriate atom.';if(!Number.isInteger(a.charge||0)||Math.abs(a.charge||0)>1)return'This set uses formal charges of +1, 0 or −1.';}
 const seen=new Set();for(const b of g.bonds){if(b.a===b.b||!ids.has(b.a)||!ids.has(b.b)||![1,2,3].includes(b.order)||seen.has(key(b.a,b.b)))return'Check the bonds in your drawing.';seen.add(key(b.a,b.b));}
 for(const a of g.atoms){const bo=bondOrder(g,a.id),capacity=a.element==='Ph'?1:a.element==='H'?(a.charge?0:1):a.element==='C'?4-Math.abs(a.charge||0):a.element==='N'?3+(a.charge||0):a.element==='O'?2+(a.charge||0):1+(a.charge||0);if(bo>capacity)return`Check the valence of ${a.element}: it has too many bonds for its charge.`;}
 return'';
}
function check(q,drawing){
 if(!drawing.atoms.length)return{correct:false,message:q.mainProductOnly?'Draw the main product before checking.':'Draw the product/s before checking.'};const invalid=validation(drawing);if(invalid)return{correct:false,message:invalid};
 const actual=normalized(drawing),expected=chemicalExpected(q.product);if(isomorphic(actual,expected))return{correct:true,message:'Correct. '+q.explanation};
 const charge=g=>g.atoms.reduce((sum,a)=>sum+(a.charge||0),0);
 if(charge(actual)!==charge(expected))return{correct:false,message:q.mainProductOnly?'Check the formal charges on the main product. The other species will be added automatically.':'Check the formal charges. Total charge must be conserved across this step.'};
 if(inventory(actual)!==inventory(expected))return{correct:false,message:q.mainProductOnly?'Draw only the main product, with the correct atoms and hydrogens. Leave out counterions and small by-products; these are added automatically.':'Check that every atom and hydrogen is present in the products. Hydrogens are added automatically from each atom’s bonds and formal charge.'};
 if(components(actual).length!==components(expected).length)return{correct:false,message:q.mainProductOnly?'Draw just the main product. The remaining species appear once it is correct.':'Check how many separate products form. Include the leaving group or the other proton-transfer product where applicable.'};
 return{correct:false,message:'Check the bonds and the positions of the charges. Follow every shown arrow, including any change in bond order.'};
}
// The drawing task follows the substrate; small coproducts remain part of the
// balanced answer but are supplied only after the student's main product is right.
function forDrawing(q){
 const parts=components(q.product),organic=id=>parts.find(c=>c.atoms.some(a=>a.id===id)&&c.atoms.some(a=>a.element==='C'||a.element==='R'));
 const chosen=q.drawingProductAnchor?parts.find(c=>c.atoms.some(a=>a.id===q.drawingProductAnchor)):q.topic==='proton'?(organic(q.acid||'acid')||parts.find(c=>c.atoms.some(a=>a.id===(q.donor||'base')))):parts.find(c=>c.atoms.some(a=>a.id===(q.acceptor||'c')));
 if(!chosen)throw Error('Missing main drawing product: '+q.id);
 return{...q,product:copy(chosen),mainProductOnly:true};
}
function checkMain(q,drawing){return check(forDrawing(q),drawing);}
// Measure what is actually visible, including label width, lone pairs and charges.
function visualBounds(g,layout){
 const ids=new Set(g.atoms.map(a=>a.id));if(!layout&&typeof layoutGraph==='function')layout=layoutGraph(display(g),7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true});
 const atoms=layout?layout.atoms.filter(a=>ids.has(a.id)):display(g).atoms.filter(a=>!a.hidden).map(a=>({...a,left:a.condensedMe?31:20,right:a.condensedMe?50:20,halfH:15})),pairs=layout?layout.sources.filter(a=>a.type==='lp'&&ids.has(a.owner)):[],charges=layout?layout.charges.filter(a=>ids.has(a.owner)):[],xs=atoms.flatMap(a=>[a.x-a.left,a.x+a.right]).concat(pairs.flatMap(a=>[a.x-6,a.x+6]),charges.flatMap(a=>[a.x-9,a.x+9])),ys=atoms.flatMap(a=>[a.y-a.halfH,a.y+a.halfH]).concat(pairs.flatMap(a=>[a.y-6,a.y+6]),charges.flatMap(a=>[a.y-9,a.y+9]));
 const pi=g.bonds.find(b=>b.order===2&&[b.a,b.b].every(id=>g.atoms.find(a=>a.id===id)?.element==='C')),baseline=pi?(g.atoms.find(a=>a.id===pi.a).y+g.atoms.find(a=>a.id===pi.b).y)/2:(Math.min(...atoms.map(a=>a.y))+Math.max(...atoms.map(a=>a.y)))/2;
 return{left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...ys),bottom:Math.max(...ys),baseline};
}
function completeDrawing(q,drawing){
 const main=forDrawing(q),mainIds=new Set(main.product.atoms.map(a=>a.id)),extras=components(q.product).filter(c=>!c.atoms.some(a=>mainIds.has(a.id))),out=copy(drawing);
 const lengths=drawing.bonds.map(b=>{const a=drawing.atoms.find(a=>a.id===b.a),n=drawing.atoms.find(a=>a.id===b.b);return Math.hypot(a.x-n.x,a.y-n.y);}).filter(n=>n>10).sort((a,b)=>a-b),scale=(lengths.length?lengths[Math.floor(lengths.length/2)]:80)/110;
 const gap=Math.max(90,90*scale),mainBox=visualBounds(out);let edge=mainBox.right+gap;const cy=mainBox.baseline;
 extras.forEach((part,i)=>{const raw=fromChemical(part);raw.bonds=copy(part.bonds);const implicit=new Set(raw.atoms.filter(a=>a.element==='H'&&!a.charge&&raw.bonds.some(b=>(b.a===a.id||b.b===a.id)&&b.order===1&&raw.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a)).element!=='H')).map(a=>a.id));raw.atoms=raw.atoms.filter(a=>!implicit.has(a.id));raw.bonds=raw.bonds.filter(b=>!implicit.has(b.a)&&!implicit.has(b.b));for(const a of raw.atoms){a.x*=scale;a.y*=scale;}const box=visualBounds(raw),dx=edge-box.left,dy=cy-box.baseline,ids=new Map();for(const a of raw.atoms){let id='auto-'+i+'-'+a.id;while(out.atoms.some(n=>n.id===id))id+='-';ids.set(a.id,id);a.id=id;a.x+=dx;a.y+=dy;}for(const b of raw.bonds){b.a=ids.get(b.a);b.b=ids.get(b.b);if(b.stereoFrom)b.stereoFrom=ids.get(b.stereoFrom);}out.atoms.push(...raw.atoms);out.bonds.push(...raw.bonds);edge=box.right+dx+gap;});
 return out;
}
function display(g){
 const graph={atoms:g.atoms.map(a=>{const h=hydrogens(g,a),bo=bondOrder(g,a.id),lp=a.element==='Ph'?0:(electrons[a.element]-(a.charge||0)-bo-h)/2;return{id:a.id,element:a.element==='Ph'?'R':a.element,label:a.element==='Ph'?'Ph':a.element,x:a.x,y:a.y,h,lp,skeletal:a.element==='C'&&bo>0,arrowGap:a.element==='C'?10:5,hideLonePairs:!Number.isInteger(lp)||lp<0||['O','N'].includes(a.element)&&(a.charge||0)>0,pairPadding:['Cl','Br','I'].includes(a.element)?3:undefined};}),bonds:copy(g.bonds)};
 for(const a of graph.atoms.filter(a=>a.element==='O'||a.element==='N')){const methyls=graph.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>graph.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a))).filter(n=>n.element==='C'&&hydrogens(g,g.atoms.find(x=>x.id===n.id))===3&&bondOrder(g,n.id)===1);if(methyls.length){if(a.element==='O'&&methyls.length===1){a.condensedMe=true;}else{const label=(a.h?'H'+(a.h>1?a.h:''):'')+'Me'+(methyls.length>1?methyls.length:'');const visible=graph.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>graph.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a))).filter(n=>!methyls.includes(n));if(visible.reduce((sum,n)=>sum+n.x-a.x,0)>0)a.condensedPrefix=label;else a.condensedSuffix=label;}for(const m of methyls)m.hidden=true;}if(a.element==='N'&&(g.atoms.find(n=>n.id===a.id).charge||0)>0)a.positiveChargeClearN=true;}
 return graph;
}
const api={copy,key,hydrogens,bondOrder,fromChemical,normalized,chemicalExpected,components,isomorphic,inventory,validation,check,forDrawing,checkMain,completeDrawing,visualBounds,display};globalThis.ProductChem=api;if(typeof module!=='undefined')module.exports=api;
})();

;
/* geometry.js */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pretty=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]).replace(/\+/g,'⁺');
const chemistryTopic=q=>q.chemistryTopic||q.topic;
const locKey=l=>l.type==='lp'?'lp:'+l.id:'bond:'+keyBond(l.a,l.b);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function labelWidth(text){return [...text].reduce((n,c)=>n+(/\d/.test(c)?9:/[()]/.test(c)?8:c===c.toLowerCase()?12:17),0)}
function chemicalText(text){return esc(text).replace(/(\d+)/g,'<tspan baseline-shift="sub" font-size="17">$1</tspan>')}
function orientedGroupLabel(label,neighborX,groupX){
 if(neighborX<=groupX)return label;
 return ({CH3:'H3C',CH2CH3:'CH3CH2',CH2CH2CH3:'CH3CH2CH2','CH(CH3)2':'(CH3)2HC'}[label]||label);
}
function rectRadius(a,dx,dy,pad=0){const len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;return Math.min(Math.abs(ux)>1e-6?((ux<0?a.left:a.right)+pad)/Math.abs(ux):Infinity,Math.abs(uy)>1e-6?(a.halfH+pad)/Math.abs(uy):Infinity)}
function bondLabelRadius(a,dx,dy){if(a.compactOxygenBond)return 1/Math.sqrt((dx/10.5)**2+(dy/12)**2)+3;return rectRadius(a,dx,dy,5);}
function bondSegments(b){if(b.ringCenter&&b.order===2){const mid={x:(b.start.x+b.end.x)/2,y:(b.start.y+b.end.y)/2},sign=((b.ringCenter.x-mid.x)*(-b.uy)+(b.ringCenter.y-mid.y)*b.ux)>0?1:-1,ox=-b.uy*7*sign,oy=b.ux*7*sign;const ta=b.start.skeletal?0:bondLabelRadius(b.start,b.ux,b.uy),tb=b.end.skeletal?0:bondLabelRadius(b.end,-b.ux,-b.uy);return [{a:{x:b.start.x+b.ux*ta,y:b.start.y+b.uy*ta},b:{x:b.end.x-b.ux*tb,y:b.end.y-b.uy*tb},off:0},{a:{x:b.start.x+b.ux*Math.max(12,ta+8)+ox,y:b.start.y+b.uy*Math.max(12,ta+8)+oy},b:{x:b.end.x-b.ux*Math.max(12,tb+8)+ox,y:b.end.y-b.uy*Math.max(12,tb+8)+oy},off:7*sign}];}const ta=b.start.skeletal?0:bondLabelRadius(b.start,b.ux,b.uy),tb=b.end.skeletal?0:bondLabelRadius(b.end,-b.ux,-b.uy);return(b.order===1?[0]:b.order===2?[-5,5]:[-7,0,7]).map(off=>({a:{x:b.start.x+b.ux*ta-b.uy*off,y:b.start.y+b.uy*ta+b.ux*off},b:{x:b.end.x-b.ux*tb-b.uy*off,y:b.end.y-b.uy*tb+b.ux*off},off}))}
function coreRadius(a,angle){if(a.skeletal)return a.arrowGap??6;const halfW=a.element.length===2?16:10,halfH=13,gap=a.arrowGap??3,dx=Math.cos(angle),dy=Math.sin(angle);return Math.min(Math.abs(dx)>1e-7?(halfW+gap)/Math.abs(dx):Infinity,Math.abs(dy)>1e-7?(halfH+gap)/Math.abs(dy):Infinity)}
function LPsvg(s){const dx=(s.orthogonal?-Math.round(Math.sin(s.angle)):-Math.sin(s.angle))*3.6,dy=(s.orthogonal?Math.round(Math.cos(s.angle)):Math.cos(s.angle))*3.6;return `<g class="lone-pair"><circle cx="${s.x-dx}" cy="${s.y-dy}" r="2.25"/><circle cx="${s.x+dx}" cy="${s.y+dy}" r="2.25"/></g>`}
function markRingBonds(g){for(const bond of g.bonds){const queue=[[bond.a]],seen=new Set([bond.a]);let path;while(queue.length&&!path){const p=queue.shift(),id=p.at(-1);for(const b of g.bonds){if(b===bond||b.a!==id&&b.b!==id)continue;const next=b.a===id?b.b:b.a;if(next===bond.b){path=[...p,next];break;}if(!seen.has(next)){seen.add(next);queue.push([...p,next]);}}}if(path){const atoms=path.map(id=>g.atoms.find(a=>a.id===id));bond.ringCenter={x:atoms.reduce((n,a)=>n+a.x,0)/atoms.length,y:atoms.reduce((n,a)=>n+a.y,0)/atoms.length};}}}
function layoutGraph(g,pairPadding=8.5,options={}){
g={...g,bonds:g.bonds.map(b=>({...b}))};markRingBonds(g);
const atoms=g.atoms.map(n=>{const a={...n};const neighbors=g.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>g.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a)));a.hSide=neighbors.reduce((s,n)=>s+n.x-a.x,0)>=0?-1:1;a.halfH=15;if(a.element==='R'){a.displayLabel=orientedGroupLabel(a.label,neighbors[0]?.x??a.x,a.x);a.left=a.right=labelWidth(a.displayLabel)/2}else{a.left=a.right=a.element.length===2?16:11;if(a.h){if(a.hSide<0)a.left+=a.h>1?29:20;else a.right+=a.h>1?29:20}}if(a.skeletal){a.left=a.right=a.halfH=0;}else if(a.displayCarbon){a.left=a.right=labelWidth(a.displayCarbon)/2;}if(a.condensedMe){a.condensedMeSide=neighbors.filter(n=>!n.hidden).some(n=>n.x>a.x+1)?-1:1;if(a.h&&!a.hAbove){a.hSide=-a.condensedMeSide;a.left=a.right=a.element.length===2?16:11;if(a.hSide<0)a.left+=a.h>1?29:20;else a.right+=a.h>1?29:20;}if(a.condensedMeSide<0)a.left=50;else a.right=50;}if(a.condensedSuffix){a.hSide=1;a.left=11;a.right=13+labelWidth(a.condensedSuffix);}if(a.condensedPrefix){a.hSide=-1;a.left=13+labelWidth(a.condensedPrefix);a.right=11;}if(a.hAbove){a.left=a.right=a.element.length===2?16:11;a.halfH=15;}if(a.condensedAlcohol){a.condensedMeSide=-1;a.left=50;a.right=33;}a.compactOxygenBond=options.compactOxygenBonds&&a.element==='O'&&!a.h&&!a.condensedMe&&!a.condensedAlcohol;a.charge=formal(g,n);a.directions=neighbors.map(n=>a.condensedAlcohol&&n.element==='H'?0:(a.condensedMe||a.condensedSuffix||a.condensedPrefix)&&n.hidden?(a.condensedMeSide<0||a.condensedPrefix?Math.PI:0):Math.atan2(n.y-a.y,n.x-a.x));if(a.h&&!a.skeletal&&!a.displayCarbon)a.directions.push(a.hAbove?(a.hLabelDy>0?Math.PI/2:-Math.PI/2):a.hSide<0?Math.PI:0);return a}).filter(a=>!a.hidden);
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
const ARROW_HEAD_LENGTH=20,ARROW_HEAD_HALF_WIDTH=8;
function routeArrow(l,s,target,q){
 // Reuse obstacle geometry for every candidate curve; none changes during routing.
 const pairs=l.sources.filter(a=>a.type==='lp'),otherPairs=pairs.filter(a=>a.id!==s.id),obstacles=l.bonds.map(b=>({key:b.key,segments:bondSegments(b)})),sourceSegments=s.bond?bondSegments(s.bond):[],condensedOwners=new Set(l.atoms.filter(a=>a.condensedMe).map(a=>a.id));
 const source=s,resonance=chemistryTopic(q)==='resonance';let best;const direct=Math.atan2(s.y-target.y,s.x-target.x);
 const hardResonance=chemistryTopic(q)==='resonance'&&q.level==='hard';
 const angles=target.approachAngles|| (target.atom?[direct,direct-.7,direct+.7,direct-1.2,direct+1.2,-Math.PI/2,Math.PI/2,0,Math.PI]:[Math.atan2(target.bond.ux,-target.bond.uy),Math.atan2(-target.bond.ux,target.bond.uy)]);
 const startDirections=s.type==='lp'?(target.startAngles||[s.angle,s.angle-.75,s.angle+.75]).map(a=>({x:Math.cos(a),y:Math.sin(a)})):[{x:s.bond.uy,y:-s.bond.ux},{x:-s.bond.uy,y:s.bond.ux}];
 for(const angle of angles){const out={x:Math.cos(angle),y:Math.sin(angle)},radius=target.atom?coreRadius(target.atom,angle):(target.arrowGap??(resonance?(target.bond.order===1?5:target.bond.order===2?10:12):2.5)),e={x:target.x+out.x*radius,y:target.y+out.y*radius};
 const leadChoices=target.leadChoices||(target.approachAngles?[50,92,160,240,320]:hardResonance?[38,58,82,108,135]:[32,50,70,92]),endChoices=target.endChoices||(target.approachAngles?[70,115,160,220,280]:hardResonance?[58,82,108,135]:[50,70,92,115]);
 for(const startDirection of startDirections)for(const lead of leadChoices)for(const endLead of endChoices){
 let startGap=resonance?(source.type==='lp'?7:5):0;if(resonance&&source.type==='bond')while(startGap<25&&sourceSegments.some(seg=>segmentDistance({x:source.x+startDirection.x*startGap,y:source.y+startDirection.y*startGap},seg.a,seg.b)<5-1e-8))startGap+=4;const s={...source,x:source.x+startDirection.x*startGap,y:source.y+startDirection.y*startGap};
 const c1={x:s.x+startDirection.x*lead,y:s.y+startDirection.y*lead},c2={x:e.x+out.x*endLead,y:e.y+out.y*endLead};let score=(lead+endLead)*.012;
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
 const tx=(e.x-c2.x)/endLead,ty=(e.y-c2.y)/endLead;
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
   const h=hydrogens[0],angle=Math.atan2(heavy[0].y-a.y,heavy[0].x-a.x),choices=[angle+2*Math.PI/3,angle-2*Math.PI/3],direction=choices.sort((x,y)=>Math.sin(y)-Math.sin(x))[0],length=dist(a,h);h.x=a.x+Math.cos(direction)*length;h.y=a.y+Math.sin(direction)*length;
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
 const display=acidDisplayGraph(g,false,true);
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
function acidSeparators(layout,graph){
 const ranges=['base','acid'].map(root=>{const ids=new Set(),queue=[root];while(queue.length){const id=queue.shift();if(ids.has(id))continue;ids.add(id);for(const b of graph.bonds)if(b.a===id||b.b===id)queue.push(b.a===id?b.b:b.a);}
 const atoms=layout.atoms.filter(a=>ids.has(a.id)),pairs=layout.sources.filter(s=>s.type==='lp'&&ids.has(s.owner)),charges=layout.charges.filter(c=>ids.has(c.owner));
 return {left:Math.min(...atoms.map(a=>a.x-a.left),...pairs.map(s=>s.x-6),...charges.map(c=>c.x-9)),right:Math.max(...atoms.map(a=>a.x+a.right),...pairs.map(s=>s.x+6),...charges.map(c=>c.x+9))};}).sort((a,b)=>a.left-b.left);
 layout.compounds=ranges;layout.plus={x:(ranges[0].right+ranges[1].left)/2,y:180};
}
function layouts(q){if(layoutCache.has(q.id))return layoutCache.get(q.id);const acid=chemistryTopic(q)==='acid',resonance=chemistryTopic(q)==='resonance',styled=acid||resonance,startGraph=acid?spaceAcidCompounds(acidDisplayGraph(q.start)):resonance?resonanceDisplayGraph(q.start):q.start,productGraph=acid?spaceAcidCompounds(acidDisplayGraph(q.product,true)):resonance?resonanceDisplayGraph(q.product,startGraph):q.product,options=styled?{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,cardinalPairs:true}:{},start=layoutGraph(startGraph,styled?7:8.5,options),product=layoutGraph(productGraph,styled?7:8.5,options),routes=new Map();if(chemistryTopic(q)==='acid'){acidSeparators(start,startGraph);acidSeparators(product,productGraph);}const all=[start.bounds,product.bounds];for(const s of start.sources){const m=sourceMoves(q,s)[0];if(!m)continue;const t=start.targets.find(t=>t.key===targetForMove(q,m));if(!t)throw Error('No target '+q.id);const r=routeArrow(start,s,t,q);routes.set(s.id+'>'+t.key,r);const pts=[s,...r.points,r.e];all.push({x:Math.min(...pts.map(p=>p.x))-15,y:Math.min(...pts.map(p=>p.y))-15,w:Math.max(...pts.map(p=>p.x))-Math.min(...pts.map(p=>p.x))+30,h:Math.max(...pts.map(p=>p.y))-Math.min(...pts.map(p=>p.y))+30})}let x=Math.min(...all.map(b=>b.x)),y=Math.min(...all.map(b=>b.y)),right=Math.max(...all.map(b=>b.x+b.w)),bottom=Math.max(...all.map(b=>b.y+b.h));if(acid){x=Math.min(0,x);right=Math.max(700,right);}const view={x,y,w:right-x,h:bottom-y};const result={start,product,routes,view};layoutCache.set(q.id,result);return result}
function molecule(l,q){let html='';for(const b of l.bonds)for(const segment of bondSegments(b))html+=`<line class="bond" x1="${segment.a.x}" y1="${segment.a.y}" x2="${segment.b.x}" y2="${segment.b.y}"/>`;

for(const a of l.atoms){if(a.skeletal)continue;if(a.displayCarbon){html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${esc(a.displayCarbon)}</text>`;continue;}if(a.element==='R'){html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${chemicalText(a.displayLabel||a.label)}</text>`}else{html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${a.element}</text>`;if(a.condensedMe)html+=`<text class="atom-label" style="text-anchor:${a.condensedMeSide<0?'end':'start'}" x="${a.x+a.condensedMeSide*13}" y="${a.y}">Me</text>`;if(a.condensedAlcohol)html+=`<text class="atom-label" style="text-anchor:start" x="${a.x+13}" y="${a.y}">H</text>`;if(a.condensedPrefix)html+=`<text class="atom-label" style="text-anchor:end" x="${a.x-13}" y="${a.y}">${chemicalText(a.condensedPrefix)}</text>`;if(a.condensedSuffix)html+=`<text class="atom-label" style="text-anchor:start" x="${a.x+13}" y="${a.y}">${chemicalText(a.condensedSuffix)}</text>`;else if(!a.condensedPrefix&&a.hAbove)html+=`<text class="atom-label" x="${a.x}" y="${a.y+(a.hLabelDy??-29)}">H${a.h>1?`<tspan baseline-shift="sub" font-size="17">${a.h}</tspan>`:''}</text>`;else if(!a.condensedPrefix&&a.h)html+=`<text class="atom-label" style="text-anchor:${a.hSide<0?'end':'start'}" x="${a.x+a.hSide*13}" y="${a.y}">H${a.h>1?`<tspan baseline-shift="sub" font-size="17">${a.h}</tspan>`:''}</text>`}}
html+=l.sources.filter(s=>s.type==='lp').map(LPsvg).join('');html+=l.charges.map(c=>`<g class="charge-symbol" data-charge-owner="${esc(c.owner)}" role="img" aria-label="${c.value>0?'Positive':'Negative'} formal charge on ${esc(l.atoms.find(a=>a.id===c.owner).element)}"><circle cx="${c.x}" cy="${c.y}" r="8.5"/><path d="M${c.x-3.8} ${c.y} H${c.x+3.8}${c.value>0?` M${c.x} ${c.y-3.8} V${c.y+3.8}`:''}"/></g>`).join('');if(chemistryTopic(q)==='acid')html+=`<text class="reaction-plus" x="${l.plus?.x??295}" y="${l.plus?.y??180}">+</text>`;return html}
function relationArrow(acid){return `<svg viewBox="0 0 48 30" aria-hidden="true">${acid?'<path d="M4 10 H44 L36 4 M44 20 H4 L12 26" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="butt" stroke-linejoin="miter"/>':'<path d="M10 15 H38" fill="none" stroke="#111" stroke-width="1.8"/><path d="M3 15 L13 11 L11 15 L13 19 Z M45 15 L35 11 L37 15 L35 19 Z" fill="#111"/>'}</svg>`}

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
 const v=ls.view,acid=chemistryTopic(q)==='acid',gap=acid?0:130,total=2*v.w+gap,styled=acid||chemistryTopic(q)==='resonance',size=styled?`class="reaction-canvas practice-reaction acid-reaction" style="width:${acid?'100%':total*.82+'px'};height:${v.h*.82}px"`:'class="reaction-canvas"';
 const center=acid?ls.start.plus.y-v.y:v.h/2;
 const arrowX=acid&&ls.start.compounds&&ls.product.compounds?(ls.start.compounds[1].right-v.x+v.w+ls.product.compounds[0].left-v.x)/2:v.w+gap/2;
 // One shared coordinate system keeps bonds, electron arrows and separators together.
 const connector=relationArrow(acid).replace(/<svg[^>]*>/,`<g class="scheme-connector" transform="translate(${arrowX-28.8} ${center-18}) scale(1.2)" aria-hidden="true">`).replace('</svg>','</g>');
 $('drawing').innerHTML=`<svg ${size} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${v.h}" role="group" aria-label="${esc(q.title)}"><g id="board" transform="translate(${-v.x} ${-v.y})" role="group" aria-label="Starting structure: answer here">${startMarkup}</g>${connector}<g transform="translate(${v.w+gap-v.x} ${-v.y})" role="img" aria-label="Target structure">${molecule(ls.product,q)}</g></svg>`;
 $('product-drawing').innerHTML='';
}

;
/* addition.js */
'use strict';
const PRACTICE_BANK=globalThis.REARRANGEMENT_BANK||globalThis.PROTON_BANK||globalThis.LEAVING_BANK||ADDITION_BANK;
const $=id=>document.getElementById(id),done=new Set();let level='easy',index=0,placed=[],selected=null,drag=null,locked=false;
const questions=()=>PRACTICE_BANK.filter(q=>q.level===level),current=()=>questions()[index];
function tell(text,state='hint'){$('a-feedback').textContent=text;$('a-feedback').dataset.state=state;}
function additionMarkup(layout,q){return molecule(layout,q).replace(/class="bond"/g,'class="bond" stroke="#172532" stroke-width="2"').replace(/class="atom-label"/g,'class="atom-label" font-family="Arial,sans-serif" font-size="26" text-anchor="middle" dominant-baseline="central" fill="#172532"').replace(/class="lone-pair"/g,'class="lone-pair" fill="#172532"').replace(/class="charge-symbol"/g,'class="charge-symbol" stroke="#172532" stroke-width="1.5" fill="white"').replace(/<path d="M/g,'<path fill="none" d="M');}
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
function renderReaction(q,showArrows=true,interactive=true){const ls=additionLayout(q),left={...(['proton','rearrangement'].includes(q.topic)?ls.start.bounds:ls.bounds)};if(showArrows)for(const arrow of placed){const key=arrow.source.id+'>'+arrow.target.key;let route=ls.routes.get(key);if(!route){route=additionRoute(ls.start,arrow.source,arrow.target,q);ls.routes.set(key,route);}for(const p of [route.start,...route.points,route.e,...route.wings]){const right=Math.max(left.x+left.w,p.x+24),bottom=Math.max(left.y+left.h,p.y+24);left.x=Math.min(left.x,p.x-24);left.y=Math.min(left.y,p.y-24);left.w=right-left.x;left.h=bottom-left.y;}}const right=ls.product.bounds,anchor=['leaving','proton','rearrangement'].includes(q.topic)?220:ls.start.atoms.find(a=>a.id==='c').y,top=Math.max(anchor-left.y,anchor-right.y),bottom=Math.max(left.y+left.h-anchor,right.y+right.h-anchor),h=top+bottom+30,gap=70,w=left.w+gap+right.w;let markup=additionMarkup(ls.start,q)+(['leaving','rearrangement'].includes(q.topic)?'':`<text x="${ls.start.plus.x}" y="${ls.start.plus.y}" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-size="24" fill="#172532">+</text>`);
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
/* leaving.js */
/* Uses the reviewed SVG labels, arrowheads, tail gaps and input controls from addition.js. */
function leavingDisplayGraph(g,showHalogenPairs=false){const graph=condensedMethoxyGraph(g);for(const a of graph.atoms){a.hideLonePairs=(!showHalogenPairs&&['F','Cl','Br','I'].includes(a.element))||(a.element!=='C'&&a.element!=='R'&&formal(graph,a)>0);if(a.element==='C'){a.skeletal=true;if(a.lp){a.displayCarbon='';a.pairPadding=18;}}a.arrowGap=a.skeletal?10:5;if(['Cl','Br','I'].includes(a.element))a.pairPadding=3;}const h=graph.atoms.find(a=>a.id==='lg-h'),o=graph.atoms.find(a=>a.id==='lg');if(h&&o&&!graph.bonds.some(b=>keyBond(b.a,b.b)==='c~lg')){h.hidden=true;o.condensedAlcohol=true;}return graph;}
function leavingLayout(q){
 if(cache.has(q.id))return cache.get(q.id);
 const start=layoutGraph(leavingDisplayGraph(q.start,['collapse','nitro-aromatic'].includes(q.kind)),7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]}),product=layoutGraph(leavingDisplayGraph(q.product,['collapse','nitro-aromatic'].includes(q.kind)),7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]});
 for(const a of start.atoms)start.sources.push({id:'origin:'+a.id,key:'origin:'+a.id,type:'atom',atom:a,x:a.x,y:a.y,angle:-Math.PI/2,label:'Start at '+(a.skeletal?'carbon':a.element)+' atom'});
 for(const c of start.charges.filter(c=>c.value>0))start.sources.push({id:'charge:'+c.owner,key:'charge:'+c.owner,type:'charge',atom:start.atoms.find(a=>a.id===c.owner),x:c.x,y:c.y,angle:-Math.PI/2,label:'Start at positive charge'});
 const routes=new Map(),bounds={...start.bounds};const include=p=>{const right=Math.max(bounds.x+bounds.w,p.x+24),bottom=Math.max(bounds.y+bounds.h,p.y+24);bounds.x=Math.min(bounds.x,p.x-24);bounds.y=Math.min(bounds.y,p.y-24);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;};
 const companions=[];
 // Bond shifts have one origin; route these first, then every equivalent lone pair
 // around the same reserved arrows. The result is independent of placement order.
 const moveGroups=new Map();for(const plan of answerMoveSets(q))for(let i=0;i<plan.length;i++){if(!moveGroups.has(i))moveGroups.set(i,[]);const group=moveGroups.get(i),m=plan[i];if(!group.some(other=>locKey(other.from)===locKey(m.from)&&locKey(other.to)===locKey(m.to)))group.push(m);}
 for(const group of [...moveGroups.values()].sort((a,b)=>(a[0].from.type==='lp')-(b[0].from.type==='lp'))){const samples=[];
  for(const m of group)for(const s of start.sources.filter(s=>s.key===locKey(m.from))){const t=start.targets.find(t=>t.key===targetForMove(q,m)),route=leavingRoute(start,s,t,q,companions);routes.set(s.id+'>'+t.key,route);samples.push(...visibleArrowSamples(route,s));for(const p of [route.start,...route.points,route.e,...route.wings])include(p);}
  companions.push(...samples);
 }
 product.plus={x:q.product.atoms.find(a=>a.id==='lg').x-110,y:220};
 const result={start,product,routes,bounds};cache.set(q.id,result);return result;
}
function leavingRoute(layout,source,target,q,companions=[]){
 const routingSource=source.type==='atom'||source.type==='charge'?{...source,type:'lp'}:source;
 const dest={...target,smoothBow:true,leadChoices:[24,38,55,80,120,180,260,320],endChoices:[28,42,60,90,140,220,280],arrowGap:9,avoidPoints:companions,startAngles:source.type==='lp'?[source.angle,source.angle-.75,source.angle+.75,source.angle-1.57,source.angle+1.57,source.angle-2.1,source.angle+2.1]:undefined,visibleRouteScore:r=>visibleAdditionBondScore(layout,source,r)+visibleLonePairScore(layout,source,r)+companionArrowScore(r,source,companions)};
 if(target.bond)dest.approachAngles=[Math.atan2(target.bond.ux,-target.bond.uy),Math.atan2(-target.bond.ux,target.bond.uy)];
 if(target.atom)dest.approachAngles=[-Math.PI/4,-3*Math.PI/4,Math.PI/4,3*Math.PI/4,-Math.PI/2,Math.PI/2,0,Math.PI];
 // Keep return arrows compact and clear of atom labels and charges.
 if(q.topic==='proton'&&source.key==='bond:'+keyBond('acid','proton')&&target.atom&&['O','N'].includes(target.atom.element)){
  const b=source.bond,normal={x:b.uy,y:-b.ux},neighbors=layout.bonds.filter(b=>b.a===target.atom.id||b.b===target.atom.id).map(b=>b.start.id===target.atom.id?b.end:b.start).filter(a=>a.id!=='proton');
  dest.leadChoices=[12,18,24,32,42,60,90];dest.endChoices=[12,18,24,32,42,60,90];
  const clearanceScore=dest.visibleRouteScore;dest.visibleRouteScore=r=>{const mid=visibleArrowSamples(r,source)[30],bow=Math.abs((mid.x-source.x)*normal.x+(mid.y-source.y)*normal.y);return clearanceScore(r)+Math.max(0,bow-28)*250;};
  const occupied=neighbors.reduce((sum,a)=>sum+(a.x-source.x)*normal.x+(a.y-source.y)*normal.y,0);
  if(neighbors.length&&Math.abs(occupied)>1){
   if((q.acidType==='iminium'?normal.y<0:occupied>0)){normal.x*=-1;normal.y*=-1;}
   const angle=Math.atan2(normal.y,normal.x),score=clearanceScore;
   dest.approachAngles=q.acidType==='iminium'?[source.x<target.x?(source.y>target.y?3*Math.PI/4:Math.PI):(source.y>target.y?Math.PI/4:0)]:[angle,angle-.45,angle+.45,angle-.85,angle+.85];
   dest.visibleRouteScore=r=>{const points=visibleArrowSamples(r,source),mid=points[Math.floor(60/2)],bow=(mid.x-source.x)*normal.x+(mid.y-source.y)*normal.y;return score(r)+points.reduce((sum,p)=>sum+Math.max(0,-((p.x-source.x)*normal.x+(p.y-source.y)*normal.y))*1000000,0)+Math.max(0,12-bow)*250+Math.max(0,bow-28)*250;};
  }
 }
 if(q.kind==='collapse'&&source.key==='bond:'+keyBond('c','lg')&&!target.atom?.condensedSuffix){const o=layout.atoms.find(a=>a.id==='o'),b=source.bond;let angle=Math.atan2(b.ux,-b.uy);if(Math.cos(angle)*(o.x-source.x)+Math.sin(angle)*(o.y-source.y)>0)angle+=Math.PI;dest.approachAngles=[-Math.PI/4,-3*Math.PI/4,Math.PI/4,3*Math.PI/4].filter(a=>Math.cos(a-angle)>.1);const score=dest.visibleRouteScore;dest.visibleRouteScore=r=>score(r)+visibleArrowSamples(r,source).reduce((sum,p)=>sum+Math.max(0,-((p.x-source.x)*Math.cos(angle)+(p.y-source.y)*Math.sin(angle)))*1000000,0);}
 const r=routeArrow(layout,routingSource,dest,q);r.points=Array.from({length:29},(_,i)=>bezier(r.start,r.c1,r.c2,r.e,(i+1)/30));return r;
}

;
/* sn2-chemistry.js */
/* Compare stereochemistry under a connectivity mapping, rather than screen orientation. */
(()=>{'use strict';
function raw(g){const r=ProductChem.fromChemical(g);r.bonds=clone(g.bonds);return r;}
function volume(g,centre,ordered){const c=g.atoms.find(a=>a.id===centre),edges=g.bonds.filter(b=>b.a===centre||b.b===centre),hydrogen=edges.map(b=>g.atoms.find(a=>a.id===(b.a===centre?b.b:b.a))).find(a=>a.element==='H');
const vec=id=>{const a=g.atoms.find(a=>a.id===id),edge=edges.find(b=>b.a===id||b.b===id),length=Math.hypot(a.x-c.x,a.y-c.y)||1,z=edge?.stereo?(edge.stereo==='wedge'?1:-1)*(edge.stereoFrom===centre?1:-1):0;return[(a.x-c.x)/length,(a.y-c.y)/length,z];};
const v=ordered.map(id=>id==='@H'?hydrogen?vec(hydrogen.id):null:vec(id));const missing=v.indexOf(null);if(missing>=0)v[missing]=[0,1,2].map(k=>-v.filter(Boolean).reduce((sum,n)=>sum+n[k],0));const sub=(a,b)=>a.map((n,i)=>n-b[i]),a=sub(v[0],v[3]),b=sub(v[1],v[3]),d=sub(v[2],v[3]);return a[0]*(b[1]*d[2]-b[2]*d[1])-a[1]*(b[0]*d[2]-b[2]*d[0])+a[2]*(b[0]*d[1]-b[1]*d[0]);}
function stereoMatches(q,drawing){if(!q.stereocentre)return true;const e=ProductChem.chemicalExpected(q.product),a=ProductChem.normalized(drawing),eraw=raw(q.product),centre=q.stereocentre,neighbours=q.product.bonds.filter(b=>b.a===centre||b.b===centre).map(b=>q.product.atoms.find(n=>n.id===(b.a===centre?b.b:b.a))),order=neighbours.map(n=>n.element==='H'?'@H':n.id),ev=volume(eraw,centre,order);if(Math.abs(ev)<.01)throw Error('Degenerate reference stereocentre');
const adjacency=g=>{const m=new Map(g.atoms.map(n=>[n.id,new Map()]));for(const b of g.bonds){m.get(b.a).set(b.b,b.order);m.get(b.b).set(b.a,b.order);}return m;},ea=adjacency(e),aa=adjacency(a),sig=(n,adj)=>[n.element,n.charge||0,n.h||0,[...adj.get(n.id).values()].sort().join(',')].join(':'),ordered=[...e.atoms].sort((x,y)=>aa.size&&a.atoms.filter(n=>sig(n,aa)===sig(x,ea)).length-a.atoms.filter(n=>sig(n,aa)===sig(y,ea)).length),mapped=new Map(),used=new Set();
function visit(i){if(i===ordered.length){const av=volume(drawing,mapped.get(centre),order.map(id=>id==='@H'?id:mapped.get(id)));return Math.abs(av)>.01&&av*ev>0;}const n=ordered[i];for(const target of a.atoms){if(used.has(target.id)||sig(n,ea)!==sig(target,aa))continue;if([...mapped].some(([id,to])=>(ea.get(n.id).get(id)||0)!==(aa.get(target.id).get(to)||0)))continue;mapped.set(n.id,target.id);used.add(target.id);if(visit(i+1))return true;mapped.delete(n.id);used.delete(target.id);}return false;}return visit(0);}
function check(q,drawing){const result=ProductChem.check(q,drawing);if(!result.correct)return result;if(!stereoMatches(q,drawing))return{correct:false,message:'Check the stereochemistry at the reacting carbon. SN2 causes inversion. Use a wedge or dashed bond to show the product configuration.'};return result;}
globalThis.SN2Chem={raw,volume,stereoMatches,check};
})();

;
/* products-editor.js */
/* Small, dependency-free molecular sketcher. Answer chemistry lives in ProductChem. */
(()=>{'use strict';
const $=id=>document.getElementById(id),cp=ProductChem.copy;
class StructureEditor{
 constructor(onChange=()=>{}){this.board=$('p-board');this.onChange=onChange;this.graph={atoms:[],bonds:[]};this.tool='bond1';this.history=[];this.future=[];this.anchor=null;this.cursor={x:410,y:185};this.serial=0;this.locked=false;
 this.board.addEventListener('pointerdown',e=>this.down(e));this.board.addEventListener('pointermove',e=>this.motion(e));this.board.addEventListener('pointerup',e=>this.up(e));this.board.addEventListener('pointercancel',()=>{this.drag=null;$('p-preview').innerHTML='';});this.board.addEventListener('keydown',e=>this.keydown(e));
 document.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click',()=>this.setTool(b.dataset.tool)));
 for(const[name,fn]of Object.entries({undo:()=>this.undo(),redo:()=>this.redo(),clear:()=>this.setGraph({atoms:[],bonds:[]}),tidy:()=>this.tidy(),fit:()=>this.fit()}))$('p-'+name).addEventListener('click',()=>{if(!this.locked)fn();});this.render();}
 getGraph(){return cp(this.graph);} snapshot(){this.history.push(this.getGraph());if(this.history.length>100)this.history.shift();this.future=[];}
 changed(){this.render();this.onChange(this.getGraph());} setGraph(g,record=true){if(record)this.snapshot();this.graph=cp(g);this.anchor=null;this.drag=null;if(!record){this.history=[];this.future=[];}this.changed();this.fit();}
 undo(){if(!this.history.length)return;this.future.push(this.getGraph());this.graph=this.history.pop();this.anchor=null;this.changed();} redo(){if(!this.future.length)return;this.history.push(this.getGraph());this.graph=this.future.pop();this.anchor=null;this.changed();}
 setTool(tool){if(this.locked)return;this.tool=tool;this.anchor=null;this.render();} setLocked(value){this.locked=value;document.querySelectorAll('[data-tool],.editor-actions button').forEach(b=>b.disabled=value);this.render();}
 atom(id){return this.graph.atoms.find(a=>a.id===id);} addAtom(p,element='C'){let id;do{id='draw'+(++this.serial);}while(this.atom(id));const a={id,element,charge:0,x:p.x,y:p.y};this.graph.atoms.push(a);return a;}
 addBond(a,b,order){if(a===b)return;const existing=this.graph.bonds.find(e=>ProductChem.key(e.a,e.b)===ProductChem.key(a,b));if(existing)existing.order=order;else this.graph.bonds.push({a,b,order});}
 point(e){const r=this.board.getBoundingClientRect(),v=this.board.getAttribute('viewBox').split(/\s+/).map(Number),scale=Math.min(r.width/v[2],r.height/v[3]);return{x:v[0]+(e.clientX-r.left-(r.width-v[2]*scale)/2)/scale,y:v[1]+(e.clientY-r.top-(r.height-v[3]*scale)/2)/scale};}
 target(e,p){if(e.target.dataset.atom)return{atom:e.target.dataset.atom};if(e.target.dataset.bond)return{bond:Number(e.target.dataset.bond)};const near=this.graph.atoms.filter(a=>!this.hidden?.has(a.id)).map(a=>({a,d:Math.hypot(a.x-p.x,a.y-p.y)})).sort((a,b)=>a.d-b.d)[0];return near?.d<18?{atom:near.a.id}:{};}
 eraseTarget(p,t={}){const charge=this.layout.charges.find(c=>Math.hypot(c.x-p.x,c.y-p.y)<11);if(charge)return{charge:charge.owner};if(t.atom||t.bond!==undefined)return t;const atom=this.graph.atoms.find(a=>!this.hidden.has(a.id)&&Math.hypot(a.x-p.x,a.y-p.y)<15);if(atom)return{atom:atom.id};const bond=this.layout.bonds.find(b=>bondSegments(b).some(segment=>segmentDistance(p,segment.a,segment.b)<9));return bond?{bond:this.graph.bonds.findIndex(b=>ProductChem.key(b.a,b.b)===ProductChem.key(bond.a,bond.b))}:{};}
 eraseAt(p,t={},record=true){t=this.eraseTarget(p,t);if(!t.charge&&!t.atom&&t.bond===undefined)return false;if(record)this.snapshot();if(t.charge)this.atom(t.charge).charge=0;else if(t.atom){const ids=new Set([t.atom]);for(const b of this.graph.bonds)if(b.a===t.atom&&this.hidden.has(b.b))ids.add(b.b);else if(b.b===t.atom&&this.hidden.has(b.a))ids.add(b.a);this.graph.atoms=this.graph.atoms.filter(a=>!ids.has(a.id));this.graph.bonds=this.graph.bonds.filter(b=>!ids.has(b.a)&&!ids.has(b.b));}else this.graph.bonds.splice(t.bond,1);this.anchor=null;this.changed();return true;}
 eraseStroke(p,t={}){const d=this.drag;if(this.eraseAt(p,t,!d.erased))d.erased=true;}
 snapped(a,p){let angle=Math.atan2(p.y-a.y,p.x-a.x);angle=Math.round(angle/(Math.PI/6))*Math.PI/6;const label=a.element==='C'?0:a.element==='Ph'?17:12,length=60+label;return{x:a.x+Math.cos(angle)*length,y:a.y+Math.sin(angle)*length};}
 activate(p,t={}){if(this.locked)return;const a=this.atom(t.atom);if(this.tool.startsWith('bond')){const order=Number(this.tool.slice(-1));if(t.bond!==undefined){this.snapshot();this.graph.bonds[t.bond].order=order;this.anchor=null;this.changed();return;}if(!this.anchor){if(a)this.anchor=a.id;else{this.snapshot();this.anchor=this.addAtom(p).id;this.changed();}this.render();return;}if(a?.id===this.anchor){this.anchor=null;this.render();return;}this.snapshot();const start=this.atom(this.anchor),end=a||this.addAtom(this.snapped(start,p));this.addBond(start.id,end.id,order);this.anchor=end.id;this.changed();return;}
 if(this.tool==='move'){this.anchor=a?.id||null;this.render();return;}
 if(this.tool==='erase'){this.eraseAt(p,t);return;}
 if(['positive','negative','neutral'].includes(this.tool)){if(!a)return;if(a.element==='Ph'&&this.tool!=='neutral'){$('p-atom-status').textContent='Place a formal charge on an atom; Ph represents a phenyl group.';return;}this.snapshot();const charge=this.tool==='positive'?1:this.tool==='negative'?-1:0;a.charge=a.charge===charge?0:charge;this.changed();return;}
 this.snapshot();if(this.tool==='OMe'){const o=a||this.addAtom(p,'O');o.element='O';o.charge=0;const methyl=this.addAtom({x:o.x+72,y:o.y},'C');this.addBond(o.id,methyl.id,1);}else if(a){a.element=this.tool;a.charge=0;}else this.addAtom(p,this.tool);this.anchor=null;this.changed();}
 down(e){if(this.locked||e.button>0)return;e.preventDefault();const p=this.point(e),t=this.target(e,p);this.cursor=p;this.drag={p,t,id:e.pointerId,moved:false,before:this.getGraph(),shift:e.shiftKey,previous:p};this.board.setPointerCapture?.(e.pointerId);if(this.tool==='erase')this.eraseStroke(p,t);}
 motion(e){if(!this.drag||e.pointerId!==this.drag.id)return;const p=this.point(e),d=this.drag;if(this.tool==='erase'){const from=d.previous,steps=Math.max(1,Math.ceil(Math.hypot(p.x-from.x,p.y-from.y)/4));for(let i=1;i<=steps;i++)this.eraseStroke({x:from.x+(p.x-from.x)*i/steps,y:from.y+(p.y-from.y)*i/steps});d.previous=p;return;}if(Math.hypot(p.x-d.p.x,p.y-d.p.y)<5&&!d.moved)return;d.moved=true;if(this.tool==='move'&&d.t.atom){const comp=ProductChem.components(d.before).find(c=>c.atoms.some(a=>a.id===d.t.atom)),ids=new Set(d.shift?comp.atoms.map(a=>a.id):[d.t.atom]);this.graph=cp(d.before);for(const a of this.graph.atoms)if(ids.has(a.id)){a.x+=p.x-d.p.x;a.y+=p.y-d.p.y;}this.render();}else if(this.tool.startsWith('bond')&&d.t.bond===undefined){const start=this.atom(d.t.atom)||d.p,end=this.target(e,p).atom?this.atom(this.target(e,p).atom):this.snapped(start,p);$('p-preview').innerHTML=`<line x1="${start.x}" y1="${start.y}" x2="${end.x}" y2="${end.y}" stroke="#44849b" stroke-width="2" stroke-dasharray="5 3"/>`;}}
 up(e){const d=this.drag;if(!d||d.id!==e.pointerId)return;const p=this.point(e),t=this.target(e,p);if(this.tool==='erase'){this.motion(e);this.drag=null;return;}this.drag=null;$('p-preview').innerHTML='';if(d.moved&&this.tool==='move'&&d.t.atom){this.history.push(d.before);this.future=[];this.changed();}else if(d.moved&&this.tool.startsWith('bond')&&d.t.bond===undefined){this.snapshot();const start=this.atom(d.t.atom)||this.addAtom(d.p),end=this.atom(t.atom)||this.addAtom(this.snapped(start,p));this.addBond(start.id,end.id,Number(this.tool.slice(-1)));this.anchor=null;this.changed();}else this.activate(p,t);}
 keydown(e){if(this.locked)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?this.redo():this.undo();return;}if(e.key==='Escape'){this.anchor=null;this.render();return;}const shortcuts={c:'C',o:'O',n:'N',h:'H','1':'bond1','2':'bond2','3':'bond3','+':'positive','-':'negative','−':'negative',Delete:'erase',Backspace:'erase'};if(shortcuts[e.key]||shortcuts[e.key.toLowerCase()]){e.preventDefault();this.setTool(shortcuts[e.key]||shortcuts[e.key.toLowerCase()]);return;}if(e.key.startsWith('Arrow')){e.preventDefault();this.cursor.x+=e.key==='ArrowLeft'?-20:e.key==='ArrowRight'?20:0;this.cursor.y+=e.key==='ArrowUp'?-20:e.key==='ArrowDown'?20:0;this.render(true);}else if(e.key==='Enter'||e.key===' '){e.preventDefault();this.activate(this.cursor,e.target.dataset.atom?{atom:e.target.dataset.atom}:e.target.dataset.bond!==undefined?{bond:Number(e.target.dataset.bond)}:{});}}
 tidy(){if(!this.graph.atoms.length)return;this.snapshot();let offset=75;for(const comp of ProductChem.components(this.graph)){const used=new Set(),by=new Map(comp.atoms.map(a=>[a.id,a]));const root=comp.atoms.filter(a=>a.element==='C').sort((a,b)=>comp.bonds.filter(e=>e.a===b.id||e.b===b.id).length-comp.bonds.filter(e=>e.a===a.id||e.b===a.id).length)[0]||comp.atoms[0];root.x=offset;root.y=185;function visit(a,parent,angle){used.add(a.id);const next=comp.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>by.get(b.a===a.id?b.b:b.a)).filter(n=>!used.has(n.id));next.forEach((n,i)=>{const linear=comp.bonds.filter(b=>b.a===a.id||b.b===a.id).some(b=>b.order===3)||comp.bonds.filter(b=>(b.a===a.id||b.b===a.id)&&b.order===2).length===2;const theta=parent?angle+(next.length===1?(linear?0:Math.sin(angle)>0?-Math.PI/3:Math.PI/3):next.length===3?[-Math.PI/2,0,Math.PI/2][i]:[-Math.PI/3,Math.PI/3][i]):(next.length===4?[-Math.PI/4,Math.PI/4,3*Math.PI/4,5*Math.PI/4]:[-Math.PI/6,Math.PI/2,7*Math.PI/6])[i];const len=60+(a.element==='C'?0:a.element==='Ph'?17:12)+(n.element==='C'?0:n.element==='Ph'?17:12);n.x=a.x+Math.cos(theta)*len;n.y=a.y+Math.sin(theta)*len;visit(n,a,theta);});}visit(root,null,0);const min=Math.min(...comp.atoms.map(a=>a.x)),max=Math.max(...comp.atoms.map(a=>a.x));for(const a of comp.atoms)a.x+=offset-min;offset+=max-min+140;}this.anchor=null;this.changed();this.fit();}
 fit(){const a=this.graph.atoms;if(!a.length){this.board.setAttribute('viewBox','0 0 820 370');return;}const b=this.layout.bounds,w=Math.max(820,b.w+100),h=Math.max(370,b.h+100);const x=b.x+b.w/2-w/2,y=b.y+b.h/2-h/2;this.board.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);const background=$('p-grid-background');if(background)for(const[k,v]of Object.entries({x,y,width:w,height:h}))background.setAttribute(k,v);}
 render(cursor=false){this.board.dataset.tool=this.tool;const g=ProductChem.display(this.graph);this.hidden=new Set(g.atoms.filter(a=>a.hidden).map(a=>a.id));this.layout=layoutGraph(g,7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true});$('p-molecules').innerHTML=additionMarkup(this.layout,{topic:'product'});let hits='';for(let i=0;i<this.graph.bonds.length;i++){const b=this.graph.bonds[i];if(this.hidden.has(b.a)||this.hidden.has(b.b))continue;const a=this.atom(b.a),n=this.atom(b.b);hits+=`<line class="editor-hit" data-bond="${i}" tabindex="0" role="button" aria-label="${b.order===1?'Single':b.order===2?'Double':'Triple'} bond" x1="${a.x}" y1="${a.y}" x2="${n.x}" y2="${n.y}" style="stroke-width:16"/>`;}for(const a of this.layout.atoms)hits+=`<circle class="editor-hit" data-atom="${a.id}" tabindex="0" role="button" aria-label="${a.element==='R'?'Phenyl':a.element}, formal charge ${a.charge||0}" cx="${a.x}" cy="${a.y}" r="19"/>`;$('p-hit').innerHTML=hits;const s=this.atom(this.anchor);$('p-selection').innerHTML=s?`<circle cx="${s.x}" cy="${s.y}" r="12" fill="none" stroke="#44849b" stroke-width="1.5"/>`:cursor?`<path d="M ${this.cursor.x-8} ${this.cursor.y} h16 M ${this.cursor.x} ${this.cursor.y-8} v16" stroke="#44849b"/>`:'';
 const comps=ProductChem.components(this.graph).filter(c=>c.atoms.some(a=>!this.hidden.has(a.id))).sort((a,b)=>ProductChem.visualBounds(a,this.layout).left-ProductChem.visualBounds(b,this.layout).left),boxes=comps.map(c=>ProductChem.visualBounds(c,this.layout));for(let i=1;i<boxes.length;i++){const left=boxes[i-1].right,right=boxes[i].left;if(right-left>36)$('p-molecules').innerHTML+=`<text class="product-separator" x="${(left+right)/2}" y="${(boxes[i-1].baseline+boxes[i].baseline)/2}" text-anchor="middle" dominant-baseline="central" font-family="Arial" font-size="24" fill="#172532">+</text>`;}
 $('p-empty').hidden=!!this.graph.atoms.length;const names={bond1:'Single bond',bond2:'Double bond',bond3:'Triple bond',positive:'Positive charge',negative:'Negative charge',neutral:'Remove charge',move:'Move',erase:'Eraser'};$('p-tool-status').textContent=(names[this.tool]||this.tool+' atom')+(this.anchor&&this.tool.startsWith('bond')?' · choose the next atom or point':'');$('p-components').textContent=comps.length+' product'+(comps.length===1?'':'s')+' drawn';$('p-atom-status').textContent=ProductChem.validation(this.graph);$('p-undo').disabled=this.locked||!this.history.length;$('p-redo').disabled=this.locked||!this.future.length;document.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tool===this.tool)));}
}
globalThis.StructureEditor=StructureEditor;
})();

;
/* sn2-editor.js */
/* Wedge tools are local to SN2; the previously reviewed editor is unchanged. */
(()=>{'use strict';class SN2Editor extends StructureEditor{
target(e,p){const t=super.target(e,p);if(t.atom||t.bond!==undefined)return t;const nearest=this.layout.bonds.filter(b=>!this.hidden.has(b.a)&&!this.hidden.has(b.b)).map(b=>({b,d:Math.min(...bondSegments(b).map(segment=>segmentDistance(p,segment.a,segment.b)))})).filter(x=>x.d<10).sort((a,b)=>a.d-b.d)[0];return nearest?{bond:this.graph.bonds.findIndex(b=>ProductChem.key(b.a,b.b)===ProductChem.key(nearest.b.a,nearest.b.b))}:t;}
motion(e){if(this.tool!=='wedge'&&this.tool!=='hash')return super.motion(e);const tool=this.tool;this.tool='bond1';try{super.motion(e);}finally{this.tool=tool;}}
up(e){const d=this.drag;if(!d||d.id!==e.pointerId)return;if(!d.moved&&d.t.bond!==undefined&&this.tool!=='erase'){this.drag=null;document.getElementById('p-preview').innerHTML='';this.activate(d.p,d.t);return;}if((this.tool==='wedge'||this.tool==='hash')&&d.moved&&d.t.bond===undefined){const p=this.point(e),t=this.target(e,p);this.drag=null;document.getElementById('p-preview').innerHTML='';if(d.t.atom&&d.t.atom===t.atom)return;this.snapshot();const start=this.atom(d.t.atom)||this.addAtom(d.p),end=this.atom(t.atom)||this.addAtom(this.snapped(start,p));this.addBond(start.id,end.id,1);const b=this.graph.bonds.find(b=>ProductChem.key(b.a,b.b)===ProductChem.key(start.id,end.id));b.stereo=this.tool;b.stereoFrom=start.id;this.anchor=null;this.changed();return;}super.up(e);}

activate(p,t={}){if(this.locked)return;if(this.tool==='wedge'||this.tool==='hash'){if(t.bond===undefined){const tool=this.tool,from=this.anchor;this.tool='bond1';try{super.activate(p,t);}finally{this.tool=tool;}if(from&&this.anchor&&from!==this.anchor){const b=this.graph.bonds.find(b=>ProductChem.key(b.a,b.b)===ProductChem.key(from,this.anchor));if(b){b.stereo=tool;b.stereoFrom=from;}}this.changed();return;}const b=this.graph.bonds[t.bond];if(b.order!==1){document.getElementById('p-atom-status').textContent='Wedges and dashed bonds apply to single bonds.';return;}this.snapshot();const previous=b.stereo;b.stereo=this.tool;if(previous===this.tool)b.stereoFrom=b.stereoFrom===b.a?b.b:b.a;else b.stereoFrom=b.a;this.anchor=null;this.changed();return;}if(this.tool.startsWith('bond')&&t.bond!==undefined){this.snapshot();const b=this.graph.bonds[t.bond];b.order=Number(this.tool.slice(-1));delete b.stereo;delete b.stereoFrom;this.anchor=null;this.changed();return;}super.activate(p,t);}
addBond(a,b,order){super.addBond(a,b,order);const edge=this.graph.bonds.find(e=>ProductChem.key(e.a,e.b)===ProductChem.key(a,b));if(order!==1){delete edge.stereo;delete edge.stereoFrom;}}
snapped(a,p){const angle=Math.round(Math.atan2(p.y-a.y,p.x-a.x)/(Math.PI/6))*Math.PI/6;return{x:a.x+110*Math.cos(angle),y:a.y+110*Math.sin(angle)};}
fit(){if(!this.graph.atoms.length){this.board.setAttribute('viewBox','0 0 800 520');return;}const b=this.layout.bounds,w=Math.max(800,b.w+100),h=Math.max(520,b.h+100),x=b.x+b.w/2-w/2,y=b.y+b.h/2-h/2;this.board.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);const background=document.getElementById('p-grid-background');for(const[k,v]of Object.entries({x,y,width:w,height:h}))background.setAttribute(k,v);}
tidy(){document.getElementById('p-atom-status').textContent='Use Move to adjust the drawing. Keeping the current geometry preserves your wedge and dashed-bond configuration.';}
render(cursor=false){super.render(cursor);if(this.tool==='wedge'||this.tool==='hash')document.getElementById('p-tool-status').textContent=this.tool==='wedge'?'Solid wedge · click a bond or drag to draw; click again to reverse its taper':'Dashed bond · click a bond or drag to draw; click again to reverse its taper';}
}
globalThis.SN2Editor=SN2Editor;})();

;
/* addition-stereo.js */
/* Stereochemistry under complete connectivity mappings, including rings and meso products. */
(()=>{'use strict';const P=ProductChem,at=(g,id)=>g.atoms.find(a=>a.id===id),ns=(g,id)=>g.bonds.filter(b=>b.a===id||b.b===id).map(b=>b.a===id?b.b:b.a),same=(a,b)=>P.isomorphic(P.normalized(a),P.normalized(b));
function stereoMatch(expected,actual){const e=P.normalized(expected),a=P.normalized(actual);if(!same(expected,actual))return false;const centres=expected.centres||[];if(!centres.length)return true;const adjacency=g=>{const m=new Map(g.atoms.map(a=>[a.id,new Map()]));for(const b of g.bonds){m.get(b.a).set(b.b,b.order);m.get(b.b).set(b.a,b.order);}return m;},ea=adjacency(e),aa=adjacency(a),sig=(n,m)=>[n.element,n.charge||0,n.h||0,...[...m.get(n.id).values()].sort()].join(':'),sequence=[...e.atoms].sort((x,y)=>aa.size&&a.atoms.filter(n=>sig(n,aa)===sig(x,ea)).length-a.atoms.filter(n=>sig(n,aa)===sig(y,ea)).length),mapped=new Map(),used=new Set(),refs=centres.map(c=>{const ids=ns(expected,c).filter(id=>at(expected,id).element!=='H');if(ids.length===3)ids.push('@H');return{c,ids,volume:SN2Chem.volume(expected,c,ids)};});
function visit(i){if(i===sequence.length)return refs.every(r=>{const v=SN2Chem.volume(actual,mapped.get(r.c),r.ids.map(id=>id==='@H'?id:mapped.get(id)));return Math.abs(v)>.01&&v*r.volume>0;});const n=sequence[i];for(const target of a.atoms){if(used.has(target.id)||sig(n,ea)!==sig(target,aa)||[...mapped].some(([id,to])=>(ea.get(n.id).get(id)||0)!==(aa.get(target.id).get(to)||0)))continue;mapped.set(n.id,target.id);used.add(target.id);if(visit(i+1))return true;mapped.delete(n.id);used.delete(target.id);}return false;}return visit(0);}
function matchSet(expected,actual){if(expected.length!==actual.length)return false;const used=new Set();return expected.every(e=>{const i=actual.findIndex((a,j)=>!used.has(j)&&stereoMatch(e,a));if(i<0)return false;used.add(i);return true;});}
globalThis.AdditionStereo={stereoMatch,matchSet};})();

;
/* enantiomer-answer.js */
/* An enantiomer marker is an answer annotation, never an atom in the molecular graph. */
(()=>{'use strict';class EnantiomerEditor extends SN2Editor{
 markerHit(p){const m=this.graph.enantiomerMarker;return m&&Math.abs(p.x-m.x)<40&&Math.abs(p.y-m.y)<22;}
 activate(p,t={}){if(this.locked)return;if(this.tool==='en'){this.snapshot();this.graph.enantiomerMarker={x:p.x,y:p.y};this.anchor=null;this.changed();return;}return super.activate(p,t);}
 down(e){if(this.locked||e.button>0)return;const p=this.point(e);if(this.tool==='en'||this.tool==='move'&&this.markerHit(p)){e.preventDefault();this.snapshot();this.graph.enantiomerMarker={x:p.x,y:p.y};this.enDrag=e.pointerId;this.anchor=null;this.board.setPointerCapture?.(e.pointerId);this.changed();return;}super.down(e);}
 motion(e){if(this.enDrag===e.pointerId){this.graph.enantiomerMarker=this.point(e);this.render();return;}super.motion(e);}
 up(e){if(this.enDrag===e.pointerId){this.enDrag=null;this.changed();return;}super.up(e);}
 eraseAt(p,t={},record=true){if(this.markerHit(p)){if(record)this.snapshot();delete this.graph.enantiomerMarker;this.changed();return true;}return super.eraseAt(p,t,record);}
 render(cursor=false){super.render(cursor);const m=this.graph.enantiomerMarker;document.getElementById('p-enantiomer').innerHTML=m?`<text x="${m.x}" y="${m.y}" text-anchor="middle" dominant-baseline="central" fill="#163d68" font-family="Arial,sans-serif" font-size="27" font-weight="600">+ en</text>`:'';if(m){const b=this.layout.bounds,left=Math.min(b.x,m.x-40),top=Math.min(b.y,m.y-22);this.layout.bounds={x:left,y:top,w:Math.max(b.x+b.w,m.x+40)-left,h:Math.max(b.y+b.h,m.y+22)-top};}if(this.tool==='en')document.getElementById('p-tool-status').textContent='+ en · click beside your structure to place the other enantiomer marker';}
}
function create(editor){return{restore(){},value(){return!!editor.graph.enantiomerMarker;}};}
function check(q,drawing,marker,base,match){if(!q.products)return base(q,drawing);const error=ProductChem.validation(drawing);if(error)return{correct:false,message:error};if(!q.racemic&&marker)return{correct:false,message:'This product is achiral. Remove + en; there is no second enantiomer.'};const parts=ProductChem.components(drawing);if(q.racemic&&parts.length===1){const correct=q.products.some(expected=>match(expected,drawing));if(!correct)return{correct:false,message:'Check the OH position, carbon skeleton and wedge/dashed bonds.'+(q.ring?' H and OH must add syn.':'')};if(!marker)return{correct:false,message:'Your enantiomer is correct. Add + en beside the drawing to indicate the racemic pair.'};return{correct:true,message:'Correct. + en indicates the other enantiomer. '+q.explanation};}if(q.racemic&&marker&&parts.length!==1)return{correct:false,message:'With + en selected, draw just one enantiomer.'};return base(q,drawing);}
globalThis.EnantiomerEditor=EnantiomerEditor;globalThis.EnantiomerAnswer={create,check};})();

;
/* alcohol-preparation-core.js */
/* Course alcohol preparations. Predictions use molecular graphs; mechanisms move electron pairs. */
(()=>{'use strict';const P=ProductChem,cp=P.copy,K=P.key,at=(g,id)=>g.atoms.find(a=>a.id===id),edge=(g,a,b)=>g.bonds.find(bd=>K(bd.a,bd.b)===K(a,b));
const atom=(g,id,element,x,y,charge=0)=>g.atoms.push({id,element,x,y,charge}),bond=(g,a,b,order=1)=>g.bonds.push({a,b,order});
function arm(g,n,prefix,theta,parent='c'){let last=parent;for(let i=0;i<n;i++){const p=at(g,last),t=theta+(i%2?(theta>Math.PI/2?Math.PI/3:-Math.PI/3):0),id=prefix+i;atom(g,id,'C',p.x+110*Math.cos(t),p.y+110*Math.sin(t));bond(g,last,id);last=id;}return last;}
function substrate(s){const g={atoms:[],bonds:[]};atom(g,'c','C',0,0);atom(g,'o','O',0,-110);bond(g,'c','o',2);let centres=[{c:'c',o:'o',kind:s.kind||'ketone'}];if(s.ring){const r=110/(2*Math.sin(Math.PI/s.ring));for(let i=1;i<s.ring;i++){const t=-Math.PI/2+i*2*Math.PI/s.ring;atom(g,'ring'+i,'C',r*Math.cos(t),r+r*Math.sin(t));bond(g,i===1?'c':'ring'+(i-1),'ring'+i,s.unsat&&i===4?2:1);}bond(g,'ring'+(s.ring-1),'c');}
else{if(s.aryl){atom(g,'aryl','Ph',-95.2628,55);bond(g,'c','aryl');}else arm(g,s.l||0,'l',5*Math.PI/6);if((s.kind||'ketone')==='ketone')arm(g,s.r||1,'r',Math.PI/6);if(['ester','acid'].includes(s.kind)){atom(g,'lg','O',95.2628,55);bond(g,'c','lg');centres[0].lg='lg';if(s.kind==='ester')arm(g,s.alkoxy||1,'alk',-Math.PI/6,'lg');}}
if(s.unsat&&!s.ring){const b=edge(g,'l2','l3');if(b)b.order=2;}
if(s.ketoester){const end=at(g,'l3');atom(g,'eo','O',end.x,end.y+110);bond(g,end.id,'eo',2);atom(g,'elg','O',end.x-95.2628,end.y-55);bond(g,end.id,'elg');arm(g,1,'em',-Math.PI/6,'elg');centres.push({c:end.id,o:'eo',kind:'ester',lg:'elg'});}
return{graph:g,centres,spec:cp(s)};}
function same(a,b){return P.isomorphic(P.normalized(a),P.normalized(b));}
function equivalent(a,b){if(a.length!==b.length)return false;const used=new Set();return a.every(x=>{const i=b.findIndex((y,j)=>!used.has(j)&&!!x.racemic===!!y.racemic&&same(x.graph,y.graph));if(i<0)return false;used.add(i);return true;});}
function asymmetric(s){return !s.ring&&(s.aryl||((s.l||0)!==(s.r||1)));}
function reduce(input,method){const g=cp(input.graph),reduced=[];for(const c of input.centres){if(method!=='lah'&&!['aldehyde','ketone'].includes(c.kind))continue;edge(g,c.c,c.o).order=1;reduced.push(c);if(c.lg){g.bonds=g.bonds.filter(b=>K(b.a,b.b)!==K(c.c,c.lg));if(c.kind==='acid'){g.atoms=g.atoms.filter(a=>a.id!==c.lg);g.bonds=g.bonds.filter(b=>b.a!==c.lg&&b.b!==c.lg);}}}
if(method==='hydrogenation')for(const b of g.bonds)if(b.order===2&&at(g,b.a).element==='C'&&at(g,b.b).element==='C')b.order=1;
const chiral=reduced.find(c=>c.kind==='ketone'&&asymmetric(input.spec));if(chiral){const b=edge(g,chiral.c,chiral.o);b.stereo='wedge';b.stereoFrom=chiral.c;}
return P.components(g).map(graph=>({graph,racemic:!!chiral&&graph.atoms.some(a=>a.id===chiral.c)}));}
const reagents={borohydride:['NaBH₄','MeOH'],lah:['1. LiAlH₄, dry Et₂O','2. H₂O / H₃O⁺'],hydrogenation:['H₂ (excess), Pt','heat, pressure'],base:['NaOH','H₂O']};
const easy=[];for(let l=0;l<=6;l++)easy.push({kind:'aldehyde',l});for(let l=1;l<=3;l++)for(let r=l;r<=4;r++)easy.push({kind:'ketone',l,r});for(let ring=4;ring<=7;ring++)easy.push({kind:'ketone',ring});
const moderate=[{kind:'aldehyde',aryl:true},...[1,2,3,4].map(r=>({kind:'ketone',aryl:true,r})),...[3,4,5,6,7,8].map(ring=>({kind:'ketone',ring,unsat:ring>=6})),...[4,5,6].map(l=>({kind:'aldehyde',l,unsat:true})),...[4,5].flatMap(l=>[1,2,3].map(r=>({kind:'ketone',l,r,unsat:true})))];
const hard=[...[1,2,3,4,5].map(l=>({kind:'acid',l})),...[1,2,3,4].flatMap(l=>[1,2].map(alkoxy=>({kind:'ester',l,alkoxy}))),...[4,5,6].map(l=>({kind:'ester',l,alkoxy:1,unsat:true})),{kind:'ketone',l:4,r:1,ketoester:true},{kind:'ketone',l:4,r:2,ketoester:true},{kind:'acid',l:4,unsat:true},{kind:'acid',l:5,unsat:true}];
function explanation(input,method,groups){const reduced= !equivalent(groups,[{graph:input.graph,racemic:false}]);if(!reduced)return'Under ordinary NaBH₄/MeOH conditions, carboxylic acids and esters are not reduced. The starting organic compound remains unchanged.';return(method==='borohydride'?'NaBH₄ reduces aldehydes and ketones; ordinary esters and isolated C=C bonds remain intact.':method==='lah'?'LiAlH₄ reduces aldehydes, ketones, esters and carboxylic acids. Use dry ether first, then add water or dilute acid during work-up. Isolated C=C bonds remain intact.':'Under the forcing hydrogenation conditions shown, the carbonyl and isolated alkene groups are reduced.')+(groups.some(x=>x.racemic)?' Attack on either face of this achiral carbonyl gives a racemic pair of alcohol enantiomers.':'')+(input.centres.some(c=>c.kind==='ester')&&method==='lah'?' Ester cleavage gives the acyl-derived primary alcohol and the alcohol from the alkoxy group; include both.':'');}
const bank=[];for(const [li,specs] of [easy,moderate,hard].entries())for(const [j,s]of specs.entries()){const input=substrate(s),level=['easy','moderate','hard'][li],method=li===2?(j===1||j===8?'borohydride':s.ketoester?'borohydride':'lah'):(j%5===0&&!s.aryl?'hydrogenation':j%2?'lah':'borohydride'),products=reduce(input,method);bank.push({id:'alcohol-prep-'+level+'-'+j,level,input,start:input.graph,products,method,reagent:reagents[method],explanation:explanation(input,method,products)});}
function shuffle(a,seed){a=cp(a);for(let i=a.length-1;i>0;i--){seed=(seed*1664525+1013904223)>>>0;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function options(q,task){const seed=bank.indexOf(q)*113+37;if(task==='reagents')return shuffle(Object.keys(reagents).map(method=>({reagent:reagents[method],correct:method!=='base'&&equivalent(reduce(q.input,method),q.products),method})),seed);
if(task==='start-choice'){const out=[{groups:[{graph:q.start}],correct:true}],add=x=>{if(out.length===4||P.validation(x.graph)||out.some(o=>same(o.groups[0].graph,x.graph)))return;out.push({groups:[{graph:x.graph}],correct:equivalent(reduce(x,q.method),q.products)});};for(const s of [q.input.spec.kind==='ketone'?{kind:'aldehyde',l:3}:{kind:'ketone',l:2,r:1},{...q.input.spec,l:(q.input.spec.l||1)+1},...bank.map(x=>x.input.spec)]){add(substrate(s));if(out.length===4)break;}return shuffle(out,seed);}
const out=[{groups:q.products,correct:true}],add=groups=>{if(out.length===4||groups.some(x=>P.validation(x.graph))||out.some(o=>equivalent(o.groups,groups)))return;out.push({groups,correct:equivalent(groups,q.products)});};add([{graph:q.start,racemic:false}]);const alkoxide=cp(q.products);for(const x of alkoxide){const o=x.graph.atoms.find(a=>a.id==='o');if(o)o.charge=-1;}add(alkoxide);if(q.products.some(x=>x.racemic)){const single=cp(q.products);single.forEach(x=>x.racemic=false);add(single);}if(q.products.length>1)add([q.products[0]]);for(const other of bank){add(other.products);if(out.length===4)break;}return shuffle(out,seed);}
// Extend formal-charge counting locally for the B/Al hydride reagent diagrams.
const oldFormal=formal;formal=function(g,a){if(a.element==='B'||a.element==='Al')return 3-2*(a.lp||0)-(a.h||0)-g.bonds.filter(b=>b.a===a.id||b.b===a.id).reduce((s,b)=>s+b.order,0);return oldFormal(g,a);};
function chemical(g){const d=P.display(g);for(const a of d.atoms){delete a.condensedMe;delete a.hidden;a.hideLonePairs=false;if(a.element==='C')a.skeletal=true;}return d;}
function onlyOrganic(g){const keep=new Set(g.atoms.filter(a=>!['donor','hydride','dh1','dh2','dh3','solvent','proton','solventMe'].includes(a.id)).map(a=>a.id));return{atoms:g.atoms.filter(a=>keep.has(a.id)),bonds:g.bonds.filter(b=>keep.has(b.a)&&keep.has(b.b))};}
function normalizedOrganic(g){return P.fromChemical(onlyOrganic(g));}
function makeStages(input,method){let organic=chemical(input.graph),steps=[],carrier=method==='lah'?'Al':'B';const center=input.centres[0],ci=center.c,oi=center.o;
function orient(g){const c=at(g,ci),ox=c.x,oy=c.y;for(const a of g.atoms){a.x+=300-ox;a.y+=210-oy;}return g;}
function addition(title){const g=orient(cp(organic)),c=at(g,ci),o=at(g,oi),donorX=Math.max(...g.atoms.map(a=>a.x))+240;at(g,ci).h=Math.max(0,at(g,ci).h);g.atoms.push({id:'donor',element:carrier,label:carrier,x:donorX,y:c.y+220,h:0,lp:0},{id:'hydride',element:'H',label:'H',x:donorX,y:c.y+110,h:0,lp:0});g.bonds.push({a:'donor',b:'hydride',order:1});for(let k=1;k<=3;k++){const t=[0,Math.PI/2,Math.PI][k-1];g.atoms.push({id:'dh'+k,element:'H',label:'H',x:donorX+110*Math.cos(t),y:c.y+220+110*Math.sin(t),h:0,lp:0});g.bonds.push({a:'donor',b:'dh'+k,order:1});}
const moves=[move(BD('donor','hydride'),BD('hydride',ci)),move(BD(ci,oi),LP(oi))],product=apply(g,moves),h=at(product,'hydride');h.x=c.x+95.2628;h.y=c.y+55;const org=cp(onlyOrganic(product));at(org,ci).h+=1;organic=org;steps.push({title,start:g,product,shownProduct:cp(organic),moves,hint:'Move the '+carrier+'–H bond pair to the carbonyl carbon, and the C=O π pair onto oxygen.',note:'The '+(carrier==='B'?'boron':'aluminium')+' residue and metal counterion are omitted from the organic intermediate.'});}
addition('Hydride addition');
if(center.kind==='ester'){const g=cp(organic),moves=[move(LP(oi),BD(ci,oi)),move(BD(ci,center.lg),LP(center.lg))],product=apply(g,moves),ids=new Set();let todo=[ci];while(todo.length){const id=todo.pop();if(ids.has(id))continue;ids.add(id);for(const b of product.bonds)if(b.a===id||b.b===id)todo.push(b.a===id?b.b:b.a);}organic={atoms:product.atoms.filter(a=>ids.has(a.id)),bonds:product.bonds.filter(b=>ids.has(b.a)&&ids.has(b.b))};steps.push({title:'Tetrahedral intermediate collapse',start:g,product,shownProduct:cp(organic),moves,hint:'Use the oxygen lone pair to re-form C=O. Send the acyl C–OR bond pair onto the leaving oxygen.',note:'An alkoxide is expelled. It is protonated during work-up to give the second alcohol.'});addition('Second hydride addition');}
const g=orient(cp(organic)),o=at(g,oi),sx=Math.max(...g.atoms.map(a=>a.x))+190,sy=o.y;g.atoms.push({id:'solvent',element:'O',label:'O',x:sx,y:sy,h:method==='lah'?2:0,lp:method==='lah'?1:2},{id:'proton',element:'H',label:'H',x:sx-95.2628,y:sy+55,h:0,lp:0});g.bonds.push({a:'solvent',b:'proton',order:1});if(method!=='lah'){g.atoms.push({id:'solventMe',element:'R',label:'Me',x:sx+95.2628,y:sy+55,h:0,lp:0});g.bonds.push({a:'solvent',b:'solventMe',order:1});}const moves=[move(LP(oi),BD(oi,'proton')),move(BD('solvent','proton'),LP('solvent'))],product=apply(g,moves),shown=onlyOrganic(product);const oh=at(product,'proton');shown.atoms.push({...oh,x:o.x+55,y:o.y-95.2628});shown.bonds.push({a:oi,b:'proton',order:1});steps.push({title:method==='lah'?'Aqueous acid work-up':'Protonation by methanol',start:g,product,shownProduct:shown,moves,hint:'Start at the alkoxide lone pair and attack the proton. Return the donor O–H bond pair to its oxygen.',note:method==='lah'?'Water/dilute acid is added only after LiAlH₄ reduction; it is not the reduction solvent.':'Methanol supplies the proton after hydride addition.'});return steps;}
const mechanisms={borohydride:[],lah:[]};for(const method of Object.keys(mechanisms))for(const [li,level]of ['easy','moderate','hard'].entries())for(let j=0;j<20;j++){let s=cp((li===0?easy:moderate)[j]);if(li===2){if(method==='lah')s={kind:'ester',l:1+j%5,alkoxy:1+Math.floor(j/5)%2,unsat:j>=15&&j%5>=3};else s=j<5?{kind:'ketone',l:4,r:1+j%3,ketoester:true}:cp(moderate[j]);}const input=substrate(s),products=reduce(input,method);mechanisms[method].push({id:'alcohol-mechanism-'+method+'-'+level+'-'+j,level,input,products,method,reagent:reagents[method],steps:makeStages(input,method),explanation:explanation(input,method,products)});}
function destination(step,m){if(m.to.type==='lp')return'atom:'+m.to.id;const key='bond:'+K(m.to.a,m.to.b);if(step.start.bonds.some(b=>'bond:'+K(b.a,b.b)===key))return key;return'atom:'+(m.from.type==='lp'?(m.to.a===m.from.id?m.to.b:m.to.a):step.start.atoms.find(a=>a.id===m.to.a)?.element==='H'?m.to.b:m.to.a);}
function grade(step,arrows){const expected=step.moves.map(m=>locKey(m.from)+'>'+destination(step,m)),actual=arrows.map(a=>a.from+'>'+a.to);return expected.length===actual.length&&new Set(actual).size===actual.length&&expected.every(k=>actual.includes(k));}

function checkDrawing(q,drawing,isStart=false){const error=P.validation(drawing);if(error)return{correct:false,message:error};if(!drawing.atoms.length)return{correct:false,message:'Draw a structure first.'};const parts=P.components(drawing),matches=(a,b)=>a.length===b.length&&a.every((x,i)=>{const j=b.findIndex(y=>same(x,y));if(j<0)return false;b=b.filter((_,k)=>k!==j);return true;});
if(isStart){if(drawing.enantiomerMarker)return{correct:false,message:'Draw the carbonyl starting material without + en.'};const centres=[];for(const b of drawing.bonds){if(b.order!==2)continue;const x=at(drawing,b.a),y=at(drawing,b.b),c=x.element==='C'&&y.element==='O'?x:y.element==='C'&&x.element==='O'?y:null,o=c===x?y:x;if(!c)continue;const oxygen=drawing.bonds.filter(e=>e.order===1&&(e.a===c.id||e.b===c.id)).map(e=>at(drawing,e.a===c.id?e.b:e.a)).find(a=>a.element==='O');let kind='ketone';if(oxygen)kind=drawing.bonds.filter(e=>e.a===oxygen.id||e.b===oxygen.id).length===1?'acid':'ester';else if(P.hydrogens(drawing,c)>0)kind='aldehyde';centres.push({c:c.id,o:o.id,kind,...(oxygen?{lg:oxygen.id}:{})});}if(!centres.length)return{correct:false,message:'Draw a carbonyl precursor: an aldehyde, ketone, ester or carboxylic acid.'};const products=reduce({graph:drawing,centres,spec:{kind:'ketone',l:1,r:1}},q.method);return{correct:matches(products.map(x=>x.graph),q.products.map(x=>x.graph)),message:'Check the carbon skeleton, carbonyl group and reducing-agent selectivity.'};}
const rac=q.products.find(x=>x.racemic),expected=q.products.map(x=>x.graph);if(!rac){if(drawing.enantiomerMarker)return{correct:false,message:'These products do not require + en.'};return{correct:matches(parts,expected),message:'Check all organic products, charges and groups preserved by the reagents.'};}
const centre=rac.graph.bonds.find(b=>b.stereo).stereoFrom,one={...cp(rac.graph),centres:[centre]},other=cp(one);for(const b of other.bonds)if(b.stereo)b.stereo=b.stereo==='wedge'?'hash':'wedge';const stereo=g=>AdditionStereo.stereoMatch(one,g)||AdditionStereo.stereoMatch(other,g);const rest=q.products.filter(x=>!x.racemic).map(x=>x.graph);if(drawing.enantiomerMarker){const i=parts.findIndex(g=>same(g,rac.graph)&&stereo(g));return{correct:i>=0&&matches(parts.filter((_,j)=>i!==j),rest),message:'Draw one enantiomer with a wedge/dashed bond and + en, plus any other organic alcohol.'};}const candidates=parts.filter(g=>same(g,rac.graph));return{correct:candidates.length===2&&AdditionStereo.matchSet([one,other],candidates)&&matches(parts.filter(g=>!same(g,rac.graph)),rest),message:'Show both enantiomers, or draw one with a wedge/dashed bond and add + en.'};}

globalThis.AlcoholPreparation={checkDrawing,bank,mechanisms,reagents,substrate,reduce,same,equivalent,options,makeStages,destination,grade,chemical,normalizedOrganic};
})();

;
/* alcohol-topics-core.js */
/* Grignard carbon–carbon bond formation and TMS protection, using the shared graph editor. */
(()=>{'use strict';const P=ProductChem,B=AlcoholPreparation,cp=P.copy,K=P.key,at=(g,id)=>g.atoms.find(a=>a.id===id),edge=(g,a,b)=>g.bonds.find(e=>K(e.a,e.b)===K(a,b));
const originalValidation=P.validation,originalDisplay=P.display;P.validation=g=>originalValidation({...g,atoms:g.atoms.map(a=>a.element==='TMS'?{...a,element:'Ph'}:a)});P.display=g=>{const l=originalDisplay(g);for(const a of l.atoms)if(a.element==='TMS'){a.element='R';a.label='TMS';a.h=0;a.lp=0;a.skeletal=false;}return l;};
const add=(g,id,element,x,y)=>g.atoms.push({id,element,x,y,charge:0}),bond=(g,a,b,order=1)=>g.bonds.push({a,b,order});
function arm(g,parent,n,prefix,theta){let last=parent;for(let i=0;i<n;i++){const a=at(g,last),t=theta+(i%2?(theta>Math.PI/2?Math.PI/3:-Math.PI/3):0),id=prefix+i;add(g,id,'C',a.x+110*Math.cos(t),a.y+110*Math.sin(t));bond(g,last,id);last=id;}return last;}
const groups=[{label:'Me',n:1},{label:'Et',n:2},{label:'n-Pr',n:3},{label:'Ph',aryl:true},{label:'i-Bu',n:3,branch:true},{label:'Bn',n:1,benzyl:true}];
function attach(g,parent,group,prefix,theta=Math.PI/2){const p=at(g,parent);if(group.aryl){add(g,prefix+'0','Ph',p.x+110*Math.cos(theta),p.y+110*Math.sin(theta));bond(g,parent,prefix+'0');return prefix+'0';}const last=arm(g,parent,group.n,prefix,theta);if(group.branch){const a=at(g,prefix+'1');add(g,prefix+'branch','C',a.x+110*Math.cos(theta-2*Math.PI/3),a.y+110*Math.sin(theta-2*Math.PI/3));bond(g,a.id,prefix+'branch');}if(group.benzyl){const a=at(g,last);add(g,prefix+'ph','Ph',a.x+110*Math.cos(theta-Math.PI/3),a.y+110*Math.sin(theta-Math.PI/3));bond(g,last,prefix+'ph');}return prefix+'0';}
function carbonyls(g){const cs=[];for(const e of g.bonds){if(e.order!==2)continue;const x=at(g,e.a),y=at(g,e.b),c=x.element==='C'&&y.element==='O'?x:y.element==='C'&&x.element==='O'?y:null;if(!c)continue;const o=c===x?y:x,lg=g.bonds.filter(b=>b.order===1&&(b.a===c.id||b.b===c.id)).map(b=>at(g,b.a===c.id?b.b:b.a)).find(a=>a.element==='O');cs.push({c:c.id,o:o.id,kind:lg?(P.bondOrder(g,lg.id)===1?'acid':'ester'):P.hydrogens(g,c)>0?'aldehyde':'ketone',...(lg?{lg:lg.id}:{})});}return cs;}
function chiral(g,c){const ns=g.bonds.filter(b=>b.a===c||b.b===c).map(b=>b.a===c?b.b:b.a),h=P.hydrogens(g,at(g,c)),arms=ns.map(id=>{const cut={atoms:g.atoms,bonds:g.bonds.filter(b=>!(b.a===c||b.b===c))};return P.components(cut).find(p=>p.atoms.some(a=>a.id===id));});if(h>1)return false;for(let i=0;i<arms.length;i++)for(let j=i+1;j<arms.length;j++)if(arms[i]===arms[j]||B.same(arms[i],arms[j]))return false;return ns.length+h===4;}
function finish(g,centre='c'){const main=P.components(g).find(x=>x.atoms.some(a=>a.id===centre)),rac=main&&chiral(main,centre);if(rac){const e=main.bonds.find(b=>(b.a===centre||b.b===centre)&&at(main,b.a===centre?b.b:b.a).element==='O');if(e){e.stereo='wedge';e.stereoFrom=centre;}}return P.components(g).map(graph=>({graph,racemic:!!rac&&graph.atoms.some(a=>a.id===centre)}));}
function grignard(g,group){g=cp(g);const cs=carbonyls(g),centre=cs[0];if(!centre||centre.kind==='acid')return null;for(const c of cs){edge(g,c.c,c.o).order=1;if(c.kind==='ester')g.bonds=g.bonds.filter(b=>K(b.a,b.b)!==K(c.c,c.lg));const cyclic=g.bonds.filter(b=>b.a===c.c||b.b===c.c).some(b=>String(b.a).startsWith('ring')||String(b.b).startsWith('ring'));if(cyclic){const o=at(g,c.o),a=at(g,c.c);o.x=a.x-95.2628;o.y=a.y-55;}attach(g,c.c,group,'new'+c.c+'a',cyclic?-Math.PI/6:c.kind==='aldehyde'?Math.PI/6:Math.PI/2);if(c.kind==='ester')attach(g,c.c,group,'new'+c.c+'b',Math.PI/6);}return finish(g,centre.c);}
function alcohol(s){const input=B.substrate(s),g=cp(input.graph);edge(g,'c','o').order=1;return g;}
function silylate(g,remove=false){g=cp(g);if(remove){const ids=new Set(g.atoms.filter(a=>a.element==='TMS').map(a=>a.id));g.atoms=g.atoms.filter(a=>!ids.has(a.id));g.bonds=g.bonds.filter(b=>!ids.has(b.a)&&!ids.has(b.b));}else{const o=g.atoms.find(a=>a.element==='O'&&P.hydrogens(g,a)>0),n=g.bonds.find(b=>b.a===o.id||b.b===o.id),neighbor=at(g,n.a===o.id?n.b:n.a),dx=o.x-neighbor.x,dy=o.y-neighbor.y;add(g,'silyl','TMS',o.x+110*Math.cos(Math.atan2(dy,dx)+Math.PI/3),o.y+110*Math.sin(Math.atan2(dy,dx)+Math.PI/3));bond(g,o.id,'silyl');}return g;}
function haloAlcohol(n,protectedOH=false){const g={atoms:[],bonds:[]};add(g,'br','Br',0,0);const last=arm(g,'br',n,'chain',-Math.PI/6),a=at(g,last);const endAngle=n%2?-Math.PI/2:-Math.PI/6;add(g,'endO','O',a.x+110*Math.cos(endAngle),a.y+110*Math.sin(endAngle));bond(g,last,'endO');return protectedOH?silylate(g):g;}
function sequence(n,s,stage='full'){const start=haloAlcohol(n,stage==='react'),input=B.substrate(s),g=cp(input.graph),p=at(g,'c');edge(g,'c','o').order=1;if(s.ring){at(g,'o').x=p.x-95.2628;at(g,'o').y=p.y-55;}const last=arm(g,'c',n,'link',s.ring?-Math.PI/6:s.kind==='aldehyde'?Math.PI/6:Math.PI/2),a=at(g,last),theta=s.ring?-Math.PI/6:s.kind==='aldehyde'?Math.PI/6:Math.PI/2,endAngle=theta-(n%2?Math.PI/3:0);add(g,'endO','O',a.x+110*Math.cos(endAngle),a.y+110*Math.sin(endAngle));bond(g,last,'endO');if(stage==='react'){const o=at(g,'endO');add(g,'silyl','TMS',o.x+110*Math.cos(endAngle+Math.PI/3),o.y+110*Math.sin(endAngle+Math.PI/3));bond(g,'endO','silyl');}return{start,input,products:finish(g),stage,n};}
const grigBank=[],protectBank=[];const reagent=(group,ester=false)=>['1. '+(ester?'Excess ':'')+group.label+'MgBr, dry Et₂O','2. H₃O⁺'];
for(const [li,level]of ['easy','moderate','hard'].entries())for(let j=0;j<20;j++){
 const group=groups[(j+li)%groups.length];let spec=li===0?(j<8?{kind:'aldehyde',l:j%4}:{kind:'ketone',l:1+j%3,r:1+Math.floor(j/3)%3}):li===1?(j<6?{kind:'ketone',ring:3+j%6}:j<12?{kind:j%2?'aldehyde':'ketone',aryl:true,r:1+j%3}:{kind:'ketone',l:4+j%3,r:j>=18?3:1+j%2,unsat:true}):{kind:'ester',l:1+j%5,alkoxy:1+Math.floor(j/5)%2};const input=B.substrate(spec),products=grignard(input.graph,group);const q={id:'grignard-'+level+'-'+j,level,group,input,start:input.graph,products,method:'grignard',reagent:reagent(group,spec.kind==='ester'),explanation:'The carbon group from '+group.label+'MgBr forms a new C–C bond at the carbonyl carbon. Protonate the alkoxide only during the later aqueous work-up.'+(spec.kind==='ester'?' An ester consumes two equivalents of Grignard reagent and gives a tertiary alcohol plus the alcohol from the alkoxy group.':'')+(products.some(x=>x.racemic)?' Attack on either face gives a racemic pair.':'')};
 if(li===2&&j>=14){const start=alcohol({kind:'ketone',l:1+j%4,r:1}),rh={atoms:[{id:'root',element:'C',x:0,y:0,charge:0}],bonds:[]};if(group.aryl)rh.atoms[0].element='Ph';else if(group.n>1)arm(rh,'root',group.n-1,'rh',-Math.PI/6);if(group.branch){const a=at(rh,'rh0');add(rh,'rb','C',a.x+95.2628,a.y+55);bond(rh,a.id,'rb');}if(group.benzyl){add(rh,'rp','Ph',95.2628,-55);bond(rh,'root','rp');}if(group.aryl){rh.atoms[0].element='C';const r=110;rh.atoms=[];rh.bonds=[];for(let i=0;i<6;i++){const t=i*Math.PI/3;add(rh,'ar'+i,'C',r*Math.cos(t),r*Math.sin(t));}for(let i=0;i<6;i++)bond(rh,'ar'+i,'ar'+((i+1)%6),i%2?1:2);}q.start=start;q.input={graph:start,spec:{quench:true}};q.products=[{graph:start,racemic:false},{graph:rh,racemic:false}];q.quench=true;q.explanation='A free O–H group protonates the Grignard reagent, producing '+(group.aryl?'benzene':group.label+'–H')+'. After aqueous work-up the original alcohol is restored. No C–C addition occurs; protect the alcohol first.';q.reagent=['1. '+group.label+'MgBr (1 equiv), dry Et₂O','2. H₂O'];}
 if(li===0&&j<4){const halide={atoms:[{id:'br',element:'Br',x:0,y:0,charge:0}],bonds:[]};attach(halide,'br',group,'alkyl',5*Math.PI/6);q.start=halide;q.carbonyl=input.graph;q.formation=true;q.reagent=['1. Mg, dry Et₂O\n2. Carbonyl A','3. H₃O⁺'];q.explanation='Mg inserts into the C–Br bond to form '+group.label+'MgBr in dry ether. Add Carbonyl A, then perform aqueous acid work-up. '+q.explanation;}grigBank.push(q);
 if(li<2){const s=li===0?(Math.floor(j/2)<5?{kind:'aldehyde',l:1+Math.floor(j/2)}:{kind:'ketone',l:1+Math.floor(j/2)-5,r:1}):j<8?{kind:'ketone',ring:3+j}:j<14?{kind:'ketone',aryl:true,r:1+j%3}:{kind:'ketone',l:4+j%3,r:1,unsat:true},free=alcohol(s),protectedGraph=silylate(free),op=j%2?'deprotect':'protect';protectBank.push({id:'protection-'+level+'-'+j,level,operation:op,start:op==='protect'?free:protectedGraph,products:[{graph:op==='protect'?protectedGraph:free,racemic:false}],reagent:op==='protect'?['TMSCl, Et₃N','CH₂Cl₂']:['TBAF','THF; then H₂O'],explanation:op==='protect'?'TMSCl and triethylamine convert O–H into O–SiMe₃ (OTMS). The carbon skeleton and other functional groups remain unchanged.':'Fluoride cleaves the Si–O bond. Aqueous work-up restores O–H; retain every C–O and C–C bond.'});}
 else{const s=j%4===0?{kind:'aldehyde',l:0}:j%4===1?{kind:'aldehyde',l:1+j%3}:j%4===2?{kind:'ketone',l:1,r:1}:{kind:'ketone',ring:4+j%3},n=3+Math.floor((j%10)/4),stage=j<10?'full':'react',seq=sequence(n,s,stage),carbonylName=s.ring?({4:'cyclobutanone',5:'cyclopentanone',6:'cyclohexanone'}[s.ring]):s.kind==='aldehyde'?(s.l===0?'HCHO':s.l===1?'MeCHO':s.l===2?'EtCHO':'n-PrCHO'):'acetone';protectBank.push({id:'protection-'+level+'-'+j,level,operation:'sequence',...seq,carbonyl:seq.input.graph,reagent:stage==='full'?['1. TMSCl, Et₃N\n2. Mg, dry Et₂O','3. Carbonyl A'+'\n4. H₂O\n5. TBAF/H₂O']:['1. Mg, dry Et₂O\n2. Carbonyl A','3. H₂O'],explanation:'Protect the original O–H before forming the Grignard reagent. The carbon bearing Br forms a new C–C bond with the carbonyl carbon of Carbonyl A. Aqueous work-up gives the new alcohol.'+(stage==='full'?' TBAF then removes TMS to restore the original alcohol.':' The original alcohol remains protected as OTMS at this stage.')});}
}
function sameGroups(a,b){return B.equivalent(a,b);}
function options(bank,q,task){const out=[],add=o=>{if(out.length>=4)return;if(o.groups&&out.some(v=>v.groups&&sameGroups(v.groups,o.groups)))return;if(o.reagent&&out.some(v=>v.reagent&&JSON.stringify(v.reagent)===JSON.stringify(o.reagent)))return;out.push(o);};if(task==='reagents'){add({reagent:q.reagent,correct:true});if(q.group){add({reagent:['1. '+q.group.label+'MgBr, MeOH','2. H₂O'],correct:false});add({reagent:['1. NaBH₄, MeOH','2. H₂O'],correct:false});add({reagent:reagent(groups[(groups.indexOf(q.group)+1)%groups.length],true),correct:false});}else if(q.operation==='sequence'){add({reagent:['1. Mg (before protection)','2. Carbonyl A; 3. H₂O'],correct:false});add({reagent:['1. TBAF; 2. Mg','3. Carbonyl A; 4. H₂O'],correct:false});add({reagent:['1. TMSCl, Et₃N','2. NaBH₄; 3. TBAF'],correct:false});}else{for(const r of [['TMSCl, Et₃N','CH₂Cl₂'],['TBAF','THF; then H₂O'],['NaBH₄','MeOH'],['H₂','Pt']])if(JSON.stringify(r)!==JSON.stringify(q.reagent))add({reagent:r,correct:false});}}
else{add({groups:task==='start-choice'?[{graph:q.start}]:q.products,correct:true});if(task!=='start-choice'){add({groups:[{graph:q.start}],correct:sameGroups([{graph:q.start}],q.products)});if(q.products.some(g=>g.racemic))add({groups:q.products.map(x=>({...cp(x),racemic:false})),correct:false});if(q.products.length>1)add({groups:[q.products[0]],correct:false});const wrong=cp(q.products);const o=wrong[0].graph.atoms.find(a=>a.element==='O'&&P.bondOrder(wrong[0].graph,a.id)===1);if(o){o.charge=-1;add({groups:wrong,correct:false});}}for(let i=1;i<=bank.length;i++){const other=bank[(bank.indexOf(q)+i)%bank.length];const candidate=task==='start-choice'?[{graph:other.start}]:other.products;add({groups:candidate,correct:task==='start-choice'?B.same(other.start,q.start):sameGroups(candidate,q.products)});if(out.length===4)break;}}
let seed=bank.indexOf(q)*113+59;for(let i=out.length-1;i>0;i--){seed=(seed*1664525+1013904223)>>>0;const j=seed%(i+1);[out[i],out[j]]=[out[j],out[i]];}return out;}
function checkDrawing(q,g,isStart){if(isStart){const invalid=P.validation(g);return{correct:!invalid&&B.same(g,q.start)&&!g.enantiomerMarker,message:invalid||'Check the starting skeleton, carbonyl group, protecting group and halogen position.'};}return B.checkDrawing(q,g,false);}
function chemical(g){const l=B.chemical(g);for(const a of l.atoms)if(a.element==='C'&&!g.bonds.some(b=>b.a===a.id||b.b===a.id))a.skeletal=false;return l;}
function makeStages(input,group){let organic=chemical(input.graph);const c=input.centres[0],steps=[];function addition(title){const g=cp(organic),raw={atoms:[{id:'origin',element:'C',x:at(g,c.c).x+240,y:at(g,c.c).y+220,charge:0}],bonds:[]};const root=attach(raw,'origin',group,'dummy',-Math.PI/2);raw.atoms=raw.atoms.filter(a=>a.id!=='origin');raw.bonds=raw.bonds.filter(b=>b.a!=='origin'&&b.b!=='origin');const prefix='g'+steps.length+'-',map=new Map(raw.atoms.map(a=>[a.id,prefix+a.id]));for(const a of raw.atoms){a.id=map.get(a.id);if(a.id===map.get(root)){a.charge=-1;if(a.element==='Ph'){a.element='C';a.aromaticDonor=true;}}}for(const b of raw.bonds){b.a=map.get(b.a);b.b=map.get(b.b);}if(group.aryl){/* A phenyl carbanion is drawn explicitly so the electron source is a carbon lone pair. */const a=raw.atoms[0];raw.atoms=[];raw.bonds=[];for(let i=0;i<6;i++){const t=Math.PI/2+i*Math.PI/3;add(raw,prefix+'ar'+i,'C',a.x+110*Math.cos(t),a.y-110+110*Math.sin(t));}for(let i=0;i<6;i++)bond(raw,prefix+'ar'+i,prefix+'ar'+((i+1)%6),i%2?1:2);raw.atoms[0].charge=-1;}const donor=group.aryl?prefix+'ar0':map.get(root),shift=Math.max(...g.atoms.map(a=>a.x))+150-Math.min(...raw.atoms.map(a=>a.x));for(const a of raw.atoms)a.x+=shift;const d=chemical(raw);g.atoms.push(...d.atoms);g.bonds.push(...d.bonds);const moves=[move(LP(donor),BD(donor,c.c)),move(BD(c.c,c.o),LP(c.o))],product=apply(g,moves);organic=cp(product);const rootAtom=at(organic,donor),centre=at(organic,c.c),theta=input.spec.ring?-Math.PI/6:c.kind==='aldehyde'?Math.PI/6:Math.PI/2,rx=rootAtom.x,ry=rootAtom.y,rotation=theta+Math.PI/2;for(const a of organic.atoms.filter(a=>a.id.startsWith(prefix))){const dx=a.x-rx,dy=a.y-ry;a.x=centre.x+110*Math.cos(theta)+dx*Math.cos(rotation)-dy*Math.sin(rotation);a.y=centre.y+110*Math.sin(theta)+dx*Math.sin(rotation)+dy*Math.cos(rotation);}if(input.spec.ring){at(organic,c.o).x=centre.x-95.2628;at(organic,c.o).y=centre.y-55;}if(group.aryl){const omit=new Set(organic.atoms.filter(a=>a.id.startsWith(prefix)&&a.id!==donor).map(a=>a.id));organic.atoms=organic.atoms.filter(a=>!omit.has(a.id));organic.bonds=organic.bonds.filter(b=>!omit.has(b.a)&&!omit.has(b.b));Object.assign(at(organic,donor),{element:'R',label:'Ph',h:0,lp:0,skeletal:false});}steps.push({title,start:g,product,shownProduct:cp(organic),moves,hint:'Start at the carbon lone pair (the ionic model of RMgBr) and attack the carbonyl carbon. Move the C=O π pair onto oxygen.',note:'The carbon anion represents the nucleophilic end of RMgBr; the magnesium counterion is omitted.'});}
addition('Carbon–carbon bond formation');if(c.kind==='ester'){const g=cp(organic),moves=[move(LP(c.o),BD(c.c,c.o)),move(BD(c.c,c.lg),LP(c.lg))],product=apply(g,moves),ids=new Set([c.c]);let changed=true;while(changed){changed=false;for(const b of product.bonds)if(ids.has(b.a)!==ids.has(b.b)){ids.add(b.a);ids.add(b.b);changed=true;}}organic={atoms:product.atoms.filter(a=>ids.has(a.id)),bonds:product.bonds.filter(b=>ids.has(b.a)&&ids.has(b.b))};const centre=at(organic,c.c);for(const a of organic.atoms.filter(a=>a.id.startsWith('g0-'))){const dx=a.x-centre.x,dy=a.y-centre.y;a.x=centre.x+dx*.5+dy*Math.sqrt(3)/2;a.y=centre.y-dx*Math.sqrt(3)/2+dy*.5;}steps.push({title:'Tetrahedral intermediate collapse',start:g,product,shownProduct:cp(organic),moves,hint:'Re-form C=O from the oxygen lone pair; send the acyl C–OR bond electrons onto the leaving oxygen.',note:'A ketone forms, and the leaving alkoxide becomes a separate alcohol during aqueous work-up.'});addition('Second carbon–carbon bond formation');}
const g=cp(organic),o=at(g,c.o);g.atoms.push({id:'solvent',element:'O',label:'O',x:Math.max(...g.atoms.map(a=>a.x))+240,y:o.y,h:2,lp:1},{id:'proton',element:'H',label:'H',x:Math.max(...g.atoms.map(a=>a.x))+145,y:o.y+55,h:0,lp:0});g.bonds.push({a:'solvent',b:'proton',order:1});const moves=[move(LP(c.o),BD(c.o,'proton')),move(BD('solvent','proton'),LP('solvent'))],product=apply(g,moves),shown={atoms:product.atoms.filter(a=>a.id!=='solvent'),bonds:product.bonds.filter(b=>b.a!=='solvent'&&b.b!=='solvent')};at(shown,'proton').x=o.x+55;at(shown,'proton').y=o.y-95;steps.push({title:'Aqueous acid work-up',start:g,product,shownProduct:shown,moves,hint:'Use the alkoxide lone pair to take a proton; return the hydronium O–H bond pair to its oxygen.',note:'Add acid/water only after carbon–carbon bond formation; a protic solvent would quench the Grignard reagent.'});return steps;}
const mechanisms={grignard:grigBank.map((q,j)=>{if(q.quench){const input=B.substrate({kind:'ester',l:1+j%5,alkoxy:1}),group=groups[j%3];return{...q,id:q.id+'-mechanism',input,start:input.graph,quench:false,group,products:grignard(input.graph,group),steps:makeStages(input,group)};}return{...q,id:q.id+'-mechanism',steps:makeStages(q.input,q.group)};})};
const wrap=(bank,family)=>({...B,bank,mechanisms:family==='grignard'?mechanisms:{},chemical,checkDrawing,options:(q,task)=>options(bank,q,task)});globalThis.AlcoholTopics={grignard:wrap(grigBank,'grignard'),protection:wrap(protectBank,'protection'),grignardReaction:grignard,silylate,sequence,groups};
})();

;
/* alcohol-reactions-core.js */
/* Alcohol substitution and elimination: original question bank, shared graph tools. */
(()=>{'use strict';const B=AlcoholPreparation,P=ProductChem,cp=P.copy,K=P.key,at=(g,id)=>g.atoms.find(a=>a.id===id),bd=(g,a,b)=>g.bonds.find(e=>K(e.a,e.b)===K(a,b));
const validate=P.validation,show=P.display;P.validation=g=>validate({...g,atoms:g.atoms.map(a=>a.element==='Ts'?{...a,element:'Ph'}:a)});P.display=g=>{const l=show(g);for(const a of l.atoms)if(a.element==='Ts'){a.element='R';a.label='Ts';a.h=0;a.lp=0;a.skeletal=false;}return l;};
const methods={socl2:['SOCl₂','pyridine'],pbr3:['PBr₃','CH₂Cl₂'],pi3:['PI₃','CH₂Cl₂'],hcl:['HCl, ZnCl₂',''],hbr:['HBr',''],tosyl:['TsCl','pyridine'],tsbr:['1. TsCl, pyridine','2. NaBr, acetone'],tscl:['1. TsCl, pyridine','2. LiCl, DMF'],tsiod:['1. TsCl, pyridine','2. NaI, acetone'],acid:['conc. H₂SO₄','heat'],smallbase:['1. TsCl, pyridine','2. NaOEt, EtOH, heat'],bulky:['1. TsCl, pyridine','2. KOtBu, t-BuOH, heat']};
const LP=id=>({type:'lp',id}),BD=(a,b)=>({type:'bond',a,b}),mv=(from,to)=>({from,to});
function substrate(li,j){let spec=li===0?{kind:j<10?'aldehyde':'ketone',l:j<10?1+j%5:1,r:j<10?0:2+(j-10)}:li===1?(j<7?{kind:'ketone',ring:4+j}:j<13?{kind:'ketone',aryl:true,r:1+j-7}:{kind:'ketone',l:4+Math.floor((j-13)/2),r:1+j%2,unsat:true}):j<6?{kind:'ketone',l:1,r:2+j}:j<12?{kind:'ketone',ring:4+j-6}:{kind:'ketone',l:4+Math.floor((j-12)/2),r:2+j%2,unsat:true};const g=cp(B.substrate(spec).graph);bd(g,'c','o').order=1;if(li>0&&!spec.ring&&(spec.aryl||spec.l!==spec.r)){bd(g,'c','o').stereo=j%2?'hash':'wedge';bd(g,'c','o').stereoFrom='c';}return g;}
function replace(g,element,invert=true){g=cp(g);const o=at(g,'o');o.element=element;delete o.label;const b=bd(g,'c','o');if(invert&&b.stereo)b.stereo=b.stereo==='wedge'?'hash':'wedge';return g;}
function tosyl(g){g=cp(g);const o=at(g,'o');g.atoms.push({id:'ts',element:'Ts',x:o.x+95.2628,y:o.y-55,charge:0});g.bonds.push({a:'o',b:'ts',order:1});return g;}
function tertiary(j){const g=cp(B.substrate({kind:'ketone',l:2+j%4,r:1}).graph);bd(g,'c','o').order=1;g.atoms.push({id:'m',element:'C',x:0,y:110,charge:0});g.bonds.push({a:'c',b:'m',order:1});return g;}
function eliminate(g,bulky=false){g=cp(g);g.atoms=g.atoms.filter(a=>a.id!=='o');g.bonds=g.bonds.filter(b=>b.a!=='o'&&b.b!=='o');const id=bulky?'m':'l0';bd(g,'c',id).order=2;const c=at(g,'c'),right=at(g,'r0'),m=at(g,'m'),l=at(g,'l0');if(bulky){m.x=c.x;m.y=c.y-110;}else{m.x=c.x;m.y=c.y-110;right.x=c.x+95.2628;right.y=c.y+55;}return g;}
function transform(g,method){if(method==='tosyl')return[{graph:tosyl(g),racemic:false}];if(['acid','smallbase','bulky'].includes(method))return[{graph:eliminate(g,method==='bulky'),racemic:false}];const e=['socl2','hcl','tscl'].includes(method)?'Cl':['pi3','tsiod'].includes(method)?'I':'Br';return[{graph:replace(g,e),racemic:false}];}
const bank=[];for(const [li,level]of ['easy','moderate','hard'].entries())for(let j=0;j<20;j++){let method=(li===0?['socl2','pbr3','pi3','hcl','hbr']:li===1?['socl2','pbr3','pi3','tosyl','tsbr']:['socl2','pbr3','tsiod','tscl','tsbr'])[li===0?(j>=15?(j%2?3:4):Math.floor(j/5)):j%5],start=substrate(li,j);if(li===0&&['hcl','hbr'].includes(method))start=substrate(0,j%10);if(li===2&&j>=12){method=['acid','smallbase','bulky'][j%3];start=tertiary(j);}bank.push({id:'alcohol-reaction-'+level+'-'+j,level,start,products:transform(start,method),method,reagent:methods[method],explanation:method==='tosyl'?'Tosylation forms OTs without breaking the C–O bond: configuration at carbon is retained.':['acid','smallbase','bulky'].includes(method)?(method==='acid'?'Acid-catalysed dehydration proceeds by E1; the more substituted alkene is major.':method==='bulky'?'Tosylation activates the alcohol. The bulky base favours the less substituted Hofmann alkene via E2.':'Tosylation activates the alcohol; the small strong base favours the more substituted Zaitsev alkene via E2.'):'Replace OH with '+(['socl2','hcl','tscl'].includes(method)?'Cl':['pi3','tsiod'].includes(method)?'I':'Br')+'. '+(['hcl','hbr'].includes(method)?'These primary alcohols undergo substitution without a carbocation rearrangement.':'Backside substitution inverts the reacting stereocentre; preserve other bonds and stereocentres.')});}
function equivalent(a,b){return a.length===b.length&&a.every((x,i)=>{const y=b[i];if(!B.same(x.graph,y.graph))return false;const centres=x.graph.bonds.filter(e=>e.stereo).map(e=>e.stereoFrom);return !centres.length||AdditionStereo.stereoMatch({...cp(x.graph),centres},y.graph);});}
function options(q,task){let out=[];const add=o=>{if(out.length===4)return;if(o.reagent&&out.some(x=>JSON.stringify(x.reagent)===JSON.stringify(o.reagent)))return;if(o.groups&&out.some(x=>x.groups&&equivalent(x.groups,o.groups)))return;out.push(o);};if(task==='reagents'){add({reagent:q.reagent,correct:true});for(const [method,reagent]of Object.entries(methods)){let good=false;try{good=equivalent(transform(q.start,method),q.products);}catch{}if(['acid','smallbase','bulky'].includes(method)&&!at(q.start,'m'))good=false;if(['hcl','hbr'].includes(method)&&P.hydrogens(q.start,at(q.start,'c'))<2)good=false;add({reagent,correct:good});if(out.length===4)break;}}else{const expected=task==='start-choice'?[{graph:q.start}]:q.products;add({groups:expected,correct:true});const opposite=cp(expected);for(const g of opposite)for(const b of g.graph.bonds)if(b.stereo)b.stereo=b.stereo==='wedge'?'hash':'wedge';add({groups:opposite,correct:false});if(task!=='start-choice'){add({groups:[{graph:q.start}],correct:false});for(const method of ['socl2','pbr3','pi3','tosyl']){const groups=transform(q.start,method);add({groups,correct:equivalent(groups,q.products)});if(out.length===4)break;}}for(const other of [...bank].sort((a,b)=>Math.abs(a.start.atoms.length-q.start.atoms.length)-Math.abs(b.start.atoms.length-q.start.atoms.length))){add({groups:task==='start-choice'?[{graph:other.start}]:other.products,correct:false});if(out.length===4)break;}}let seed=bank.indexOf(q)*137+61;for(let i=out.length-1;i>0;i--){seed=(seed*1664525+1013904223)>>>0;const j=seed%(i+1);[out[i],out[j]]=[out[j],out[i]];}return out;}
function checkDrawing(q,g,isStart){const error=P.validation(g);if(error)return{correct:false,message:error};if(!g.atoms.length)return{correct:false,message:'Draw a structure first.'};const expected=isStart?[{graph:q.start}]:q.products;return{correct:!g.enantiomerMarker&&equivalent(expected,P.components(g).map(graph=>({graph}))),message:'Check the carbon skeleton, OH or leaving group, alkene position and wedge/dash configuration. Show only the major organic product.'};}
const oldFormal=formal;formal=function(g,a){if(['S','P'].includes(a.element))return(a.element==='S'?6:5)-2*(a.lp||0)-(a.h||0)-g.bonds.filter(b=>b.a===a.id||b.b===a.id).reduce((s,b)=>s+b.order,0);if(a.element==='R'&&a.label==='Ts')return 0;return oldFormal(g,a);};
function chemical(g){const result=B.chemical(g);for(const a of result.atoms)if(a.element==='Ts'){a.element='R';a.label='Ts';a.h=0;a.lp=0;a.skeletal=false;}return result;}
function stages(start,method,product){let g=chemical(start),steps=[];const add=(id,element,x,y,h=0,lp=0)=>g.atoms.push({id,element,label:element,x,y,h,lp}),bond=(a,b,order=1)=>g.bonds.push({a,b,order}),ox=at(g,'o');ox.h=0;ox.hideLonePairs=false;add('oh','H',ox.x-95.2628,ox.y-55);bond('o','oh');const max=Math.max(...g.atoms.map(a=>a.x)),x=max+230,y=70,hal=method==='socl2'?'Cl':'Br';
add('e',method==='socl2'?'S':'P',x,y,0,1);add('x1',hal,method==='socl2'?x-95.2628:x,method==='socl2'?y+55:y-110,0,3);bond('e','x1');add('x2',hal,x+95.2628,y+55,0,3);bond('e','x2');if(method==='socl2'){add('eo','O',x,y-110,0,2);bond('e','eo',2);}else{add('x3','Br',x-95.2628,y+55,0,3);bond('e','x3');}
function step(title,moves,hint,mutate){const before=cp(g),after=apply(g,moves);if(mutate)mutate(after);steps.push({title,start:before,product:cp(after),shownProduct:cp(after),moves,hint,note:''});g=after;}
function connected(){const o=at(g,'o'),e=at(g,'e'),dx=o.x+95.2628-e.x,dy=o.y-55-e.y;for(const a of g.atoms.filter(a=>['e','eo','x2','x3'].includes(a.id)||a.id==='x1'&&bd(g,'e','x1'))){a.x+=dx;a.y+=dy;}if(method==='socl2'&&bd(g,'e','x1')){at(g,'x1').x=at(g,'e').x-95.2628;at(g,'x1').y=at(g,'e').y-55;at(g,'eo').y=at(g,'e').y+110;}if(at(g,'x3')){at(g,'x3').x=at(g,'e').x;at(g,'x3').y=at(g,'e').y-110;}if(at(g,'x1')&&!bd(g,'e','x1')){at(g,'x1').x=at(g,'c').x-140;at(g,'x1').y=Math.max(...P.components(g).find(c=>c.atoms.some(a=>a.id==='c')).atoms.map(a=>a.y))+120;}}
if(method==='socl2'){step('Attack on sulfur',[mv(LP('o'),BD('o','e')),mv(BD('e','eo'),LP('eo'))],'Start at the alcohol oxygen lone pair and attack sulfur. Move the S=O π pair onto oxygen.');connected();g=cp(g);step('Chloride departure',[mv(LP('eo'),BD('eo','e')),mv(BD('e','x1'),LP('x1'))],'Re-form S=O and send the S–Cl bond pair to chloride.');at(g,'x1').x=at(g,'c').x-140;at(g,'x1').y=Math.max(...P.components(g).find(c=>c.atoms.some(a=>a.id==='c')).atoms.map(a=>a.y))+120;at(g,'eo').x=at(g,'e').x;at(g,'eo').y=at(g,'e').y-110;
// Pyridine is explicit so its nitrogen lone pair is a real selectable source.
const bx=at(g,'oh').x-240,by=at(g,'oh').y-90;for(let i=0;i<6;i++){const t=i*Math.PI/3;add('py'+i,i===0?'N':'C',bx+110*Math.cos(t),by+110*Math.sin(t),i===0?0:1,i===0?1:0);}for(let i=0;i<6;i++)bond('py'+i,'py'+((i+1)%6),i%2?1:2);
step('Deprotonation by pyridine',[mv(LP('py0'),BD('py0','oh')),mv(BD('o','oh'),LP('o'))],'Use the pyridine nitrogen lone pair to remove the O–H proton; return the O–H bond pair to oxygen.');g.atoms=g.atoms.filter(a=>!a.id.startsWith('py')&&a.id!=='oh');g.bonds=g.bonds.filter(b=>!b.a.startsWith('py')&&!b.b.startsWith('py')&&b.a!=='oh'&&b.b!=='oh');
step('Backside chloride substitution',[mv(LP('x1'),BD('x1','c')),mv(BD('c','o'),LP('o'))],'Attack the alcohol carbon with chloride and send the C–O bond pair onto the leaving oxygen.',a=>{const e=bd(a,'c','x1'),old=bd(start,'c','o');if(old.stereo){e.stereo=old.stereo==='wedge'?'hash':'wedge';e.stereoFrom='c';}at(a,'x1').x=ox.x;at(a,'x1').y=ox.y;const shift=250;for(const n of a.atoms.filter(n=>['o','e','eo','x2'].includes(n.id)))n.x+=shift;});
step('Chlorosulfite fragmentation',[mv(LP('o'),BD('o','e')),mv(BD('e','x2'),LP('x2'))],'Re-form the second S=O bond and release chloride, giving SO₂.');
}else{step('Activation at phosphorus',[mv(LP('o'),BD('o','e')),mv(BD('e','x1'),LP('x1'))],'Attack phosphorus from the alcohol oxygen lone pair and release bromide.');connected();step('Backside bromide substitution',[mv(LP('x1'),BD('x1','c')),mv(BD('c','o'),LP('o'))],'Attack the alcohol carbon with bromide and send the C–O bond pair onto oxygen. The reacting stereocentre inverts.');}
steps.at(-1).shownProduct=chemical(product);return steps;}
const mechanisms={socl2:[],pbr3:[]};for(const method of Object.keys(mechanisms))for(const [li,level]of ['easy','moderate','hard'].entries())for(let j=0;j<20;j++){let start=substrate(li,j);if(li===0){let spec=B.bank.filter(q=>q.level==='easy')[(j+1)%20].input.spec;if(spec.kind==='aldehyde'&&spec.l===0)spec={kind:'ketone',l:1,r:5};start=cp(B.substrate(spec).graph);bd(start,'c','o').order=1;if(!spec.ring&&spec.kind==='ketone'&&spec.l!==spec.r){bd(start,'c','o').stereo=j%2?'hash':'wedge';bd(start,'c','o').stereoFrom='c';}}const products=transform(start,method);mechanisms[method].push({id:'alcohol-'+method+'-'+level+'-'+j,level,start,products,method,reagent:methods[method],steps:stages(start,method,products[0].graph),explanation:'Activation of OH creates a better leaving group. Backside halide attack gives substitution with inversion; the carbon skeleton remains intact.'});}
function grade(step,arrows){const equivalentDeparture=step.title==='Activation at phosphorus'||step.title==='Chloride departure';return B.grade(step,arrows.map(a=>equivalentDeparture&&/^bond:e~x[23]$/.test(a.from)&&a.to==='atom:'+a.from.slice(-2)?{...a,from:'bond:e~x1',to:'atom:x1'}:a));}
globalThis.AlcoholReactions={...B,bank,methods,mechanisms,options,grade,checkDrawing,chemical,transform,equivalent};
})();

;
/* alcohol-oxidation-core.js */
/* Alcohol oxidation practice: mild vs aqueous Cr(VI), carbonyl identity and no oxidation. */
(()=>{'use strict';const B=AlcoholPreparation,P=ProductChem,cp=P.copy,K=P.key,at=(g,id)=>g.atoms.find(a=>a.id===id),edge=(g,a,b)=>g.bonds.find(e=>K(e.a,e.b)===K(a,b));
const methods={pcc:['PCC','dry CH₂Cl₂'],dmp:['DMP (Dess–Martin periodinane)','CH₂Cl₂'],swern:['1. DMSO, (COCl)₂, CH₂Cl₂, −78 °C','2. Et₃N; warm to room temperature'],jones:['CrO₃, H₂SO₄','acetone, H₂O'],dichromate:['Na₂Cr₂O₇, H₂SO₄','H₂O'],chromic:['H₂CrO₄','aqueous acid']},strong=new Set(['jones','dichromate','chromic']);
const add=(g,id,element,x,y)=>g.atoms.push({id,element,x,y,charge:0}),bond=(g,a,b,order=1)=>g.bonds.push({a,b,order});
function alcohol(spec){const g=cp(B.substrate(spec).graph);edge(g,'c','o').order=1;return g;}
function centres(raw){const g=P.normalized(raw);return g.atoms.filter(o=>o.element==='O'&&!o.charge&&P.hydrogens(g,o)===1).flatMap(o=>{const bs=g.bonds.filter(b=>b.a===o.id||b.b===o.id),link=bs.find(b=>at(g,b.a===o.id?b.b:b.a).element==='C');if(!link||link.order!==1)return[];const c=at(g,link.a===o.id?link.b:link.a);if(g.bonds.some(b=>(b.a===c.id||b.b===c.id)&&b.order!==1))return[];return[{c:c.id,o:o.id,h:P.hydrogens(g,c)}];});}
function oxidize(raw,method){const g=cp(P.normalized(raw));for(const site of centres(g)){if(!site.h)continue;const c=at(g,site.c),o=at(g,site.o),e=edge(g,site.c,site.o);e.order=2;delete e.stereo;delete e.stereoFrom;for(const b of g.bonds.filter(b=>b.a===c.id||b.b===c.id)){delete b.stereo;delete b.stereoFrom;}if(site.h===2&&strong.has(method)){const angle=Math.atan2(o.y-c.y,o.x-c.x),others=g.bonds.filter(b=>(b.a===c.id||b.b===c.id)&&![b.a,b.b].includes(o.id)).map(b=>at(g,b.a===c.id?b.b:b.a)),clearance=t=>Math.min(...others.map(a=>Math.abs(Math.atan2(Math.sin(t-Math.atan2(a.y-c.y,a.x-c.x)),Math.cos(t-Math.atan2(a.y-c.y,a.x-c.x)))))),theta=[angle+2*Math.PI/3,angle-2*Math.PI/3].sort((a,b)=>clearance(b)-clearance(a))[0],id=site.o+'-acid';add(g,id,'O',c.x+110*Math.cos(theta),c.y+110*Math.sin(theta));bond(g,c.id,id);}}
 return g;}
function tertiary(l,r){const g=alcohol({kind:'ketone',l,r});add(g,'tertMe','C',0,110);bond(g,'c','tertMe');return g;}
function branchedPrimary(n){const g=alcohol({kind:'aldehyde',l:n}),a=at(g,'l0');add(g,'branch','C',a.x,a.y+110);bond(g,a.id,'branch');return g;}
function diol(l,r,tertiaryEnd=false){const g=alcohol({kind:'ketone',l,r}),end=at(g,'l'+(l-1)),prev=at(g,l===1?'c':'l'+(l-2)),theta=Math.atan2(end.y-prev.y,end.x-prev.x);add(g,'o2','O',end.x+110*Math.cos(theta+(tertiaryEnd?Math.PI/2:Math.PI/3)),end.y+110*Math.sin(theta+(tertiaryEnd?Math.PI/2:Math.PI/3)));bond(g,end.id,'o2');if(tertiaryEnd)for(const [i,t]of [theta,theta-Math.PI/2].entries()){add(g,'endMe'+i,'C',end.x+110*Math.cos(t),end.y+110*Math.sin(t));bond(g,end.id,'endMe'+i);}return g;}
const bank=[],mild=['pcc','dmp','swern'],all=Object.keys(methods);
for(const [li,level]of ['easy','moderate','hard'].entries())for(let j=0;j<20;j++){let start,method=all[(j+li)%all.length];
 if(li===0){if(j<8){start=alcohol({kind:'aldehyde',l:1+Math.floor(j/2)});method=j%2?['jones','dichromate','chromic','jones'][Math.floor(j/2)]:mild[Math.floor(j/2)%3];}else if(j<16){const arms=[[1,1],[1,2],[1,3],[1,4],[2,2],[2,3],[2,4],[3,3]][j-8];start=alcohol({kind:'ketone',l:arms[0],r:arms[1]});}else{const arms=[[1,1],[2,1],[2,2],[3,1]][j-16];start=tertiary(...arms);method=mild[(j-16)%3];}}
 else if(li===1){if(j<5)start=alcohol({kind:'ketone',ring:4+j});else if(j<10)start=alcohol({kind:'ketone',aryl:true,r:1+j-5});else if(j<15){start=branchedPrimary(2+j-10);}else if(j<18){start=alcohol({kind:'aldehyde',aryl:true});method=['pcc','jones','swern'][j-15];}else{start=alcohol({kind:'ketone',ring:5+j-18});add(start,'tertMe','C',95.2628,-55);bond(start,'c','tertMe');method=mild[j%3];}}
 else if(j<12){start=diol(4+Math.floor(j/4),1+Math.floor((j%4)/2));method=j%2?all[3+Math.floor(j/4)%3]:mild[Math.floor(j/2)%3];}
 else if(j<16){const n=4+j-12;start=alcohol({kind:'aldehyde',l:n});edge(start,'l'+(n-2),'l'+(n-1)).order=2;method=mild[j%3];}
 else{start=diol(4+j-16,1,true);method=mild[j%3];}
 const product=oxidize(start,method),sites=centres(start),noReaction=sites.every(s=>s.h===0),primary=sites.some(s=>s.h===2),secondary=sites.some(s=>s.h===1),explanation=noReaction?'No reaction: the alcohol is tertiary and has no hydrogen on the carbon bearing OH, so it is not oxidized under these conditions.':(primary?(strong.has(method)?'Aqueous chromic acid oxidizes primary alcohols through an aldehyde to a carboxylic acid.':'PCC in dry solvent, DMP and Swern conditions stop primary-alcohol oxidation at the aldehyde.')+' ':'')+(secondary?'Secondary alcohols become ketones. ':'')+(sites.some(s=>s.h===0)?'The tertiary OH group is retained. ':'')+(start.bonds.some(e=>e.order===2)?'The isolated alkene is retained under these mild oxidation conditions. ':'')+'Keep the carbon skeleton unchanged; omit reagent-derived by-products.';
 bank.push({id:'alcohol-oxidation-'+level+'-'+j,level,start,products:[{graph:product,racemic:false}],method,reagent:methods[method],noReaction,explanation});
}
const same=B.same,equivalent=(a,b)=>a.length===1&&b.length===1&&same(a[0].graph,b[0].graph),gives=(q,g)=>same(oxidize(g,q.method),q.products[0].graph)&&centres(g).length>0;
function options(q,task){const out=[],add=o=>{if(out.length>=4)return;if(o.groups&&out.some(v=>v.groups&&equivalent(v.groups,o.groups)))return;if(o.reagent&&out.some(v=>v.reagent&&JSON.stringify(v.reagent)===JSON.stringify(o.reagent)))return;out.push(o);};
 if(task==='reagents'){add({reagent:q.reagent,correct:true});let right=1;for(const key of all.filter(k=>k!==q.method)){const correct=!(strong.has(key)&&centres(q.start).some(s=>s.h===0))&&same(oxidize(q.start,key),q.products[0].graph);if(correct&&right>=2||q.noReaction&&strong.has(key))continue;add({reagent:methods[key],correct});if(correct)right++;if(out.length===3)break;}for(const reagent of [['NaBH₄','MeOH'],['NaH','dry THF'],['TMSCl, Et₃N','CH₂Cl₂'],['TsCl','pyridine']]){if(q.noReaction&&reagent[0]==='NaBH₄')continue;add({reagent,correct:false});if(out.length===4)break;}}
 else{const reverse=task==='start-choice',expected=reverse?[{graph:q.start}]:q.products;add({groups:expected,correct:true,...(!reverse&&q.noReaction?{note:'No Reaction'}:{})});if(!reverse){add({groups:[{graph:q.start}],correct:q.noReaction,note:'No Reaction'});if(!q.noReaction){const other=oxidize(q.start,strong.has(q.method)?'pcc':'jones');add({groups:[{graph:other}],correct:same(other,q.products[0].graph)});}}
 for(const other of [...bank].sort((a,b)=>Math.abs(a.start.atoms.length-q.start.atoms.length)-Math.abs(b.start.atoms.length-q.start.atoms.length))){const groups=reverse?[{graph:other.start}]:other.products;add({groups,correct:reverse?gives(q,other.start):equivalent(groups,q.products)});if(out.length===4)break;}}
 let seed=bank.indexOf(q)*197+73;for(let i=out.length-1;i>0;i--){seed=(seed*1664525+1013904223)>>>0;const j=seed%(i+1);[out[i],out[j]]=[out[j],out[i]];}return out;
}
function checkDrawing(q,g,isStart=false){const invalid=P.validation(g);if(invalid)return{correct:false,message:invalid};if(!g.atoms.length)return{correct:false,message:'Draw a structure first.'};if(g.enantiomerMarker)return{correct:false,message:'No racemic-pair marker is needed. Oxidation removes stereochemistry at the carbon that becomes C=O.'};const correct=P.components(g).length===1&&(isStart?gives(q,g):same(g,q.products[0].graph));return{correct,message:correct?'Correct. '+q.explanation:'Check the alcohol class, carbon skeleton and oxidation conditions. Dry PCC, DMP and Swern give aldehydes from primary alcohols; aqueous Cr(VI) gives acids. Secondary alcohols give ketones; tertiary alcohols are unchanged.'};}
globalThis.AlcoholOxidation={bank,methods,oxidize,centres,options,checkDrawing,same,equivalent,chemical:B.chemical};
})();

;
/* alcohol-preparation.js */
/* Preparation questions share the reviewed bond-line renderer and electron-pair arrowheads. */
(()=>{'use strict';const params=new URLSearchParams(location.search),family=['grignard','protection','reactions','oxidation'].includes(params.get('family'))?params.get('family'):'synthesis',A=family==='oxidation'?AlcoholOxidation:family==='synthesis'?AlcoholPreparation:family==='reactions'?AlcoholReactions:AlcoholTopics[family],P=ProductChem,cp=P.copy,el=id=>document.getElementById(id),task=(family==='reactions'?['product-choice','reagents','start-choice','draw-product','draw-start','socl2','pbr3']:family==='synthesis'?['product-choice','reagents','start-choice','borohydride','lah','draw-product','draw-start']:family==='grignard'?['product-choice','reagents','start-choice','draw-product','draw-start','grignard']:['product-choice','reagents','start-choice','draw-product','draw-start']).includes(params.get('task'))?params.get('task'):'product-choice',isDrawing=task==='draw-product'||task==='draw-start',isStart=task==='start-choice'||task==='draw-start',isMechanism=['socl2','pbr3'].includes(task)||task==='borohydride'||task==='lah'||task==='grignard';let level='easy',index=0,selected=null;const completed=new Set(),selections=new Map(),states=new Map(),models=new Map(),positions=new Map(),questions=()=>isMechanism?A.mechanisms[task].filter(q=>q.level===level):A.bank.filter(q=>q.level===level),current=()=>questions()[index];
let loading=false;const drafts=new Map();
class PreparationEditor extends EnantiomerEditor{render(cursor=false){super.render(cursor);el('p-hit').querySelectorAll('[data-atom]').forEach(hit=>{if(this.graph.atoms.find(a=>a.id===hit.dataset.atom)?.element==='TMS')hit.setAttribute('aria-label','Trimethylsilyl group, formal charge 0');});}fit(){const r=this.board.getBoundingClientRect();if(!r.width||!r.height)return;const b=this.layout.bounds,w=r.width/.65,h=r.height/.65,x=this.graph.atoms.length?b.x+b.w/2-w/2:0,y=this.graph.atoms.length?b.y+b.h/2-h/2:0;this.board.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);for(const[k,v]of Object.entries({x,y,width:w,height:h}))el('p-grid-background').setAttribute(k,v);}}
const editor=isDrawing?new PreparationEditor(()=>{if(!loading&&current())drafts.set(current().id,editor.getGraph());}):null;
const layoutOptions={compactOxygenBonds:true,negativeChargeAbove:true,raisedNegativeCharges:true,chargePairClearance:17,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]};
// The product-display override is page-local; mechanisms keep the relevant lone pairs visible.
function display(g,mechanism=false,halides=false){const graph=mechanism?cp(g):A.chemical(g);if(mechanism){for(const a of graph.atoms)if(['donor','hydride','dh1','dh2','dh3'].includes(a.id)){a.x-=100;a.y-=40;}for(const a of graph.atoms)if(['solvent','proton','solventMe'].includes(a.id)){a.x+=65;a.y+=35;}}for(const a of [...graph.atoms]){if(a.element==='C'){a.skeletal=!a.lp&&graph.bonds.some(b=>b.a===a.id||b.b===a.id);if(a.lp)a.pairPadding=18;const bonds=graph.bonds.filter(b=>b.a===a.id||b.b===a.id);if(a.h===2&&bonds.length===1&&bonds[0].order===2&&graph.atoms.find(n=>n.id===(bonds[0].a===a.id?bonds[0].b:bonds[0].a))?.element==='O'){for(const [i,theta]of [Math.PI/6,5*Math.PI/6].entries()){const id=a.id+'-displayH'+i;graph.atoms.push({id,element:'H',label:'H',x:a.x+110*Math.cos(theta),y:a.y+110*Math.sin(theta),h:0,lp:0});graph.bonds.push({a:a.id,b:id,order:1});}a.h=0;}}if(!mechanism||['S','P'].includes(a.element)||['Cl','Br','I'].includes(a.element)&&(!halides||graph.bonds.some(b=>b.a===a.id||b.b===a.id))||['O','N'].includes(a.element)&&formal(graph,a)>0)a.hideLonePairs=true;}if(!mechanism)for(const a of graph.atoms.filter(a=>a.element==='O')){const ts=graph.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>graph.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a))).find(n=>n?.element==='R'&&n.label==='Ts');if(ts){a.condensedSuffix='Ts';a.h=0;ts.hidden=true;}}return layoutGraph(graph,7,layoutOptions);}
function stereoMarkup(l){const plain=additionMarkup({...l,bonds:l.bonds.filter(b=>!b.stereo)},{topic:'product'});return plain+l.bonds.filter(b=>b.stereo).map(b=>{const seg=bondSegments(b)[0],a=b.stereoFrom===b.b?seg.b:seg.a,z=b.stereoFrom===b.b?seg.a:seg.b,dx=z.x-a.x,dy=z.y-a.y,length=Math.hypot(dx,dy),ux=dx/length,uy=dy/length;if(b.stereo==='wedge')return `<path d="M${a.x} ${a.y}L${z.x-uy*8} ${z.y+ux*8}L${z.x+uy*8} ${z.y-ux*8}Z" fill="#172532"/>`;return '<g stroke="#172532" stroke-width="1.7">'+Array.from({length:8},(_,i)=>{const t=(i+1)/9,x=a.x+dx*t,y=a.y+dy*t,w=8*t;return `<path d="M${x-uy*w} ${y+ux*w}L${x+uy*w} ${y-ux*w}"/>`;}).join('')+'</g>';}).join('');}
function picture(group,label){const l=display(group.graph),b=l.bounds,w=b.w+48,h=b.h+48;return`<div class="prep-structure"><svg xmlns="http://www.w3.org/2000/svg" viewBox="${b.x-24} ${b.y-24} ${w} ${h}" width="${w*.65}" height="${h*.65}" style="--prep-width:${w*.65}px;width:var(--prep-width)" role="img" aria-label="${esc(label)}">${stereoMarkup(l)}</svg>${group.racemic?'<span class="prep-en" aria-label="and its enantiomer">+ en</span>':''}</div>`;}
function structures(groups,label){return'<div class="prep-structures">'+groups.map(g=>picture(g,label)).join('')+'</div>';}
function formula(s){return esc(s).replace(/[₀₁₂₃₄₅₆₇₈₉]+/g,t=>'<sub>'+[...t].map(c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('')+'</sub>').replace(/[⁺⁻]/g,t=>'<sup>'+(t==='⁺'?'+':'−')+'</sup>');}
function feedback(message,state=''){el('reverse-feedback').textContent=message;el('reverse-feedback').dataset.state=state;}
function state(){const q=current();if(!states.has(q.id))states.set(q.id,{step:0,arrows:q.steps.map(()=>[]),passed:new Set(),source:null,drag:null,history:[]});return states.get(q.id);}
function model(){const q=current(),s=state(),key=q.id+':'+s.step;if(models.has(key))return models.get(key);const step=q.steps[s.step],shown=cp(s.step===q.steps.length-1?(q.products.find(p=>p.graph.atoms.some(a=>a.id==='c'))?.graph||step.shownProduct):step.shownProduct),racemic=s.step===q.steps.length-1&&q.products.some(p=>p.racemic);if(racemic){const bond=shown.bonds.find(b=>keyBond(b.a,b.b)==='c~o');if(bond){bond.stereo='wedge';bond.stereoFrom='c';}}const l=display(step.start,true,family==='reactions'),result=display(shown,s.step!==q.steps.length-1),b=l.bounds,p=result.bounds;result.racemic=racemic;for(const a of l.atoms)l.sources.push({id:'origin:'+a.id,key:'origin:'+a.id,type:'atom',atom:a,x:a.x,y:a.y,angle:-Math.PI/2,label:'Start at '+(a.skeletal?'carbon':a.element)+' atom'});const m={step,l,result,routes:new Map(),planned:[],bounds:{x:b.x-110,y:b.y-110,w:b.w+220,h:b.h+220},productBounds:{x:p.x-35,y:p.y-35,w:p.w+70+(racemic?95:0),h:p.h+70}};m.prepare=()=>{if(m.prepared)return;m.prepared=true;const companions=[];const include=p=>{const r=Math.max(m.bounds.x+m.bounds.w,p.x+25),b=Math.max(m.bounds.y+m.bounds.h,p.y+25);m.bounds.x=Math.min(m.bounds.x,p.x-25);m.bounds.y=Math.min(m.bounds.y,p.y-25);m.bounds.w=r-m.bounds.x;m.bounds.h=b-m.bounds.y;};for(const move of [...step.moves].sort((a,b)=>(a.from.type==='lp')-(b.from.type==='lp'))){const samples=[];for(const source of l.sources.filter(a=>a.key===locKey(move.from)).sort((a,b)=>{const target=l.targets.find(t=>t.key===A.destination(step,move));return dist(a,target)-dist(b,target);}).slice(0,1)){const target=l.targets.find(t=>t.key===A.destination(step,move)),route=leavingRoute(l,source,target,{topic:'leaving'},companions);m.routes.set(source.id+'>'+target.key,route);m.planned.push({from:source.key,source,route});samples.push(...visibleArrowSamples(route,source));for(const p of [route.start,...route.points,route.e,...route.wings])include(p);}companions.push(...samples);}};models.set(key,m);return m;}
function getRoute(m,source,target){const key=source.id+'>'+target.key;if(!m.routes.has(key)){const companions=[];for(const plan of m.planned)if(plan.from!==source.key)companions.push(...visibleArrowSamples(plan.route,plan.source));for(const a of state().arrows[state().step]){const r=m.routes.get(a.source+'>'+a.to);if(r)companions.push(...visibleArrowSamples(r,m.l.sources.find(s=>s.id===a.source)));}m.routes.set(key,leavingRoute(m.l,source,target,{topic:'leaving'},companions));}return m.routes.get(key);}
function mechanismBody(m,s){let body=additionMarkup(m.l,{topic:'product'});for(const a of s.arrows[s.step]){const source=m.l.sources.find(t=>t.id===a.source),target=m.l.targets.find(t=>t.key===a.to);body+=`<g data-arrow-from="${esc(a.from)}" data-arrow-to="${esc(a.to)}">${additionArrow(getRoute(m,source,target),source)}</g>`;}
if(!s.passed.has(s.step)){if(s.source)body+=m.l.targets.map(t=>`<circle class="prep-hit" data-prep-destination="${esc(t.key)}" cx="${t.x}" cy="${t.y}" r="12" role="button" tabindex="0" aria-label="Destination: ${esc(t.label)}"/>`).join('');else body+=m.l.sources.map(t=>`<circle class="prep-hit" data-prep-source="${esc(t.id)}" cx="${t.x}" cy="${t.y}" r="10" role="button" tabindex="0" aria-label="Start: ${esc(t.label)}"/>`).join('');if(s.source){const a=m.l.sources.find(t=>t.id===s.source);body+=`<circle cx="${a.x}" cy="${a.y}" r="10" fill="none" stroke="#193f68" stroke-width="1.7"/>`;}}
return body;}
function source(id){const s=state();if(s.passed.has(s.step))return;s.source=id;feedback('Choose the destination for this electron pair.');drawMechanism();}
function destination(key){const s=state();if(!s.source||s.passed.has(s.step))return;const m=model(),from=m.l.sources.find(a=>a.id===s.source);s.arrows[s.step].push({source:from.id,from:from.key,to:key});s.history.push(s.step);s.source=null;s.drag=null;feedback(s.arrows[s.step].length+' arrows placed.');drawMechanism();}
function boardPoint(e){const matrix=e.currentTarget.getScreenCTM();return new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());}
function drawMechanism(){const q=current(),s=state(),active=s.step,pending=s.source,scale=.65,nodes=[];for(let i=0;i<q.steps.length;i++){s.step=i;s.source=i===active?pending:null;const m=model();m.prepare();const body=mechanismBody(m,s),b=m.l.bounds,bounds={x:b.x-55,y:b.y-55,w:b.w+110,h:b.h+110};for(const plan of m.planned){for(const p of [...visibleArrowSamples(plan.route,plan.source),...plan.route.wings]){const right=Math.max(bounds.x+bounds.w,p.x+25),bottom=Math.max(bounds.y+bounds.h,p.y+25);bounds.x=Math.min(bounds.x,p.x-25);bounds.y=Math.min(bounds.y,p.y-25);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;}}for(const arrow of s.arrows[i]){const source=m.l.sources.find(a=>a.id===arrow.source),target=m.l.targets.find(t=>t.key===arrow.to),route=getRoute(m,source,target);for(const p of [...visibleArrowSamples(route,source),...route.wings]){const right=Math.max(bounds.x+bounds.w,p.x+25),bottom=Math.max(bounds.y+bounds.h,p.y+25);bounds.x=Math.min(bounds.x,p.x-25);bounds.y=Math.min(bounds.y,p.y-25);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;}}nodes.push({layout:m.l,bounds,body,stage:i,title:m.step.title,correct:s.passed.has(i)});}const last=model(),r=last.result,centre=r.atoms.find(a=>a.id==='c');nodes.push({layout:r,bounds:{...last.productBounds},stage:q.steps.length,title:family==='reactions'?'Final organic product':'Final alcohol product',body:stereoMarkup(r)+(r.racemic?`<text x="${r.bounds.x+r.bounds.w+28}" y="${centre.y}" font-family="Arial,sans-serif" font-size="26" fill="#193f68">+ en</text>`:'')});s.step=active;s.source=pending;
for(const n of nodes){const a=n.layout.atoms.find(a=>a.id==='c');n.anchor=a;n.content={left:n.layout.bounds.x-a.x,right:n.layout.bounds.x+n.layout.bounds.w-a.x};n.left=a.x-n.bounds.x;n.right=n.bounds.x+n.bounds.w-a.x;n.up=a.y-n.bounds.y;n.down=n.bounds.y+n.bounds.h-a.y;const graph=n.stage<q.steps.length?q.steps[n.stage].start:q.steps.at(-1).shownProduct,component=ProductChem.components(graph).find(g=>g.atoms.some(a=>a.id==='c')),ids=new Set(component.atoms.map(a=>a.id)),as=n.layout.atoms.filter(a=>ids.has(a.id));n.org={left:Math.min(...as.map(a=>a.x-a.left))-a.x-25,right:Math.max(...as.map(a=>a.x+a.right))-a.x+25,top:Math.min(...as.map(a=>a.y-a.halfH))-a.y-35,bottom:Math.max(...as.map(a=>a.y+a.halfH))-a.y+35};}
const available=el('prep-mechanism').clientWidth||1100,gap=110;let columns=Math.min(3,nodes.length);const place=()=>{for(let i=0;i<nodes.length;i++){const n=nodes[i];n.row=Math.floor(i/columns);n.col=n.row%2?columns-1-i%columns:i%columns;}const extents=Array.from({length:columns},(_,col)=>({left:Math.max(...nodes.filter(n=>n.col===col).map(n=>n.left)),right:Math.max(...nodes.filter(n=>n.col===col).map(n=>n.right))}));const xs=[extents[0].left+25];for(let col=1;col<columns;col++)xs.push(xs[col-1]+extents[col-1].right+gap+extents[col].left);return{extents,xs,w:xs.at(-1)+extents.at(-1).right+25};};let layout=place();while(layout.w*scale>available&&columns>(available>=600?2:1)){columns--;layout=place();}const rows=Math.max(...nodes.map(n=>n.row))+1,ys=[];for(let row=0;row<rows;row++){const up=Math.max(...nodes.filter(n=>n.row===row).map(n=>n.up));ys[row]=row===0?up+25:ys[row-1]+Math.max(...nodes.filter(n=>n.row===row-1).map(n=>n.down))+up+65;}const h=ys.at(-1)+Math.max(...nodes.filter(n=>n.row===rows-1).map(n=>n.down))+25;let markup='';for(const n of nodes){n.cx=layout.xs[n.col];n.cy=ys[n.row];markup+=`<svg ${n.stage<q.steps.length?`id="prep-arrow-board-${n.stage}" data-prep-board="${n.stage}"`:'data-final-product="true"'} data-mechanism-node="${n.stage}" x="${n.cx-n.left}" y="${n.cy-n.up}" width="${n.bounds.w}" height="${n.bounds.h}" viewBox="${n.bounds.x} ${n.bounds.y} ${n.bounds.w} ${n.bounds.h}" overflow="visible" role="group" aria-label="${esc(n.title)}">${n.body}</svg>`;}
for(let i=0;i<nodes.length-1;i++){const a=nodes[i],b=nodes[i+1];let from,to;if(a.row===b.row){const right=b.cx>a.cx;from={x:a.cx+(right?Math.max(a.org.right,a.content.right)+25:Math.min(a.org.left,a.content.left)-25),y:a.cy};to={x:b.cx+(right?Math.min(b.org.left,b.content.left)-25:Math.max(b.org.right,b.content.right)+25),y:b.cy};}else{const x=(a.cx+b.cx)/2;from={x,y:a.cy+a.org.bottom+25};to={x,y:b.cy+b.org.top-25};}const length=Math.hypot(to.x-from.x,to.y-from.y),trim=Math.max(0,(length-170)/2),ux=(to.x-from.x)/(length||1),uy=(to.y-from.y)/(length||1);from={x:from.x+ux*trim,y:from.y+uy*trim};to={x:to.x-ux*trim,y:to.y-uy*trim};const bx=to.x-ux*18,by=to.y-uy*18;markup+=`<g class="prep-flow-connector" aria-hidden="true"><path d="M${from.x} ${from.y}L${to.x} ${to.y}M${bx-uy*8} ${by+ux*8}L${to.x} ${to.y}L${bx+uy*8} ${by-ux*8}" stroke="#172532" stroke-width="2.2" fill="none"/></g>`;}
el('prep-mechanism').innerHTML=`<svg class="prep-mechanism-svg prep-continuous-mechanism" width="${layout.w*scale}" height="${h*scale}" viewBox="0 0 ${layout.w} ${h}" role="group" aria-label="Complete ${family==='reactions'?'alcohol substitution':task==='grignard'?'Grignard':'alcohol reduction'} mechanism">${markup}</svg>`;
const activate=i=>{if(s.step!==i){s.source=null;s.drag=null;}s.step=i;};for(const board of el('prep-mechanism').querySelectorAll('[data-prep-board]')){const i=+board.dataset.prepBoard;board.addEventListener('click',e=>{if(s.suppressClick){s.suppressClick=false;return;}activate(i);if(e.target.dataset.prepSource)source(e.target.dataset.prepSource);else if(e.target.dataset.prepDestination)destination(e.target.dataset.prepDestination);});board.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();activate(i);if(e.target.dataset.prepSource)source(e.target.dataset.prepSource);else if(e.target.dataset.prepDestination)destination(e.target.dataset.prepDestination);});board.addEventListener('pointerdown',e=>{activate(i);if(e.target.dataset.prepSource)s.drag={id:e.target.dataset.prepSource,x:e.clientX,y:e.clientY};});board.addEventListener('pointerup',e=>{if(!s.drag)return;const drag=s.drag;s.drag=null;if(Math.hypot(drag.x-e.clientX,drag.y-e.clientY)<8)return;const p=boardPoint(e),m=model(),target=m.l.targets.map(t=>({t,d:dist(t,p)})).sort((a,b)=>a.d-b.d)[0];if(target&&target.d<30){s.source=drag.id;destination(target.t.key);s.suppressClick=true;}});}
const locked=completed.has(q.id);el('mechanism-undo').disabled=locked||!s.arrows.some(a=>a.length);el('mechanism-clear').disabled=locked||!s.arrows.some(a=>a.length)&&!s.source;el('reverse-check').disabled=locked;el('reverse-check').textContent='Check Arrows';}
function balanceReactionRow(){if(isMechanism)return;requestAnimationFrame(()=>{const height=Math.ceil(Math.max(24,el('reverse-reagent').getBoundingClientRect().height,el('reverse-condition').getBoundingClientRect().height));document.querySelector('.reverse-arrow').style.setProperty('--prep-label-height',height+'px');});}
function show(n=0){if(n<0||n>=questions().length)return;index=n;positions.set(level,n);selected=selections.get(current().id)??null;const q=current(),qs=questions(),count=qs.filter(q=>completed.has(q.id)).length;document.body.classList.toggle('sequence-question',!!q.carbonyl);el('reverse-question').innerHTML=qs.map((q,i)=>`<option value="${i}">Question ${i+1}</option>`).join('');el('reverse-question').value=index;el('reverse-count').textContent=`Question ${index+1} of ${qs.length}`;el('reverse-score').textContent=`Completed: ${count} / ${qs.length}`;el('reverse-progress').style.width=count/qs.length*100+'%';el('reverse-prev').disabled=index===0;el('reverse-next').disabled=index===qs.length-1;document.querySelectorAll('[data-reverse-level]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.reverseLevel===level)));feedback(completed.has(q.id)?'Correct. '+q.explanation:'',completed.has(q.id)?'correct':'');el('reverse-prompt').textContent=isDrawing?(isStart?'Draw the Starting Material':'Draw the Product'):isMechanism?(task==='socl2'?'SOCl₂ Mechanism':task==='pbr3'?'PBr₃ Mechanism':task==='grignard'?'Grignard Mechanism':task==='lah'?'LiAlH₄ Reduction Mechanism':'NaBH₄ Reduction Mechanism'):task==='reagents'?'Predict the Reagents':isStart?'Predict the Starting Material':'Predict the Product';el('reverse-help').textContent=isDrawing?(isStart?(family==='synthesis'?'Draw a carbonyl starting material that gives the shown product(s).':'Draw the starting material for the shown transformation.'):'Draw all organic products after work-up. Include stereochemistry.'):family==='reactions'&&!isMechanism?(isDrawing?(isStart?'Draw an alcohol starting material for the shown transformation.':'Draw the major organic product. Include the required stereochemistry.'):task==='reagents'?'Select a suitable reagent sequence.':isStart?'Select the alcohol starting material.':'Select the major organic product. Include the required stereochemistry.'):isMechanism?'Follow the mechanism across, then down. Add every curly arrow, then check the complete mechanism.':task==='reagents'?'Select one suitable reagent sequence. Any chemically valid option is accepted.':isStart?'Select a starting material that gives the shown product(s) with these reagents.':'Select the option showing all organic products after work-up, including stereochemistry.';
el('reverse-stereo-note').textContent=family==='oxidation'?(isStart?'Draw a suitable alcohol precursor. Either configuration at a carbon that becomes C=O is accepted.':'PCC = pyridinium chlorochromate; DMP = Dess–Martin periodinane. Use the solvent and conditions shown; omit inorganic species and reagent-derived by-products.'):family==='reactions'?(isMechanism?'Follow activation and backside substitution. Include every electron-pair arrow. Spectator salts are omitted.':'Draw the major organic structure only. Retain configuration for tosylation; invert at carbon for SN2 halide substitution. Ts = SO₂–p-tolyl.'):family==='protection'?'TMS = SiMe₃. Use the TMS atom tool to draw O–TMS. Omit salts and small by-products; show a racemic pair where a new stereocentre forms.':isMechanism?(task==='grignard'?'The carbon-anion representation shows the nucleophilic end of RMgBr. Start from its lone pair. Metal counterions are omitted.':'Hydride transfer starts at B–H or Al–H. Metal counterions and reagent residues are omitted from organic intermediates.'):task==='reagents'?'Where more than one route gives the same products, either is accepted.':'Show both enantiomers, or one wedge/dash structure with + en, when the product is racemic. Include the second organic alcohol when an ester is cleaved.';
if(isMechanism){el('prep-mechanism').hidden=false;document.querySelector('.reverse-scheme').hidden=true;el('reverse-options').hidden=true;el('mechanism-undo').hidden=false;el('mechanism-clear').hidden=false;drawMechanism();return;}
if(family==='oxidation'){el('reverse-help').textContent=isDrawing?(isStart?'Draw an alcohol that gives the shown product under these conditions.':'Draw the organic product, or choose No Reaction if oxidation does not occur.'):task==='reagents'?'Select a suitable set of reagents and conditions. Every valid option is accepted.':isStart?'Select an alcohol starting material that gives the shown product.':'Select the organic product or No Reaction. Reagent-derived by-products are omitted.';if(el('oxidation-no-reaction'))el('oxidation-no-reaction').disabled=completed.has(q.id);}
el('reverse-reagent').innerHTML=formula(task==='reagents'?'?':q.reagent[0]);el('reverse-condition').innerHTML=formula(task==='reagents'?'':q.reagent[1]);if(q.carbonyl)el('reverse-condition').innerHTML+='<div class="carbonyl-partner" role="group" aria-label="Carbonyl A">'+structures([{graph:q.carbonyl}],'Carbonyl A')+'<span class="carbonyl-partner-label">Carbonyl A</span></div>';el('reverse-products').innerHTML=structures(isStart?q.products:[{graph:q.start}],isStart?'Given organic product':'Given starting material');balanceReactionRow();el('reverse-hidden-start').textContent=isStart?'Starting material?':'Product(s)?';el('reverse-hidden-start').hidden=task==='reagents';if(task==='reagents')el('prep-target').innerHTML=structures(q.products,'Given organic product');if(isDrawing){el('reverse-hidden-start').hidden=true;el('reverse-options').hidden=true;loading=true;editor.setLocked(false);editor.setGraph(drafts.get(q.id)||{atoms:[],bonds:[]},false);editor.setTool('bond1');editor.setLocked(completed.has(q.id));loading=false;el('reverse-check').disabled=completed.has(q.id);editor.fit();return;}const choices=A.options(q,task);el('reverse-options').innerHTML=choices.map((o,i)=>`<button class="reverse-option" data-prep-option="${i}" aria-pressed="${selected===i}" aria-label="Option ${String.fromCharCode(65+i)}"><span>${String.fromCharCode(65+i)}</span><div class="oxidation-option-molecules">${o.reagent?'<div class="reagent-formula">'+o.reagent.map(formula).join('<br>')+'</div>':(o.note?'<strong class="oxidation-choice-note">'+esc(o.note)+'</strong>':structures(o.groups,'Answer option '+String.fromCharCode(65+i)))}</div></button>`).join('');el('reverse-options').querySelectorAll('[data-prep-option]').forEach(b=>{b.disabled=completed.has(q.id);b.onclick=()=>{selected=+b.dataset.prepOption;selections.set(q.id,selected);el('reverse-options').querySelectorAll('[data-prep-option]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));el('reverse-check').disabled=false;feedback('Option '+String.fromCharCode(65+selected)+' selected.');};});el('reverse-check').disabled=completed.has(q.id)||selected===null;}
function checkAnswer(){const q=current();if(isDrawing){const r=A.checkDrawing(q,editor.getGraph(),isStart);if(r.correct){completed.add(q.id);show(index);}else feedback(r.message,'incorrect');return r;}if(isMechanism){const s=state();s.source=null;for(let i=0;i<q.steps.length;i++){if(A.grade(q.steps[i],s.arrows[i]))s.passed.add(i);else s.passed.delete(i);}const correct=s.passed.size===q.steps.length;if(correct){completed.add(q.id);const count=questions().filter(q=>completed.has(q.id)).length;el('reverse-score').textContent=`Completed: ${count} / ${questions().length}`;el('reverse-progress').style.width=count/questions().length*100+'%';feedback('Correct. Complete mechanism finished. '+q.explanation,'correct');}else{const missing=q.steps.findIndex((_,i)=>!s.passed.has(i));s.step=missing;feedback(`Step ${missing+1}: ${q.steps[missing].hint} ${s.passed.size} of ${q.steps.length} steps correct.`,'incorrect');}drawMechanism();return{correct};}if(selected===null)return{correct:false};const o=A.options(q,task)[selected];if(o.correct){completed.add(q.id);show(index);return{correct:true};}feedback(family==='oxidation'?'Check the alcohol class and conditions: mild oxidants stop primary alcohols at aldehydes; aqueous Cr(VI) gives acids. Secondary alcohols form ketones. Tertiary alcohols lack the hydrogen on the OH-bearing carbon needed for oxidation.':family==='reactions'?'Check the reagent conditions, leaving group, carbon skeleton, alkene position and stereochemical inversion or retention.':task==='reagents'?(family==='synthesis'?'These conditions do not give all the shown products. Check reducing-agent selectivity, solvent and work-up order.':'Check the carbon group added, O–H compatibility, protecting group and the order of reagents/work-up.'):isStart?(family==='synthesis'?'Check the carbon skeleton and which functional groups these reagents reduce.':'Check the carbon skeleton, carbonyl partner and protecting-group/halogen positions.'):(family==='protection'?'Check O–H versus O–TMS, the new C–C bond and whether the final step removes the protecting group.':family==='grignard'?'Check the carbon group added, the carbonyl carbon, O–H quenching and any racemic pair or ester-derived alcohol.':'Check the C=O group, isolated C=C bonds, charge after work-up and any racemic pair or second ester-derived alcohol.'),'incorrect');return{correct:false};}
document.querySelectorAll('[data-alcohol-family]').forEach(a=>{a.removeAttribute('aria-current');if(a.dataset.alcoholFamily===family)a.setAttribute('aria-current','page');});
if(family!=='synthesis'){const nav=document.querySelector('.alcohol-question-sets');nav.setAttribute('aria-label',(family==='oxidation'?'Alcohol oxidation':family==='reactions'?'Alcohol reactions':family==='grignard'?'Grignard':'Alcohol protection')+' question sets');nav.querySelectorAll('[data-prep-task]').forEach(a=>{if(['borohydride','lah'].includes(a.dataset.prepTask)){a.remove();return;}const u=new URL(a.href);u.searchParams.set('family',family);a.href=u.pathname+u.search;});if(family==='reactions'){for(const [t,label]of [['socl2','SOCl₂ Mechanism'],['pbr3','PBr₃ Mechanism']]){const a=document.createElement('a');a.href='alcohol-preparation.html?family=reactions&task='+t;a.dataset.prepTask=t;a.textContent=label;nav.appendChild(a);}}if(family==='grignard'){const a=document.createElement('a');a.href='alcohol-preparation.html?family=grignard&task=grignard';a.dataset.prepTask='grignard';a.textContent='Mechanism';nav.appendChild(a);}}
if(family==='reactions'){document.querySelector('[data-tool="Ts"]').hidden=false;document.querySelector('[data-tool="en"]')?.setAttribute('hidden','');}
if(family==='protection')document.querySelector('[data-tool="TMS"]').hidden=false;
document.querySelectorAll('[data-prep-task]').forEach(a=>{if(a.dataset.prepTask===task)a.setAttribute('aria-current','page');});el('reverse-family').textContent='Alcohols';document.title=(family==='oxidation'?'Oxidation of Alcohols':family==='reactions'?'Reactions of Alcohols':family==='grignard'?'Grignard Reagents':family==='protection'?'Protection of Alcohols':'Preparation of Alcohols')+' · Orgo 101';document.body.classList.toggle('start-question',isStart);el('reverse-toolbar').hidden=!isDrawing;el('reverse-editor-status').hidden=!isDrawing;el('reverse-editor').hidden=!isDrawing;document.body.classList.toggle('preparation-drawing',isDrawing);el('alkyne-mechanism').hidden=true;el('reverse-options').setAttribute('aria-label','Answer choices');if(task==='reagents'){const t=document.createElement('div');t.id='prep-target';document.querySelector('.reverse-start').appendChild(t);}el('reverse-question').onchange=e=>show(+e.target.value);el('reverse-prev').onclick=()=>show(index-1);el('reverse-next').onclick=()=>show(index+1);el('reverse-hint').onclick=()=>feedback('Hint: '+(isMechanism?model().step.hint:task==='reagents'&&family==='synthesis'?'NaBH₄ reduces aldehydes/ketones. LiAlH₄ also reduces esters/acids and requires a later aqueous work-up. Forcing H₂/Pt also reduces isolated C=C.':current().explanation),'hint');el('reverse-check').onclick=checkAnswer;el('mechanism-undo').onclick=()=>{const s=state();let i=s.history.pop();while(i!==undefined&&!s.arrows[i].length)i=s.history.pop();if(i===undefined)i=s.arrows.findLastIndex(a=>a.length);if(i>=0){s.step=i;s.arrows[i].pop();s.passed.delete(i);}s.source=null;feedback('Last arrow removed.');drawMechanism();};el('mechanism-clear').onclick=()=>{const s=state();s.arrows=current().steps.map(()=>[]);s.history=[];s.passed.clear();s.source=null;feedback('All arrows cleared.');drawMechanism();};document.querySelectorAll('[data-reverse-level]').forEach(b=>b.onclick=()=>{level=b.dataset.reverseLevel;show(positions.get(level)||0);});if(family==='oxidation'){document.body.classList.add('alcohol-oxidation');document.querySelector('[data-tool="en"]')?.setAttribute('hidden','');if(isDrawing&&!isStart){const no=document.createElement('button');no.id='oxidation-no-reaction';no.textContent='No Reaction';no.className='secondary';el('reverse-check').before(no);no.onclick=()=>{if(current().noReaction){completed.add(current().id);show(index);}else feedback('Oxidation does occur. Draw the product formed under the shown conditions.','incorrect');};}}show();let resizeFrame;window.addEventListener('resize',()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{if(isMechanism)drawMechanism();else{balanceReactionRow();if(editor)editor.fit();}});});if(globalThis.__PREPARATION_TEST__)globalThis.preparationApi={show,checkAnswer,current,source,destination,model,state,choose:l=>{level=l;show();},picture,structures};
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


}
if(location.pathname.endsWith("/proton.html")){
;
/* addition-bank.js */
/* One elementary nucleophilic addition step. Products are derived from electron-pair moves. */
const clone=x=>JSON.parse(JSON.stringify(x)),keyBond=(a,b)=>[a,b].sort().join('~');
const LP=id=>({type:'lp',id}),BD=(a,b)=>({type:'bond',a,b}),move=(from,to)=>({from,to});
function formal(g,a){if(a.element==='R')return 0;return {H:1,C:4,N:5,O:6,Cl:7,Br:7,I:7}[a.element]-2*a.lp-a.h-g.bonds.filter(b=>b.a===a.id||b.b===a.id).reduce((s,b)=>s+b.order,0);}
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
if(typeof module!=='undefined')module.exports={ADDITION_BANK,formal,apply,keyBond};

;
/* geometry.js */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pretty=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]).replace(/\+/g,'⁺');
const chemistryTopic=q=>q.chemistryTopic||q.topic;
const locKey=l=>l.type==='lp'?'lp:'+l.id:'bond:'+keyBond(l.a,l.b);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function labelWidth(text){return [...text].reduce((n,c)=>n+(/\d/.test(c)?9:/[()]/.test(c)?8:c===c.toLowerCase()?12:17),0)}
function chemicalText(text){return esc(text).replace(/(\d+)/g,'<tspan baseline-shift="sub" font-size="17">$1</tspan>')}
function orientedGroupLabel(label,neighborX,groupX){
 if(neighborX<=groupX)return label;
 return ({CH3:'H3C',CH2CH3:'CH3CH2',CH2CH2CH3:'CH3CH2CH2','CH(CH3)2':'(CH3)2HC'}[label]||label);
}
function rectRadius(a,dx,dy,pad=0){const len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;return Math.min(Math.abs(ux)>1e-6?((ux<0?a.left:a.right)+pad)/Math.abs(ux):Infinity,Math.abs(uy)>1e-6?(a.halfH+pad)/Math.abs(uy):Infinity)}
function bondLabelRadius(a,dx,dy){if(a.compactOxygenBond)return 1/Math.sqrt((dx/10.5)**2+(dy/12)**2)+3;return rectRadius(a,dx,dy,5);}
function bondSegments(b){if(b.ringCenter&&b.order===2){const mid={x:(b.start.x+b.end.x)/2,y:(b.start.y+b.end.y)/2},sign=((b.ringCenter.x-mid.x)*(-b.uy)+(b.ringCenter.y-mid.y)*b.ux)>0?1:-1,ox=-b.uy*7*sign,oy=b.ux*7*sign;const ta=b.start.skeletal?0:bondLabelRadius(b.start,b.ux,b.uy),tb=b.end.skeletal?0:bondLabelRadius(b.end,-b.ux,-b.uy);return [{a:{x:b.start.x+b.ux*ta,y:b.start.y+b.uy*ta},b:{x:b.end.x-b.ux*tb,y:b.end.y-b.uy*tb},off:0},{a:{x:b.start.x+b.ux*Math.max(12,ta+8)+ox,y:b.start.y+b.uy*Math.max(12,ta+8)+oy},b:{x:b.end.x-b.ux*Math.max(12,tb+8)+ox,y:b.end.y-b.uy*Math.max(12,tb+8)+oy},off:7*sign}];}const ta=b.start.skeletal?0:bondLabelRadius(b.start,b.ux,b.uy),tb=b.end.skeletal?0:bondLabelRadius(b.end,-b.ux,-b.uy);return(b.order===1?[0]:b.order===2?[-5,5]:[-7,0,7]).map(off=>({a:{x:b.start.x+b.ux*ta-b.uy*off,y:b.start.y+b.uy*ta+b.ux*off},b:{x:b.end.x-b.ux*tb-b.uy*off,y:b.end.y-b.uy*tb+b.ux*off},off}))}
function coreRadius(a,angle){if(a.skeletal)return a.arrowGap??6;const halfW=a.element.length===2?16:10,halfH=13,gap=a.arrowGap??3,dx=Math.cos(angle),dy=Math.sin(angle);return Math.min(Math.abs(dx)>1e-7?(halfW+gap)/Math.abs(dx):Infinity,Math.abs(dy)>1e-7?(halfH+gap)/Math.abs(dy):Infinity)}
function LPsvg(s){const dx=(s.orthogonal?-Math.round(Math.sin(s.angle)):-Math.sin(s.angle))*3.6,dy=(s.orthogonal?Math.round(Math.cos(s.angle)):Math.cos(s.angle))*3.6;return `<g class="lone-pair"><circle cx="${s.x-dx}" cy="${s.y-dy}" r="2.25"/><circle cx="${s.x+dx}" cy="${s.y+dy}" r="2.25"/></g>`}
function markRingBonds(g){for(const bond of g.bonds){const queue=[[bond.a]],seen=new Set([bond.a]);let path;while(queue.length&&!path){const p=queue.shift(),id=p.at(-1);for(const b of g.bonds){if(b===bond||b.a!==id&&b.b!==id)continue;const next=b.a===id?b.b:b.a;if(next===bond.b){path=[...p,next];break;}if(!seen.has(next)){seen.add(next);queue.push([...p,next]);}}}if(path){const atoms=path.map(id=>g.atoms.find(a=>a.id===id));bond.ringCenter={x:atoms.reduce((n,a)=>n+a.x,0)/atoms.length,y:atoms.reduce((n,a)=>n+a.y,0)/atoms.length};}}}
function layoutGraph(g,pairPadding=8.5,options={}){
g={...g,bonds:g.bonds.map(b=>({...b}))};markRingBonds(g);
const atoms=g.atoms.map(n=>{const a={...n};const neighbors=g.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>g.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a)));a.hSide=neighbors.reduce((s,n)=>s+n.x-a.x,0)>=0?-1:1;a.halfH=15;if(a.element==='R'){a.displayLabel=orientedGroupLabel(a.label,neighbors[0]?.x??a.x,a.x);a.left=a.right=labelWidth(a.displayLabel)/2}else{a.left=a.right=a.element.length===2?16:11;if(a.h){if(a.hSide<0)a.left+=a.h>1?29:20;else a.right+=a.h>1?29:20}}if(a.skeletal){a.left=a.right=a.halfH=0;}else if(a.displayCarbon){a.left=a.right=labelWidth(a.displayCarbon)/2;}if(a.condensedMe){a.condensedMeSide=neighbors.filter(n=>!n.hidden).some(n=>n.x>a.x+1)?-1:1;if(a.h&&!a.hAbove){a.hSide=-a.condensedMeSide;a.left=a.right=a.element.length===2?16:11;if(a.hSide<0)a.left+=a.h>1?29:20;else a.right+=a.h>1?29:20;}if(a.condensedMeSide<0)a.left=50;else a.right=50;}if(a.condensedSuffix){a.hSide=1;a.left=11;a.right=13+labelWidth(a.condensedSuffix);}if(a.condensedPrefix){a.hSide=-1;a.left=13+labelWidth(a.condensedPrefix);a.right=11;}if(a.hAbove){a.left=a.right=a.element.length===2?16:11;a.halfH=15;}if(a.condensedAlcohol){a.condensedMeSide=-1;a.left=50;a.right=33;}a.compactOxygenBond=options.compactOxygenBonds&&a.element==='O'&&!a.h&&!a.condensedMe&&!a.condensedAlcohol;a.charge=formal(g,n);a.directions=neighbors.map(n=>a.condensedAlcohol&&n.element==='H'?0:(a.condensedMe||a.condensedSuffix||a.condensedPrefix)&&n.hidden?(a.condensedMeSide<0||a.condensedPrefix?Math.PI:0):Math.atan2(n.y-a.y,n.x-a.x));if(a.h&&!a.skeletal&&!a.displayCarbon)a.directions.push(a.hAbove?(a.hLabelDy>0?Math.PI/2:-Math.PI/2):a.hSide<0?Math.PI:0);return a}).filter(a=>!a.hidden);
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
const ARROW_HEAD_LENGTH=20,ARROW_HEAD_HALF_WIDTH=8;
function routeArrow(l,s,target,q){
 // Reuse obstacle geometry for every candidate curve; none changes during routing.
 const pairs=l.sources.filter(a=>a.type==='lp'),otherPairs=pairs.filter(a=>a.id!==s.id),obstacles=l.bonds.map(b=>({key:b.key,segments:bondSegments(b)})),sourceSegments=s.bond?bondSegments(s.bond):[],condensedOwners=new Set(l.atoms.filter(a=>a.condensedMe).map(a=>a.id));
 const source=s,resonance=chemistryTopic(q)==='resonance';let best;const direct=Math.atan2(s.y-target.y,s.x-target.x);
 const hardResonance=chemistryTopic(q)==='resonance'&&q.level==='hard';
 const angles=target.approachAngles|| (target.atom?[direct,direct-.7,direct+.7,direct-1.2,direct+1.2,-Math.PI/2,Math.PI/2,0,Math.PI]:[Math.atan2(target.bond.ux,-target.bond.uy),Math.atan2(-target.bond.ux,target.bond.uy)]);
 const startDirections=s.type==='lp'?(target.startAngles||[s.angle,s.angle-.75,s.angle+.75]).map(a=>({x:Math.cos(a),y:Math.sin(a)})):[{x:s.bond.uy,y:-s.bond.ux},{x:-s.bond.uy,y:s.bond.ux}];
 for(const angle of angles){const out={x:Math.cos(angle),y:Math.sin(angle)},radius=target.atom?coreRadius(target.atom,angle):(target.arrowGap??(resonance?(target.bond.order===1?5:target.bond.order===2?10:12):2.5)),e={x:target.x+out.x*radius,y:target.y+out.y*radius};
 const leadChoices=target.leadChoices||(target.approachAngles?[50,92,160,240,320]:hardResonance?[38,58,82,108,135]:[32,50,70,92]),endChoices=target.endChoices||(target.approachAngles?[70,115,160,220,280]:hardResonance?[58,82,108,135]:[50,70,92,115]);
 for(const startDirection of startDirections)for(const lead of leadChoices)for(const endLead of endChoices){
 let startGap=resonance?(source.type==='lp'?7:5):0;if(resonance&&source.type==='bond')while(startGap<25&&sourceSegments.some(seg=>segmentDistance({x:source.x+startDirection.x*startGap,y:source.y+startDirection.y*startGap},seg.a,seg.b)<5-1e-8))startGap+=4;const s={...source,x:source.x+startDirection.x*startGap,y:source.y+startDirection.y*startGap};
 const c1={x:s.x+startDirection.x*lead,y:s.y+startDirection.y*lead},c2={x:e.x+out.x*endLead,y:e.y+out.y*endLead};let score=(lead+endLead)*.012;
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
 const tx=(e.x-c2.x)/endLead,ty=(e.y-c2.y)/endLead;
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
   const h=hydrogens[0],angle=Math.atan2(heavy[0].y-a.y,heavy[0].x-a.x),choices=[angle+2*Math.PI/3,angle-2*Math.PI/3],direction=choices.sort((x,y)=>Math.sin(y)-Math.sin(x))[0],length=dist(a,h);h.x=a.x+Math.cos(direction)*length;h.y=a.y+Math.sin(direction)*length;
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
 const display=acidDisplayGraph(g,false,true);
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
function acidSeparators(layout,graph){
 const ranges=['base','acid'].map(root=>{const ids=new Set(),queue=[root];while(queue.length){const id=queue.shift();if(ids.has(id))continue;ids.add(id);for(const b of graph.bonds)if(b.a===id||b.b===id)queue.push(b.a===id?b.b:b.a);}
 const atoms=layout.atoms.filter(a=>ids.has(a.id)),pairs=layout.sources.filter(s=>s.type==='lp'&&ids.has(s.owner)),charges=layout.charges.filter(c=>ids.has(c.owner));
 return {left:Math.min(...atoms.map(a=>a.x-a.left),...pairs.map(s=>s.x-6),...charges.map(c=>c.x-9)),right:Math.max(...atoms.map(a=>a.x+a.right),...pairs.map(s=>s.x+6),...charges.map(c=>c.x+9))};}).sort((a,b)=>a.left-b.left);
 layout.compounds=ranges;layout.plus={x:(ranges[0].right+ranges[1].left)/2,y:180};
}
function layouts(q){if(layoutCache.has(q.id))return layoutCache.get(q.id);const acid=chemistryTopic(q)==='acid',resonance=chemistryTopic(q)==='resonance',styled=acid||resonance,startGraph=acid?spaceAcidCompounds(acidDisplayGraph(q.start)):resonance?resonanceDisplayGraph(q.start):q.start,productGraph=acid?spaceAcidCompounds(acidDisplayGraph(q.product,true)):resonance?resonanceDisplayGraph(q.product,startGraph):q.product,options=styled?{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,cardinalPairs:true}:{},start=layoutGraph(startGraph,styled?7:8.5,options),product=layoutGraph(productGraph,styled?7:8.5,options),routes=new Map();if(chemistryTopic(q)==='acid'){acidSeparators(start,startGraph);acidSeparators(product,productGraph);}const all=[start.bounds,product.bounds];for(const s of start.sources){const m=sourceMoves(q,s)[0];if(!m)continue;const t=start.targets.find(t=>t.key===targetForMove(q,m));if(!t)throw Error('No target '+q.id);const r=routeArrow(start,s,t,q);routes.set(s.id+'>'+t.key,r);const pts=[s,...r.points,r.e];all.push({x:Math.min(...pts.map(p=>p.x))-15,y:Math.min(...pts.map(p=>p.y))-15,w:Math.max(...pts.map(p=>p.x))-Math.min(...pts.map(p=>p.x))+30,h:Math.max(...pts.map(p=>p.y))-Math.min(...pts.map(p=>p.y))+30})}let x=Math.min(...all.map(b=>b.x)),y=Math.min(...all.map(b=>b.y)),right=Math.max(...all.map(b=>b.x+b.w)),bottom=Math.max(...all.map(b=>b.y+b.h));if(acid){x=Math.min(0,x);right=Math.max(700,right);}const view={x,y,w:right-x,h:bottom-y};const result={start,product,routes,view};layoutCache.set(q.id,result);return result}
function molecule(l,q){let html='';for(const b of l.bonds)for(const segment of bondSegments(b))html+=`<line class="bond" x1="${segment.a.x}" y1="${segment.a.y}" x2="${segment.b.x}" y2="${segment.b.y}"/>`;

for(const a of l.atoms){if(a.skeletal)continue;if(a.displayCarbon){html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${esc(a.displayCarbon)}</text>`;continue;}if(a.element==='R'){html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${chemicalText(a.displayLabel||a.label)}</text>`}else{html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${a.element}</text>`;if(a.condensedMe)html+=`<text class="atom-label" style="text-anchor:${a.condensedMeSide<0?'end':'start'}" x="${a.x+a.condensedMeSide*13}" y="${a.y}">Me</text>`;if(a.condensedAlcohol)html+=`<text class="atom-label" style="text-anchor:start" x="${a.x+13}" y="${a.y}">H</text>`;if(a.condensedPrefix)html+=`<text class="atom-label" style="text-anchor:end" x="${a.x-13}" y="${a.y}">${chemicalText(a.condensedPrefix)}</text>`;if(a.condensedSuffix)html+=`<text class="atom-label" style="text-anchor:start" x="${a.x+13}" y="${a.y}">${chemicalText(a.condensedSuffix)}</text>`;else if(!a.condensedPrefix&&a.hAbove)html+=`<text class="atom-label" x="${a.x}" y="${a.y+(a.hLabelDy??-29)}">H${a.h>1?`<tspan baseline-shift="sub" font-size="17">${a.h}</tspan>`:''}</text>`;else if(!a.condensedPrefix&&a.h)html+=`<text class="atom-label" style="text-anchor:${a.hSide<0?'end':'start'}" x="${a.x+a.hSide*13}" y="${a.y}">H${a.h>1?`<tspan baseline-shift="sub" font-size="17">${a.h}</tspan>`:''}</text>`}}
html+=l.sources.filter(s=>s.type==='lp').map(LPsvg).join('');html+=l.charges.map(c=>`<g class="charge-symbol" data-charge-owner="${esc(c.owner)}" role="img" aria-label="${c.value>0?'Positive':'Negative'} formal charge on ${esc(l.atoms.find(a=>a.id===c.owner).element)}"><circle cx="${c.x}" cy="${c.y}" r="8.5"/><path d="M${c.x-3.8} ${c.y} H${c.x+3.8}${c.value>0?` M${c.x} ${c.y-3.8} V${c.y+3.8}`:''}"/></g>`).join('');if(chemistryTopic(q)==='acid')html+=`<text class="reaction-plus" x="${l.plus?.x??295}" y="${l.plus?.y??180}">+</text>`;return html}
function relationArrow(acid){return `<svg viewBox="0 0 48 30" aria-hidden="true">${acid?'<path d="M4 10 H44 L36 4 M44 20 H4 L12 26" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="butt" stroke-linejoin="miter"/>':'<path d="M10 15 H38" fill="none" stroke="#111" stroke-width="1.8"/><path d="M3 15 L13 11 L11 15 L13 19 Z M45 15 L35 11 L37 15 L35 19 Z" fill="#111"/>'}</svg>`}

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
 const v=ls.view,acid=chemistryTopic(q)==='acid',gap=acid?0:130,total=2*v.w+gap,styled=acid||chemistryTopic(q)==='resonance',size=styled?`class="reaction-canvas practice-reaction acid-reaction" style="width:${acid?'100%':total*.82+'px'};height:${v.h*.82}px"`:'class="reaction-canvas"';
 const center=acid?ls.start.plus.y-v.y:v.h/2;
 const arrowX=acid&&ls.start.compounds&&ls.product.compounds?(ls.start.compounds[1].right-v.x+v.w+ls.product.compounds[0].left-v.x)/2:v.w+gap/2;
 // One shared coordinate system keeps bonds, electron arrows and separators together.
 const connector=relationArrow(acid).replace(/<svg[^>]*>/,`<g class="scheme-connector" transform="translate(${arrowX-28.8} ${center-18}) scale(1.2)" aria-hidden="true">`).replace('</svg>','</g>');
 $('drawing').innerHTML=`<svg ${size} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${v.h}" role="group" aria-label="${esc(q.title)}"><g id="board" transform="translate(${-v.x} ${-v.y})" role="group" aria-label="Starting structure: answer here">${startMarkup}</g>${connector}<g transform="translate(${v.w+gap-v.x} ${-v.y})" role="img" aria-label="Target structure">${molecule(ls.product,q)}</g></svg>`;
 $('product-drawing').innerHTML='';
}

;
/* leaving.js */
/* Uses the reviewed SVG labels, arrowheads, tail gaps and input controls from addition.js. */
function leavingDisplayGraph(g,showHalogenPairs=false){const graph=condensedMethoxyGraph(g);for(const a of graph.atoms){a.hideLonePairs=(!showHalogenPairs&&['F','Cl','Br','I'].includes(a.element))||(a.element!=='C'&&a.element!=='R'&&formal(graph,a)>0);if(a.element==='C'){a.skeletal=true;if(a.lp){a.displayCarbon='';a.pairPadding=18;}}a.arrowGap=a.skeletal?10:5;if(['Cl','Br','I'].includes(a.element))a.pairPadding=3;}const h=graph.atoms.find(a=>a.id==='lg-h'),o=graph.atoms.find(a=>a.id==='lg');if(h&&o&&!graph.bonds.some(b=>keyBond(b.a,b.b)==='c~lg')){h.hidden=true;o.condensedAlcohol=true;}return graph;}
function leavingLayout(q){
 if(cache.has(q.id))return cache.get(q.id);
 const start=layoutGraph(leavingDisplayGraph(q.start,['collapse','nitro-aromatic'].includes(q.kind)),7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]}),product=layoutGraph(leavingDisplayGraph(q.product,['collapse','nitro-aromatic'].includes(q.kind)),7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]});
 for(const a of start.atoms)start.sources.push({id:'origin:'+a.id,key:'origin:'+a.id,type:'atom',atom:a,x:a.x,y:a.y,angle:-Math.PI/2,label:'Start at '+(a.skeletal?'carbon':a.element)+' atom'});
 for(const c of start.charges.filter(c=>c.value>0))start.sources.push({id:'charge:'+c.owner,key:'charge:'+c.owner,type:'charge',atom:start.atoms.find(a=>a.id===c.owner),x:c.x,y:c.y,angle:-Math.PI/2,label:'Start at positive charge'});
 const routes=new Map(),bounds={...start.bounds};const include=p=>{const right=Math.max(bounds.x+bounds.w,p.x+24),bottom=Math.max(bounds.y+bounds.h,p.y+24);bounds.x=Math.min(bounds.x,p.x-24);bounds.y=Math.min(bounds.y,p.y-24);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;};
 const companions=[];
 // Bond shifts have one origin; route these first, then every equivalent lone pair
 // around the same reserved arrows. The result is independent of placement order.
 const moveGroups=new Map();for(const plan of answerMoveSets(q))for(let i=0;i<plan.length;i++){if(!moveGroups.has(i))moveGroups.set(i,[]);const group=moveGroups.get(i),m=plan[i];if(!group.some(other=>locKey(other.from)===locKey(m.from)&&locKey(other.to)===locKey(m.to)))group.push(m);}
 for(const group of [...moveGroups.values()].sort((a,b)=>(a[0].from.type==='lp')-(b[0].from.type==='lp'))){const samples=[];
  for(const m of group)for(const s of start.sources.filter(s=>s.key===locKey(m.from))){const t=start.targets.find(t=>t.key===targetForMove(q,m)),route=leavingRoute(start,s,t,q,companions);routes.set(s.id+'>'+t.key,route);samples.push(...visibleArrowSamples(route,s));for(const p of [route.start,...route.points,route.e,...route.wings])include(p);}
  companions.push(...samples);
 }
 product.plus={x:q.product.atoms.find(a=>a.id==='lg').x-110,y:220};
 const result={start,product,routes,bounds};cache.set(q.id,result);return result;
}
function leavingRoute(layout,source,target,q,companions=[]){
 const routingSource=source.type==='atom'||source.type==='charge'?{...source,type:'lp'}:source;
 const dest={...target,smoothBow:true,leadChoices:[24,38,55,80,120,180,260,320],endChoices:[28,42,60,90,140,220,280],arrowGap:9,avoidPoints:companions,startAngles:source.type==='lp'?[source.angle,source.angle-.75,source.angle+.75,source.angle-1.57,source.angle+1.57,source.angle-2.1,source.angle+2.1]:undefined,visibleRouteScore:r=>visibleAdditionBondScore(layout,source,r)+visibleLonePairScore(layout,source,r)+companionArrowScore(r,source,companions)};
 if(target.bond)dest.approachAngles=[Math.atan2(target.bond.ux,-target.bond.uy),Math.atan2(-target.bond.ux,target.bond.uy)];
 if(target.atom)dest.approachAngles=[-Math.PI/4,-3*Math.PI/4,Math.PI/4,3*Math.PI/4,-Math.PI/2,Math.PI/2,0,Math.PI];
 // Keep return arrows compact and clear of atom labels and charges.
 if(q.topic==='proton'&&source.key==='bond:'+keyBond('acid','proton')&&target.atom&&['O','N'].includes(target.atom.element)){
  const b=source.bond,normal={x:b.uy,y:-b.ux},neighbors=layout.bonds.filter(b=>b.a===target.atom.id||b.b===target.atom.id).map(b=>b.start.id===target.atom.id?b.end:b.start).filter(a=>a.id!=='proton');
  dest.leadChoices=[12,18,24,32,42,60,90];dest.endChoices=[12,18,24,32,42,60,90];
  const clearanceScore=dest.visibleRouteScore;dest.visibleRouteScore=r=>{const mid=visibleArrowSamples(r,source)[30],bow=Math.abs((mid.x-source.x)*normal.x+(mid.y-source.y)*normal.y);return clearanceScore(r)+Math.max(0,bow-28)*250;};
  const occupied=neighbors.reduce((sum,a)=>sum+(a.x-source.x)*normal.x+(a.y-source.y)*normal.y,0);
  if(neighbors.length&&Math.abs(occupied)>1){
   if((q.acidType==='iminium'?normal.y<0:occupied>0)){normal.x*=-1;normal.y*=-1;}
   const angle=Math.atan2(normal.y,normal.x),score=clearanceScore;
   dest.approachAngles=q.acidType==='iminium'?[source.x<target.x?(source.y>target.y?3*Math.PI/4:Math.PI):(source.y>target.y?Math.PI/4:0)]:[angle,angle-.45,angle+.45,angle-.85,angle+.85];
   dest.visibleRouteScore=r=>{const points=visibleArrowSamples(r,source),mid=points[Math.floor(60/2)],bow=(mid.x-source.x)*normal.x+(mid.y-source.y)*normal.y;return score(r)+points.reduce((sum,p)=>sum+Math.max(0,-((p.x-source.x)*normal.x+(p.y-source.y)*normal.y))*1000000,0)+Math.max(0,12-bow)*250+Math.max(0,bow-28)*250;};
  }
 }
 if(q.kind==='collapse'&&source.key==='bond:'+keyBond('c','lg')&&!target.atom?.condensedSuffix){const o=layout.atoms.find(a=>a.id==='o'),b=source.bond;let angle=Math.atan2(b.ux,-b.uy);if(Math.cos(angle)*(o.x-source.x)+Math.sin(angle)*(o.y-source.y)>0)angle+=Math.PI;dest.approachAngles=[-Math.PI/4,-3*Math.PI/4,Math.PI/4,3*Math.PI/4].filter(a=>Math.cos(a-angle)>.1);const score=dest.visibleRouteScore;dest.visibleRouteScore=r=>score(r)+visibleArrowSamples(r,source).reduce((sum,p)=>sum+Math.max(0,-((p.x-source.x)*Math.cos(angle)+(p.y-source.y)*Math.sin(angle)))*1000000,0);}
 const r=routeArrow(layout,routingSource,dest,q);r.points=Array.from({length:29},(_,i)=>bezier(r.start,r.c1,r.c2,r.e,(i+1)/30));return r;
}

;
/* proton-bank.js */
/* Proton transfer, including two-arrow steps and three-arrow enolate formation. */
const PROTON_BANK=[];
function makeProton(level,index,acidType,baseType,r='Me'){
 if(acidType==='ammonium'&&baseType==='ammonia')baseType='water';
 const g={atoms:[],bonds:[]},atom=(id,element,x,y,h=0,lp=0,label=element)=>g.atoms.push({id,element,x,y,h,lp,label}),bond=(a,b,order=1)=>g.bonds.push({a,b,order}),group=(id,label,x,y,parent)=>{atom(id,'R',x,y,0,0,label);bond(parent,id);};
 const bs={hydroxide:['O',1,3],methoxide:['O',0,3],water:['O',2,2],ammonia:['N',3,1],methylamine:['N',2,1],dimethylamine:['N',1,1],trimethylamine:['N',0,1],amide:['N',2,2]}[baseType];
 atom('base',bs[0],130,220,bs[1],bs[2]);
 const methylCount={methoxide:1,methylamine:1,dimethylamine:2,trimethylamine:3}[baseType]||0;
 for(let j=0;j<methylCount;j++){const angle=[150,270,30][j]*Math.PI/180;group('base-me'+j,'Me',130+110*Math.cos(angle),220+110*Math.sin(angle),'base');}
 const simpleAcid=['HCl','HBr','HI','hydronium','ammonium','methylammonium','dimethylammonium','trimethylammonium'].includes(acidType);
 atom('proton','H',simpleAcid?340:354.737,simpleAcid?220:275);let acidElement='O',acidH=0,acidLP=2;
 if(['HCl','HBr','HI'].includes(acidType)){acidElement={HCl:'Cl',HBr:'Br',HI:'I'}[acidType];acidLP=3;}
 if(acidType==='hydronium'){acidH=2;acidLP=1;}
 if(acidType==='ammonium'){acidElement='N';acidH=3;acidLP=0;}
 if(['methylammonium','dimethylammonium','trimethylammonium'].includes(acidType)){acidElement='N';acidH={methylammonium:2,dimethylammonium:1,trimethylammonium:0}[acidType];acidLP=0;}
 if(['ketoneOxonium','amideOxonium'].includes(acidType))acidLP=1;
 if(acidType==='iminium'){acidElement='N';acidLP=0;}
 if(['alphaKetone','alphaEster'].includes(acidType)){acidElement='C';acidH=2;acidLP=0;}
 atom('acid',acidElement,450,220,acidH,acidLP);bond('acid','proton');
 if(['phenol','methanol'].includes(acidType))group('acid-r',acidType==='phenol'?'Ph':'Me',545.263,275,'acid');
 if(acidType==='carboxylic'||['alphaKetone','alphaEster'].includes(acidType)){
  atom('acyl','C',545.263,275);bond('acid','acyl');atom('carbonyl-o','O',640.526,220,0,2);bond('acyl','carbonyl-o',2);
  if(acidType==='alphaEster'){atom('ester-o','O',545.263,385,0,2);bond('acyl','ester-o');group('ester-me','Me',640.526,440,'ester-o');}else group('acid-r',r,545.263,385,'acyl');
 }
 if(['ketoneOxonium','amideOxonium','iminium'].includes(acidType)){
  atom('acyl','C',450,110);bond('acid','acyl',2);group('acid-r',r,354.737,55,'acyl');
  if(acidType==='amideOxonium'){atom('amide-n','N',545.263,55,2,1);bond('acyl','amide-n');}else group('acid-r2','Me',545.263,55,'acyl');
  if(acidType==='iminium')group('acid-me0','Me',545.263,275,'acid');
 }
 const acidMethyls={methylammonium:1,dimethylammonium:2,trimethylammonium:3}[acidType]||0;
 for(let j=0;j<acidMethyls;j++){const angle=[30,-90,-210][j]*Math.PI/180;group('acid-me'+j,'Me',450+110*Math.cos(angle),220+110*Math.sin(angle),'acid');}
 expandAdditionGroups(g);
 const carbonAcid=acidElement==='C',enolate=carbonAcid&&Math.floor(index/5)%2===0;
 const moves=enolate?[move(LP('base'),BD('base','proton')),move(BD('acid','proton'),BD('acid','acyl')),move(BD('acyl','carbonyl-o'),LP('carbonyl-o'))]:[move(LP('base'),BD('base','proton')),move(BD('acid','proton'),LP('acid'))],product=apply(g,moves);
 const transferred=product.atoms.find(a=>a.id==='proton');transferred.x=225.263;transferred.y=275;
 // Mirror both axes independently, retaining the atoms of each original fragment.
 for(const graph of [g,product])for(const a of graph.atoms){if(index%2)a.x=600-a.x;if(Math.floor(index/2)%2)a.y=440-a.y;}
 PROTON_BANK.push({id:`proton-${level}-${index+1}`,topic:'proton',level,acidType,baseType,enolate,start:g,product,moves,donor:'base',acid:'acid',proton:'proton',title:'Draw the curly arrows for proton transfer.',productLabel:'Conjugate Acid + Conjugate Base',hint:enolate?'Send a base lone pair to H. Move the C–H bond pair into the adjacent C–C bond, and move the carbonyl π pair onto O. All three arrows are needed.':'Send a base lone pair to the labelled H. Move the original '+acidElement+'–H bond pair back onto '+(carbonAcid?'carbon':acidElement)+'. Both arrows are needed.',explanation:enolate?'The base removes H while the C–H pair forms a C=C bond and the carbonyl π pair moves onto oxygen. The enolate is shown with its negative charge on O. This combines proton transfer with resonance; total charge is conserved.':'The base lone pair forms a bond to H. The original '+acidElement+'–H electron pair stays with '+(carbonAcid?'carbon':acidElement)+', producing the conjugate acid and conjugate base. Total charge is conserved.'+(carbonAcid?' The conjugate base is shown as one valid resonance form.':'')});
}
for(let i=0;i<20;i++)makeProton('easy',i,['HCl','HBr','HI','hydronium','ammonium'][i%5],['hydroxide','methoxide','ammonia','methylamine'][Math.floor(i/5)]);
for(let i=0;i<20;i++)makeProton('moderate',i,['carboxylic','phenol','methylammonium','dimethylammonium','trimethylammonium'][i%5],i%5===0?['water','ammonia','dimethylamine','trimethylamine'][Math.floor(i/5)]:['hydroxide','methoxide','amide','hydroxide'][Math.floor(i/5)],['Me','Et','Ph','iPr'][Math.floor(i/5)]);
for(let i=0;i<20;i++)makeProton('hard',i,['ketoneOxonium','amideOxonium','iminium','alphaKetone','alphaEster'][i%5],i%5>=3?'amide':['water','ammonia','dimethylamine','trimethylamine'][Math.floor(i/5)],['Me','Et','Ph','iPr'][Math.floor(i/5)]);
globalThis.PROTON_BANK=PROTON_BANK;

;
/* proton.js */
/* Proton transfer reuses the reviewed labels, centered heads and collision-aware arcs. */
function protonDisplayGraph(g,q,product=false){
 const graph=clone(g);
 if(product){const base=graph.atoms.find(a=>a.id==='base'),h=graph.atoms.find(a=>a.id==='proton');h.hidden=true;if(base.element==='O'&&base.h===0&&q.baseType==='methoxide'){base.condensedAlcohol=true;}else{base.h+=1;graph.bonds=graph.bonds.filter(b=>keyBond(b.a,b.b)!==keyBond('base','proton'));}}
 const display=condensedMethoxyGraph(graph);
 for(const a of display.atoms){if(a.element==='C'){a.skeletal=true;if(a.lp)a.pairPadding=18;}if(['Cl','Br','I'].includes(a.element))a.pairPadding=3;a.arrowGap=a.skeletal?10:5;if(['O','N'].includes(a.element)&&formal(display,a)>0)a.hideLonePairs=true;if(a.element==='O'&&formal(display,a)>0)a.positiveChargeNearO=true;if(q.acidType==='iminium'&&a.id==='acid'){a.positiveChargeClearN=true;if(q.start.atoms.find(a=>a.id==='proton').x>q.start.atoms.find(a=>a.id==='acid').x){a.condensedPrefix=a.condensedSuffix;delete a.condensedSuffix;}}}
 return display;
}
function protonLayout(q){
 if(cache.has(q.id)){const result=cache.get(q.id);result.schedule?.();return result;}
 const options={compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]},start=compactProtonFragments(protonDisplayGraph(q.start,q),options),product=compactProtonFragments(protonDisplayGraph(q.product,q,true),options);
 for(const a of start.atoms)start.sources.push({id:'origin:'+a.id,key:'origin:'+a.id,type:'atom',atom:a,x:a.x,y:a.y,angle:-Math.PI/2,label:'Start at '+(a.skeletal?'carbon':a.element)+' atom'});
 for(const c of start.charges.filter(c=>c.value>0))start.sources.push({id:'charge:'+c.owner,key:'charge:'+c.owner,type:'charge',atom:start.atoms.find(a=>a.id===c.owner),x:c.x,y:c.y,angle:-Math.PI/2,label:'Start at positive charge'});
 const routes=new Map(),bounds={...start.bounds},companions=[];
 // Reserve the plus sign along with the companion arrows.
 for(const dx of [-8,-4,0,4,8])for(const dy of [-8,-4,0,4,8])companions.push({x:start.plus.x+dx,y:start.plus.y+dy});
 const include=p=>{const right=Math.max(bounds.x+bounds.w,p.x+24),bottom=Math.max(bounds.y+bounds.h,p.y+24);bounds.x=Math.min(bounds.x,p.x-24);bounds.y=Math.min(bounds.y,p.y-24);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;};
 // Defer collision-aware routing until idle time or an arrow is requested.
 // Process one origin per idle callback so changing questions never waits on every path.
 const plans=[...q.moves].sort((a,b)=>(a.from.type==='lp')-(b.from.type==='lp')).flatMap((m,group)=>start.sources.filter(s=>s.key===locKey(m.from)).map(source=>({source,target:start.targets.find(t=>t.key===targetForMove(q,m)),group})));
 let next=0,groupSamples=[],idle=null;
 function prepareNext(){if(next>=plans.length)return;const {source,target,group}=plans[next],route=leavingRoute(start,source,target,q,companions);Map.prototype.set.call(routes,source.id+'>'+target.key,route);groupSamples.push(...visibleArrowSamples(route,source));for(const p of [route.start,...route.points,route.e,...route.wings])include(p);next++;if(next===plans.length||plans[next].group!==group){companions.push(...groupSamples);groupSamples=[];}}
 routes.get=function(key){while(next<plans.length&&!Map.prototype.has.call(this,key))prepareNext();return Map.prototype.get.call(this,key);};
 const schedule=()=>{if(idle!==null||next>=plans.length||typeof requestIdleCallback!=='function')return;idle=requestIdleCallback(()=>{idle=null;if(typeof current==='function'&&current()?.id!==q.id)return;prepareNext();schedule();},{timeout:1500});};
 const result={start,product,routes,bounds,schedule};cache.set(q.id,result);schedule();return result;

}
function compactProtonFragments(graph,options){
 const baseId=id=>id==='base'||id.startsWith('base-me'),extent=(layout,base,rowOnly=false)=>{
  const xs=[];
  for(const a of layout.atoms.filter(a=>baseId(a.id)===base&&(!rowOnly||Math.abs(a.y-220)<=a.halfH+10)))xs.push(a.x-a.left,a.x+a.right);
  for(const s of layout.sources.filter(s=>s.type==='lp'&&baseId(s.owner)===base&&(!rowOnly||Math.abs(s.y-220)<=16)))xs.push(s.x-6,s.x+6);
  for(const c of layout.charges.filter(c=>baseId(c.owner)===base&&(!rowOnly||Math.abs(c.y-220)<=c.r+10)))xs.push(c.x-c.r,c.x+c.r);
  if(rowOnly)for(const bond of layout.bonds.filter(b=>baseId(b.a)===base&&baseId(b.b)===base))for(const seg of bondSegments(bond)){
   const dy=seg.b.y-seg.a.y;
   if(Math.abs(dy)<1e-8){if(Math.abs(seg.a.y-220)<=10)xs.push(seg.a.x,seg.b.x);}
   else{const t0=Math.max(0,Math.min((210-seg.a.y)/dy,(230-seg.a.y)/dy)),t1=Math.min(1,Math.max((210-seg.a.y)/dy,(230-seg.a.y)/dy));if(t0<=t1)xs.push(seg.a.x+t0*(seg.b.x-seg.a.x),seg.a.x+t1*(seg.b.x-seg.a.x));}
  }
  return {min:Math.min(...xs),max:Math.max(...xs)};
 };
 const framework=layoutGraph(graph,7,options).atoms.filter(a=>!baseId(a.id)&&a.element!=='H'),centre=(Math.min(...framework.map(a=>a.y-a.halfH))+Math.max(...framework.map(a=>a.y+a.halfH)))/2;
 for(const a of graph.atoms)if(!baseId(a.id))a.y+=220-centre;
 const initial=layoutGraph(graph,7,options),base=extent(initial,true),acid=extent(initial,false),onLeft=graph.atoms.find(a=>a.id==='base').x<graph.atoms.find(a=>a.id==='acid').x,gap=76,dx=onLeft?acid.min-gap-base.max:acid.max+gap-base.min;
 for(const a of graph.atoms)if(baseId(a.id))a.x+=dx;
 const layout=layoutGraph(graph,7,options),b=extent(layout,true,true),a=extent(layout,false,true);
 layout.plus={x:onLeft?(b.max+a.min)/2:(a.max+b.min)/2,y:220};
 layout.rowExtent={min:Math.min(b.min,a.min),max:Math.max(b.max,a.max)};
 return layout;
}

;
/* addition.js */
'use strict';
const PRACTICE_BANK=globalThis.REARRANGEMENT_BANK||globalThis.PROTON_BANK||globalThis.LEAVING_BANK||ADDITION_BANK;
const $=id=>document.getElementById(id),done=new Set();let level='easy',index=0,placed=[],selected=null,drag=null,locked=false;
const questions=()=>PRACTICE_BANK.filter(q=>q.level===level),current=()=>questions()[index];
function tell(text,state='hint'){$('a-feedback').textContent=text;$('a-feedback').dataset.state=state;}
function additionMarkup(layout,q){return molecule(layout,q).replace(/class="bond"/g,'class="bond" stroke="#172532" stroke-width="2"').replace(/class="atom-label"/g,'class="atom-label" font-family="Arial,sans-serif" font-size="26" text-anchor="middle" dominant-baseline="central" fill="#172532"').replace(/class="lone-pair"/g,'class="lone-pair" fill="#172532"').replace(/class="charge-symbol"/g,'class="charge-symbol" stroke="#172532" stroke-width="1.5" fill="white"').replace(/<path d="M/g,'<path fill="none" d="M');}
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
function renderReaction(q,showArrows=true,interactive=true){const ls=additionLayout(q),left={...(['proton','rearrangement'].includes(q.topic)?ls.start.bounds:ls.bounds)};if(showArrows)for(const arrow of placed){const key=arrow.source.id+'>'+arrow.target.key;let route=ls.routes.get(key);if(!route){route=additionRoute(ls.start,arrow.source,arrow.target,q);ls.routes.set(key,route);}for(const p of [route.start,...route.points,route.e,...route.wings]){const right=Math.max(left.x+left.w,p.x+24),bottom=Math.max(left.y+left.h,p.y+24);left.x=Math.min(left.x,p.x-24);left.y=Math.min(left.y,p.y-24);left.w=right-left.x;left.h=bottom-left.y;}}const right=ls.product.bounds,anchor=['leaving','proton','rearrangement'].includes(q.topic)?220:ls.start.atoms.find(a=>a.id==='c').y,top=Math.max(anchor-left.y,anchor-right.y),bottom=Math.max(left.y+left.h-anchor,right.y+right.h-anchor),h=top+bottom+30,gap=70,w=left.w+gap+right.w;let markup=additionMarkup(ls.start,q)+(['leaving','rearrangement'].includes(q.topic)?'':`<text x="${ls.start.plus.x}" y="${ls.start.plus.y}" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-size="24" fill="#172532">+</text>`);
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


}
if(location.pathname.endsWith("/leaving.html")){
;
/* addition-bank.js */
/* One elementary nucleophilic addition step. Products are derived from electron-pair moves. */
const clone=x=>JSON.parse(JSON.stringify(x)),keyBond=(a,b)=>[a,b].sort().join('~');
const LP=id=>({type:'lp',id}),BD=(a,b)=>({type:'bond',a,b}),move=(from,to)=>({from,to});
function formal(g,a){if(a.element==='R')return 0;return {H:1,C:4,N:5,O:6,Cl:7,Br:7,I:7}[a.element]-2*a.lp-a.h-g.bonds.filter(b=>b.a===a.id||b.b===a.id).reduce((s,b)=>s+b.order,0);}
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
if(typeof module!=='undefined')module.exports={ADDITION_BANK,formal,apply,keyBond};

;
/* geometry.js */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pretty=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]).replace(/\+/g,'⁺');
const chemistryTopic=q=>q.chemistryTopic||q.topic;
const locKey=l=>l.type==='lp'?'lp:'+l.id:'bond:'+keyBond(l.a,l.b);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function labelWidth(text){return [...text].reduce((n,c)=>n+(/\d/.test(c)?9:/[()]/.test(c)?8:c===c.toLowerCase()?12:17),0)}
function chemicalText(text){return esc(text).replace(/(\d+)/g,'<tspan baseline-shift="sub" font-size="17">$1</tspan>')}
function orientedGroupLabel(label,neighborX,groupX){
 if(neighborX<=groupX)return label;
 return ({CH3:'H3C',CH2CH3:'CH3CH2',CH2CH2CH3:'CH3CH2CH2','CH(CH3)2':'(CH3)2HC'}[label]||label);
}
function rectRadius(a,dx,dy,pad=0){const len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;return Math.min(Math.abs(ux)>1e-6?((ux<0?a.left:a.right)+pad)/Math.abs(ux):Infinity,Math.abs(uy)>1e-6?(a.halfH+pad)/Math.abs(uy):Infinity)}
function bondLabelRadius(a,dx,dy){if(a.compactOxygenBond)return 1/Math.sqrt((dx/10.5)**2+(dy/12)**2)+3;return rectRadius(a,dx,dy,5);}
function bondSegments(b){if(b.ringCenter&&b.order===2){const mid={x:(b.start.x+b.end.x)/2,y:(b.start.y+b.end.y)/2},sign=((b.ringCenter.x-mid.x)*(-b.uy)+(b.ringCenter.y-mid.y)*b.ux)>0?1:-1,ox=-b.uy*7*sign,oy=b.ux*7*sign;const ta=b.start.skeletal?0:bondLabelRadius(b.start,b.ux,b.uy),tb=b.end.skeletal?0:bondLabelRadius(b.end,-b.ux,-b.uy);return [{a:{x:b.start.x+b.ux*ta,y:b.start.y+b.uy*ta},b:{x:b.end.x-b.ux*tb,y:b.end.y-b.uy*tb},off:0},{a:{x:b.start.x+b.ux*Math.max(12,ta+8)+ox,y:b.start.y+b.uy*Math.max(12,ta+8)+oy},b:{x:b.end.x-b.ux*Math.max(12,tb+8)+ox,y:b.end.y-b.uy*Math.max(12,tb+8)+oy},off:7*sign}];}const ta=b.start.skeletal?0:bondLabelRadius(b.start,b.ux,b.uy),tb=b.end.skeletal?0:bondLabelRadius(b.end,-b.ux,-b.uy);return(b.order===1?[0]:b.order===2?[-5,5]:[-7,0,7]).map(off=>({a:{x:b.start.x+b.ux*ta-b.uy*off,y:b.start.y+b.uy*ta+b.ux*off},b:{x:b.end.x-b.ux*tb-b.uy*off,y:b.end.y-b.uy*tb+b.ux*off},off}))}
function coreRadius(a,angle){if(a.skeletal)return a.arrowGap??6;const halfW=a.element.length===2?16:10,halfH=13,gap=a.arrowGap??3,dx=Math.cos(angle),dy=Math.sin(angle);return Math.min(Math.abs(dx)>1e-7?(halfW+gap)/Math.abs(dx):Infinity,Math.abs(dy)>1e-7?(halfH+gap)/Math.abs(dy):Infinity)}
function LPsvg(s){const dx=(s.orthogonal?-Math.round(Math.sin(s.angle)):-Math.sin(s.angle))*3.6,dy=(s.orthogonal?Math.round(Math.cos(s.angle)):Math.cos(s.angle))*3.6;return `<g class="lone-pair"><circle cx="${s.x-dx}" cy="${s.y-dy}" r="2.25"/><circle cx="${s.x+dx}" cy="${s.y+dy}" r="2.25"/></g>`}
function markRingBonds(g){for(const bond of g.bonds){const queue=[[bond.a]],seen=new Set([bond.a]);let path;while(queue.length&&!path){const p=queue.shift(),id=p.at(-1);for(const b of g.bonds){if(b===bond||b.a!==id&&b.b!==id)continue;const next=b.a===id?b.b:b.a;if(next===bond.b){path=[...p,next];break;}if(!seen.has(next)){seen.add(next);queue.push([...p,next]);}}}if(path){const atoms=path.map(id=>g.atoms.find(a=>a.id===id));bond.ringCenter={x:atoms.reduce((n,a)=>n+a.x,0)/atoms.length,y:atoms.reduce((n,a)=>n+a.y,0)/atoms.length};}}}
function layoutGraph(g,pairPadding=8.5,options={}){
g={...g,bonds:g.bonds.map(b=>({...b}))};markRingBonds(g);
const atoms=g.atoms.map(n=>{const a={...n};const neighbors=g.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>g.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a)));a.hSide=neighbors.reduce((s,n)=>s+n.x-a.x,0)>=0?-1:1;a.halfH=15;if(a.element==='R'){a.displayLabel=orientedGroupLabel(a.label,neighbors[0]?.x??a.x,a.x);a.left=a.right=labelWidth(a.displayLabel)/2}else{a.left=a.right=a.element.length===2?16:11;if(a.h){if(a.hSide<0)a.left+=a.h>1?29:20;else a.right+=a.h>1?29:20}}if(a.skeletal){a.left=a.right=a.halfH=0;}else if(a.displayCarbon){a.left=a.right=labelWidth(a.displayCarbon)/2;}if(a.condensedMe){a.condensedMeSide=neighbors.filter(n=>!n.hidden).some(n=>n.x>a.x+1)?-1:1;if(a.h&&!a.hAbove){a.hSide=-a.condensedMeSide;a.left=a.right=a.element.length===2?16:11;if(a.hSide<0)a.left+=a.h>1?29:20;else a.right+=a.h>1?29:20;}if(a.condensedMeSide<0)a.left=50;else a.right=50;}if(a.condensedSuffix){a.hSide=1;a.left=11;a.right=13+labelWidth(a.condensedSuffix);}if(a.condensedPrefix){a.hSide=-1;a.left=13+labelWidth(a.condensedPrefix);a.right=11;}if(a.hAbove){a.left=a.right=a.element.length===2?16:11;a.halfH=15;}if(a.condensedAlcohol){a.condensedMeSide=-1;a.left=50;a.right=33;}a.compactOxygenBond=options.compactOxygenBonds&&a.element==='O'&&!a.h&&!a.condensedMe&&!a.condensedAlcohol;a.charge=formal(g,n);a.directions=neighbors.map(n=>a.condensedAlcohol&&n.element==='H'?0:(a.condensedMe||a.condensedSuffix||a.condensedPrefix)&&n.hidden?(a.condensedMeSide<0||a.condensedPrefix?Math.PI:0):Math.atan2(n.y-a.y,n.x-a.x));if(a.h&&!a.skeletal&&!a.displayCarbon)a.directions.push(a.hAbove?(a.hLabelDy>0?Math.PI/2:-Math.PI/2):a.hSide<0?Math.PI:0);return a}).filter(a=>!a.hidden);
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
const ARROW_HEAD_LENGTH=20,ARROW_HEAD_HALF_WIDTH=8;
function routeArrow(l,s,target,q){
 // Reuse obstacle geometry for every candidate curve; none changes during routing.
 const pairs=l.sources.filter(a=>a.type==='lp'),otherPairs=pairs.filter(a=>a.id!==s.id),obstacles=l.bonds.map(b=>({key:b.key,segments:bondSegments(b)})),sourceSegments=s.bond?bondSegments(s.bond):[],condensedOwners=new Set(l.atoms.filter(a=>a.condensedMe).map(a=>a.id));
 const source=s,resonance=chemistryTopic(q)==='resonance';let best;const direct=Math.atan2(s.y-target.y,s.x-target.x);
 const hardResonance=chemistryTopic(q)==='resonance'&&q.level==='hard';
 const angles=target.approachAngles|| (target.atom?[direct,direct-.7,direct+.7,direct-1.2,direct+1.2,-Math.PI/2,Math.PI/2,0,Math.PI]:[Math.atan2(target.bond.ux,-target.bond.uy),Math.atan2(-target.bond.ux,target.bond.uy)]);
 const startDirections=s.type==='lp'?(target.startAngles||[s.angle,s.angle-.75,s.angle+.75]).map(a=>({x:Math.cos(a),y:Math.sin(a)})):[{x:s.bond.uy,y:-s.bond.ux},{x:-s.bond.uy,y:s.bond.ux}];
 for(const angle of angles){const out={x:Math.cos(angle),y:Math.sin(angle)},radius=target.atom?coreRadius(target.atom,angle):(target.arrowGap??(resonance?(target.bond.order===1?5:target.bond.order===2?10:12):2.5)),e={x:target.x+out.x*radius,y:target.y+out.y*radius};
 const leadChoices=target.leadChoices||(target.approachAngles?[50,92,160,240,320]:hardResonance?[38,58,82,108,135]:[32,50,70,92]),endChoices=target.endChoices||(target.approachAngles?[70,115,160,220,280]:hardResonance?[58,82,108,135]:[50,70,92,115]);
 for(const startDirection of startDirections)for(const lead of leadChoices)for(const endLead of endChoices){
 let startGap=resonance?(source.type==='lp'?7:5):0;if(resonance&&source.type==='bond')while(startGap<25&&sourceSegments.some(seg=>segmentDistance({x:source.x+startDirection.x*startGap,y:source.y+startDirection.y*startGap},seg.a,seg.b)<5-1e-8))startGap+=4;const s={...source,x:source.x+startDirection.x*startGap,y:source.y+startDirection.y*startGap};
 const c1={x:s.x+startDirection.x*lead,y:s.y+startDirection.y*lead},c2={x:e.x+out.x*endLead,y:e.y+out.y*endLead};let score=(lead+endLead)*.012;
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
 const tx=(e.x-c2.x)/endLead,ty=(e.y-c2.y)/endLead;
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
   const h=hydrogens[0],angle=Math.atan2(heavy[0].y-a.y,heavy[0].x-a.x),choices=[angle+2*Math.PI/3,angle-2*Math.PI/3],direction=choices.sort((x,y)=>Math.sin(y)-Math.sin(x))[0],length=dist(a,h);h.x=a.x+Math.cos(direction)*length;h.y=a.y+Math.sin(direction)*length;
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
 const display=acidDisplayGraph(g,false,true);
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
function acidSeparators(layout,graph){
 const ranges=['base','acid'].map(root=>{const ids=new Set(),queue=[root];while(queue.length){const id=queue.shift();if(ids.has(id))continue;ids.add(id);for(const b of graph.bonds)if(b.a===id||b.b===id)queue.push(b.a===id?b.b:b.a);}
 const atoms=layout.atoms.filter(a=>ids.has(a.id)),pairs=layout.sources.filter(s=>s.type==='lp'&&ids.has(s.owner)),charges=layout.charges.filter(c=>ids.has(c.owner));
 return {left:Math.min(...atoms.map(a=>a.x-a.left),...pairs.map(s=>s.x-6),...charges.map(c=>c.x-9)),right:Math.max(...atoms.map(a=>a.x+a.right),...pairs.map(s=>s.x+6),...charges.map(c=>c.x+9))};}).sort((a,b)=>a.left-b.left);
 layout.compounds=ranges;layout.plus={x:(ranges[0].right+ranges[1].left)/2,y:180};
}
function layouts(q){if(layoutCache.has(q.id))return layoutCache.get(q.id);const acid=chemistryTopic(q)==='acid',resonance=chemistryTopic(q)==='resonance',styled=acid||resonance,startGraph=acid?spaceAcidCompounds(acidDisplayGraph(q.start)):resonance?resonanceDisplayGraph(q.start):q.start,productGraph=acid?spaceAcidCompounds(acidDisplayGraph(q.product,true)):resonance?resonanceDisplayGraph(q.product,startGraph):q.product,options=styled?{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,cardinalPairs:true}:{},start=layoutGraph(startGraph,styled?7:8.5,options),product=layoutGraph(productGraph,styled?7:8.5,options),routes=new Map();if(chemistryTopic(q)==='acid'){acidSeparators(start,startGraph);acidSeparators(product,productGraph);}const all=[start.bounds,product.bounds];for(const s of start.sources){const m=sourceMoves(q,s)[0];if(!m)continue;const t=start.targets.find(t=>t.key===targetForMove(q,m));if(!t)throw Error('No target '+q.id);const r=routeArrow(start,s,t,q);routes.set(s.id+'>'+t.key,r);const pts=[s,...r.points,r.e];all.push({x:Math.min(...pts.map(p=>p.x))-15,y:Math.min(...pts.map(p=>p.y))-15,w:Math.max(...pts.map(p=>p.x))-Math.min(...pts.map(p=>p.x))+30,h:Math.max(...pts.map(p=>p.y))-Math.min(...pts.map(p=>p.y))+30})}let x=Math.min(...all.map(b=>b.x)),y=Math.min(...all.map(b=>b.y)),right=Math.max(...all.map(b=>b.x+b.w)),bottom=Math.max(...all.map(b=>b.y+b.h));if(acid){x=Math.min(0,x);right=Math.max(700,right);}const view={x,y,w:right-x,h:bottom-y};const result={start,product,routes,view};layoutCache.set(q.id,result);return result}
function molecule(l,q){let html='';for(const b of l.bonds)for(const segment of bondSegments(b))html+=`<line class="bond" x1="${segment.a.x}" y1="${segment.a.y}" x2="${segment.b.x}" y2="${segment.b.y}"/>`;

for(const a of l.atoms){if(a.skeletal)continue;if(a.displayCarbon){html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${esc(a.displayCarbon)}</text>`;continue;}if(a.element==='R'){html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${chemicalText(a.displayLabel||a.label)}</text>`}else{html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${a.element}</text>`;if(a.condensedMe)html+=`<text class="atom-label" style="text-anchor:${a.condensedMeSide<0?'end':'start'}" x="${a.x+a.condensedMeSide*13}" y="${a.y}">Me</text>`;if(a.condensedAlcohol)html+=`<text class="atom-label" style="text-anchor:start" x="${a.x+13}" y="${a.y}">H</text>`;if(a.condensedPrefix)html+=`<text class="atom-label" style="text-anchor:end" x="${a.x-13}" y="${a.y}">${chemicalText(a.condensedPrefix)}</text>`;if(a.condensedSuffix)html+=`<text class="atom-label" style="text-anchor:start" x="${a.x+13}" y="${a.y}">${chemicalText(a.condensedSuffix)}</text>`;else if(!a.condensedPrefix&&a.hAbove)html+=`<text class="atom-label" x="${a.x}" y="${a.y+(a.hLabelDy??-29)}">H${a.h>1?`<tspan baseline-shift="sub" font-size="17">${a.h}</tspan>`:''}</text>`;else if(!a.condensedPrefix&&a.h)html+=`<text class="atom-label" style="text-anchor:${a.hSide<0?'end':'start'}" x="${a.x+a.hSide*13}" y="${a.y}">H${a.h>1?`<tspan baseline-shift="sub" font-size="17">${a.h}</tspan>`:''}</text>`}}
html+=l.sources.filter(s=>s.type==='lp').map(LPsvg).join('');html+=l.charges.map(c=>`<g class="charge-symbol" data-charge-owner="${esc(c.owner)}" role="img" aria-label="${c.value>0?'Positive':'Negative'} formal charge on ${esc(l.atoms.find(a=>a.id===c.owner).element)}"><circle cx="${c.x}" cy="${c.y}" r="8.5"/><path d="M${c.x-3.8} ${c.y} H${c.x+3.8}${c.value>0?` M${c.x} ${c.y-3.8} V${c.y+3.8}`:''}"/></g>`).join('');if(chemistryTopic(q)==='acid')html+=`<text class="reaction-plus" x="${l.plus?.x??295}" y="${l.plus?.y??180}">+</text>`;return html}
function relationArrow(acid){return `<svg viewBox="0 0 48 30" aria-hidden="true">${acid?'<path d="M4 10 H44 L36 4 M44 20 H4 L12 26" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="butt" stroke-linejoin="miter"/>':'<path d="M10 15 H38" fill="none" stroke="#111" stroke-width="1.8"/><path d="M3 15 L13 11 L11 15 L13 19 Z M45 15 L35 11 L37 15 L35 19 Z" fill="#111"/>'}</svg>`}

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
 const v=ls.view,acid=chemistryTopic(q)==='acid',gap=acid?0:130,total=2*v.w+gap,styled=acid||chemistryTopic(q)==='resonance',size=styled?`class="reaction-canvas practice-reaction acid-reaction" style="width:${acid?'100%':total*.82+'px'};height:${v.h*.82}px"`:'class="reaction-canvas"';
 const center=acid?ls.start.plus.y-v.y:v.h/2;
 const arrowX=acid&&ls.start.compounds&&ls.product.compounds?(ls.start.compounds[1].right-v.x+v.w+ls.product.compounds[0].left-v.x)/2:v.w+gap/2;
 // One shared coordinate system keeps bonds, electron arrows and separators together.
 const connector=relationArrow(acid).replace(/<svg[^>]*>/,`<g class="scheme-connector" transform="translate(${arrowX-28.8} ${center-18}) scale(1.2)" aria-hidden="true">`).replace('</svg>','</g>');
 $('drawing').innerHTML=`<svg ${size} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${v.h}" role="group" aria-label="${esc(q.title)}"><g id="board" transform="translate(${-v.x} ${-v.y})" role="group" aria-label="Starting structure: answer here">${startMarkup}</g>${connector}<g transform="translate(${v.w+gap-v.x} ${-v.y})" role="img" aria-label="Target structure">${molecule(ls.product,q)}</g></svg>`;
 $('product-drawing').innerHTML='';
}

;
/* leaving-bank.js */
/* Electron-pair bookkeeping is shared with the addition bank. */
const LEAVING_BANK=[];
function makeLeaving(level,index,kind,lgType,r='Me',r2='Me'){
 const g={atoms:[],bonds:[]};const atom=(id,element,x,y,h=0,lp=0,label=element)=>g.atoms.push({id,element,x,y,h,lp,label}),bond=(a,b,order=1)=>g.bonds.push({a,b,order}),group=(id,label,x,y,parent)=>{atom(id,'R',x,y,0,0,label);bond(parent,id);};
 const aromatic=kind==='ortho'||kind==='para';
 if(aromatic){const pts=[[300,110],[395.263,165],[395.263,275],[300,330],[204.737,275],[204.737,165]];pts.forEach(([x,y],i)=>atom(i?'ring'+i:'c','C',x,y,1,kind==='para'&&i===3||kind==='ortho'&&i===1?1:0));for(let i=0;i<6;i++)bond(i?'ring'+i:'c',i===5?'c':'ring'+(i+1),kind==='para'?(i===1||i===4?2:1):(i===2||i===4?2:1));}
 else{atom('c','C',300,220,0,0);group('r1',r,204.737,275,'c');group('r2',r2,395.263,275,'c');if(kind==='ionization')group('r3','Me',300,110,'c');else{atom('o','O',300,110,0,3);bond('c','o');}}
 if(aromatic){g.atoms.find(a=>a.id==='ring4').h=0;group('ring-sub',r,109.474,330,'ring4');}
 const cx=300,cy=aromatic?110:220,lgX=aromatic?300:395.263,lgY=aromatic?0:165;
 const spec={Cl:['Cl',0,3],Br:['Br',0,3],I:['I',0,3],water:['O',2,1],methanol:['O',1,1],methoxide:['O',0,2],amine:['N',2,0],dimethylamine:['N',1,0],trimethylamine:['N',0,0]}[lgType];
 atom('lg',spec[0],lgX,lgY,lgType==='methanol'?0:spec[1],spec[2]);bond('c','lg');
 if(lgType==='methanol'){atom('lg-h','H',lgX,lgY-75);bond('lg','lg-h');}
 if(['methanol','methoxide','amine','dimethylamine','trimethylamine'].includes(lgType))group('lg-me','Me',lgX+110,lgY,'lg');
 if(['dimethylamine','trimethylamine'].includes(lgType))group('lg-me2','Me',lgX+55,lgY+95.263,'lg');
 if(lgType==='trimethylamine')group('lg-me3','Me',lgX+55,lgY-95.263,'lg');
 const cleavage=move(BD('c','lg'),LP('lg'));
 const moves=kind==='ionization'?[cleavage]:kind==='collapse'?[move(LP('o'),BD('c','o')),cleavage]:kind==='ortho'?[move(LP('ring1'),BD('c','ring1')),cleavage]:[move(LP('ring3'),BD('ring2','ring3')),move(BD('ring1','ring2'),BD('c','ring1')),cleavage];
 const product=apply(g,moves);for(const a of product.atoms.filter(a=>a.id.startsWith('lg'))){a.x+=aromatic?260:204.737;a.y+=aromatic?220:55;}
 expandAdditionGroups(g);expandAdditionGroups(product);if(aromatic)for(const graph of [g,product])for(const b of graph.bonds.filter(b=>!b.a.startsWith('lg')&&!b.b.startsWith('lg')))b.ringCenter={x:300,y:220};
 // Rotate each complete structure, keeping atom labels upright in the renderer.
 const directions=[90,210,0,300,150,60,270,30,180,120,240,330,60,300,180,90,30,240,0,270],offset=level==='easy'?0:level==='moderate'?7:13,desired=(lgType==='amine'&&r==='Ph'&&r2==='Ph'?90:directions[(index+offset)%directions.length])*Math.PI/180;
 const rotation=desired-(aromatic?-Math.PI/2:-Math.PI/6),cos=Math.cos(rotation),sin=Math.sin(rotation);
 const rotate=(a,cx=300,cy=220)=>{const x=a.x-cx,y=a.y-cy;a.x=cx+x*cos-y*sin;a.y=cy+x*sin+y*cos;};
 for(const a of g.atoms)rotate(a);
 for(const a of product.atoms){if(a.id.startsWith('lg'))rotate(a,aromatic?560:600,220);else rotate(a);}
 for(const graph of [g,product])for(const b of graph.bonds)if(b.ringCenter)rotate(b.ringCenter);
 // Keep the O-H bond clear of the upright OMe abbreviation after rotation.
 for(const graph of [g,product]){const h=graph.atoms.find(a=>a.id==='lg-h'),o=graph.atoms.find(a=>a.id==='lg');if(h){h.x=o.x;h.y=o.y+(o.y>graph.atoms.find(a=>a.id==='c')?.y?75:-75);}}
 const free=product.atoms.find(a=>a.id==='lg'),fragmentShift=Math.max(...product.atoms.filter(a=>!a.id.startsWith('lg')).map(a=>a.x))+220-free.x;
 for(const a of product.atoms.filter(a=>a.id.startsWith('lg')))a.x+=fragmentShift;
 const hint=kind==='ionization'?'Start at the C–leaving-group bond and send its electron pair to the leaving-group atom.':kind==='collapse'?'Form C=O from an oxygen lone pair while the C–leaving-group bond pair moves to the leaving group.':kind==='ortho'?'Use the carbon lone pair to form the adjacent ring π bond and move the C–leaving-group pair onto the leaving group.':'Move the carbon lone pair into the ring, shift the neighbouring π pair, and move the C–leaving-group pair onto the leaving group.';
 const explanation=kind==='ionization'?'The leaving group takes both electrons from the C–leaving-group bond. Carbon becomes a carbocation; the leaving group gains a lone pair.':kind==='collapse'?'An oxygen lone pair restores the carbonyl as the leaving group takes the C–leaving-group electron pair. Both arrows belong to this one elementary step.':'The electron shifts restore the aromatic ring as the leaving group takes the C–leaving-group electron pair.';
 LEAVING_BANK.push({id:`leaving-${level}-${index+1}`,topic:'leaving',level,kind,lgType,start:g,product,moves,acceptor:'c',leaving:'lg',title:'Draw the curly arrow(s) for loss of the leaving group.',hint,explanation,productLabel:kind==='ionization'?'Carbocation + Leaving Group':kind==='collapse'?'Carbonyl + Leaving Group':'Aromatic Product + Leaving Group'});
}
for(let i=0;i<20;i++)makeLeaving('easy',i,'ionization',['Br','Cl','I','water','methanol'][i%5],['Me','Et','iPr','Ph'][Math.floor(i/5)]);
for(let i=0;i<20;i++)makeLeaving('moderate',i,'collapse',i<6?['amine','dimethylamine','trimethylamine'][i%3]:['Cl','Br','methoxide','water','methanol','amine','dimethylamine'][i%7],['Me','Et','Ph','iPr'][i%4]);
// Nitro-stabilized addition intermediates: restore the aromatic ring as halide leaves.
function makeNitroLeaving(index,lgType,nuType,flipped=false){
 const g={atoms:[],bonds:[]},atom=(id,element,x,y,h=0,lp=0,label=element)=>g.atoms.push({id,element,x,y,h,lp,label}),bond=(a,b,order=1)=>g.bonds.push({a,b,order});
 const pts=[[300,330],[204.737,275],[204.737,165],[300,110],[395.263,165],[395.263,275]];
 pts.forEach(([x,y],i)=>atom(i?'ring'+i:'c','C',x,y,i===0||i===3?0:1));
 for(let i=0;i<6;i++){const a=i?'ring'+i:'c',b=i===5?'c':'ring'+(i+1);bond(a,b,i===1||i===4?2:1);g.bonds.at(-1).ringCenter={x:300,y:220};}
 atom('nitro-n','N',300,0);bond('nitro-n','ring3',2);
 atom('nitro-o1','O',204.737,-55,0,3);atom('nitro-o2','O',395.263,-55,0,3);bond('nitro-n','nitro-o1');bond('nitro-n','nitro-o2');
 atom('lg',lgType,300+110*Math.cos(130*Math.PI/180),330+110*Math.sin(130*Math.PI/180),0,3);bond('c','lg');
 const nuX=300+110*Math.cos(50*Math.PI/180),nuY=330+110*Math.sin(50*Math.PI/180);
 if(nuType==='OH')atom('attached-nu','O',nuX,nuY,1,2);
 else if(nuType==='OMe'){atom('attached-nu','O',nuX,nuY,0,2);atom('attached-me','R',nuX+110*Math.cos(-10*Math.PI/180),nuY+110*Math.sin(-10*Math.PI/180),0,0,'Me');bond('attached-nu','attached-me');}
 else if(nuType==='NH2')atom('attached-nu','N',nuX,nuY,2,1);
 else atom('attached-nu','R',nuX,nuY,0,0,'Me');
 bond('c','attached-nu');
 const shifts=[move(BD('nitro-n','ring3'),BD('ring2','ring3')),move(BD('ring1','ring2'),BD('c','ring1')),move(BD('c','lg'),LP('lg'))];
 const reverseShifts=[move(BD('nitro-n','ring3'),BD('ring3','ring4')),move(BD('ring4','ring5'),BD('c','ring5')),move(BD('c','lg'),LP('lg'))];
 const plans=['nitro-o2','nitro-o1'].flatMap(id=>[shifts,reverseShifts].map(path=>[move(LP(id),BD('nitro-n',id)),...path]));
 const [moves,...alternativeMoves]=plans;
 const product=apply(g,moves);
 // On rearomatization this carbon becomes trigonal: the retained group follows
 // the external bisector, giving 120 degrees to each ring bond.
 const retained=product.atoms.find(a=>a.id==='attached-nu');retained.x=300;retained.y=440;
 const methyl=product.atoms.find(a=>a.id==='attached-me');if(methyl){methyl.x=300+110*Math.cos(30*Math.PI/180);methyl.y=440+110*Math.sin(30*Math.PI/180);}
 if(flipped)for(const graph of [g,product]){for(const a of graph.atoms){a.x=600-a.x;a.y=440-a.y;}for(const b of graph.bonds)if(b.ringCenter){b.ringCenter.x=600-b.ringCenter.x;b.ringCenter.y=440-b.ringCenter.y;}}
 const free=product.atoms.find(a=>a.id==='lg');free.x=Math.max(...product.atoms.filter(a=>a.id!=='lg').map(a=>a.x))+220;free.y=220;
 LEAVING_BANK.push({id:`leaving-hard-${index+1}`,topic:'leaving',level:'hard',kind:'nitro-aromatic',lgType,start:g,product,moves,alternativeMoves,acceptor:'c',leaving:'lg',title:'Draw the curly arrow(s) for loss of the leaving group.',hint:'Start at a negatively charged nitro oxygen. Reform N=O, move the N=C π pair into the ring, shift the ring π pair, and send the C–halogen bond pair onto the halogen.',explanation:'Four electron-pair movements restore the aromatic ring and the nitro group as the halide leaves. Either negatively charged nitro oxygen can start the electron flow, and either side of the ring can carry the complete rearomatization sequence.',productLabel:'Aromatic Product + Halide'});
}
for(let i=0;i<20;i++){
 if([10,13,16,19].includes(i))makeNitroLeaving(i,i%2?'Br':'Cl',['OH','OMe','NH2','Me'][[10,13,16,19].indexOf(i)],i%2===1);
 else makeLeaving('hard',i,'collapse',i<10?['Cl','methoxide','water','amine','dimethylamine'][i%5]:['Br','methanol','methoxide','water','amine','Cl'][[11,12,14,15,17,18].indexOf(i)],['Ph','Et','iPr','Me'][i%4],['Et','Ph','Me','iPr'][(i+1)%4]);
}
globalThis.LEAVING_BANK=LEAVING_BANK;

;
/* leaving.js */
/* Uses the reviewed SVG labels, arrowheads, tail gaps and input controls from addition.js. */
function leavingDisplayGraph(g,showHalogenPairs=false){const graph=condensedMethoxyGraph(g);for(const a of graph.atoms){a.hideLonePairs=(!showHalogenPairs&&['F','Cl','Br','I'].includes(a.element))||(a.element!=='C'&&a.element!=='R'&&formal(graph,a)>0);if(a.element==='C'){a.skeletal=true;if(a.lp){a.displayCarbon='';a.pairPadding=18;}}a.arrowGap=a.skeletal?10:5;if(['Cl','Br','I'].includes(a.element))a.pairPadding=3;}const h=graph.atoms.find(a=>a.id==='lg-h'),o=graph.atoms.find(a=>a.id==='lg');if(h&&o&&!graph.bonds.some(b=>keyBond(b.a,b.b)==='c~lg')){h.hidden=true;o.condensedAlcohol=true;}return graph;}
function leavingLayout(q){
 if(cache.has(q.id))return cache.get(q.id);
 const start=layoutGraph(leavingDisplayGraph(q.start,['collapse','nitro-aromatic'].includes(q.kind)),7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]}),product=layoutGraph(leavingDisplayGraph(q.product,['collapse','nitro-aromatic'].includes(q.kind)),7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]});
 for(const a of start.atoms)start.sources.push({id:'origin:'+a.id,key:'origin:'+a.id,type:'atom',atom:a,x:a.x,y:a.y,angle:-Math.PI/2,label:'Start at '+(a.skeletal?'carbon':a.element)+' atom'});
 for(const c of start.charges.filter(c=>c.value>0))start.sources.push({id:'charge:'+c.owner,key:'charge:'+c.owner,type:'charge',atom:start.atoms.find(a=>a.id===c.owner),x:c.x,y:c.y,angle:-Math.PI/2,label:'Start at positive charge'});
 const routes=new Map(),bounds={...start.bounds};const include=p=>{const right=Math.max(bounds.x+bounds.w,p.x+24),bottom=Math.max(bounds.y+bounds.h,p.y+24);bounds.x=Math.min(bounds.x,p.x-24);bounds.y=Math.min(bounds.y,p.y-24);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;};
 const companions=[];
 // Bond shifts have one origin; route these first, then every equivalent lone pair
 // around the same reserved arrows. The result is independent of placement order.
 const moveGroups=new Map();for(const plan of answerMoveSets(q))for(let i=0;i<plan.length;i++){if(!moveGroups.has(i))moveGroups.set(i,[]);const group=moveGroups.get(i),m=plan[i];if(!group.some(other=>locKey(other.from)===locKey(m.from)&&locKey(other.to)===locKey(m.to)))group.push(m);}
 for(const group of [...moveGroups.values()].sort((a,b)=>(a[0].from.type==='lp')-(b[0].from.type==='lp'))){const samples=[];
  for(const m of group)for(const s of start.sources.filter(s=>s.key===locKey(m.from))){const t=start.targets.find(t=>t.key===targetForMove(q,m)),route=leavingRoute(start,s,t,q,companions);routes.set(s.id+'>'+t.key,route);samples.push(...visibleArrowSamples(route,s));for(const p of [route.start,...route.points,route.e,...route.wings])include(p);}
  companions.push(...samples);
 }
 product.plus={x:q.product.atoms.find(a=>a.id==='lg').x-110,y:220};
 const result={start,product,routes,bounds};cache.set(q.id,result);return result;
}
function leavingRoute(layout,source,target,q,companions=[]){
 const routingSource=source.type==='atom'||source.type==='charge'?{...source,type:'lp'}:source;
 const dest={...target,smoothBow:true,leadChoices:[24,38,55,80,120,180,260,320],endChoices:[28,42,60,90,140,220,280],arrowGap:9,avoidPoints:companions,startAngles:source.type==='lp'?[source.angle,source.angle-.75,source.angle+.75,source.angle-1.57,source.angle+1.57,source.angle-2.1,source.angle+2.1]:undefined,visibleRouteScore:r=>visibleAdditionBondScore(layout,source,r)+visibleLonePairScore(layout,source,r)+companionArrowScore(r,source,companions)};
 if(target.bond)dest.approachAngles=[Math.atan2(target.bond.ux,-target.bond.uy),Math.atan2(-target.bond.ux,target.bond.uy)];
 if(target.atom)dest.approachAngles=[-Math.PI/4,-3*Math.PI/4,Math.PI/4,3*Math.PI/4,-Math.PI/2,Math.PI/2,0,Math.PI];
 // Keep return arrows compact and clear of atom labels and charges.
 if(q.topic==='proton'&&source.key==='bond:'+keyBond('acid','proton')&&target.atom&&['O','N'].includes(target.atom.element)){
  const b=source.bond,normal={x:b.uy,y:-b.ux},neighbors=layout.bonds.filter(b=>b.a===target.atom.id||b.b===target.atom.id).map(b=>b.start.id===target.atom.id?b.end:b.start).filter(a=>a.id!=='proton');
  dest.leadChoices=[12,18,24,32,42,60,90];dest.endChoices=[12,18,24,32,42,60,90];
  const clearanceScore=dest.visibleRouteScore;dest.visibleRouteScore=r=>{const mid=visibleArrowSamples(r,source)[30],bow=Math.abs((mid.x-source.x)*normal.x+(mid.y-source.y)*normal.y);return clearanceScore(r)+Math.max(0,bow-28)*250;};
  const occupied=neighbors.reduce((sum,a)=>sum+(a.x-source.x)*normal.x+(a.y-source.y)*normal.y,0);
  if(neighbors.length&&Math.abs(occupied)>1){
   if((q.acidType==='iminium'?normal.y<0:occupied>0)){normal.x*=-1;normal.y*=-1;}
   const angle=Math.atan2(normal.y,normal.x),score=clearanceScore;
   dest.approachAngles=q.acidType==='iminium'?[source.x<target.x?(source.y>target.y?3*Math.PI/4:Math.PI):(source.y>target.y?Math.PI/4:0)]:[angle,angle-.45,angle+.45,angle-.85,angle+.85];
   dest.visibleRouteScore=r=>{const points=visibleArrowSamples(r,source),mid=points[Math.floor(60/2)],bow=(mid.x-source.x)*normal.x+(mid.y-source.y)*normal.y;return score(r)+points.reduce((sum,p)=>sum+Math.max(0,-((p.x-source.x)*normal.x+(p.y-source.y)*normal.y))*1000000,0)+Math.max(0,12-bow)*250+Math.max(0,bow-28)*250;};
  }
 }
 if(q.kind==='collapse'&&source.key==='bond:'+keyBond('c','lg')&&!target.atom?.condensedSuffix){const o=layout.atoms.find(a=>a.id==='o'),b=source.bond;let angle=Math.atan2(b.ux,-b.uy);if(Math.cos(angle)*(o.x-source.x)+Math.sin(angle)*(o.y-source.y)>0)angle+=Math.PI;dest.approachAngles=[-Math.PI/4,-3*Math.PI/4,Math.PI/4,3*Math.PI/4].filter(a=>Math.cos(a-angle)>.1);const score=dest.visibleRouteScore;dest.visibleRouteScore=r=>score(r)+visibleArrowSamples(r,source).reduce((sum,p)=>sum+Math.max(0,-((p.x-source.x)*Math.cos(angle)+(p.y-source.y)*Math.sin(angle)))*1000000,0);}
 const r=routeArrow(layout,routingSource,dest,q);r.points=Array.from({length:29},(_,i)=>bezier(r.start,r.c1,r.c2,r.e,(i+1)/30));return r;
}

;
/* addition.js */
'use strict';
const PRACTICE_BANK=globalThis.REARRANGEMENT_BANK||globalThis.PROTON_BANK||globalThis.LEAVING_BANK||ADDITION_BANK;
const $=id=>document.getElementById(id),done=new Set();let level='easy',index=0,placed=[],selected=null,drag=null,locked=false;
const questions=()=>PRACTICE_BANK.filter(q=>q.level===level),current=()=>questions()[index];
function tell(text,state='hint'){$('a-feedback').textContent=text;$('a-feedback').dataset.state=state;}
function additionMarkup(layout,q){return molecule(layout,q).replace(/class="bond"/g,'class="bond" stroke="#172532" stroke-width="2"').replace(/class="atom-label"/g,'class="atom-label" font-family="Arial,sans-serif" font-size="26" text-anchor="middle" dominant-baseline="central" fill="#172532"').replace(/class="lone-pair"/g,'class="lone-pair" fill="#172532"').replace(/class="charge-symbol"/g,'class="charge-symbol" stroke="#172532" stroke-width="1.5" fill="white"').replace(/<path d="M/g,'<path fill="none" d="M');}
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
function renderReaction(q,showArrows=true,interactive=true){const ls=additionLayout(q),left={...(['proton','rearrangement'].includes(q.topic)?ls.start.bounds:ls.bounds)};if(showArrows)for(const arrow of placed){const key=arrow.source.id+'>'+arrow.target.key;let route=ls.routes.get(key);if(!route){route=additionRoute(ls.start,arrow.source,arrow.target,q);ls.routes.set(key,route);}for(const p of [route.start,...route.points,route.e,...route.wings]){const right=Math.max(left.x+left.w,p.x+24),bottom=Math.max(left.y+left.h,p.y+24);left.x=Math.min(left.x,p.x-24);left.y=Math.min(left.y,p.y-24);left.w=right-left.x;left.h=bottom-left.y;}}const right=ls.product.bounds,anchor=['leaving','proton','rearrangement'].includes(q.topic)?220:ls.start.atoms.find(a=>a.id==='c').y,top=Math.max(anchor-left.y,anchor-right.y),bottom=Math.max(left.y+left.h-anchor,right.y+right.h-anchor),h=top+bottom+30,gap=70,w=left.w+gap+right.w;let markup=additionMarkup(ls.start,q)+(['leaving','rearrangement'].includes(q.topic)?'':`<text x="${ls.start.plus.x}" y="${ls.start.plus.y}" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-size="24" fill="#172532">+</text>`);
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


}
if(location.pathname.endsWith("/rearrangement.html")){
;
/* addition-bank.js */
/* One elementary nucleophilic addition step. Products are derived from electron-pair moves. */
const clone=x=>JSON.parse(JSON.stringify(x)),keyBond=(a,b)=>[a,b].sort().join('~');
const LP=id=>({type:'lp',id}),BD=(a,b)=>({type:'bond',a,b}),move=(from,to)=>({from,to});
function formal(g,a){if(a.element==='R')return 0;return {H:1,C:4,N:5,O:6,Cl:7,Br:7,I:7}[a.element]-2*a.lp-a.h-g.bonds.filter(b=>b.a===a.id||b.b===a.id).reduce((s,b)=>s+b.order,0);}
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
if(typeof module!=='undefined')module.exports={ADDITION_BANK,formal,apply,keyBond};

;
/* geometry.js */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pretty=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]).replace(/\+/g,'⁺');
const chemistryTopic=q=>q.chemistryTopic||q.topic;
const locKey=l=>l.type==='lp'?'lp:'+l.id:'bond:'+keyBond(l.a,l.b);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function labelWidth(text){return [...text].reduce((n,c)=>n+(/\d/.test(c)?9:/[()]/.test(c)?8:c===c.toLowerCase()?12:17),0)}
function chemicalText(text){return esc(text).replace(/(\d+)/g,'<tspan baseline-shift="sub" font-size="17">$1</tspan>')}
function orientedGroupLabel(label,neighborX,groupX){
 if(neighborX<=groupX)return label;
 return ({CH3:'H3C',CH2CH3:'CH3CH2',CH2CH2CH3:'CH3CH2CH2','CH(CH3)2':'(CH3)2HC'}[label]||label);
}
function rectRadius(a,dx,dy,pad=0){const len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;return Math.min(Math.abs(ux)>1e-6?((ux<0?a.left:a.right)+pad)/Math.abs(ux):Infinity,Math.abs(uy)>1e-6?(a.halfH+pad)/Math.abs(uy):Infinity)}
function bondLabelRadius(a,dx,dy){if(a.compactOxygenBond)return 1/Math.sqrt((dx/10.5)**2+(dy/12)**2)+3;return rectRadius(a,dx,dy,5);}
function bondSegments(b){if(b.ringCenter&&b.order===2){const mid={x:(b.start.x+b.end.x)/2,y:(b.start.y+b.end.y)/2},sign=((b.ringCenter.x-mid.x)*(-b.uy)+(b.ringCenter.y-mid.y)*b.ux)>0?1:-1,ox=-b.uy*7*sign,oy=b.ux*7*sign;const ta=b.start.skeletal?0:bondLabelRadius(b.start,b.ux,b.uy),tb=b.end.skeletal?0:bondLabelRadius(b.end,-b.ux,-b.uy);return [{a:{x:b.start.x+b.ux*ta,y:b.start.y+b.uy*ta},b:{x:b.end.x-b.ux*tb,y:b.end.y-b.uy*tb},off:0},{a:{x:b.start.x+b.ux*Math.max(12,ta+8)+ox,y:b.start.y+b.uy*Math.max(12,ta+8)+oy},b:{x:b.end.x-b.ux*Math.max(12,tb+8)+ox,y:b.end.y-b.uy*Math.max(12,tb+8)+oy},off:7*sign}];}const ta=b.start.skeletal?0:bondLabelRadius(b.start,b.ux,b.uy),tb=b.end.skeletal?0:bondLabelRadius(b.end,-b.ux,-b.uy);return(b.order===1?[0]:b.order===2?[-5,5]:[-7,0,7]).map(off=>({a:{x:b.start.x+b.ux*ta-b.uy*off,y:b.start.y+b.uy*ta+b.ux*off},b:{x:b.end.x-b.ux*tb-b.uy*off,y:b.end.y-b.uy*tb+b.ux*off},off}))}
function coreRadius(a,angle){if(a.skeletal)return a.arrowGap??6;const halfW=a.element.length===2?16:10,halfH=13,gap=a.arrowGap??3,dx=Math.cos(angle),dy=Math.sin(angle);return Math.min(Math.abs(dx)>1e-7?(halfW+gap)/Math.abs(dx):Infinity,Math.abs(dy)>1e-7?(halfH+gap)/Math.abs(dy):Infinity)}
function LPsvg(s){const dx=(s.orthogonal?-Math.round(Math.sin(s.angle)):-Math.sin(s.angle))*3.6,dy=(s.orthogonal?Math.round(Math.cos(s.angle)):Math.cos(s.angle))*3.6;return `<g class="lone-pair"><circle cx="${s.x-dx}" cy="${s.y-dy}" r="2.25"/><circle cx="${s.x+dx}" cy="${s.y+dy}" r="2.25"/></g>`}
function markRingBonds(g){for(const bond of g.bonds){const queue=[[bond.a]],seen=new Set([bond.a]);let path;while(queue.length&&!path){const p=queue.shift(),id=p.at(-1);for(const b of g.bonds){if(b===bond||b.a!==id&&b.b!==id)continue;const next=b.a===id?b.b:b.a;if(next===bond.b){path=[...p,next];break;}if(!seen.has(next)){seen.add(next);queue.push([...p,next]);}}}if(path){const atoms=path.map(id=>g.atoms.find(a=>a.id===id));bond.ringCenter={x:atoms.reduce((n,a)=>n+a.x,0)/atoms.length,y:atoms.reduce((n,a)=>n+a.y,0)/atoms.length};}}}
function layoutGraph(g,pairPadding=8.5,options={}){
g={...g,bonds:g.bonds.map(b=>({...b}))};markRingBonds(g);
const atoms=g.atoms.map(n=>{const a={...n};const neighbors=g.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>g.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a)));a.hSide=neighbors.reduce((s,n)=>s+n.x-a.x,0)>=0?-1:1;a.halfH=15;if(a.element==='R'){a.displayLabel=orientedGroupLabel(a.label,neighbors[0]?.x??a.x,a.x);a.left=a.right=labelWidth(a.displayLabel)/2}else{a.left=a.right=a.element.length===2?16:11;if(a.h){if(a.hSide<0)a.left+=a.h>1?29:20;else a.right+=a.h>1?29:20}}if(a.skeletal){a.left=a.right=a.halfH=0;}else if(a.displayCarbon){a.left=a.right=labelWidth(a.displayCarbon)/2;}if(a.condensedMe){a.condensedMeSide=neighbors.filter(n=>!n.hidden).some(n=>n.x>a.x+1)?-1:1;if(a.h&&!a.hAbove){a.hSide=-a.condensedMeSide;a.left=a.right=a.element.length===2?16:11;if(a.hSide<0)a.left+=a.h>1?29:20;else a.right+=a.h>1?29:20;}if(a.condensedMeSide<0)a.left=50;else a.right=50;}if(a.condensedSuffix){a.hSide=1;a.left=11;a.right=13+labelWidth(a.condensedSuffix);}if(a.condensedPrefix){a.hSide=-1;a.left=13+labelWidth(a.condensedPrefix);a.right=11;}if(a.hAbove){a.left=a.right=a.element.length===2?16:11;a.halfH=15;}if(a.condensedAlcohol){a.condensedMeSide=-1;a.left=50;a.right=33;}a.compactOxygenBond=options.compactOxygenBonds&&a.element==='O'&&!a.h&&!a.condensedMe&&!a.condensedAlcohol;a.charge=formal(g,n);a.directions=neighbors.map(n=>a.condensedAlcohol&&n.element==='H'?0:(a.condensedMe||a.condensedSuffix||a.condensedPrefix)&&n.hidden?(a.condensedMeSide<0||a.condensedPrefix?Math.PI:0):Math.atan2(n.y-a.y,n.x-a.x));if(a.h&&!a.skeletal&&!a.displayCarbon)a.directions.push(a.hAbove?(a.hLabelDy>0?Math.PI/2:-Math.PI/2):a.hSide<0?Math.PI:0);return a}).filter(a=>!a.hidden);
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
const ARROW_HEAD_LENGTH=20,ARROW_HEAD_HALF_WIDTH=8;
function routeArrow(l,s,target,q){
 // Reuse obstacle geometry for every candidate curve; none changes during routing.
 const pairs=l.sources.filter(a=>a.type==='lp'),otherPairs=pairs.filter(a=>a.id!==s.id),obstacles=l.bonds.map(b=>({key:b.key,segments:bondSegments(b)})),sourceSegments=s.bond?bondSegments(s.bond):[],condensedOwners=new Set(l.atoms.filter(a=>a.condensedMe).map(a=>a.id));
 const source=s,resonance=chemistryTopic(q)==='resonance';let best;const direct=Math.atan2(s.y-target.y,s.x-target.x);
 const hardResonance=chemistryTopic(q)==='resonance'&&q.level==='hard';
 const angles=target.approachAngles|| (target.atom?[direct,direct-.7,direct+.7,direct-1.2,direct+1.2,-Math.PI/2,Math.PI/2,0,Math.PI]:[Math.atan2(target.bond.ux,-target.bond.uy),Math.atan2(-target.bond.ux,target.bond.uy)]);
 const startDirections=s.type==='lp'?(target.startAngles||[s.angle,s.angle-.75,s.angle+.75]).map(a=>({x:Math.cos(a),y:Math.sin(a)})):[{x:s.bond.uy,y:-s.bond.ux},{x:-s.bond.uy,y:s.bond.ux}];
 for(const angle of angles){const out={x:Math.cos(angle),y:Math.sin(angle)},radius=target.atom?coreRadius(target.atom,angle):(target.arrowGap??(resonance?(target.bond.order===1?5:target.bond.order===2?10:12):2.5)),e={x:target.x+out.x*radius,y:target.y+out.y*radius};
 const leadChoices=target.leadChoices||(target.approachAngles?[50,92,160,240,320]:hardResonance?[38,58,82,108,135]:[32,50,70,92]),endChoices=target.endChoices||(target.approachAngles?[70,115,160,220,280]:hardResonance?[58,82,108,135]:[50,70,92,115]);
 for(const startDirection of startDirections)for(const lead of leadChoices)for(const endLead of endChoices){
 let startGap=resonance?(source.type==='lp'?7:5):0;if(resonance&&source.type==='bond')while(startGap<25&&sourceSegments.some(seg=>segmentDistance({x:source.x+startDirection.x*startGap,y:source.y+startDirection.y*startGap},seg.a,seg.b)<5-1e-8))startGap+=4;const s={...source,x:source.x+startDirection.x*startGap,y:source.y+startDirection.y*startGap};
 const c1={x:s.x+startDirection.x*lead,y:s.y+startDirection.y*lead},c2={x:e.x+out.x*endLead,y:e.y+out.y*endLead};let score=(lead+endLead)*.012;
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
 const tx=(e.x-c2.x)/endLead,ty=(e.y-c2.y)/endLead;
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
   const h=hydrogens[0],angle=Math.atan2(heavy[0].y-a.y,heavy[0].x-a.x),choices=[angle+2*Math.PI/3,angle-2*Math.PI/3],direction=choices.sort((x,y)=>Math.sin(y)-Math.sin(x))[0],length=dist(a,h);h.x=a.x+Math.cos(direction)*length;h.y=a.y+Math.sin(direction)*length;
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
 const display=acidDisplayGraph(g,false,true);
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
function acidSeparators(layout,graph){
 const ranges=['base','acid'].map(root=>{const ids=new Set(),queue=[root];while(queue.length){const id=queue.shift();if(ids.has(id))continue;ids.add(id);for(const b of graph.bonds)if(b.a===id||b.b===id)queue.push(b.a===id?b.b:b.a);}
 const atoms=layout.atoms.filter(a=>ids.has(a.id)),pairs=layout.sources.filter(s=>s.type==='lp'&&ids.has(s.owner)),charges=layout.charges.filter(c=>ids.has(c.owner));
 return {left:Math.min(...atoms.map(a=>a.x-a.left),...pairs.map(s=>s.x-6),...charges.map(c=>c.x-9)),right:Math.max(...atoms.map(a=>a.x+a.right),...pairs.map(s=>s.x+6),...charges.map(c=>c.x+9))};}).sort((a,b)=>a.left-b.left);
 layout.compounds=ranges;layout.plus={x:(ranges[0].right+ranges[1].left)/2,y:180};
}
function layouts(q){if(layoutCache.has(q.id))return layoutCache.get(q.id);const acid=chemistryTopic(q)==='acid',resonance=chemistryTopic(q)==='resonance',styled=acid||resonance,startGraph=acid?spaceAcidCompounds(acidDisplayGraph(q.start)):resonance?resonanceDisplayGraph(q.start):q.start,productGraph=acid?spaceAcidCompounds(acidDisplayGraph(q.product,true)):resonance?resonanceDisplayGraph(q.product,startGraph):q.product,options=styled?{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,cardinalPairs:true}:{},start=layoutGraph(startGraph,styled?7:8.5,options),product=layoutGraph(productGraph,styled?7:8.5,options),routes=new Map();if(chemistryTopic(q)==='acid'){acidSeparators(start,startGraph);acidSeparators(product,productGraph);}const all=[start.bounds,product.bounds];for(const s of start.sources){const m=sourceMoves(q,s)[0];if(!m)continue;const t=start.targets.find(t=>t.key===targetForMove(q,m));if(!t)throw Error('No target '+q.id);const r=routeArrow(start,s,t,q);routes.set(s.id+'>'+t.key,r);const pts=[s,...r.points,r.e];all.push({x:Math.min(...pts.map(p=>p.x))-15,y:Math.min(...pts.map(p=>p.y))-15,w:Math.max(...pts.map(p=>p.x))-Math.min(...pts.map(p=>p.x))+30,h:Math.max(...pts.map(p=>p.y))-Math.min(...pts.map(p=>p.y))+30})}let x=Math.min(...all.map(b=>b.x)),y=Math.min(...all.map(b=>b.y)),right=Math.max(...all.map(b=>b.x+b.w)),bottom=Math.max(...all.map(b=>b.y+b.h));if(acid){x=Math.min(0,x);right=Math.max(700,right);}const view={x,y,w:right-x,h:bottom-y};const result={start,product,routes,view};layoutCache.set(q.id,result);return result}
function molecule(l,q){let html='';for(const b of l.bonds)for(const segment of bondSegments(b))html+=`<line class="bond" x1="${segment.a.x}" y1="${segment.a.y}" x2="${segment.b.x}" y2="${segment.b.y}"/>`;

for(const a of l.atoms){if(a.skeletal)continue;if(a.displayCarbon){html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${esc(a.displayCarbon)}</text>`;continue;}if(a.element==='R'){html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${chemicalText(a.displayLabel||a.label)}</text>`}else{html+=`<text class="atom-label" x="${a.x}" y="${a.y}">${a.element}</text>`;if(a.condensedMe)html+=`<text class="atom-label" style="text-anchor:${a.condensedMeSide<0?'end':'start'}" x="${a.x+a.condensedMeSide*13}" y="${a.y}">Me</text>`;if(a.condensedAlcohol)html+=`<text class="atom-label" style="text-anchor:start" x="${a.x+13}" y="${a.y}">H</text>`;if(a.condensedPrefix)html+=`<text class="atom-label" style="text-anchor:end" x="${a.x-13}" y="${a.y}">${chemicalText(a.condensedPrefix)}</text>`;if(a.condensedSuffix)html+=`<text class="atom-label" style="text-anchor:start" x="${a.x+13}" y="${a.y}">${chemicalText(a.condensedSuffix)}</text>`;else if(!a.condensedPrefix&&a.hAbove)html+=`<text class="atom-label" x="${a.x}" y="${a.y+(a.hLabelDy??-29)}">H${a.h>1?`<tspan baseline-shift="sub" font-size="17">${a.h}</tspan>`:''}</text>`;else if(!a.condensedPrefix&&a.h)html+=`<text class="atom-label" style="text-anchor:${a.hSide<0?'end':'start'}" x="${a.x+a.hSide*13}" y="${a.y}">H${a.h>1?`<tspan baseline-shift="sub" font-size="17">${a.h}</tspan>`:''}</text>`}}
html+=l.sources.filter(s=>s.type==='lp').map(LPsvg).join('');html+=l.charges.map(c=>`<g class="charge-symbol" data-charge-owner="${esc(c.owner)}" role="img" aria-label="${c.value>0?'Positive':'Negative'} formal charge on ${esc(l.atoms.find(a=>a.id===c.owner).element)}"><circle cx="${c.x}" cy="${c.y}" r="8.5"/><path d="M${c.x-3.8} ${c.y} H${c.x+3.8}${c.value>0?` M${c.x} ${c.y-3.8} V${c.y+3.8}`:''}"/></g>`).join('');if(chemistryTopic(q)==='acid')html+=`<text class="reaction-plus" x="${l.plus?.x??295}" y="${l.plus?.y??180}">+</text>`;return html}
function relationArrow(acid){return `<svg viewBox="0 0 48 30" aria-hidden="true">${acid?'<path d="M4 10 H44 L36 4 M44 20 H4 L12 26" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="butt" stroke-linejoin="miter"/>':'<path d="M10 15 H38" fill="none" stroke="#111" stroke-width="1.8"/><path d="M3 15 L13 11 L11 15 L13 19 Z M45 15 L35 11 L37 15 L35 19 Z" fill="#111"/>'}</svg>`}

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
 const v=ls.view,acid=chemistryTopic(q)==='acid',gap=acid?0:130,total=2*v.w+gap,styled=acid||chemistryTopic(q)==='resonance',size=styled?`class="reaction-canvas practice-reaction acid-reaction" style="width:${acid?'100%':total*.82+'px'};height:${v.h*.82}px"`:'class="reaction-canvas"';
 const center=acid?ls.start.plus.y-v.y:v.h/2;
 const arrowX=acid&&ls.start.compounds&&ls.product.compounds?(ls.start.compounds[1].right-v.x+v.w+ls.product.compounds[0].left-v.x)/2:v.w+gap/2;
 // One shared coordinate system keeps bonds, electron arrows and separators together.
 const connector=relationArrow(acid).replace(/<svg[^>]*>/,`<g class="scheme-connector" transform="translate(${arrowX-28.8} ${center-18}) scale(1.2)" aria-hidden="true">`).replace('</svg>','</g>');
 $('drawing').innerHTML=`<svg ${size} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${v.h}" role="group" aria-label="${esc(q.title)}"><g id="board" transform="translate(${-v.x} ${-v.y})" role="group" aria-label="Starting structure: answer here">${startMarkup}</g>${connector}<g transform="translate(${v.w+gap-v.x} ${-v.y})" role="img" aria-label="Target structure">${molecule(ls.product,q)}</g></svg>`;
 $('product-drawing').innerHTML='';
}

;
/* leaving.js */
/* Uses the reviewed SVG labels, arrowheads, tail gaps and input controls from addition.js. */
function leavingDisplayGraph(g,showHalogenPairs=false){const graph=condensedMethoxyGraph(g);for(const a of graph.atoms){a.hideLonePairs=(!showHalogenPairs&&['F','Cl','Br','I'].includes(a.element))||(a.element!=='C'&&a.element!=='R'&&formal(graph,a)>0);if(a.element==='C'){a.skeletal=true;if(a.lp){a.displayCarbon='';a.pairPadding=18;}}a.arrowGap=a.skeletal?10:5;if(['Cl','Br','I'].includes(a.element))a.pairPadding=3;}const h=graph.atoms.find(a=>a.id==='lg-h'),o=graph.atoms.find(a=>a.id==='lg');if(h&&o&&!graph.bonds.some(b=>keyBond(b.a,b.b)==='c~lg')){h.hidden=true;o.condensedAlcohol=true;}return graph;}
function leavingLayout(q){
 if(cache.has(q.id))return cache.get(q.id);
 const start=layoutGraph(leavingDisplayGraph(q.start,['collapse','nitro-aromatic'].includes(q.kind)),7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]}),product=layoutGraph(leavingDisplayGraph(q.product,['collapse','nitro-aromatic'].includes(q.kind)),7,{compactOxygenBonds:true,tightPositiveOxygen:true,chargePairClearance:17,negativeChargeAbove:true,raisedNegativeCharges:true,cardinalPairs:true,chargePaddingChoices:[10.5,13,15.5,18,21,24,28,32]});
 for(const a of start.atoms)start.sources.push({id:'origin:'+a.id,key:'origin:'+a.id,type:'atom',atom:a,x:a.x,y:a.y,angle:-Math.PI/2,label:'Start at '+(a.skeletal?'carbon':a.element)+' atom'});
 for(const c of start.charges.filter(c=>c.value>0))start.sources.push({id:'charge:'+c.owner,key:'charge:'+c.owner,type:'charge',atom:start.atoms.find(a=>a.id===c.owner),x:c.x,y:c.y,angle:-Math.PI/2,label:'Start at positive charge'});
 const routes=new Map(),bounds={...start.bounds};const include=p=>{const right=Math.max(bounds.x+bounds.w,p.x+24),bottom=Math.max(bounds.y+bounds.h,p.y+24);bounds.x=Math.min(bounds.x,p.x-24);bounds.y=Math.min(bounds.y,p.y-24);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;};
 const companions=[];
 // Bond shifts have one origin; route these first, then every equivalent lone pair
 // around the same reserved arrows. The result is independent of placement order.
 const moveGroups=new Map();for(const plan of answerMoveSets(q))for(let i=0;i<plan.length;i++){if(!moveGroups.has(i))moveGroups.set(i,[]);const group=moveGroups.get(i),m=plan[i];if(!group.some(other=>locKey(other.from)===locKey(m.from)&&locKey(other.to)===locKey(m.to)))group.push(m);}
 for(const group of [...moveGroups.values()].sort((a,b)=>(a[0].from.type==='lp')-(b[0].from.type==='lp'))){const samples=[];
  for(const m of group)for(const s of start.sources.filter(s=>s.key===locKey(m.from))){const t=start.targets.find(t=>t.key===targetForMove(q,m)),route=leavingRoute(start,s,t,q,companions);routes.set(s.id+'>'+t.key,route);samples.push(...visibleArrowSamples(route,s));for(const p of [route.start,...route.points,route.e,...route.wings])include(p);}
  companions.push(...samples);
 }
 product.plus={x:q.product.atoms.find(a=>a.id==='lg').x-110,y:220};
 const result={start,product,routes,bounds};cache.set(q.id,result);return result;
}
function leavingRoute(layout,source,target,q,companions=[]){
 const routingSource=source.type==='atom'||source.type==='charge'?{...source,type:'lp'}:source;
 const dest={...target,smoothBow:true,leadChoices:[24,38,55,80,120,180,260,320],endChoices:[28,42,60,90,140,220,280],arrowGap:9,avoidPoints:companions,startAngles:source.type==='lp'?[source.angle,source.angle-.75,source.angle+.75,source.angle-1.57,source.angle+1.57,source.angle-2.1,source.angle+2.1]:undefined,visibleRouteScore:r=>visibleAdditionBondScore(layout,source,r)+visibleLonePairScore(layout,source,r)+companionArrowScore(r,source,companions)};
 if(target.bond)dest.approachAngles=[Math.atan2(target.bond.ux,-target.bond.uy),Math.atan2(-target.bond.ux,target.bond.uy)];
 if(target.atom)dest.approachAngles=[-Math.PI/4,-3*Math.PI/4,Math.PI/4,3*Math.PI/4,-Math.PI/2,Math.PI/2,0,Math.PI];
 // Keep return arrows compact and clear of atom labels and charges.
 if(q.topic==='proton'&&source.key==='bond:'+keyBond('acid','proton')&&target.atom&&['O','N'].includes(target.atom.element)){
  const b=source.bond,normal={x:b.uy,y:-b.ux},neighbors=layout.bonds.filter(b=>b.a===target.atom.id||b.b===target.atom.id).map(b=>b.start.id===target.atom.id?b.end:b.start).filter(a=>a.id!=='proton');
  dest.leadChoices=[12,18,24,32,42,60,90];dest.endChoices=[12,18,24,32,42,60,90];
  const clearanceScore=dest.visibleRouteScore;dest.visibleRouteScore=r=>{const mid=visibleArrowSamples(r,source)[30],bow=Math.abs((mid.x-source.x)*normal.x+(mid.y-source.y)*normal.y);return clearanceScore(r)+Math.max(0,bow-28)*250;};
  const occupied=neighbors.reduce((sum,a)=>sum+(a.x-source.x)*normal.x+(a.y-source.y)*normal.y,0);
  if(neighbors.length&&Math.abs(occupied)>1){
   if((q.acidType==='iminium'?normal.y<0:occupied>0)){normal.x*=-1;normal.y*=-1;}
   const angle=Math.atan2(normal.y,normal.x),score=clearanceScore;
   dest.approachAngles=q.acidType==='iminium'?[source.x<target.x?(source.y>target.y?3*Math.PI/4:Math.PI):(source.y>target.y?Math.PI/4:0)]:[angle,angle-.45,angle+.45,angle-.85,angle+.85];
   dest.visibleRouteScore=r=>{const points=visibleArrowSamples(r,source),mid=points[Math.floor(60/2)],bow=(mid.x-source.x)*normal.x+(mid.y-source.y)*normal.y;return score(r)+points.reduce((sum,p)=>sum+Math.max(0,-((p.x-source.x)*normal.x+(p.y-source.y)*normal.y))*1000000,0)+Math.max(0,12-bow)*250+Math.max(0,bow-28)*250;};
  }
 }
 if(q.kind==='collapse'&&source.key==='bond:'+keyBond('c','lg')&&!target.atom?.condensedSuffix){const o=layout.atoms.find(a=>a.id==='o'),b=source.bond;let angle=Math.atan2(b.ux,-b.uy);if(Math.cos(angle)*(o.x-source.x)+Math.sin(angle)*(o.y-source.y)>0)angle+=Math.PI;dest.approachAngles=[-Math.PI/4,-3*Math.PI/4,Math.PI/4,3*Math.PI/4].filter(a=>Math.cos(a-angle)>.1);const score=dest.visibleRouteScore;dest.visibleRouteScore=r=>score(r)+visibleArrowSamples(r,source).reduce((sum,p)=>sum+Math.max(0,-((p.x-source.x)*Math.cos(angle)+(p.y-source.y)*Math.sin(angle)))*1000000,0);}
 const r=routeArrow(layout,routingSource,dest,q);r.points=Array.from({length:29},(_,i)=>bezier(r.start,r.c1,r.c2,r.e,(i+1)/30));return r;
}

;
/* rearrangement-bank.js */
/* One adjacent 1,2 migration: the sigma-bond pair moves with H or Me. */
const REARRANGEMENT_BANK=[];
function makeRearrangement(level,index){
 const hydride=index%2===0,L=96,dx=L/2,dy=L*Math.sqrt(3)/2,g={atoms:[],bonds:[]};
 const atom=(id,element,x,y,h=0,label=element)=>g.atoms.push({id,element,x,y,h,lp:0,label}),bond=(a,b)=>g.bonds.push({a,b,order:1});
 const substituent=(id,parent,x,y,type)=>{
  if(type==='Ph'){const p=g.atoms.find(a=>a.id===parent);atom(id,'R',p.x+(x-p.x)*.75,p.y+(y-p.y)*.75,0,'Ph');bond(parent,id);return;}
  atom(id,'C',x,y,type==='Me'?3:type==='Et'?2:1);bond(parent,id);
  const p=g.atoms.find(a=>a.id===parent),angle=Math.atan2(y-p.y,x-p.x),directions=type==='Et'?[angle+(x<p.x?(y<p.y?-1:1):-1)*Math.PI/3]:[angle-Math.PI/3,angle+Math.PI/3];
  if(type!=='Me')for(let j=0;j<directions.length;j++){atom(id+'-'+j,'C',x+L*Math.cos(directions[j]),y+L*Math.sin(directions[j]),3);bond(id,id+'-'+j);}
 };
 atom('d','C',300,220);atom('c','C',300+L,220,1);bond('d','c');
 const variant=Math.floor(index/2),patterns={
  easy:[['Me','Me','Me'],['Me','Me','Et'],['Et','Me','Me'],['Me','Me','iPr'],['iPr','Me','Me']],
  moderate:[['Et','Me','Et'],['iPr','Me','Et'],['Et','Et','Me'],['Et','Et','Et'],['iPr','Me','iPr'],['iPr','Et','Me'],['iPr','Et','Et'],['iPr','Et','iPr'],['iPr','iPr','Et'],['iPr','iPr','iPr']],
  hard:[['Ph','Me','Me'],['Ph','Me','Et'],['Ph','Me','iPr'],['Ph','Et','Me'],['Ph','Et','Et'],['Ph','Et','iPr'],['Ph','iPr','Me'],['Ph','iPr','Et'],['Ph','iPr','iPr'],['Ph','Ph','Me']]
 },[r1,r2,r3]=patterns[level][variant%patterns[level].length];
 // Keep the skeletal framework on the standard 120-degree zigzag lattice.
 substituent('r1','d',300-dx,220-dy,r1);substituent('r2','d',300-dx,220+dy,r2);substituent('r3','c',300+L+dx,220+dy,r3);
 // An explicit migrating H/Me occupies the open sector as a compact labelled bond.
 const migrationLength=72;
 atom('m',hydride?'H':'C',300+migrationLength/2,220-migrationLength*Math.sqrt(3)/2,hydride?0:3);bond('d','m');
 const moves=[move(BD('d','m'),BD('c','m'))],product=apply(g,moves),m=product.atoms.find(a=>a.id==='m');m.x+=L;
 const competingMoves=[],decision=(level==='easy'?[0,1,2,4]:level==='moderate'?[0,1,2,3,5,6]:[0,1,3,4,6,7,9]).includes(variant)&&hydride;
 if(decision){
  // Expose an alternative adjacent C-H bond, without changing the formula.
  const a=g.atoms.find(a=>a.id==='r3'),p=product.atoms.find(a=>a.id==='r3');a.h--;p.h--;
  const h={id:'hAlt',element:'H',x:a.x-36,y:a.y+36*Math.sqrt(3),h:0,lp:0,label:'H'};
  g.atoms.push(h);product.atoms.push({...h});g.bonds.push({a:'r3',b:'hAlt',order:1});product.bonds.push({a:'r3',b:'hAlt',order:1});
  const preferred=level==='hard'?'tertiary benzylic':'tertiary',other=r3==='Me'?'primary':'secondary';
  competingMoves.push({move:move(BD('r3','hAlt'),BD('c','hAlt')),feedback:`That hydride shift leaves a ${other} carbocation on the other adjacent carbon. The competing migration gives the more stable ${preferred} carbocation.`});
  for(const id of ['r1','r2'])competingMoves.push({move:move(BD('d',id),BD('c',id)),feedback:`That ${g.atoms.find(a=>a.id===id).element==='R'?'phenyl':'alkyl'} shift leaves a secondary carbocation. The hydride shift gives the more stable ${preferred} carbocation.`});
  if(r3==='Et')competingMoves.push({move:move(BD('r3','r3-0'),BD('c','r3-0')),feedback:`That methyl shift leaves a primary carbocation. The competing migration gives the more stable ${preferred} carbocation.`});
 }
 const alternatives=[];if(!hydride)for(const a of g.atoms.filter(a=>a.id!=='m'&&a.element==='C'&&a.h===3&&g.bonds.some(b=>keyBond(b.a,b.b)===keyBond('d',a.id))))alternatives.push([move(BD('d',a.id),BD('c',a.id))]);
 const angle=[0,180,60,-60,120,-120,90,-90,30,-30][variant]*Math.PI/180;
 for(const graph of [g,product])for(const a of graph.atoms){const x=a.x-348,y=a.y-220;a.x=348+x*Math.cos(angle)-y*Math.sin(angle);a.y=220+x*Math.sin(angle)+y*Math.cos(angle);}
 REARRANGEMENT_BANK.push({id:`rearrangement-${level}-${index+1}`,topic:'rearrangement',level,kind:hydride?'hydride':'methyl',start:g,product,moves,alternativeMoves:alternatives,acceptor:'c',donor:'d',migrating:'m',benzylic:r1==='Ph',orientation:angle,competingMoves,decision,title:'Draw the curly arrow for the rearrangement.',productLabel:'Rearranged Carbocation',hint:'Start at the '+(hydride?'C–H':'migrating C–C')+' bond, then end at the adjacent positively charged carbon. The bond pair moves with '+(hydride?'H':'Me')+'.',explanation:'A 1,2-'+(hydride?'hydride':'methyl')+' shift transfers the '+(hydride?'C–H':'C–C')+' bond pair to the adjacent carbocation. The positive charge moves to the carbon that lost the group, giving a '+(r1==='Ph'?'tertiary benzylic':'tertiary')+' carbocation from a secondary carbocation.'+(decision?' Migration from the other side would give a less stable '+(r3==='Me'?'primary':'secondary')+' carbocation.':'')});
}
// Fresh practice order on each visit: retain a balanced bank without an alternating pattern.
function mixRearrangements(questions){
 const valid=items=>{let run=1,switches=0;for(let i=1;i<items.length;i++){
  if(items[i].orientation===items[i-1].orientation)return false;
  if(items[i].kind===items[i-1].kind){if(++run>3)return false;}else{run=1;switches++;}
 }return switches>=7&&switches<=13;};
 for(let attempt=0;attempt<1000;attempt++){
  const mixed=questions.slice();for(let i=mixed.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[mixed[i],mixed[j]]=[mixed[j],mixed[i]];}
  if(valid(mixed))return mixed;
 }
 return [0,7,12,4,19,9,2,17,6,14,11,1,16,8,5,18,3,13,10,15].map(i=>questions[i]);
}
for(const level of ['easy','moderate','hard']){
 const offset=REARRANGEMENT_BANK.length;for(let i=0;i<20;i++)makeRearrangement(level,i);
 const mixed=mixRearrangements(REARRANGEMENT_BANK.splice(offset));
 mixed.forEach((q,i)=>q.id=`rearrangement-${level}-${i+1}`);REARRANGEMENT_BANK.push(...mixed);
}
globalThis.REARRANGEMENT_BANK=REARRANGEMENT_BANK;

;
/* rearrangement.js */
/* Use the same reviewed labels, centred electron-pair heads and input controls. */
function rearrangementDisplayGraph(g,q){
 const graph=clone(g);
 for(const a of graph.atoms){if(a.element==='C'){a.skeletal=true;if(a.id==='m'){a.skeletal=false;a.displayCarbon='Me';}}a.arrowGap=a.skeletal?10:5;}
 // Equal visible line lengths, including the space reserved for explicit labels.
 // Use each original bond direction so angles and mapped frameworks stay intact.
 const byId=new Map(graph.atoms.map(a=>[a.id,a])),original=new Map(g.atoms.map(a=>[a.id,a])),visited=new Set(['d']),queue=['d'];
 const trim=(a,dx,dy)=>a.skeletal?0:rectRadius({left:a.displayCarbon||a.element==='R'?labelWidth(a.displayCarbon||a.label)/2:11,right:a.displayCarbon||a.element==='R'?labelWidth(a.displayCarbon||a.label)/2:11,halfH:15},dx,dy,5);
 while(queue.length){const id=queue.shift(),parent=byId.get(id),old=original.get(id);
  for(const bond of graph.bonds.filter(b=>b.a===id||b.b===id)){
   const childId=bond.a===id?bond.b:bond.a;if(visited.has(childId))continue;
   const child=byId.get(childId),oldChild=original.get(childId),length=Math.hypot(oldChild.x-old.x,oldChild.y-old.y),ux=(oldChild.x-old.x)/length,uy=(oldChild.y-old.y)/length,span=60+trim(parent,ux,uy)+trim(child,-ux,-uy);
   child.x=parent.x+ux*span;child.y=parent.y+uy*span;visited.add(childId);queue.push(childId);
  }
 }
 return graph;
}
function rearrangementLayout(q){
 if(cache.has(q.id))return cache.get(q.id);
 const options={cardinalPairs:true,chargePairClearance:17,chargePaddingChoices:[16,19,22,25]},start=layoutGraph(rearrangementDisplayGraph(q.start,q),7,options),product=layoutGraph(rearrangementDisplayGraph(q.product,q),7,options);
 const c=start.atoms.find(a=>a.id==='c'),charge=start.charges.find(a=>a.owner==='c');charge.x=c.x+19*Math.cos(q.orientation)+19*Math.sin(q.orientation);charge.y=c.y+19*Math.sin(q.orientation)-19*Math.cos(q.orientation);
 for(const a of start.atoms)start.sources.push({id:'origin:'+a.id,key:'origin:'+a.id,type:'atom',atom:a,x:a.x,y:a.y,angle:-Math.PI/2,label:'Start at '+(a.skeletal?'carbon':a.displayCarbon||a.element)+' atom'});
 for(const c of start.charges)start.sources.push({id:'charge:'+c.owner,key:'charge:'+c.owner,type:'charge',atom:start.atoms.find(a=>a.id===c.owner),x:c.x,y:c.y,angle:-Math.PI/2,label:'Start at positive charge'});
 const routes=new Map(),bounds={...start.bounds};
 for(const m of answerMoveSets(q).flat()){const source=start.sources.find(s=>s.key===locKey(m.from)),target=start.targets.find(t=>t.key===targetForMove(q,m)),key=source.id+'>'+target.key;if(routes.has(key))continue;const route=rearrangementRoute(start,source,target,q);routes.set(key,route);for(const p of [route.start,...route.points,route.e,...route.wings]){const right=Math.max(bounds.x+bounds.w,p.x+24),bottom=Math.max(bounds.y+bounds.h,p.y+24);bounds.x=Math.min(bounds.x,p.x-24);bounds.y=Math.min(bounds.y,p.y-24);bounds.w=right-bounds.x;bounds.h=bottom-bounds.y;}}
 const result={start,product,routes,bounds};cache.set(q.id,result);return result;
}

// Judge the displayed shaft, including the centered arrowhead join.
// A single arch must turn consistently and have no tight corner or cusp.
function rearrangementCurvePenalty(route,source){
 const g=additionHeadGeometry(lonePairTailGap(route,source));let sign=0,penalty=0;
 for(let i=0;i<=24;i++){
  const t=i/24,u=1-t,dx=3*(u*u*(g.a.x-g.s.x)+2*u*t*(g.joinControl.x-g.a.x)+t*t*(g.base.x-g.joinControl.x)),dy=3*(u*u*(g.a.y-g.s.y)+2*u*t*(g.joinControl.y-g.a.y)+t*t*(g.base.y-g.joinControl.y)),ddx=6*(u*(g.joinControl.x-2*g.a.x+g.s.x)+t*(g.base.x-2*g.joinControl.x+g.a.x)),ddy=6*(u*(g.joinControl.y-2*g.a.y+g.s.y)+t*(g.base.y-2*g.joinControl.y+g.a.y)),cross=dx*ddy-dy*ddx,speed=Math.hypot(dx,dy),radius=speed**3/(Math.abs(cross)||1e-9);
  if(Math.abs(cross)>1e-5){if(sign&&Math.sign(cross)!==sign)penalty+=1e9;sign=Math.sign(cross);}
  penalty+=Math.max(0,16-radius)*1e7+Math.max(0,5-speed)*1e8;
 }
 return penalty;
}
function rearrangementRoute(layout,source,target,q){
 if(source.type!=='bond'||!goodArrow(q,{source,target}))return incorrectArrowRoute(layout,source,target,{headLength:12,headHalfWidth:4.8,bends:[40,65,90,110]});
 // The tail belongs to the migrating sigma bond, not to either carbon vertex.
 // Depart perpendicular to its midpoint before arching toward the carbocation.
 const normal={x:source.bond.uy,y:-source.bond.ux};let best;
 for(const side of [-1,1])for(const tilt of [-Math.PI/2,-Math.PI/3,-Math.PI/4,0,Math.PI/4,Math.PI/3,Math.PI/2])for(const lead of [18,28,42,60,85,120])for(const endLead of [18,28,42,60,85,120])for(let turn=0;turn<12;turn++){
  const start={x:source.x+normal.x*side*8.6,y:source.y+normal.y*side*8.6},angle=turn*Math.PI/6,radius=target.atom?coreRadius(target.atom,angle):9,e={x:target.x+Math.cos(angle)*radius,y:target.y+Math.sin(angle)*radius},c1={x:start.x+(normal.x*Math.cos(tilt)-normal.y*Math.sin(tilt))*side*lead,y:start.y+(normal.x*Math.sin(tilt)+normal.y*Math.cos(tilt))*side*lead},c2={x:e.x+Math.cos(angle)*endLead,y:e.y+Math.sin(angle)*endLead};
  const chord={x:e.x-start.x,y:e.y-start.y},side1=chord.x*(c1.y-start.y)-chord.y*(c1.x-start.x),side2=chord.x*(c2.y-start.y)-chord.y*(c2.x-start.x);if(side1*side2<0)continue;
  const route={start,c1,c2,e,headLength:12,headHalfWidth:4.8},points=visibleArrowSamples(route,source,60),arch=Math.max(...points.slice(0,61).map(p=>segmentDistance(p,points[0],points[60]))),length=points.slice(0,61).reduce((n,p,i,a)=>n+(i?dist(p,a[i-1]):0),0),clearance=visibleAdditionBondScore(layout,source,route)+visibleLonePairScore(layout,source,route),score=clearance*1e12+rearrangementCurvePenalty(route,source)+Math.max(0,12-arch)*500+length+(lead+endLead)*.1;
  if(!best||score<best.score)best={...route,score};
 }
 best.points=Array.from({length:29},(_,i)=>bezier(best.start,best.c1,best.c2,best.e,(i+1)/30));const head=additionHeadGeometry(lonePairTailGap(best,source));best.wings=[head.left,head.right];return best;
}

;
/* addition.js */
'use strict';
const PRACTICE_BANK=globalThis.REARRANGEMENT_BANK||globalThis.PROTON_BANK||globalThis.LEAVING_BANK||ADDITION_BANK;
const $=id=>document.getElementById(id),done=new Set();let level='easy',index=0,placed=[],selected=null,drag=null,locked=false;
const questions=()=>PRACTICE_BANK.filter(q=>q.level===level),current=()=>questions()[index];
function tell(text,state='hint'){$('a-feedback').textContent=text;$('a-feedback').dataset.state=state;}
function additionMarkup(layout,q){return molecule(layout,q).replace(/class="bond"/g,'class="bond" stroke="#172532" stroke-width="2"').replace(/class="atom-label"/g,'class="atom-label" font-family="Arial,sans-serif" font-size="26" text-anchor="middle" dominant-baseline="central" fill="#172532"').replace(/class="lone-pair"/g,'class="lone-pair" fill="#172532"').replace(/class="charge-symbol"/g,'class="charge-symbol" stroke="#172532" stroke-width="1.5" fill="white"').replace(/<path d="M/g,'<path fill="none" d="M');}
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
function renderReaction(q,showArrows=true,interactive=true){const ls=additionLayout(q),left={...(['proton','rearrangement'].includes(q.topic)?ls.start.bounds:ls.bounds)};if(showArrows)for(const arrow of placed){const key=arrow.source.id+'>'+arrow.target.key;let route=ls.routes.get(key);if(!route){route=additionRoute(ls.start,arrow.source,arrow.target,q);ls.routes.set(key,route);}for(const p of [route.start,...route.points,route.e,...route.wings]){const right=Math.max(left.x+left.w,p.x+24),bottom=Math.max(left.y+left.h,p.y+24);left.x=Math.min(left.x,p.x-24);left.y=Math.min(left.y,p.y-24);left.w=right-left.x;left.h=bottom-left.y;}}const right=ls.product.bounds,anchor=['leaving','proton','rearrangement'].includes(q.topic)?220:ls.start.atoms.find(a=>a.id==='c').y,top=Math.max(anchor-left.y,anchor-right.y),bottom=Math.max(left.y+left.h-anchor,right.y+right.h-anchor),h=top+bottom+30,gap=70,w=left.w+gap+right.w;let markup=additionMarkup(ls.start,q)+(['leaving','rearrangement'].includes(q.topic)?'':`<text x="${ls.start.plus.x}" y="${ls.start.plus.y}" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-size="24" fill="#172532">+</text>`);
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


}