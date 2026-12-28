export const reviewExplanation='Review basis: the applicable limit or comparison conditions are unverified. Review: a required reading or reference is missing.';
export function statusInfo(status){
 if(status==='Accepted'||/^Within\b/.test(status||''))return {label:'Accepted',tone:'accepted'};
 if(status==='Out of monitoring limit')return {label:'Out of monitoring limit',tone:'bad'};
 if(['Out of limit','Warning','Critical'].includes(status))return {label:'Out of limit',tone:'bad'};
 if(['Review basis','Review rule','Reference only'].includes(status))return {label:'Review basis',tone:'review'};
 return {label:'Review',tone:'review'};
}
export function isAlarm(status){return ['Out of limit','Out of monitoring limit'].includes(statusInfo(status).label);}
export function conciseRule(text){
 return String(text||'').replace(/\.\.+/g,'.').trim();
}
// SheetJS provides the existing workbook; native conditional formatting adds
// the same three status colours without changing values, formulas or charts.
export function colorStatusWorkbook(bytes,workbook,XLSX){
 const CFB=XLSX.CFB,container=CFB.read(new Uint8Array(bytes),{type:'array'}),root=container.FullPaths[0],ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
 const read=path=>{const i=container.FullPaths.indexOf(root+path);if(i<0)throw Error('Missing workbook part: '+path);return new TextDecoder().decode(container.FileIndex[i].content);};
 const write=(path,text)=>{const i=container.FullPaths.indexOf(root+path),content=new TextEncoder().encode(text);container.FileIndex[i].content=content;container.FileIndex[i].size=content.length;};
 const parse=text=>new DOMParser().parseFromString(text,'application/xml'),serialize=doc=>new XMLSerializer().serializeToString(doc);
 const styles=parse(read('xl/styles.xml')),styleRoot=styles.documentElement;
 let dxfs=styleRoot.getElementsByTagNameNS(ns,'dxfs')[0];
 if(!dxfs){dxfs=styles.createElementNS(ns,'dxfs');const next=[...styleRoot.children].find(n=>['tableStyles','colors','extLst'].includes(n.localName));styleRoot.insertBefore(dxfs,next||null);}
 const offset=dxfs.children.length;
 const themes=[['Accepted','FF0A8C76','FFEEF6F3'],['Out of limit','FFB2524E','FFFBEEEE'],['Out of monitoring limit','FFB2524E','FFFBEEEE'],['Review','FF986E33','FFFBF5E9'],['Review basis','FF986E33','FFFBF5E9']];
 for(const [,foreground,background] of themes){const dxf=styles.createElementNS(ns,'dxf'),font=styles.createElementNS(ns,'font'),color=styles.createElementNS(ns,'color'),fill=styles.createElementNS(ns,'fill'),pattern=styles.createElementNS(ns,'patternFill'),fg=styles.createElementNS(ns,'fgColor'),bg=styles.createElementNS(ns,'bgColor');color.setAttribute('rgb',foreground);font.appendChild(color);dxf.appendChild(font);pattern.setAttribute('patternType','solid');fg.setAttribute('rgb',background);bg.setAttribute('indexed','64');pattern.append(fg,bg);fill.appendChild(pattern);dxf.appendChild(fill);dxfs.appendChild(dxf);}
 dxfs.setAttribute('count',String(dxfs.children.length));write('xl/styles.xml',serialize(styles));
 for(const [index,name] of workbook.SheetNames.entries()){
  const sheet=workbook.Sheets[name],range=XLSX.utils.decode_range(sheet['!ref']||'A1');let header=null;
  for(let r=range.s.r;r<=Math.min(range.e.r,8);r++)for(let c=range.s.c;c<=range.e.c;c++)if(String(sheet[XLSX.utils.encode_cell({r,c})]?.v||'').toLowerCase()==='status')header={r,c};
  if(!header||range.e.r<=header.r)continue;
  const path=`xl/worksheets/sheet${index+1}.xml`,doc=parse(read(path)),element=doc.documentElement,cf=doc.createElementNS(ns,'conditionalFormatting');
  cf.setAttribute('sqref',`${XLSX.utils.encode_cell({r:header.r+1,c:header.c})}:${XLSX.utils.encode_cell({r:range.e.r,c:header.c})}`);
  themes.forEach(([label],i)=>{const rule=doc.createElementNS(ns,'cfRule'),formula=doc.createElementNS(ns,'formula');rule.setAttribute('type','cellIs');rule.setAttribute('dxfId',String(offset+i));rule.setAttribute('priority',String(i+1));rule.setAttribute('operator','equal');formula.textContent='"'+label+'"';rule.appendChild(formula);cf.appendChild(rule);});
  const following=['dataValidations','hyperlinks','printOptions','pageMargins','pageSetup','headerFooter','rowBreaks','colBreaks','customProperties','cellWatches','ignoredErrors','smartTags','drawing','legacyDrawing','legacyDrawingHF','picture','oleObjects','controls','webPublishItems','tableParts','extLst'];
  element.insertBefore(cf,[...element.children].find(n=>following.includes(n.localName))||null);write(path,serialize(doc));
 }
 return CFB.write(container,{fileType:'zip',type:'array',compression:true});
}
