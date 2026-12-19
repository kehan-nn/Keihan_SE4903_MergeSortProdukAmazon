// Merge Sort top-down (rekursif)
function mergeSortTopDown(arr, cmp) {
  let comparisons = 0;
  function sort(a) {
    if (a.length <= 1) return a;
    const mid = a.length >> 1;
    const l = sort(a.slice(0, mid));
    const r = sort(a.slice(mid));
    const out = [];
    let i = 0, j = 0;
    while (i < l.length && j < r.length) {
      comparisons++;
      if (cmp(l[i], r[j]) <= 0) out.push(l[i++]);
      else out.push(r[j++]);
    }
    while (i < l.length) out.push(l[i++]);
    while (j < r.length) out.push(r[j++]);
    return out;
  }
  return { sorted: sort(arr), comparisons };
}

// Merge Sort bottom-up (iteratif): gabung run selebar 1, 2, 4, 8, ... tanpa rekursi
function mergeSortBottomUp(arr, cmp) {
  const n = arr.length;
  let src = arr.slice(), dst = arr.slice(), comparisons = 0;   // dua buffer berukuran n
  for (let width = 1; width < n; width *= 2) {
    for (let lo = 0; lo < n; lo += 2 * width) {
      const mid = Math.min(lo + width, n), hi = Math.min(lo + 2 * width, n);
      let i = lo, j = mid, k = lo;
      while (i < mid && j < hi) {
        comparisons++;
        if (cmp(src[i], src[j]) <= 0) dst[k++] = src[i++];
        else dst[k++] = src[j++];
      }
      while (i < mid) dst[k++] = src[i++];
      while (j < hi) dst[k++] = src[j++];
    }
    const tmp = src; src = dst; dst = tmp;   // tukar peran buffer
  }
  return { sorted: src, comparisons };
}

// Strategy: kedua versi dipanggil lewat satu kontrak yang sama
const Sorters = {
  "Top-down (rekursif)": mergeSortTopDown,
  "Bottom-up (iteratif)": mergeSortBottomUp
};

// key: "price" atau "stars" (rating); order: "asc" atau "desc"
function sortProducts(strategyName, rows, key = "price", order = "asc") {
  const dir = order === "asc" ? 1 : -1;
  const cmp = (x, y) => dir * (x[key] - y[key]);
  const t0 = performance.now();
  const res = Sorters[strategyName](rows, cmp);
  res.ms = performance.now() - t0;
  return res;
}
