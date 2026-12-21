import {get,table,csv} from "./lab.js";
const source = get("circuit-source");
const form = get("circuit-form");
let outcomes = [];
function execute(text,n) {
  if (!Number.isInteger(n) || n<1 || n>6) throw Error("Use one to six qubits.");
  const height=2**n;
  const re=new Float64Array(height),im=new Float64Array(height);
  re[0]=1;
  const lines=text.trim() ? text.trim().toUpperCase().split(/\r?\n/).map(row=>row.trim()).filter(Boolean) : [];
  if (lines.length>80) throw Error("Use at most 80 gate operations.");
  for (const [line,operation] of lines.entries()) {
    const [gate,...args]=operation.split(/\s+/);
    if (!["H","X","Z","S","CX","SWAP"].includes(gate)) throw Error("Unsupported gate on line "+(line+1)+".");
    const two=["CX","SWAP"].includes(gate);
    if (args.length!==(two?2:1) || args.some(q=>!/^[0-5]$/.test(q) || Number(q)>=n)
        || (two && args[0]===args[1])) throw Error("Wrong wire indices on line "+(line+1)+".");
    const a=1<<(n-1-Number(args[0]));
    const b=two?1<<(n-1-Number(args[1])):a;
    for (let j=0;j<height;j++) {
      if (gate==="Z" && (j&a)) { re[j]=-re[j]; im[j]=-im[j]; }
      if (gate==="S" && (j&a)) { const old=re[j]; re[j]=-im[j]; im[j]=old; }
      if (gate==="H" && !(j&a)) {
        const other=j|a, lr=re[j], li=im[j];
        re[j]=(lr+re[other])/Math.SQRT2; im[j]=(li+im[other])/Math.SQRT2;
        re[other]=(lr-re[other])/Math.SQRT2; im[other]=(li-im[other])/Math.SQRT2;
      }
      if ((gate==="X" && !(j&a)) || (gate==="CX" && (j&a) && !(j&b)) ||
          (gate==="SWAP" && (j&a) && !(j&b))) {
        const other = gate==="SWAP" ? j^a^b : j|b;
        [re[j],re[other]]=[re[other],re[j]];
        [im[j],im[other]]=[im[other],im[j]];
      }
    }
  }
  return [...re].map((x,i)=>[i.toString(2).padStart(n,"0"),x*x+im[i]*im[i]]);
}
function solve(event) {
  event?.preventDefault();
  try {
    outcomes=execute(source.value,Number(get("qubits").value));
    get("builder-error").textContent="";
    get("builder-export").disabled=false;
    table("outcomes",["Basis","Probability"],outcomes.map(([index,prob])=>[index,prob.toFixed(8)]));
  } catch (error) {
    outcomes=[];
    get("builder-error").textContent=error.message;
    get("builder-export").disabled=true;
    table("outcomes",["Basis","Probability"],[]);
  }
}
form.addEventListener("submit",solve);
get("builder-export").addEventListener("click",()=>csv("circuit-probabilities.csv",[["basis","probability"],...outcomes]));
solve();
