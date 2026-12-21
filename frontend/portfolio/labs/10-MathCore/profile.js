export const filters=[["case", "Benchmark case"]];
export function makeStates(data) {
return [...Object.keys(data.series),"Hilbert conditioning"].map((name)=>({case:name}));
}
export function describe(state,data,fmt) {
const mode=state.case==="Hilbert conditioning";
const value=(x)=>Math.log10(Math.max(x,1e-18));
const rows=mode?data.conditioning:data.series[state.case];
return {series:[{label:mode?"Solution error":"Absolute error",points:rows.map(r=>[r[0],value(r[mode?2:1])])},
...(mode?[{label:"Backward residual",color:"alt",points:rows.map(r=>[r[0],value(r[3])])}]:[])],
xLabel:mode?"Matrix dimension":"Base subinterval count",yLabel:"log10 error magnitude",
items:[["Bisection root",fmt(data.references.root.root,9)],["Bracket half-width",data.references.root.half_width.toExponential(3)],
["SciPy reference",fmt(data.references.scipy_brentq,9)]],
headers:mode?["Matrix dimension","Condition number","Forward error","Backward residual"]:["Base subintervals","Absolute error","Richardson estimate"],
rows:rows.map((row)=>row.map((x,i)=>x==null?"—":i===0?x:x.toExponential(4))),
note:"The bisection bound requires continuity and a sign-changing bracket. The Simpson estimate can miss a narrow feature. Values below 10⁻¹⁸ are clipped only on the log chart."};
}
