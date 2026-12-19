function insertionSort(arr, cmp) {
  const a = arr.slice();
  let comparisons = 0;
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i - 1;
    while (j >= 0) {
      comparisons++;
      if (cmp(a[j], key) > 0) { a[j + 1] = a[j]; j--; }
      else break;
    }
    a[j + 1] = key;
  }
  return { sorted: a, comparisons };
}
function mergeSort(arr, cmp) {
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
const Sorters = { "Insertion Sort": insertionSort, "Merge Sort": mergeSort };
function sortTransactions(strategyName, rows, order = "asc") {
  const dir = order === "asc" ? 1 : -1;
  const cmp = (x, y) => dir * (x.sales - y.sales);
  const t0 = performance.now();
  const res = Sorters[strategyName](rows, cmp);
  res.ms = performance.now() - t0;
  return res;
}
