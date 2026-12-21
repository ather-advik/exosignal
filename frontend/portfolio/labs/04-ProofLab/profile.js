export const filters=[["k", "Number of selected vertices"]];
export function makeStates(data) {
const choices = [1,2,3,4,5,6].map((k) => ({k})); return choices;
}
export function describe(state,data,fmt) {
const subset = data.rows.filter((r) => r.k === state.k);
const failed = data.first_counterexample;
return {series:[{label:"Exact orbits",points:subset.map(r=>[r.n,r.count])}], xLabel:"Cycle length",yLabel:"Rotation classes",
items:[["Verified pairs",data.brute_pairs],["Weight",state.k],["Largest count",subset.at(-1).count]],
headers:["Cycle length","Selected vertices","Exact rotation classes"],rows:subset.map(r=>[r.n,r.k,r.count]),
note:"The first failed divide-by-n prediction occurs at length "+failed.n+" and weight "+failed.k+". Naive "+failed.naive+", exact "+failed.actual+". This module is staged for AxiomForge integration review."};
}
