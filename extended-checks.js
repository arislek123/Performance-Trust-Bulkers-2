// Legacy keys remain readable; unverified comparison tolerances are inactive.
export const monitoringDefaults={scavWarn:null,bpWarn:null,bpMax:350,scavDeviation:null,coolerApproach:null};
export function sfocTolerance(load){return load>=85&&load<=100?5:load>=65&&load<85?6:load>=50&&load<65?7:null;}
