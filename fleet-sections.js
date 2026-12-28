import {icon} from './ui-icons.js?v=20261227-kapsali-clean-chart';

export const fleetSections = Object.freeze({bulk:'Bulk Carriers',tankers:'Tankers'});

export function profileFleetSection(profile){return profile?.fleetSection==='tankers'?'tankers':'bulk';}
export function sectionProfiles(profiles,section){return Object.fromEntries(Object.entries(profiles).filter(([,profile])=>profileFleetSection(profile)===section));}

export function fleetSelectionHTML(vesselCount,tankerCount=0){
 const count=Number.isInteger(vesselCount)&&vesselCount>=0?vesselCount:0;
 return `<section class="fleet-selection" aria-labelledby="fleetSelectionTitle">
  <div class="fleet-selection-heading"><span class="eyebrow">PERFORMANCE TOOL</span><h2 id="fleetSelectionTitle">Select fleet</h2></div>
  <div class="fleet-section-cards">
   <button type="button" class="fleet-section-card" data-fleet-section="bulk">
    <span class="fleet-card-symbol">${icon('bulk-carrier')}</span>
    <span class="fleet-card-copy"><strong>Bulk Carriers</strong><span>${count} vessel${count===1?'':'s'}</span></span>
    <span class="fleet-card-arrow" aria-hidden="true">${icon('arrow-right')}</span>
   </button>
   <button type="button" class="fleet-section-card" data-fleet-section="tankers">
    <span class="fleet-card-symbol">${icon('tanker')}</span>
    <span class="fleet-card-copy"><strong>Tankers</strong><span>${tankerCount>0?tankerCount+' vessel'+(tankerCount===1?'':'s'):'No vessels added yet'}</span></span>
    <span class="fleet-card-arrow" aria-hidden="true">${icon('arrow-right')}</span>
   </button>
  </div>
 </section>`;
}

export function tankersEmptyHTML(){
 return `<section class="tanker-empty" aria-labelledby="tankersEmptyTitle">
  <span class="tanker-empty-symbol">${icon('tanker')}</span>
  <h2 id="tankersEmptyTitle">No tankers added yet</h2>
  <button type="button" class="ghost" data-fleet-section="bulk">Open Bulk Carriers ${icon('arrow-right')}</button>
 </section>`;
}
