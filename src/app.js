let DATA = [];
const $ = id => document.getElementById(id);

// ---------- Baca CSV (menangani tanda kutip) ----------
function parseCSV(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

$("csv").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    const t = parseCSV(rd.result);
    const h = t[0].map(x => x.trim().toLowerCase());
    const iS = h.indexOf("sales"), iC = h.indexOf("category"),
          iD = h.indexOf("discount"), iO = h.indexOf("order id");
    if (iS < 0) { $("status").textContent = "Kolom Sales tidak ditemukan."; return; }
    DATA = t.slice(1).filter(r => r.length > iS && r[iS] !== "").map(r => ({
      id: r[iO], category: r[iC], discount: parseFloat(r[iD]), sales: parseFloat(r[iS])
    })).filter(r => !isNaN(r.sales));
    $("status").textContent = `Dataset dimuat: ${DATA.length} transaksi.`;
  };
  rd.readAsText(f, "windows-1252");
});

// ---------- Fitur urut ----------
$("btnSort").onclick = () => {
  if (!DATA.length) return ;
  const name = $("algo").value, order = $("order").value;
  const r = sortTransactions(name, DATA, order);
  $("sortInfo").textContent =
    `${name}: ${r.ms.toFixed(2)} ms, ${r.comparisons.toLocaleString("id-ID")} perbandingan, ${DATA.length} data.`;
  $("tbl").tBodies[0].innerHTML = r.sorted.slice(0, 20).map((x, i) =>
    `<tr><td>${i + 1}</td><td>${x.id}</td><td>${x.category}</td><td>${x.discount}</td><td>${x.sales}</td></tr>`).join("");
};

// ---------- Data uji ----------
function sample(n) {            // n > ukuran dataset -> bootstrap (duplikasi acak)
  const out = [];
  if (n <= DATA.length) {
    const idx = DATA.map((_, i) => i);
    for (let i = 0; i < n; i++) {
      const j = i + Math.floor(Math.random() * (idx.length - i));
      [idx[i], idx[j]] = [idx[j], idx[i]]; out.push(DATA[idx[i]]);
    }
  } else for (let i = 0; i < n; i++) out.push(DATA[Math.floor(Math.random() * DATA.length)]);
  return out;
}
const byAsc = (a, b) => a.sales - b.sales;
function scenario(kind, n) {
  const base = sample(n);
  if (kind === "average") return base;
  base.sort(byAsc);             // .sort() hanya untuk menyiapkan data uji, bukan yang diukur
  if (kind === "worst") return base.reverse();
  for (let k = 0; k < Math.max(1, n * 0.01); k++) {   // best: hampir terurut (1% ditukar)
    const i = Math.floor(Math.random() * n), j = Math.floor(Math.random() * n);
    [base[i], base[j]] = [base[j], base[i]];
  }
  return base;
}

function median(a) { a = a.slice().sort((x, y) => x - y); return a[a.length >> 1]; }
function measure(name, rows) {
  const t = []; let cmps = 0;
  for (let k = 0; k < 3; k++) { const r = sortTransactions(name, rows, "asc"); t.push(r.ms); cmps = r.comparisons; }
  return { ms: median(t), cmps };
}

// ---------- Grafik canvas ----------
function drawChart(title, sizes, series) {
  const c = document.createElement("canvas"); c.width = 640; c.height = 320; $("benchOut").appendChild(c);
  const g = c.getContext("2d"), L = 60, B = 40, T = 30, R = 20, W = c.width, H = c.height;
  const maxY = Math.max(...series.flatMap(s => s.v)) || 1, maxX = sizes[sizes.length - 1];
  g.font = "12px sans-serif"; g.fillStyle = "#1d2433"; g.fillText(title, L, 18);
  g.strokeStyle = "#999"; g.beginPath(); g.moveTo(L, T); g.lineTo(L, H - B); g.lineTo(W - R, H - B); g.stroke();
  for (let i = 0; i <= 4; i++) {
    const y = H - B - (i / 4) * (H - B - T);
    g.fillText((maxY * i / 4).toFixed(1), 4, y + 4);
    g.strokeStyle = "#eee"; g.beginPath(); g.moveTo(L, y); g.lineTo(W - R, y); g.stroke();
  }
  sizes.forEach(n => g.fillText(n, L + (n / maxX) * (W - L - R) - 10, H - B + 16));
  g.fillText("ukuran data (n)", W / 2 - 40, H - 6); g.fillText("ms", 4, 18);
  series.forEach((s, k) => {
    g.strokeStyle = s.color; g.lineWidth = 2; g.beginPath();
    s.v.forEach((y, i) => {
      const px = L + (sizes[i] / maxX) * (W - L - R), py = H - B - (y / maxY) * (H - B - T);
      i ? g.lineTo(px, py) : g.moveTo(px, py);
    });
    g.stroke(); g.fillStyle = s.color; g.fillText(s.name, W - 150, T + 14 * (k + 1));
  });
}

// ---------- Benchmark ----------
$("btnBench").onclick = async () => {
  if (!DATA.length) return;
  const sizes = [100, 200, 400, 600, 800, 1000, 2000, 5000];
  const kinds = [["best", "Best case (hampir terurut)"], ["average", "Average case (acak)"], ["worst", "Worst case (terurut terbalik)"]];
  $("benchOut").innerHTML = ""; let md = "";
  for (const [kind, label] of kinds) {
    const res = { "Insertion Sort": [], "Merge Sort": [] };
    for (const n of sizes) {
      $("benchStatus").textContent = `Mengukur ${label}, n=${n}...`;
      await new Promise(r => setTimeout(r));
      const rows = scenario(kind, n);
      for (const a in res) res[a].push(measure(a, rows));
    }
    drawChart(label, sizes, [
      { name: "Insertion Sort", color: "#c0392b", v: res["Insertion Sort"].map(x => x.ms) },
      { name: "Merge Sort", color: "#1f6feb", v: res["Merge Sort"].map(x => x.ms) }]);
    const t = `| n | Insertion (ms) | Insertion (perbandingan) | Merge (ms) | Merge (perbandingan) |\n|---|---|---|---|---|\n` +
      sizes.map((n, i) => { const a = res["Insertion Sort"][i], b = res["Merge Sort"][i];
        return `| ${n} | ${a.ms.toFixed(3)} | ${a.cmps} | ${b.ms.toFixed(3)} | ${b.cmps} |`; }).join("\n");
    md += `\n#### ${label}\n\n${t}\n`;
  }
  $("benchStatus").textContent = "Selesai.";
  const ta = document.createElement("textarea");
  ta.style = "width:100%;height:240px;font-family:monospace"; ta.value = md; $("benchOut").appendChild(ta);
};
