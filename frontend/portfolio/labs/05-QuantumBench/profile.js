export const filters=[["circuit", "Experiment"], ["error", "Error per operated wire"]];
export function makeStates(data) {
return data.states;
}
export function describe(state,data,fmt) {
return {series:[{label:"Outcome probability",points:state.distribution.map((p,i)=>[i,p]),dots:true}],xLabel:"Computational-basis index",yLabel:"Probability",yRange:[0,1.06],
items:[["Fidelity",fmt(state.fidelity,4)],["Qubits",state.qubits],["Gate stages",state.gate_count]],
headers:["Basis state","Probability"],rows:state.distribution.map((p,i)=>[i.toString(2).padStart(state.qubits,"0"),fmt(p,7)]),
note:state.target_success == null ? "The comparison is to the ideal state of the same circuit. The channel is a simulator model."
: "The marked-state probability is "+fmt(state.target_success,4)+". Three distinct classical queries succeed with probability "+fmt(data.classical_three_query_success,4)+" on a uniform 16-label target. Oracle stages are abstract and timing claims require physical resource accounting."};
}
