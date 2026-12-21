import {get, fmt, pct, data, ready, options, table, csv} from "./lab.js";

ready(async () => {
  const result = await data(), keys = ["amplitude","speed","noise"];
  for (const key of keys) {
    const values = [...new Set(result.examples.map((e) => e[key]))];
    options(get(key), values.map((value) => [value,value]));
  }
  get("amplitude").value = 45;
  get("speed").value = 5;
  get("noise").value = 8;
  const selected = (key) => Number(get(key).value);
  const current = () => result.examples.find((e) => keys.every((key) => e[key] === selected(key)));
  function raster(id, array, tracks, now) {
    const side = 96, size = side*3;
    const canvas = get(id), ctx = canvas.getContext("2d");
    canvas.width = canvas.height = size;
    const native = document.createElement("canvas");
    native.width = native.height = side;
    const raw = native.getContext("2d"), frame = raw.createImageData(side,side);
    array.forEach((tone, i) => frame.data.set([tone,tone,tone,255], 4*i));
    raw.putImageData(frame,0,0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(native,0,0,size,size);
    for (const [xy,color,dashed] of tracks) {
      if (!xy) continue;
      ctx.strokeStyle=color;
      ctx.fillStyle=color;
      ctx.lineWidth=1.8;
      ctx.setLineDash(dashed ? [5,4] : []);
      ctx.beginPath();
      xy.forEach(([x,y], i) => ctx[i ? "lineTo" : "moveTo"](3*x+1.5,3*y+1.5));
      ctx.stroke();
      ctx.beginPath();
      ctx.setLineDash([]);
      ctx.arc(xy[now][0]*3+1.5,xy[now][1]*3+1.5,dashed?7:4,0,2*Math.PI);
      ctx.stroke();
    }
  }
  function render() {
    const example = current(), now = selected("frame");
    const show = get("overlay").value;
    const track = example.tracks[0];
    get("frame-label").textContent = (now+1) + " / 4";
    get("count").textContent = example.tracks.length;
    get("best").textContent = track ? fmt(track.speed) + " px" : "—";
    get("shift").textContent = example.shifts[now].slice().reverse().join(", ");
    const lines = [];
    if (show !== "off" && track) lines.push([track.xy,"#8dffff",false]);
    if (show === "both" && example.truth) lines.push([example.truth,"#ffd53d",true]);
    raster("aligned",example.aligned[now],[],now);
    raster("difference",example.difference[now],lines,now);
    const position = track?.xy[now];
    get("summary").textContent = position ? "Best candidate at (x, y) = (" +
      position.map((v) => fmt(v,1)).join(", ") + ") pixels in exposure " + (now+1) + "." :
      "No four-frame candidate passed the current detection filter in this demonstration scene.";
    get("speed").disabled = example.amplitude === 0;
    const cells = result.cells.filter((r) => r.noise === example.noise && r.amplitude === example.amplitude &&
      r.speed === (example.amplitude ? example.speed : 0));
    const band = (bounds) => bounds ? " [" + bounds.map(pct).join("–") + "]" : "";
    table("metrics",["Method","Recovery [95%]","Any false track [95%]","Mean false tracks","Scenes"],
      cells.map((r) => [r.method,pct(r.recovery)+band(r.recovery_95),
        pct(r.any_false_track)+band(r.any_false_95),fmt(r.mean_false_tracks),r.n]));
  }
  for (const id of [...keys,"frame","overlay"]) get(id).addEventListener("input",render);
  get("export").addEventListener("click",() => {
    const example = current();
    const rows = example.tracks.flatMap((track,i) => track.xy.map(([x,y],frame) => ["candidate " + (i+1),frame+1,x,y]));
    if (example.truth) rows.push(...example.truth.map(([x,y],frame) => ["injected truth",frame+1,x,y]));
    csv("tracklets-" + example.seed + ".csv",[["trajectory","exposure","x_px","y_px"],...rows]);
  });
  render();
});
