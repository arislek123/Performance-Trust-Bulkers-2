import {conciseRule} from './status-view.js?v=20261227-kapsali-clean-chart';
export function shortComment(row){
 if(row.guidanceSummary)return conciseRule(row.guidanceSummary);
 if(row.status==='Missing input')return 'Measurement missing.';
 if(row.status==='Missing reference')return 'Reference missing.';
 return conciseRule(row.limit||'No applicable operating limit verified.');
}
export function measuredLine(row){
 const fmt=v=>v===null||v===undefined?'—':Number(v).toFixed(row.id==='pi'?2:1);
 return `Measured ${fmt(row.actual)} ${row.unit} · ${row.id.startsWith('approach')?'Clean baseline':'Shop test'} ${fmt(row.reference)} ${row.unit}`;
}
export function cylinderComment(row){
 const unit=row.unit||(row.id==='egt'?'°C':row.id==='fuelIndex'?'index':'bar');
 const fmt=n=>n===null||n===undefined?'—':Number(n).toFixed(row.id==='pi'?2:1);
 const delta=row.delta===null?'—':(row.delta>0?'+':'')+fmt(row.delta);
 return `Measured ${fmt(row.actual)} ${unit} · Mean ${fmt(row.average)} ${unit} · Deviation ${delta} ${unit} · ${row.limit===null?'Reference only':'Limit ±'+row.limit+' '+unit}`;
}
