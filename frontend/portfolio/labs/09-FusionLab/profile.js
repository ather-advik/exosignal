export const filters=[["mirror", "Mirror coefficient"], ["pitch", "Initial pitch (degrees)"], ["view", "Projection"]];
export function makeStates(data) {
return data.states.flatMap((s)=>["Axial time series","Transverse orbit","Axial section"].map(view=>({...s,view})));
}
export function describe(state,data,fmt) {
const trans=state.view==="Transverse orbit",section=state.view==="Axial section";
const points=state.path.map((r,i)=>trans?[r[0],r[1]]:section?[r[2],r[0]]:[state.time[i],r[2]]);
return {series:[{label:"Particle trajectory",points}],xLabel:trans?"x":section?"z":"Dimensionless time",yLabel:trans?"y":section?"x":"z",
items:[["Escaped before time cap",state.escaped?"Yes":"No"],["Max |z|",fmt(state.peak_abs_z,3)],["Adiabatic mirror criterion",state.adiabatic_mirror_prediction?"Mirror":"Transit"]],
headers:["Integrator","Step","Uniform-field position RMSE","Max relative energy drift"],
rows:data.uniform.map(r=>[r.method,r.dt,r.position_rmse.toExponential(3),r.max_relative_energy_drift.toExponential(3)]),
note:"Escape means |z| reaches 7 within 64 dimensionless time units. This is a single-particle model with prescribed fields and no plasma feedback."};
}
