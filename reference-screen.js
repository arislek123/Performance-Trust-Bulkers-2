// A screening result is distinct from verification of installed maker limits.
const number=v=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v))?Number(v):null;
export const screeningExplanation='Shop-test monitoring · nearest recorded load point.';
export function applyReferenceScreening(rows,report,{oilRange,scavengeReferenceSource}){
 const p=report.profile,c=report.context||{},get=id=>rows.find(x=>x.id===id),fmt=(x,d=1)=>Number(x).toFixed(d);
 function screen(id,limit,inRange,application,evidence){
  const row=get(id);if(!row||row.status!=='Review basis'||number(row.actual)===null)return;
  Object.assign(row,{documentedStatus:row.status,evaluationMode:'Reference screening',application,ruleBasis:'Reference screening',status:inRange?'Within reference':'Out of limit',limit:'Ref. '+limit,guidanceSummary:'Ref. '+limit,note:application});
  if(evidence)row.evidence=evidence;
 }
 for(let i=1;i<=(p.unitCount||1);i++){
  const s=i===1?'':'2';
  for(const id of ['filterDrop','coolerDrop']){const row=get(id+s);if(row?.reference>0&&row.actual>=0){const max=row.reference*1.5,ok=id==='filterDrop'?row.actual<max-1e-9:row.actual<=max+1e-9;screen(id+s,`${id==='filterDrop'?'<':'≤'}${fmt(max)} ${row.unit} (shop test +50%)`,ok,'Uncorrected nearest-load screening. Published maintenance diagnosis uses corresponding scavenge pressure.');}}
  const approach=get('approach'+s),air=get('airOut'+s),water=get('cwIn'+s),out=get('cwOut'+s);
  if(approach?.reference>0&&approach.actual>=0){const max=approach.reference*1.5,limit=`Air out − CW in ≤${fmt(max)}°C (reference approach +50%)`,method='Thermal-difference screen using the displayed shop or entered reference, without correcting operating conditions.';screen(approach.id,limit,approach.actual<=max+1e-9,method);if(air&&number(water?.actual)!==null&&air.actual-water.actual>=0)screen(air.id,limit,air.actual-water.actual<=max+1e-9,method);}
  if(out&&water&&number(water.actual)!==null){const entered=number(c['cleanWaterRise'+s]),baseline=entered>0?entered:number(out.reference)!==null&&number(water.reference)!==null?out.reference-water.reference:null,rise=out.actual-water.actual;
   if(baseline>0&&rise>=0)screen(out.id,`CW out − CW in ${fmt(baseline*.5)}–${fmt(baseline*1.5)}°C (reference rise ±50%)`,rise>=baseline*.5-1e-9&&rise<=baseline*1.5+1e-9,'Water-temperature-rise screen against the entered or nearest-load shop reference; no flow/condition correction.');
  }
  const back=get('backPressure'+s);if(back?.actual>=0)screen(back.id,'<350 mmWC (static after-T/C SMCR design reference)',back.actual<350,'Comparison with the published SMCR design ceiling; a part-load reading does not verify SMCR back pressure.');
  const circuit=c.coolingCircuit,design=circuit==='central-fw'?36:circuit==='seawater'?32:null;
  if(water){if(design!==null)screen(water.id,`≤${design}°C (${circuit==='central-fw'?'FW':'SW'} design reference)`,water.actual<=design,'Design-reference comparison using the selected coolant circuit; installed alarm not assessed.');
   else if(water.actual<=32)screen(water.id,'≤32°C SW / ≤36°C FW (design references)',true,'The reading is within both published design temperatures; installed alarm not assessed.');
   else if(water.actual>36)screen(water.id,'≤32°C SW / ≤36°C FW (design references)',false,'The reading exceeds both published design temperatures; installed alarm not assessed.');
  }
  screen('airBefore'+s,'≤45°C (tropical design reference)',get('airBefore'+s)?.actual<=45,'Ambient design-temperature comparison; not an installed operating alarm.');
 }
 const index=get('fuelIndex');if(index?.reference>0&&index.actual>=0)screen(index.id,`≤${fmt(index.reference*1.1)} ${index.unit} (shop test +10%)`,index.actual<=index.reference*1.1+1e-9,'Approximate nearest-load index screen. MAN maintenance diagnosis uses corresponding Pi, index basis and fuel properties.');
 const temp=get('scavTemp'),scavRule='<55°C manual / <65°C ambient-paper references',scavMethod='Comparison with both published references. The installed vessel alarm is not verified; intermediate readings require its confirmed setting.';
 if(temp?.actual<55)screen('scavTemp',scavRule,true,scavMethod,scavengeReferenceSource);
 else if(temp?.actual>=65)screen('scavTemp',scavRule,false,scavMethod,scavengeReferenceSource);
 else if(temp?.status==='Review basis'&&number(temp.actual)!==null)Object.assign(temp,{limit:scavRule,guidanceSummary:scavRule+'; installed alarm required',evidence:scavengeReferenceSource});
 const pressureRise=get('rise');if(p.family==='S60ME-C'&&pressureRise?.status==='Review basis'){
  const rises=p.columns.map((_,i)=>number(report.cylinders.pmax?.[i])===null||number(report.cylinders.pcomp?.[i])===null?null:report.cylinders.pmax[i]-report.cylinders.pcomp[i]);
  if(rises.every(x=>x!==null&&x>=0)){const highest=Math.max(...rises);if(highest<=35+1e-9||highest>40+1e-9)screen('rise','≤35 / ≤40 bar per cylinder (published revisions)',highest<=35+1e-9,'Each cylinder is compared with both published pressure-rise maxima. Between 35 and 40 bar the applicable engine instructions are required.');}
 }

 const oil=get('lo');if(oilRange&&oil)screen(oil.id,`${fmt(oilRange[0])}–${fmt(oilRange[1])} bar (normal inlet reference at MCR)`,oil.actual>=oilRange[0]-1e-9&&oil.actual<=oilRange[1]+1e-9,'Screen against the family-specific normal inlet range. The actual oil arrangement, gauge point and MCR condition remain unverified.');
 const oilTemp=get('loTemp');screen('loTemp','40–47°C (normal engine-inlet reference)',oilTemp?.actual>=40&&oilTemp?.actual<=47,'Normal engine-inlet temperature reference; installed alarm and operating-point applicability are not verified.');
 const speed=get('rpm'),rated=number(p.mcrRPM??p.referenceMcrRPM??p.shop?.[100]?.['Engine Speed']);
 if(rated>0&&speed?.actual>0)screen('rpm',`≤${fmt(rated*1.05,2)} rpm (105% shop-test rated-speed reference)`,speed.actual<=rated*1.05+1e-9,'Reference speed screen. Shop-test rated speed is not substituted for verified installed SMCR or an approved load diagram.');
}
