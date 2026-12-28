import {applyMonitoringLimits,monitoringDefinitions,monitoringEvidence} from './monitoring-limits.js?v=20261227-kapsali-clean-chart';
import {applyReferenceScreening} from './reference-screen.js?v=20261227-kapsali-clean-chart';
// Evaluations use the scope of the cited document, never a nearest-load value alone.
import {sfocTolerance} from './extended-checks.js?v=20261227-kapsali-clean-chart';
export const ruleRevision='SHOP-MONITORING-2026-12-27';
const mc='https://www.scribd.com/document/772561447/Vol-I-Operation-50-108MCC-Edditon-4-Rev1';
const meb='https://www.scribd.com/document/940024047/ME-B-English';
const mec='https://www.scribd.com/document/341291115/Vol-1-50-108-ME-pdf';
const modern='https://www.scribd.com/document/696360724/ME-Operational-Manual-MANB-W-7S70MC-C';
const guide='https://www.easymanua.ls/man/bandw-s50me-b9-3-tii/manual';
const source=(kind,basis,url)=>({kind,basis,label:basis,...(url?{url}:{})});
export const manSources={
 balance:source('MAN operating guidance','MAN B&W, Volume I – Operation, 50–108MC/MC-C; §706-02 ed.0002, pp.2–3/14',mc),
 compression:source('MAN training guidance','MAN Diesel & Turbo, Engine Performance, 07.06.2018; slide 48 (cylinder balancing)','https://www.scribd.com/document/934230086/01-Engine-Performance-Analysis'),
 exhaust:source('Configured monitoring tolerance','MAN B&W, Volume I – Operation, 50–108MC/MC-C; §701-02 ed.0009, pp.11–12/17; user-selected monitoring ±50°C',mc),
 riseMC:source('MAN operating guidance','MAN B&W, Volume I – Operation, 50–108MC/MC-C; §706-02 ed.0002, p.3/14',mc),
 riseME:source('MAN operating guidance','MAN B&W, ME-B Instructions; Evaluation of Records, 6345-0310-0002, §2.1.4, p.3/14',meb),
 riseMEC:source('Revision-dependent guidance','MAN B&W, Volume I – Operation, 50–108ME, §706-02 ed.0001 (35 bar); MC-C Volume I, §706-02 ed.0005, p.3/11 (ME/ME-C: 40 bar)',modern),
 filter:source('MAN maintenance guidance','MAN B&W, ME-B Instructions; Evaluation of Records, 6345-0310-0002, §3.1.3, p.9/14',meb),
 cooler:source('MAN maintenance guidance','MAN B&W, ME-B Instructions; Evaluation of Records, 6345-0310-0002, §4, pp.10–12/14',meb),
 fuel:source('MAN maintenance guidance','MAN B&W, ME-B Instructions; Evaluation of Records, 6345-0310-0002, §2.1.5, pp.3–4/14',meb),
 scav:source('Installed alarm required','MAN B&W, Guidance Value Automation, §701-02 (MC/MC-C: ed.0009; ME-C: ed.0010) / 7045-0100-0007 (ME-B), TE8609: 55°C alarm, 65°C slowdown; Influence of ambient temperature conditions (2024), p.19: 65°C alarm',mc),
 backPressure:source('MAN design-condition guidance','MAN B&W, S50ME-B9.3-TII Project Guide; §15.05 p.1/3, printed p.247 (MC/MC-C/ME/ME-C/ME-B scope)',guide+'?p=247'),
 oilMC:source('MAN normal-service guidance','MAN B&W, Volume I – Operation, 50–108MC/MC-C; §701-02 ed.0009, pp.1,3–4/17, PT8108',mc),
 oilTemp:source('MAN normal-service guidance','MAN B&W, S50ME-B9.3-TII Project Guide; §8.05 p.1/5, printed p.179',guide+'?p=179'),
 speed:source('MAN conditional speed guidance','MAN B&W, S50ME-B9.3-TII Project Guide; §2.04 p.2/9, printed p.35 (MC/MC-C/ME/ME-C/ME-B scope)',guide+'?p=35'),
 water:source('MAN design reference','MAN B&W, S50ME-B9.3-TII Project Guide; §11.03 p.2/3 (p.208), §12.04 p.1/1 (p.214)',guide+'?p=214'),
 ambient:source('MAN design reference','MAN B&W, S50ME-B9.3-TII Project Guide; §12.04 p.1/1, printed p.214',guide+'?p=214'),
 sfoc:source('MAN contractual guarantee guidance','MAN B&W, S50ME-B9.3-TII Project Guide; §2.08 p.1/2, printed p.46',guide+'?p=46'),
 reference:source('Unverified comparison tolerance','No validated average-versus-shop-test tolerance supplied'),
 configured:source('User-selected monitoring tolerance','Performance Tool setting — user-selected cylinder pump-index tolerance ±3'),
 vessel:source('Vessel-supplied limit','Installed engine / turbocharger manual or alarm list — document required')
};
const num=v=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v))?Number(v):null;
const norm=v=>String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
export function engineGroup(p){return ['S50MC-C','S70MC','S70MC-C'].includes(p?.family)?'MC':['S50ME-B','S60ME-C'].includes(p?.family)?'ME':null;}
export function engineMatches(report){
 const family=norm(report.profile?.family),stated=norm(report.engine),match=stated.match(/S\d{2}(?:ME[BC]?|MCC?)/);
 return !!family&&match?.[0]===family;
}
export function policyRules(p){return {monitorPmaxPercent:5,monitorPcompPercent:5,monitorEgtRise:50,monitorSfocPercent:5,monitorScavDrop:10,pi:null,pmax:null,pcomp:null,egt:null,scavDeviation:null,cylPi:.5,cylPmax:3,cylPcomp:3,cylEgt:50,cylFuelIndex:3,drop:150,fuelIndex:110,riseMax:engineGroup(p)==='MC'?35:p?.family==='S50ME-B'?40:null,approachPercent:50};}
export function migrateFleetRules(state,profiles){if(state.ruleRevision!==ruleRevision){for(const [id,p] of Object.entries(profiles))state.rules[id]={...(state.rules[id]||{}),...policyRules(p)};state.ruleRevision=ruleRevision;}return state;}
export function oilGuidance(p){return {S50MCC:[2,2.3,1.6],S70MC:[2.1,2.4,1.7],S70MCC:[2.2,2.5,1.8],S50MEB:[1.8,2.4,1.6],S60MEC:[2.1,2.4,1.7]}[norm(p?.family)]||null;}
function oilEvidence(p,sensor='PT8108'){
 return engineGroup(p)==='MC'?source('MAN normal-service guidance','MAN B&W, Volume I – Operation, 50–108MC/MC-C; §701-02 ed.0009, pp.1,3–4/17, '+sensor,mc):p.family==='S50ME-B'?source('MAN normal-service guidance','MAN B&W, ME-B Instructions; Guidance Value Automation, 7045-0100-0007, pp.1–3/13, '+sensor,meb):source('MAN normal-service guidance','MAN B&W, Volume I – Operation, 50–108ME; §701-02 ed.0010, pp.1,3–4/19, '+sensor,mec);
}
export function cylinderEvidence(p,id){
 if(id==='fuelIndex')return manSources.configured;
 if(id==='pcomp')return manSources.compression;
 if(id==='egt')return p.family==='S50ME-B'?source('Configured monitoring tolerance','MAN B&W, ME-B Instructions; Guidance Value Automation, 7045-0100-0007, pp.8–9/13, TC8702; user-selected monitoring ±50°C',meb):p.family==='S60ME-C'?source('Configured monitoring tolerance','MAN B&W, Volume I – Operation, 50–108ME; §701-02 ed.0010, pp.11–12/19, TC8702; user-selected monitoring ±50°C',mec):manSources.exhaust;
 return engineGroup(p)==='MC'?manSources.balance:p.family==='S50ME-B'?source('MAN operating guidance','MAN B&W, ME-B Instructions; Evaluation of Records, 6345-0310-0002, §§2.1.2/2.1.4, pp.2–3/14',meb):source('MAN operating guidance','MAN B&W, Volume I – Operation, 50–108ME; §706-02 ed.0001, pp.2–3/14',mec);
}
function recordsSource(p,part){
 if(p.family==='S50ME-B')return manSources[part];
 const places={filter:'§3.0.C, p.9/14',cooler:'§4, pp.10–11/14',fuel:'§2.1.E, p.3/14'};
 return source(manSources[part].kind,'MAN B&W, Volume I – Operation, '+(engineGroup(p)==='MC'?'50–108MC/MC-C; §706-02 ed.0002':'50–108ME; §706-02 ed.0001')+', '+places[part],engineGroup(p)==='MC'?mc:mec);
}
function averageSource(p,id){
 const book=engineGroup(p)==='MC'?'MAN B&W, Volume I – Operation, 50–108MC/MC-C; §706-02 ed.0002':p.family==='S50ME-B'?'MAN B&W, ME-B Instructions; Evaluation of Records, 6345-0310-0002':'MAN B&W, Volume I – Operation, 50–108ME; §706-02 ed.0001';
 return source('No verified shop-test tolerance',book+' — '+({pi:'load balance',pmax:'Pmax model curve',pcomp:'Pcomp model curve',egt:'exhaust temperature model curve',scavPressure:'scavenge pressure model curve'}[id]||'parameter evaluation'),engineGroup(p)==='MC'?mc:p.family==='S50ME-B'?meb:mec);
}
export function applyManLimits(rows,report,rules,referenceLoad){
 const p=report.profile,c=report.context||{},v=report.values,group=engineGroup(p),get=id=>rows.find(x=>x.id===id),fmt=(x,n=1)=>Number(x).toFixed(n),hasEvidence=!!String(c.evidence||'').trim();
 const verified=key=>c[key]===true&&hasEvidence;
 const set=(id,evidence,status,limit,note='')=>{const x=get(id);if(x)Object.assign(x,{evidence,ruleBasis:evidence.kind,status:x.actual===null?'Missing input':status,limit,guidanceSummary:limit+(note?'; '+note:''),note});};
 const review=(id,evidence,limit,note='')=>set(id,evidence,'Review basis',limit,note);
 review('pi',averageSource(p,'pi'),'No limit defined.');
 for(const id of ['pmax','pcomp','egt'])review(id,averageSource(p,id),'No verified tolerance vs shop test.');
 review('scavPressure',averageSource(p,'scavPressure'),'No verified tolerance vs shop test.');
 const rises=(report.cylinders.pmax||[]).map((x,i)=>num(x)===null||num(report.cylinders.pcomp?.[i])===null?null:x-report.cylinders.pcomp[i]);
 const riseLimit=num(c.riseLimit)>0&&verified('riseLimitVerified')?Number(c.riseLimit):rules.riseMax;
 const riseSource=num(c.riseLimit)>0&&verified('riseLimitVerified')?{...manSources.vessel,basis:c.evidence,label:c.evidence}:group==='MC'?manSources.riseMC:p.family==='S50ME-B'?manSources.riseME:manSources.riseMEC;
 if(riseLimit>0&&rises.length===p.columns.length&&rises.every(x=>x!==null&&x>=0)){const highest=Math.max(...rises),limit=`≤${riseLimit} bar — each cylinder`;set('rise',riseSource,highest>riseLimit+1e-9?'Out of limit':'Within guidance',limit,highest>riseLimit+1e-9?'highest '+fmt(highest)+' bar':'');}
 else review('rise',riseSource,rises.some(x=>x!==null&&x<0)?'Pmax below Pcomp; check readings.':riseLimit>0?'Cylinder pressure readings incomplete.':'Installed pressure-rise limit required (published 35/40 bar).');
 const alarm=num(c.scavAlarm);
 if(alarm>0&&hasEvidence)set('scavTemp',{...manSources.vessel,basis:c.evidence,label:c.evidence},v.scavTemp>=alarm?'Out of limit':'Within limit',`<${alarm}°C — documented vessel alarm`);
 else review('scavTemp',manSources.scav,'Installed scavenge alarm not verified.');
 const refScav=get('scavPressure')?.reference,sameScav=refScav>0&&num(v.scavPressure)!==null&&Math.abs(v.scavPressure-refScav)<1e-9;
 for(let i=1;i<=(p.unitCount||1);i++){
  const s=i===1?'':'2',filterSource=recordsSource(p,'filter'),coolerSource=recordsSource(p,'cooler');
  for(const [base,evidence,flag] of [['filterDrop',filterSource,'filterBasisVerified'],['coolerDrop',coolerSource,'coolerBasisVerified']]){
   const x=get(base+s);if(!x)continue;
   if(!(x.reference>0)){review(x.id,evidence,'Shop-test reference missing.');continue;}
   const limit=`${base==='filterDrop'?'<':'≤'}${fmt(x.reference*1.5)} ${x.unit} — shop test +50%`;
   if(sameScav&&verified(flag))set(x.id,evidence,(base==='filterDrop'?x.actual>=x.reference*1.5-1e-9:x.actual>x.reference*1.5+1e-9)?'Out of limit':'Within guidance',limit);
   else review(x.id,evidence,limit,sameScav?'clean reference not verified':'reference at matching scavenge pressure required');
  }
  const air=get('airOut'+s),wi=get('cwIn'+s),wo=get('cwOut'+s),approach=get('approach'+s);
  const entered=num(c['cleanApproach'+s]),shopApproach=air&&wi&&air.reference!==null&&wi.reference!==null?air.reference-wi.reference:null;
  const baseline=entered>0?entered:shopApproach,approachReady=baseline>0&&verified('coolerBasisVerified')&&(entered>0||sameScav);
  if(approach){approach.reference=baseline>0?baseline:null;approach.delta=approach.actual===null||approach.reference===null?null:approach.actual-approach.reference;
   const limit=baseline>0?`Air out − CW in ≤${fmt(baseline*1.5)}°C — clean approach +50%`:'Verified clean approach required.';
   if(approachReady){set(approach.id,coolerSource,approach.actual>baseline*1.5+1e-9?'Out of limit':'Within guidance',limit);if(air&&wi&&wi.actual!==null)set(air.id,coolerSource,air.actual-wi.actual>baseline*1.5+1e-9?'Out of limit':'Within guidance',limit);else review('airOut'+s,coolerSource,limit,'CW inlet missing');}
   else{review(approach.id,coolerSource,limit,'matching-pressure clean basis required');review('airOut'+s,coolerSource,limit,'matching-pressure clean basis required');}
  }
  if(wo){const enteredRise=num(c['cleanWaterRise'+s]),shopRise=wi&&wo.reference!==null&&wi.reference!==null?wo.reference-wi.reference:null,clean=enteredRise>0?enteredRise:shopRise,ready=clean>0&&verified('coolerBasisVerified')&&(enteredRise>0||sameScav)&&wi&&wi.actual!==null;
   const limit=clean>0?`CW out − CW in ${fmt(clean*.5)}–${fmt(clean*1.5)}°C — clean rise ±50%`:'Verified clean water rise required.';
   if(ready){const rise=wo.actual-wi.actual;set(wo.id,coolerSource,rise<clean*.5-1e-9||rise>clean*1.5+1e-9?'Out of limit':'Within guidance',limit);}else review(wo.id,coolerSource,limit,'matching-pressure clean basis required');
  }
  const bp=get('backPressure'+s);if(bp){const limit='<350 mmWC — static pressure after T/C at SMCR';if(verified('backPressureVerified')&&Math.abs(report.load-100)<1e-9)set(bp.id,manSources.backPressure,bp.actual>=350?'Out of limit':'Within guidance',limit);else review(bp.id,manSources.backPressure,limit,'SMCR / measuring basis unverified');}
  review('cwIn'+s,manSources.water,'Design: 36°C FW / 32°C SW; no operating limit verified.');
  review('airBefore'+s,manSources.ambient,'45°C tropical design reference; no operating limit verified.');
  const tc=get('tcSpeed'+s),maximum=num(c['tcMax'+s]);
  const componentMismatch=(report.warnings||[]).some(w=>/shop test.*Check reference basis/.test(w));
  if(tc){if(maximum>0&&hasEvidence&&!componentMismatch)set(tc.id,{...manSources.vessel,basis:c.evidence,label:c.evidence},tc.actual>maximum+1e-9?'Out of limit':'Within limit',`≤${maximum} rpm — documented T/C maximum`);else review(tc.id,manSources.vessel,maximum>0?'T/C maximum / component basis unverified.':'Documented maximum T/C speed required.');}
 }
 const index=get('fuelIndex');if(index){const refPi=get('pi')?.reference,samePi=refPi>0&&num(v.pi)!==null&&Math.abs(v.pi-refPi)<1e-9,evidence=recordsSource(p,'fuel');
  const limit=index.reference>0?`About +10% at matching Pi (≤${fmt(index.reference*1.1)} ${index.unit})`:'Shop-test index reference missing.';
  if(index.reference>0&&samePi&&verified('fuelBasisVerified'))set(index.id,evidence,index.actual>index.reference*1.1+1e-9?'Out of limit':'Within guidance',limit);
  else review(index.id,evidence,limit,samePi?'index / fuel basis unverified':'matching-Pi reference required');
 }
 const oil=oilGuidance(p),oilSource=oilEvidence(p),oilLimit=oil?`${fmt(oil[0])}–${fmt(oil[1])} bar — normal inlet range at MCR`:'Documented engine-inlet oil-pressure range required.';
 if(oil&&verified('systemOilPointVerified')&&Math.abs(report.load-100)<1e-9)set('lo',oilSource,v.lo<oil[0]-1e-9||v.lo>oil[1]+1e-9?'Out of limit':'Within guidance',oilLimit);
 else review('lo',oilSource,oilLimit,oil?'MCR / measuring basis unverified':'');
 const tempSource=p.family==='S50ME-B'?manSources.oilTemp:oilEvidence(p,'TE8112'),tempReady=verified('oilTempPointVerified')&&(p.family==='S50ME-B'||Math.abs(report.load-100)<1e-9);
 if(tempReady)set('loTemp',tempSource,v.loTemp<40||v.loTemp>47?'Out of limit':'Within guidance','40–47°C — engine-inlet normal range');
 else review('loTemp',tempSource,'40–47°C — engine-inlet normal range','measurement / operating basis unverified');
 const speed=num(c.smcrRpm),speedLimit=speed>0?`≤${fmt(speed*1.05,2)} rpm — 105% verified SMCR`:'105% SMCR — approved speed ceiling / SMCR required';
 if(speed>0&&verified('standardSpeedLimitVerified'))set('rpm',manSources.speed,v.rpm>speed*1.05+1e-9?'Out of limit':'Within speed ceiling',speedLimit);else review('rpm',manSources.speed,speedLimit);
 const sfoc=get('sfoc');if(sfoc){const measured=num(c.correctedSFOC),reference=num(c.correctedReference),load=num(c.guaranteeLoad),entered=num(c.guaranteeTolerance),tol=entered>0?entered:norm(p.engine).includes('S50MEB93')?sfocTolerance(load):null,ready=verified('sfocVerified')&&measured>0&&reference>0&&load!==null&&Math.abs(report.load-load)<1e-9&&tol>0;
  const evidence=entered>0?{...manSources.vessel,basis:c.evidence||manSources.vessel.basis,label:c.evidence||manSources.vessel.label}:manSources.sfoc;
  if(ready){set('sfoc',evidence,measured>reference*(1+tol/100)+1e-9?'Out of limit':'Within limit',`Corrected ${fmt(measured)} / ${fmt(reference)} g/kWh; ≤${fmt(reference*(1+tol/100))} g/kWh (+${tol}%, ${load}% guarantee point)`);sfoc.correctedDeviation=(measured/reference-1)*100;sfoc.allowedDeviation=tol;}else review('sfoc',evidence,'Verified corrected SFOC / contractual tolerance required.');
 }
 for(const id of ['airIn','airIn2','exhIn','exhIn2','exhOut','exhOut2','receiverPressure','tcOil','barometric']){
  const x=get(id);if(x)review(id,source('Installed limit required',id.startsWith('exh')?'Installed turbocharger manual / nameplate — continuous temperature limit not supplied':'Installed engine / auxiliary-system manual — applicable limit not supplied'),'No applicable operating limit verified.');
 }
 for(const x of rows)if(!x.evidence)review(x.id,manSources.vessel,'No applicable operating limit verified.');
 const scavengeSource=source('Published automation-manual reference',group==='MC'?'MAN B&W, Volume I – Operation, 50–108MC/MC-C; §701-02 ed.0009, pp.9–10/17, TE8609':p.family==='S50ME-B'?'MAN B&W, ME-B Instructions; Guidance Value Automation, 7045-0100-0007, p.8/13, TE8609':'MAN B&W, Volume I – Operation, 50–108ME; §701-02 ed.0010, pp.9–10/19, TE8609',group==='MC'?mc:p.family==='S50ME-B'?meb:mec);scavengeSource.basis+='; MAN Energy Solutions, Influence of ambient temperature conditions (2024), p.19';scavengeSource.label=scavengeSource.basis;
 applyReferenceScreening(rows,report,{oilRange:oil,scavengeReferenceSource:scavengeSource});
 applyMonitoringLimits(rows,report,referenceLoad);
 if(!group||!engineMatches(report))for(const x of rows)if(x.actual!==null){x.status='Review basis';x.evaluationMode='Unverified applicability';x.guidanceSummary='Engine type / limit applicability unverified.';}
}
export function documentedLimits(p){
 const group=engineGroup(p),oil=oilGuidance(p),rise=group==='MC'?'≤35 bar per cylinder':p.family==='S50ME-B'?'≤40 bar per cylinder':'35/40 bar published; installed revision required';
 return [
 ['Cylinder Pi','±0.5 bar from cylinder mean',cylinderEvidence(p,'pi')],['Cylinder Pmax','±3 bar from cylinder mean',cylinderEvidence(p,'pmax')],['Cylinder Pcomp','±3 bar from mean — training guidance',cylinderEvidence(p,'pcomp')],['Cylinder E/G temperature','±50°C from mean — selected monitoring tolerance',cylinderEvidence(p,'egt')],...(p.rows.fuelIndex?[['Cylinder pump index','±3 reported units from mean — selected monitoring tolerance',manSources.configured]]:[]),
 ['Mean Pi vs shop test','No limit defined.',averageSource(p,'pi')],
 ...monitoringDefinitions.map(x=>[x.label,x.rule,monitoringEvidence]),
 ['Pressure rise',rise,group==='MC'?manSources.riseMC:p.family==='S50ME-B'?manSources.riseME:manSources.riseMEC],
 ['Scavenge receiver temperature','55°C manual / 65°C ambient-paper references; installed alarm takes precedence',manSources.scav],
 ['Air-filter pressure drop','Shop test +50% reference screen; maintenance diagnosis uses matching scavenge pressure',recordsSource(p,'filter')],['Air-cooler pressure drop','Shop test +50% reference screen; diagnosis uses matching scavenge pressure',recordsSource(p,'cooler')],['Air-cooler approach','Reference approach +50% screen; diagnosis uses matching scavenge pressure',recordsSource(p,'cooler')],['CW outlet / water-temperature rise','Reference water rise ±50% screen; diagnosis uses matching scavenge pressure',recordsSource(p,'cooler')],['Air-cooler outlet','Evaluate Air out − CW in against clean approach',recordsSource(p,'cooler')],
 ['Fuel index','Shop test +10% reference screen; maintenance diagnosis uses matching Pi and fuel basis',recordsSource(p,'fuel')],['Exhaust back pressure','<350 mmWC static after T/C at SMCR; 300 is design margin',manSources.backPressure],['Engine speed','105% confirmed SMCR; approved speed limit required',manSources.speed],
 ['System oil inlet pressure',oil?`Normal ${oil[0].toFixed(1)}–${oil[1].toFixed(1)} bar at MCR; confirmed oil arrangement and point 1.8 m above crankshaft; not an installed alarm`:'Installed pressure range required',oilEvidence(p)],['System oil inlet temperature','40–47°C normal inlet range; measurement / operating basis required',p.family==='S50ME-B'?manSources.oilTemp:oilEvidence(p,'TE8112')],
 ['Cooler-water inlet','36°C FW / 32°C SW — design-reference screen',manSources.water],['Air before filters','45°C tropical design-reference screen',manSources.ambient],['SFOC contractual guarantee',p.family==='S50ME-B'?'5/6/7% only at one verified corrected contractual guarantee point':'Documented engine-specific contractual tolerance required',manSources.sfoc],
 ['T/C speed','Installed continuous maximum; no universal rpm limit',manSources.vessel],['Turbine inlet temperature','Installed T/C continuous temperature limit required',manSources.vessel],['Turbine outlet temperature','Installed T/C continuous temperature limit required',manSources.vessel],['Compressor outlet temperature','Operating-point dependent; no fixed limit verified',manSources.vessel],['Exhaust receiver pressure','Load-dependent; no applicable installed limit verified',manSources.vessel],['T/C oil pressure','Oil arrangement and independent inlet measurement required',manSources.vessel],['Barometric pressure','Ambient reference input; no engine acceptance tolerance',averageSource(p,'barometric')]
 ];
}
