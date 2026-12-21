import {get, fmt, pct, data, ready, options, table, csv, chart} from "./lab.js";

ready(async () => {
  const result = await data();
  const target = get("target"), view = get("view"), period = get("period");
  const width = get("fold-width");
  let shown = [], headings = [];
  options(target, result.cases.map((row, i) => [i, "KIC " + row.kic]));
  function current() { return result.cases[Number(target.value)]; }
  function choose() {
    const row = current();
    period.min = Math.max(.65, row.period_d*.7);
    period.max = Math.min(7.5, row.period_d*1.3);
    period.value = row.period_d;
    paint();
  }
  function paint() {
    const row = current(), p = Number(period.value);
    const mode = view.value, bound = Number(width.value);
    period.disabled = width.disabled = mode !== "fold";
    get("best").textContent = fmt(row.period_d, 4) + " d";
    get("depth").textContent = fmt(row.depth_ppm, 0) + " ± " + fmt(row.depth_se_ppm, 0) + " ppm";
    get("disposition").textContent = row.catalog.koi_disposition;
    get("period-label").textContent = fmt(p, 3) + " d";
    const catalogPeriod = Number(row.catalog.koi_period);
    get("case-detail").textContent = "Catalog period " + fmt(catalogPeriod, 4) +
      " d · Odd/even depth difference " + fmt(row.odd_even_sigma) + " σ · " +
      row.transits + " sampled box events · Catalog flags " +
      (["SS", "NT", "CO", "EC"].filter((flag) => row.catalog["koi_fpflag_" + flag.toLowerCase()] === "1").join(", ") || "none recorded");
    const xLabel = mode === "power" ? "Trial period (days)" : mode === "fold" ? "Time from transit (days)" : "Time since first cadence (days)";
    const yLabel = mode === "power" ? "BLS log likelihood" : "Relative flux (ppm from unity)";
    if (mode === "power") shown = row.period_grid.map((x, i) => [x, row.power[i]]);
    else {
      shown = row.time.map((x, i) => {
        const mod = (x - row.epoch_d + p/2) % p;
        return [mode === "fold" ? (mod + p) % p - p/2 : x, (row.flux[i]-1)*1e6];
      });
      if (mode === "fold") shown = shown.filter(([x]) => Math.abs(x) <= bound);
    }
    headings = [xLabel, yLabel];
    get("chart-desc").textContent = mode === "fold"
      ? "Phase-folded at " + fmt(p, 3) + " days using the BLS reference epoch. Each dot is one quality-zero cadence."
      : mode === "power" ? "Weighted box-model likelihood on the search grid." : "Detrended, median-normalized PDCSAP flux.";
    chart(get("chart"), {series:[{points:shown,dots:mode !== "power"}],xLabel,yLabel,
      xRange:mode === "fold" ? [-bound,bound] : undefined});
  }
  const interval = (m, key) => m[key + "_95"]?.map(pct).join("–") || "—";
  table("metrics", ["Added noise", "Method", "Recall [95%]", "Precision [95%]", "Null false alarms [95%]", "Injections"],
    result.metrics.map((m) => [m.noise_ppm + " ppm", m.method, ...["recall","precision","false_alarm"]
      .map((key) => pct(m[key]) + " [" + interval(m,key) + "]"),m.injections]));
  target.addEventListener("change", choose);
  for (const control of [view, period, width]) control.addEventListener("input", paint);
  get("reset").addEventListener("click", choose);
  get("export").addEventListener("click", () => csv("kepler-" + current().kic + "-" + view.value + ".csv", [headings,...shown]));
  window.addEventListener("resize", paint);
  choose();
});
