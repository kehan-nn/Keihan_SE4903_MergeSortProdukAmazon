let DATA = [];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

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
const col = (h, names) => h.findIndex(x => names.includes(x));

$("csv").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    const t = parseCSV(rd.result);
    const h = t[0].map(x => x.trim().toLowerCase());
    const iT = col(h, ["title", "name", "product_name", "product name"]),
          iP = col(h, ["price"]),
          iS = col(h, ["stars", "rating"]),
          iR = col(h, ["reviews", "review_count", "ratings"]);
    if (iT < 0 || iP < 0) { $("status").textContent = "Kolom title/price tidak ditemukan di CSV."; return; }
    const all = t.slice(1).filter(r => r.length > iP);
    DATA = all.map(r => ({
      name: r[iT], price: parseFloat(r[iP]),
      stars: iS >= 0 ? parseFloat(r[iS]) || 0 : 0,
      reviews: iR >= 0 ? parseInt(r[iR]) || 0 : 0
    })).filter(r => r.price > 0);   // buang harga kosong/0 (data tidak valid)
    $("status").textContent = `Dataset dimuat: ${DATA.length} produk (${all.length - DATA.length} baris dibuang karena harga kosong/0).`;
  };
  rd.readAsText(f, "utf-8");
});

// ---------- Fitur urut ----------
$("btnSort").onclick = () => {
  if (!DATA.length) return alert("Muat dataset dulu.");
  const name = $("algo").value, key = $("key").value, order = $("order").value;
  const r = sortProducts(name, DATA, key, order);
  $("sortInfo").textContent =
    `${name}: ${r.ms.toFixed(2)} ms, ${r.comparisons.toLocaleString("id-ID")} perbandingan, ${DATA.length} produk.`;
  $("tbl").tBodies[0].innerHTML = r.sorted.slice(0, 20).map((x, i) =>
    `<tr><td>${i + 1}</td><td>${esc(x.name.slice(0, 70))}</td><td>${x.price}</td><td>${x.stars}</td><td>${x.reviews}</td></tr>`).join("");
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
function scenario(kind, n, key) {
  const base = sample(n);
  if (kind === "random") return base;
  base.sort((a, b) => a[key] - b[key]);   // .sort() hanya menyiapkan data uji, tidak diukur
  return kind === "reversed" ? base.reverse() : base;
}
function median(a) { a = a.slice().sort((x, y) => x - y); return a[a.length >> 1]; }
// Kedua algoritma diukur bergantian (A,B,B,A,...) agar tidak ada yang selalu "kena"
// garbage collection dari algoritma sebelumnya. Hasil = median dari 7 pengukuran.
function measurePair(names, rows, key) {
  const t = { [names[0]]: [], [names[1]]: [] }, cmps = {};
  for (const n of names) sortProducts(n, rows, key, "asc");            // pemanasan (JIT)
  for (let k = 0; k < 7; k++) {
    const order = k % 2 ? [names[1], names[0]] : names;
    for (const n of order) { const r = sortProducts(n, rows, key, "asc"); t[n].push(r.ms); cmps[n] = r.comparisons; }
  }
  return Object.fromEntries(names.map(n => [n, { ms: median(t[n]), cmps: cmps[n] }]));
}

// ---------- Grafik canvas ----------
function drawChart(title, sizes, series) {
  const c = document.createElement("canvas"); c.width = 640; c.height = 320; $("benchOut").appendChild(c);
  const g = c.getContext("2d"), L = 60, B = 40, T = 30, R = 36, W = c.width, H = c.height;
  const maxY = Math.max(...series.flatMap(s => s.v)) || 1;
  const X = i => L + (i / (sizes.length - 1)) * (W - L - R);
  g.font = "12px sans-serif"; g.fillStyle = "#1d2433"; g.fillText(title, L, 18);
  g.strokeStyle = "#999"; g.beginPath(); g.moveTo(L, T); g.lineTo(L, H - B); g.lineTo(W - R, H - B); g.stroke();
  for (let i = 0; i <= 4; i++) {
    const y = H - B - (i / 4) * (H - B - T);
    g.fillText((maxY * i / 4).toFixed(1), 4, y + 4);
    g.strokeStyle = "#eee"; g.beginPath(); g.moveTo(L, y); g.lineTo(W - R, y); g.stroke();
  }
  g.textAlign = "center"; sizes.forEach((n, i) => g.fillText(n, X(i), H - B + 16)); g.textAlign = "left";
  g.fillText("ukuran data (n)", W / 2 - 40, H - 6); g.fillText("ms", 4, 18);
  series.forEach((s, k) => {
    g.strokeStyle = s.color; g.lineWidth = 2; g.beginPath();
    s.v.forEach((y, i) => { const py = H - B - (y / maxY) * (H - B - T); i ? g.lineTo(X(i), py) : g.moveTo(X(i), py); });
    g.stroke(); g.fillStyle = s.color; g.fillText(s.name, W - 170, T + 14 * (k + 1));
  });
}

// ---------- Benchmark ----------
$("btnBench").onclick = async () => {
  if (!DATA.length) return alert("Muat dataset dulu.");
  const key = $("key").value, keyName = key === "price" ? "harga" : "rating";
  const sizes = [1000, 5000, 10000, 20000, 50000, 100000];
  const kinds = [["sorted", "Data terurut naik"], ["random", "Data acak"], ["reversed", "Data terurut turun"]];
  const A = "Top-down (rekursif)", B = "Bottom-up (iteratif)";
  $("benchOut").innerHTML = ""; let md = `Kunci pengurutan: ${keyName}\n`;
  // Pemanasan JIT dengan data acak (sebelum mengukur), agar mesin JavaScript sudah melihat
  // semua pola data dan hasil ukur tidak dipengaruhi proses optimasi/deoptimasi.
  $("benchStatus").textContent = "Pemanasan...";
  await new Promise(r => setTimeout(r));
  for (let k = 0; k < 4; k++) { const w = sample(20000); for (const a of [A, B]) sortProducts(a, w, key, "asc"); }
  for (const [kind, label] of kinds) {
    const res = { [A]: [], [B]: [] };
    for (const n of sizes) {
      $("benchStatus").textContent = `Mengukur ${label}, n=${n}...`;
      await new Promise(r => setTimeout(r));
      const rows = scenario(kind, n, key);
      const m = measurePair([A, B], rows, key);
      for (const a in res) res[a].push(m[a]);
    }
    drawChart(`${label} (urut ${keyName})`, sizes, [
      { name: A, color: "#c0392b", v: res[A].map(x => x.ms) },
      { name: B, color: "#1f6feb", v: res[B].map(x => x.ms) }]);
    md += `\n#### ${label}\n\n| n | Top-down (ms) | Top-down (perbandingan) | Bottom-up (ms) | Bottom-up (perbandingan) |\n|---|---|---|---|---|\n` +
      sizes.map((n, i) => `| ${n} | ${res[A][i].ms.toFixed(2)} | ${res[A][i].cmps} | ${res[B][i].ms.toFixed(2)} | ${res[B][i].cmps} |`).join("\n") + "\n";
  }
  $("benchStatus").textContent = "Selesai.";
  const ta = document.createElement("textarea");
  ta.style = "width:100%;height:260px;font-family:monospace"; ta.value = md; $("benchOut").appendChild(ta);
};
