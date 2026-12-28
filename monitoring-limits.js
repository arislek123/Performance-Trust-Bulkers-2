// User-selected monitoring against the displayed shop-test values.
const num=v=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v))?Number(v):null;
export const monitoringCriteria=Object.freeze({pmaxPercent:5,pcompPercent:5,egtRise:50,sfocPercent:5,scavengeDrop:10});
export const monitoringEvidence={kind:'Selected shop-test monitoring',basis:'Performance Tool — user-selected monitoring criteria, 27 December 2026. Direct comparison with the nearest recorded shop-test load, as reported. Pmax and Pcomp use pressure values directly; no Pi matching, absolute-pressure-ratio calculation or ISO correction. These criteria do not establish manufacturer alarm compliance.',label:'Performance Tool — selected shop-test monitoring criteria, 27 December 2026'};
export const monitoringDefinitions=[
 {id:'pmax',label:'Average Pmax',rule:'±5% vs shop test.'},
 {id:'pcomp',label:'Average Pcomp',rule:'±5% vs shop test.'},
 {id:'egt',label:'Average exhaust temperature',rule:'≤ shop test +50°C.'},
 {id:'sfoc',label:'SFOC',rule:'≤ shop test +5%.'},
 {id:'scavPressure',label:'Scavenge pressure',rule:'≥90% of shop test (−10%).'}
];
export function applyMonitoringLimits(rows,report,referenceLoad){
 for(const def of monitoringDefinitions){
  const row=rows.find(x=>x.id===def.id);if(!row)continue;
  // A verified contractual SFOC assessment is a separate result, not a raw shop comparison.
  if(def.id==='sfoc'&&!['Review basis','Missing input','Missing reference'].includes(row.status)){
   rows.push({...row,id:'sfocGuarantee',label:'SFOC contractual guarantee',evaluationMode:'Contractual guarantee'});
  }
  const original=row.documentedStatus||row.status,m=num(row.actual),r=num(row.reference);
  Object.assign(row,{documentedStatus:original,evaluationMode:'Shop-test monitoring',ruleBasis:monitoringEvidence.kind,evidence:{...monitoringEvidence},limit:def.rule,guidanceSummary:def.rule,note:'',status:m===null?'Missing input':'Review basis',application:`Direct as-reported comparison; report ${report.load}% load, nearest shop test ${referenceLoad}% load.`});
  // Missing or invalid data never becomes a pass or an alarm.
  if(m===null)continue;
  if(r===null||r<=0){row.status='Missing reference';continue;}
  if(m<=0)continue;
  const deviation=(m/r-1)*100;
  const ok=def.id==='pmax'?Math.abs(deviation)<=monitoringCriteria.pmaxPercent+1e-9:
   def.id==='pcomp'?Math.abs(deviation)<=monitoringCriteria.pcompPercent+1e-9:
   def.id==='egt'?m<=r+monitoringCriteria.egtRise+1e-9:
   def.id==='sfoc'?deviation<=monitoringCriteria.sfocPercent+1e-9:
   deviation>=-monitoringCriteria.scavengeDrop-1e-9;
  Object.assign(row,{status:ok?'Within monitoring':'Out of monitoring limit',comparisonMeasured:m,comparisonReference:r,comparisonDeviationPercent:deviation,comparisonUnit:row.unit,comparisonSource:`${report.profile.id} shop test · ${referenceLoad}% load`});
 }
}
