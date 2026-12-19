# Pengurutan Transaksi Superstore berdasarkan Sales: Insertion Sort vs Merge Sort

Tugas Besar Analisis Kompleksitas Algoritma, kelas SE4903.
Studi kasus: soal nomor 26, Bank Referensi Tugas Besar.

## Anggota Kelompok

| NIM | Nama Lengkap |
|---|---|
| 103022400012 | Keihan Akhtariza Ramadhan |

## Deskripsi Studi Kasus

Sebagai staf finance, pengguna ingin mengurutkan daftar transaksi berdasarkan nilai penjualan (Sales) agar laporan performa penjualan dapat disusun dengan cepat.

Dataset yang dipakai adalah **Superstore Dataset** dari Kaggle (vivek468/superstore-dataset-final), berisi **9.994 transaksi** dengan 21 kolom. Kolom yang digunakan aplikasi:

| Kolom | Fungsi |
|---|---|
| Order ID | Identitas transaksi |
| Category | Informasi pendukung |
| Discount | Informasi pendukung |
| Sales | Kunci pengurutan |

Fitur yang dibangun: mengurutkan transaksi berdasarkan Sales (naik atau turun) dengan dua algoritma yang bisa dipilih pengguna, serta menampilkan waktu eksekusi dan jumlah perbandingan pada setiap pengurutan.

## Algoritma yang Dipilih dan Alasan Relevansi

Kedua algoritma diimplementasikan sendiri pada `src/sorters.js`, tanpa memakai fungsi `sort()` bawaan JavaScript.

### Insertion Sort (iteratif)

Algoritma ini membangun daftar terurut selangkah demi selangkah. Setiap elemen diambil lalu disisipkan ke posisi yang tepat pada bagian kiri yang sudah terurut, dengan menggeser elemen yang lebih besar ke kanan.

**Relevansi:** data transaksi sering bertambah sedikit demi sedikit. Jika transaksi baru ditambahkan ke daftar yang sudah terurut, daftar tersebut menjadi hampir terurut, dan pada kondisi ini Insertion Sort hanya perlu sedikit pergeseran sehingga sangat cepat. Algoritma ini juga hemat memori dan stabil.

### Merge Sort (rekursif)

Algoritma ini menerapkan strategi *divide and conquer*: daftar dibagi dua, masing-masing paruh diurutkan secara rekursif, lalu dua paruh terurut digabungkan dengan membandingkan elemen terdepan keduanya.

**Relevansi:** untuk mengurutkan ulang seluruh transaksi dari nol, terutama saat jumlah data besar atau urutannya acak, Merge Sort memberi waktu yang stabil O(n log n) pada kondisi data apa pun. Algoritma ini juga stabil, sehingga transaksi dengan Sales sama tetap berada pada urutan aslinya.

### Antarmuka yang sama (Strategy)

Kedua algoritma diakses lewat satu fungsi, `sortTransactions(nama, rows, order)`, sehingga dapat saling ditukar tanpa mengubah kode pemanggil.

## Cara Menjalankan Aplikasi (Lokal)

Aplikasi berbasis web dengan HTML, CSS, dan JavaScript murni, tanpa instalasi library atau server.

1. Clone atau unduh repositori ini.
2. Buka file `src/index.html` di browser (Chrome, Edge, atau Firefox).
3. Pada bagian **Muat dataset**, pilih file `data/Sample - Superstore.csv`. Setelah berhasil, muncul tulisan "Dataset dimuat: 9994 transaksi."
4. Pada bagian **Urutkan transaksi**, pilih algoritma dan arah urutan, lalu klik **Urutkan**.
5. Pada bagian **Uji running time**, klik **Jalankan pengujian**. Tunggu sampai muncul tulisan "Selesai". Pengujian pada data terbalik berukuran besar dapat memakan waktu beberapa detik.

Struktur repositori:

```
Keihan_SE4903_SortingTransaksiSuperstore/
├── README.md
├── data/            → dataset Superstore (CSV)
├── src/             → seluruh source code aplikasi
│   ├── index.html   → tampilan
│   ├── sorters.js   → Insertion Sort dan Merge Sort
│   └── app.js       → pembacaan CSV, pengukuran waktu, grafik
└── screenshots/     → gambar untuk README
```

## Screenshot Aplikasi

### Memuat dataset

![Memuat dataset](screenshots/01-load-dataset.png)

Dataset Superstore dimuat melalui tombol pilih file, dan aplikasi menampilkan jumlah transaksi yang terbaca, yaitu 9.994.

### Hasil pengurutan

![Hasil pengurutan](screenshots/02-hasil-sort.png)

Tabel menampilkan 20 transaksi pertama setelah diurutkan berdasarkan Sales, beserta algoritma yang dipakai, waktu eksekusi, dan jumlah perbandingan.

## Grafik Perbandingan Running Time

**Metode pengujian**

- Waktu diukur dengan `performance.now()` hanya pada proses pengurutan, tidak termasuk pembacaan data atau penggambaran tampilan.
- Setiap kombinasi diukur 3 kali, lalu diambil nilai median.
- Data uji diambil dari dataset Superstore asli dengan sampling acak (bukan data buatan sendiri).
- Ukuran data: 100, 200, 400, 600, 800, 1.000, 2.000, dan 5.000.
- Tiga skenario data:
  - **Best case:** data hampir terurut (data diurutkan naik, lalu 1% elemen ditukar acak).
  - **Average case:** data acak.
  - **Worst case:** data terurut terbalik (menurun, padahal diurutkan naik).

### Best case

![Grafik best case](screenshots/03-grafik-best.png)

### Average case

![Grafik average case](screenshots/04-grafik-average.png)

### Worst case

![Grafik worst case](screenshots/05-grafik-worst.png)

### Tabel hasil pengujian

#### Best case (hampir terurut)

| n | Insertion (ms) | Insertion (perbandingan) | Merge (ms) | Merge (perbandingan) |
|---|---|---|---|---|
| 100 | 0.100 | 118 | 0.500 | 325 |
| 200 | 0.100 | 301 | 0.100 | 780 |
| 400 | 0.200 | 1563 | 0.200 | 1955 |
| 600 | 0.000 | 2833 | 0.300 | 3598 |
| 800 | 0.100 | 3639 | 0.400 | 4543 |
| 1000 | 0.300 | 8382 | 0.500 | 6473 |
| 2000 | 1.000 | 35197 | 1.500 | 15268 |
| 5000 | 2.100 | 161749 | 1.200 | 42741 |

#### Average case (acak)

| n | Insertion (ms) | Insertion (perbandingan) | Merge (ms) | Merge (perbandingan) |
|---|---|---|---|---|
| 100 | 0.100 | 2329 | 0.000 | 552 |
| 200 | 0.100 | 10265 | 0.100 | 1274 |
| 400 | 0.400 | 40016 | 0.200 | 2982 |
| 600 | 1.600 | 88188 | 0.500 | 4808 |
| 800 | 2.100 | 162955 | 0.400 | 6714 |
| 1000 | 3.000 | 250983 | 0.600 | 8705 |
| 2000 | 13.000 | 1009996 | 0.900 | 19408 |
| 5000 | 48.800 | 6327350 | 1.600 | 55210 |

#### Worst case (terurut terbalik)

| n | Insertion (ms) | Insertion (perbandingan) | Merge (ms) | Merge (perbandingan) |
|---|---|---|---|---|
| 100 | 0.000 | 4950 | 0.100 | 356 |
| 200 | 0.100 | 19900 | 0.000 | 815 |
| 400 | 0.400 | 79798 | 0.000 | 1832 |
| 600 | 1.400 | 179688 | 0.100 | 2935 |
| 800 | 3.100 | 319582 | 0.200 | 4077 |
| 1000 | 5.100 | 499471 | 0.200 | 5081 |
| 2000 | 17.500 | 1998794 | 0.400 | 11273 |
| 5000 | 90.500 | 12495422 | 1.000 | 32681 |

Catatan: resolusi `performance.now()` di browser sekitar 0,1 ms, sehingga nilai waktu yang sangat kecil (misalnya 0.000 atau 0.100) hanya bisa dipakai sebagai gambaran kasar. Jumlah perbandingan tidak terpengaruh oleh hal ini dan menjadi bukti yang lebih andal.

## Kelas Kompleksitas

Hasil analisis teoretis kedua algoritma:

| Algoritma | Best case | Average case | Worst case | Memori tambahan |
|---|---|---|---|---|
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |

Penjelasan singkat:

- **Insertion Sort.** Pada data yang sudah (hampir) terurut, tiap elemen hanya dibandingkan satu atau beberapa kali sehingga O(n). Pada data acak, rata-rata setiap elemen bergeser separuh jalan sehingga jumlah perbandingan sekitar n²/4. Pada data terbalik, setiap elemen bergeser sejauh mungkin sehingga sekitar n²/2 perbandingan. Keduanya O(n²).
- **Merge Sort.** Pembagian dua menghasilkan sekitar log n tingkat rekursi, dan setiap tingkat memproses n elemen saat penggabungan sehingga O(n log n) pada semua kondisi data. Penggabungan memerlukan array bantu sehingga memori tambahan O(n).

## Analisis Perbandingan

**1. Best case (data hampir terurut).** Pada n kecil sampai 800, kedua algoritma sama-sama sangat cepat (di bawah 0,5 ms), dan selisihnya berada di sekitar batas resolusi timer sehingga tidak bisa dibedakan secara meyakinkan. Insertion Sort tampak sedikit lebih cepat sampai n = 2.000 (1,0 ms vs 1,5 ms), tetapi pada n = 5.000 Merge Sort lebih cepat (1,2 ms vs 2,1 ms). Pada grafik, kedua kurva berpotongan di sekitar n = 3.000. Jumlah perbandingan menjelaskan hal ini: pada n = 5.000 Insertion Sort memerlukan 161.749 perbandingan, sedangkan Merge Sort 42.741. Penyebabnya adalah cara data "hampir terurut" dibuat, yaitu menukar 1% elemen, sehingga jumlah elemen yang tertukar ikut bertambah seiring n. Akibatnya jumlah inversi, dan juga pergeseran pada Insertion Sort, ikut tumbuh: perbandingan naik dari 8.382 (n = 1.000) menjadi 161.749 (n = 5.000), yaitu sekitar 19 kali lipat untuk n yang naik 5 kali. Biaya O(n) murni hanya terjadi pada data yang benar-benar sudah terurut. Pada data hampir terurut, biayanya O(n + d) dengan d adalah jumlah inversi.

**2. Average case (data acak).** Selisih mulai terlihat jelas pada n = 600 (1,6 ms vs 0,5 ms). Setelah itu jaraknya melebar: pada n = 1.000 Insertion Sort 5 kali lebih lambat (3,0 ms vs 0,6 ms), pada n = 2.000 sekitar 14 kali (13,0 ms vs 0,9 ms), dan pada n = 5.000 sekitar 30 kali (48,8 ms vs 1,6 ms). Kurva Insertion Sort melengkung ke atas (kuadratik), sedangkan Merge Sort hampir datar.

**3. Worst case (data terurut terbalik).** Pada n = 5.000 Insertion Sort membutuhkan 90,5 ms, sedangkan Merge Sort hanya 1,0 ms (sekitar 90 kali lebih cepat). Insertion Sort hampir dua kali lebih lambat dibanding average case (90,5 ms vs 48,8 ms), sesuai teori n²/2 berbanding n²/4. Waktu Merge Sort relatif tidak berubah, malah sedikit lebih kecil dari average case (1,0 ms vs 1,6 ms) dengan perbandingan lebih sedikit (32.681 vs 55.210). Pada data terbalik, saat penggabungan salah satu sisi habis lebih dulu sehingga perbandingan yang diperlukan lebih sedikit. Kelas kompleksitasnya tetap O(n log n).

**4. Kesesuaian jumlah perbandingan dengan teori (n = 5.000).**

| Algoritma dan kasus | Perkiraan teori | Hasil pengujian |
|---|---|---|
| Insertion Sort, average | n²/4 = 6.250.000 | 6.327.350 |
| Insertion Sort, worst | n(n-1)/2 = 12.497.500 | 12.495.422 |
| Merge Sort | n log₂ n ≈ 61.439 | 55.210 (average), 42.741 (best), 32.681 (worst) |

Hasil pengujian sangat dekat dengan teori. Pada worst case, Insertion Sort sedikit di bawah angka teori kemungkinan karena ada nilai Sales yang sama pada dataset, sehingga elemen bernilai sama tidak perlu digeser. Pada Merge Sort, angka teori n log₂ n adalah batas atas kasar, dan jumlah perbandingan sebenarnya berada di bawahnya.

**5. Pertumbuhan saat n dilipatduakan (1.000 menjadi 2.000).** Pada average case, perbandingan Insertion Sort naik 4,02 kali (250.983 menjadi 1.009.996) dan waktunya naik 4,3 kali (3,0 ms menjadi 13,0 ms), sesuai pola kuadratik. Perbandingan Merge Sort hanya naik 2,23 kali (8.705 menjadi 19.408), sesuai pola n log n. Pada worst case, perbandingan Insertion Sort naik 4,0 kali (499.471 menjadi 1.998.794).

**6. Penyimpangan dan keterbatasan pengukuran.** Waktu eksekusi berukuran sangat kecil dan timer browser beresolusi sekitar 0,1 ms, sehingga ada nilai yang tampak janggal, misalnya 0,000 ms pada Insertion Sort n = 600 (best case) dan waktu Merge Sort n = 2.000 (1,5 ms) yang lebih besar daripada n = 5.000 (1,2 ms). Hal ini dipengaruhi pembulatan timer, optimasi JIT, dan proses lain di komputer, bukan karena algoritmanya. Karena itu jumlah perbandingan dipakai sebagai pembanding utama, sebab nilainya deterministik dan tidak terpengaruh kondisi komputer. Pada n kecil, Merge Sort juga memiliki overhead rekursi dan pembuatan array baru sehingga tidak selalu lebih cepat.

**7. Kesimpulan.** Hasil empiris sesuai dengan teori: Insertion Sort tumbuh kuadratik pada data acak dan terbalik, sedangkan Merge Sort tumbuh mendekati n log n pada semua kondisi. Untuk fitur pengurutan transaksi berdasarkan Sales, Merge Sort lebih tepat sebagai pilihan utama untuk mengurutkan ulang data besar. Insertion Sort tetap berguna untuk data kecil atau data yang hanya mengalami perubahan kecil dari kondisi terurut.

## ADR (Architecture Decision Record)

**Judul:** Pemilihan algoritma pengurutan transaksi berdasarkan Sales.

**Status:** Diterima.

**Konteks:** Staf finance mengurutkan transaksi berdasarkan Sales dalam dua situasi: (1) mengurutkan ulang seluruh data dari nol, yang sering berupa data besar dengan urutan acak, dan (2) memperbarui daftar yang sebelumnya sudah terurut setelah ada transaksi baru atau perubahan kecil.

**Keputusan:** Menyediakan kedua algoritma (Insertion Sort dan Merge Sort) di balik satu antarmuka yang sama (`sortTransactions`) dengan pola Strategy, sehingga algoritma dapat dipilih sesuai kondisi data tanpa mengubah kode pemanggil.

**Kapan Insertion Sort lebih menguntungkan:**

- Data sudah hampir terurut atau pembaruannya inkremental (misalnya transaksi baru ditambahkan ke daftar yang sudah terurut). Kompleksitasnya mendekati O(n).
- Jumlah data kecil, karena tidak ada overhead rekursi dan alokasi array tambahan.
- Memori terbatas, karena hanya butuh O(1) memori tambahan.

**Kapan Merge Sort lebih menguntungkan:**

- Mengurutkan ulang data besar dari nol, terutama data acak atau terbalik, karena waktunya terjamin O(n log n) sedangkan Insertion Sort bisa menjadi O(n²).

**Alasan:** Kedua algoritma stabil, sehingga transaksi dengan Sales yang sama tetap berada pada urutan semula, dan itu penting untuk laporan keuangan. Perbedaan utama ada pada kebutuhan waktu dan memori: Insertion Sort unggul di data hampir terurut dan hemat memori, sedangkan Merge Sort unggul di data besar yang tidak teratur.

**Bukti dari pengujian:** pada n = 5.000, Insertion Sort memerlukan 48,8 ms pada data acak dan 90,5 ms pada data terbalik, sedangkan Merge Sort hanya 1,6 ms dan 1,0 ms. Pada data hampir terurut (1% elemen tertukar), selisih waktu keduanya kecil (2,1 ms vs 1,2 ms), sehingga keunggulan Insertion Sort pada data hampir terurut hanya terlihat jelas bila perubahannya benar-benar sedikit.

**Konsekuensi:**

- Insertion Sort sangat lambat pada data besar yang acak.
- Merge Sort membutuhkan memori O(n) tambahan.
- Pengembangan berikutnya dapat memilih algoritma secara otomatis, misalnya dengan mengecek seberapa terurut data masuk sebelum memilih algoritma.

## Referensi

1. Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). *Introduction to Algorithms* (4th ed.). MIT Press.
2. Superstore Dataset, Kaggle (vivek468): https://www.kaggle.com/datasets/vivek468/superstore-dataset-final
3. MDN Web Docs, `performance.now()`: https://developer.mozilla.org/en-US/docs/Web/API/Performance/now
4. [ISI: materi atau slide mata kuliah Analisis Kompleksitas Algoritma yang Anda pakai]
