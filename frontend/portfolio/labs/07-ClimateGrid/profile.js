export const filters=[["region", "Averaging region"], ["start", "Analysis starts"], ["view", "Display"]];
export function makeStates(data) {
return data.states.flatMap((s)=>["Annual anomaly","Monthly residual cycle","Latitude-band trends"].map((view)=>({...s,view})));
}
export function describe(state,data,fmt) {
const seasonal=state.view==="Monthly residual cycle", zonal=state.view==="Latitude-band trends";
const midpoint=[77,54,34,12,-12,-34,-54,-77];
return {series:seasonal?[{label:"Monthly residual",points:state.seasonal.map((y,i)=>[i+1,y])}]:
zonal?[{label:"Zonal OLS (1995–2025)",dots:true,points:data.zones.map((r,i)=>[midpoint[i],r.ols_decade])}]:
[{label:"Annual anomaly",points:state.years.map((x,i)=>[x,state.anomaly[i]])},
{label:"OLS fit",color:"alt",points:state.years.map((x,i)=>[x,state.fit[i]])}],
xLabel:seasonal?"Month number":zonal?"Latitude band midpoint (deg)":"Year",yLabel:zonal?"Trend (°C/decade)":"Anomaly (°C)",
items:[["OLS (°C/decade)",fmt(state.ols_decade,4)],["Theil–Sen (°C/decade)",fmt(state.ts_decade,4)],
["OLS 95% interval",state.ols_residual_block_95.map(x=>fmt(x,3)).join(" to ")]],
headers:zonal?["Latitude band","OLS (°C/decade)","Theil–Sen","95% block interval"]:["Region","First year","OLS (°C/decade)","Theil–Sen","95% block interval"],
rows:(zonal?data.zones:data.states.filter(r=>r.start===state.start)).map(r=>[...(zonal?[r.zone]:[r.region,r.start]),fmt(r.ols_decade,4),fmt(r.ts_decade,4),r.ols_residual_block_95.map(x=>fmt(x,3)).join(" to ")]),
note:zonal?"Latitude bands use the fixed 1995–2025 window. The coefficients above refer to the selected regional series.":"Intervals resample circular five-year residual blocks conditional on a linear fit. Anomalies are relative to the GISTEMP reference climatology."};
}
