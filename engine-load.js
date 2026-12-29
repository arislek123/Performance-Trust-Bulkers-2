import {chartMetadata} from './chart-data.js?v=20261229-duke-ii';

const positive=n=>typeof n==='number'&&Number.isFinite(n)&&n>0;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(n,d=0)=>Number(n).toLocaleString('en-GB',{minimumFractionDigits:d,maximumFractionDigits:d});
export const loadDiagramBasis={
 book:'MAN B&W Project Guide — Engine Layout and Load Diagram',
 section:'§2.04, Fig. 2.04.01 (With VIT), document 1986032-6.1; §2.05, Fig. 2.05.01, document 1985473-0.1',
 scope:'The cited sections expressly cover S/L70MC-C, S/L60MC-C and S50MC-C. The source copy is the S50MC-C7 Project Guide, 6th edition, January 2009.',
 construction:'Standard case A = M. Knee speed = 96.7% of A, from the stated 3.3% A construction offset. Line 4: P/P_A = (n/n_A)² / 0.967. Line 5: P/P_A = n/n_A. Line 7: P/P_A = 1. Line 3: n/n_A = 1.05.',
 qualification:'Standard MAN reference, scaled to the shop-test rating; not the approved load diagram for this installation. Installed tuning, reference point A, torsional restrictions and any barred speed range remain unverified. No engine-load alarm or Accepted status is generated from this overlay.'
};

// Enable only an explicitly checked engine family and installed VIT configuration.
export function hasEngineLoad(profile){return ((profile?.id==='KAPSALI'&&profile.family==='S70MC-C')||(profile?.engineLoadBasis?.verifiedVIT===true&&profile.family===profile.engineLoadBasis.engineFamily&&['S50MC-C','S70MC-C'].includes(profile.family)))&&positive(profile.referenceMcrKW)&&positive(profile.mcrRpm);}

export function engineLoadSummary(profile){
 return hasEngineLoad(profile)?'MAN standard · With VIT · reference only':'';
}

export function standardLoadBoundary(speedRatio){
 return Math.min(speedRatio*speedRatio/0.967,speedRatio,1);
}

const reportDate=v=>typeof v==='number'&&Number.isFinite(v)?new Date(Date.UTC(1899,11,30)+v*86400000).toISOString().slice(0,10):String(v??'');

const sample=(from,to,count,fn)=>Array.from({length:count},(_,i)=>{const x=from+(to-from)*i/(count-1);return {x,y:fn(x)}});

export function engineLoadModel({profile,reference=null,point=null,history=[],prediction=null}={}){
 if(!hasEngineLoad(profile))return null;
 const power=profile.referenceMcrKW,rpm=profile.mcrRpm;
 const valid=p=>positive(p?.rpm)&&positive(p?.power);
 const trials=(reference?.points||[]).filter(valid),current=valid(point)?point:null,previous=history.filter(valid);
 const observed=[...trials,...previous,...(current?[current]:[])];
 const xmin=observed.length?Math.min(rpm*.5,...observed.map(p=>p.rpm*.92)):rpm*.5;
 const xmax=Math.max(rpm*1.1,...observed.map(p=>p.rpm*1.05));
 const ymax=Math.max(power*1.2,...observed.map(p=>p.power*1.12));
 const knee=rpm*.967,right=rpm*1.05;
 const torque=sample(xmin,knee,101,n=>power*(n/rpm)**2/.967);
 // Do not infer the installed optimising point from the VIT breakpoint or Pmax.
 const series=[
  {name:'MAN line 4 · torque/speed reference',kind:'engine-reference',color:'#5c7380',marker:null,line:true,points:torque},
  {name:'MAN line 5 · MEP reference',kind:'engine-reference',color:'#5c7380',marker:null,line:true,points:[{x:knee,y:power*.967},{x:rpm,y:power}]},
  {name:'MAN line 7 · continuous-power reference',kind:'engine-reference',color:'#5c7380',marker:null,line:true,points:[{x:rpm,y:power},{x:right,y:power}]},
  {name:'MAN line 3 · speed reference',kind:'engine-reference',color:'#5c7380',marker:null,line:true,points:[{x:right,y:0},{x:right,y:power}]}
 ];
 if(prediction&&trials.length>=2){const to=Math.max(...trials.map(p=>p.rpm));if(to>xmin)series.push({name:'Sea-trial prediction · cubic estimate',kind:'prediction',color:'#0a8c76',marker:null,line:true,dashed:true,curve:{k:prediction.k,exponent:3,from:xmin,to},points:sample(xmin,to,121,prediction.predict)});}
 if(previous.length)series.push({name:'Previous reports',kind:'history',color:'#b4c4cc',marker:'circle',line:false,points:previous.map(p=>({x:p.rpm,y:p.power,label:reportDate(p.date)}))});
 if(trials.length)series.push({name:profile.id+' sea trials',kind:'reference',color:'#0a8c76',marker:'square',line:false,points:trials.map(p=>({x:p.rpm,y:p.power,label:p.test}))});
 series.push({name:'Shop-test rating M · standard A = M',kind:'rating',color:'#173f50',marker:'circle',line:false,points:[{x:rpm,y:power,label:'M · '+fmt(rpm,1)+' rpm / '+fmt(power,2)+' kW'}]});
 if(current)series.push({name:profile.id+' selected report',kind:'measurement',color:'#1c5679',marker:'circle',line:false,points:[{x:current.rpm,y:current.power,label:reportDate(current.date)} ]});
 const area=[{x:xmin,y:0},...torque,{x:rpm,y:power},{x:right,y:power},{x:right,y:0}];
 return {version:1,title:'Engine load diagram · '+profile.id,xLabel:'Engine speed (rpm)',yLabel:'Power (kW)',unit:'kW',
  axes:{xmin,xmax,ymin:0,ymax,xTicks:Array.from({length:7},(_,i)=>{const value=xmin+(xmax-xmin)*i/6;return {value,label:fmt(value,1)}}),yTicks:Array.from({length:7},(_,i)=>{const value=ymax*i/6;return {value,label:fmt(value)}})},
  series,limits:[],areas:[{color:'#edf3f5',points:area}],rating:{rpm,power},
  notes:[engineLoadSummary(profile),loadDiagramBasis.book+'; '+loadDiagramBasis.section,loadDiagramBasis.scope,loadDiagramBasis.construction,loadDiagramBasis.qualification,
   ...(profile.engineLoadBasis?.notes||[
    'VIT fitted: Kapsali ME SHOP TEST.PDF, PDF p.21 (VIT index) and pp.23–29 (V.I.T control air / VIT index).',
    'Reference rating: '+fmt(power/.73549875)+' PS × 0.73549875 = '+power+' kW at '+rpm+' rpm, shop-test PDF pp.20–21. ENG-004 layout power '+profile.mcrKW+' kW is retained separately; difference '+fmt(profile.mcrKW-power,2)+' kW.'
   ]),
   'Sea trials: '+(reference?.document||'not supplied')+', PDF pp. '+(reference?.page||'—')+'. Reported measured rpm / power pairs retained.',
   'Report point: measured engine rpm and labelled Effective Power (kW). Declared engine-load percentage is not used to calculate power.',
   'Trial brake power and report effective power are shown as reported; their measurement bases have not been independently reconciled.',
   'No invented heavy-running / light-running margin, optimising point O, overload envelope or barred speed range is plotted.',
   ...(reference?.conversionNote?[reference.conversionNote]:[]),...(reference?.notes||[])]};
}

export function engineLoadChart({profile,reference=null,point=null,history=[],prediction=null,width=980,height=470,id='engine-load-plot'}={}){
 const model=engineLoadModel({profile,reference,point,history,prediction});if(!model)return '';
 const W=Math.max(300,Math.round(width)),H=Math.max(240,Math.round(height)),small=W<540;
 const L=small?55:76,R=small?15:32,T=36,B=48,pw=W-L-R,ph=H-T-B,a=model.axes;
 const x=n=>L+(n-a.xmin)/(a.xmax-a.xmin)*pw,y=n=>T+ph-(n-a.ymin)/(a.ymax-a.ymin)*ph;
 const path=pts=>pts.map((p,i)=>(i?'L':'M')+x(p.x).toFixed(3)+','+y(p.y).toFixed(3)).join(' ');
 const clip=esc(id)+'-clip';
 let svg=`<svg class="chart propulsion-chart engine-load-chart" viewBox="0 0 ${W} ${H}" height="${H}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="${esc(profile.id)} engine load diagram: MAN standard reference, sea trials and selected report"><title>${esc(model.title)}</title><desc>MAN standard With VIT reference, scaled to the shop-test rating. Not the approved diagram for this installation. Squares: measured sea trials. Blue circle: selected ENG-004 report. No operational verdict.</desc><defs><clipPath id="${clip}"><rect x="${L}" y="${T}" width="${pw}" height="${ph}"/></clipPath></defs>`;
 for(const tick of a.yTicks)svg+=`<line class="tick" x1="${L}" x2="${W-R}" y1="${y(tick.value)}" y2="${y(tick.value)}"/><text x="${L-8}" y="${y(tick.value)+4}" text-anchor="end">${fmt(tick.value)}</text>`;
 for(const [i,tick] of a.xTicks.entries())if(!small||i%2===0)svg+=`<line class="tick" x1="${x(tick.value)}" x2="${x(tick.value)}" y1="${T}" y2="${H-B}"/><text x="${x(tick.value)}" y="${H-B+20}" text-anchor="${i===0?'start':i===a.xTicks.length-1?'end':'middle'}">${tick.label}</text>`;
 svg+=`<text class="label" x="${L}" y="17">Power (kW)</text><text class="label" x="${W-R}" y="17" text-anchor="end">${small?'MAN reference':'MAN standard · With VIT · reference only'}</text><text class="label" x="${L+pw/2}" y="${H-7}" text-anchor="middle">Engine speed (rpm)</text><g clip-path="url(#${clip})">`;
 for(const area of model.areas)svg+=`<path d="${path(area.points)} Z" fill="${area.color}" fill-opacity="0.9"/>`;
 for(const s of model.series){
  if(s.line)svg+=`<path class="${s.kind==='prediction'?'propulsion-prediction ':''}engine-${s.kind}" d="${path(s.points)}" fill="none" stroke="${s.color}" stroke-width="${s.kind==='prediction'?2.4:2}"${s.dashed?' stroke-dasharray="6 5"':''}><title>${esc(s.name)}</title></path>`;
  if(!s.marker)continue;
  s.points.forEach(p=>{const title=esc(s.name+' · '+(p.label||'')+' · '+fmt(p.x,2)+' rpm · '+fmt(p.y,2)+' kW');
   svg+=`<g class="${s.kind==='reference'?'engine-trial':s.kind==='measurement'?'engine-report':''}"><title>${title}</title>`;
   if(s.kind==='measurement')svg+=`<circle cx="${x(p.x)}" cy="${y(p.y)}" r="12" fill="#1c5679" opacity=".1"/>`;
   if(s.marker==='square')svg+=`<rect x="${x(p.x)-4.5}" y="${y(p.y)-4.5}" width="9" height="9" fill="white" stroke="${s.color}" stroke-width="2"/>`;
   else svg+=`<circle class="${s.kind==='measurement'?'measurement':''}" cx="${x(p.x)}" cy="${y(p.y)}" r="${s.kind==='measurement'?6:4.5}" fill="${s.color}" stroke="white" stroke-width="1.7"/>`;
   if(s.kind==='rating')svg+=`<text x="${x(p.x)-9}" y="${y(p.y)-11}" text-anchor="end">M · SMCR</text>`;
   if(s.kind==='measurement'&&!small){const left=p.x>a.xmin+(a.xmax-a.xmin)*.7;svg+=`<text x="${x(p.x)+(left?-13:13)}" y="${y(p.y)+20}" text-anchor="${left?'end':'start'}">ENG-004 · ${fmt(p.x,1)} rpm / ${fmt(p.y)} kW</text>`;}
   svg+='</g>';
  });
 }
 if(!small){
  const q=model.rating;
  svg+=`<text x="${x(q.rpm*.76)}" y="${y(q.power*.73)}">4 · Torque / speed</text><text x="${x(q.rpm*1.047)-8}" y="${y(q.power*.52)}" text-anchor="end">3 · Speed</text><text x="${x(q.rpm*.91)}" y="${y(q.power*1.04)}">5 · MEP</text><text x="${x(q.rpm*1.048)}" y="${y(q.power*1.08)}" text-anchor="end">7 · Power</text>`;
 }
 return svg+'</g>'+`<rect class="propulsion-frame" x="${L}" y="${T}" width="${pw}" height="${ph}" fill="none"/>`+chartMetadata(model)+'</svg>';
}

