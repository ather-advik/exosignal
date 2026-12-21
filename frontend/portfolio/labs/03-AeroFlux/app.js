import {get, fmt, data, ready, options, table, csv, chart} from "./lab.js";

ready(async () => {
  const result = await data(), camber = get("camber"), thickness = get("thickness"), angle = get("angle");
  for (const key of ["camber","thickness"]) {
    const list = [...new Set(result.states.map((row) => row[key]))];
    options(get(key), list.map((value) => [value, fmt(value*100,0) + "% chord"]));
  }
  thickness.value = .12;
  function current() {
    return result.states.find((row) => row.camber === Number(camber.value) &&
      row.thickness === Number(thickness.value) && row.angle === Number(angle.value));
  }
  function pressurePoints(row, first, end) {
    return row.centers.slice(first,end).map(([x],i) => [x,row.cp[first+i]]);
  }
  function paint() {
    const row = current();
    get("angle-label").textContent = row.angle + "°";
    get("lift").textContent = fmt(row.cl,4);
    get("drag").textContent = fmt(row.cd_skin,5);
    get("moment").textContent = fmt(row.cm_ccw,4);
    chart(get("foil"),{series:[{points:row.coordinates}],xRange:[-.025,1.025],
      yRange:[-.14,.17],xLabel:"Chord station x/c",yLabel:"Section y/c"});
    const split = row.cp.length/2;
    chart(get("pressure"),{series:[{points:pressurePoints(row,0,split)},
      {points:pressurePoints(row,split,row.cp.length),color:"alt"}],
      xLabel:"Chord station x/c",yLabel:"Pressure coefficient"});
  }
  const best = result.design[0];
  if (best) {
    get("design-note").textContent = "Constrained sweep minimum on the sampled grid: " + fmt(100*best.camber,0) +
      "% camber, " + fmt(100*best.thickness,0) + "% thickness, " + best.angle + "° incidence. Lift " +
      fmt(best.cl,4) + ". Feasible points require lift from 0.59 to 0.71 and moment magnitude at most 0.07.";
    get("design").addEventListener("click", () => {
      camber.value=best.camber; thickness.value=best.thickness; angle.value=best.angle; paint();
    });
  } else {
    get("design").disabled = true;
    get("design-note").textContent = "No sampled design met the lift and moment bounds.";
  }
  get("validation").textContent = "Lift RMSE " + fmt(result.cl_panel_rmse,4) +
    " for the panel solver and " + fmt(result.cl_thin_rmse,4) + " for thin-airfoil theory. Drag-proxy RMSE " +
    fmt(result.cd_skin_rmse,5) + ".";
  table("reference",["Incidence","Measured lift","Panel lift","Thin-airfoil lift","Measured drag","Drag proxy"],
    result.comparison.map((r) => [fmt(r.angle)+"°",fmt(r.cl_observed,4),fmt(r.cl_panel,4),fmt(r.cl_thin,4),
      fmt(r.cd_observed,5),fmt(r.cd_skin,5)]));
  for (const input of [camber,thickness,angle]) input.addEventListener("input",paint);
  get("export").addEventListener("click", () => {
    const row = current();
    csv("airfoil-pressure.csv",[["surface","x_over_c","y_over_c","cp"],
      ...row.centers.map(([x,y],i) => [i < row.cp.length/2 ? "upper":"lower",x,y,row.cp[i]])]);
  });
  window.addEventListener("resize",paint);
  paint();
});
