# Pengurutan Produk Amazon berdasarkan Harga dan Rating: Merge Sort Top-Down vs Bottom-Up

Tugas Besar Analisis Kompleksitas Algoritma, kelas SE4903.
Studi kasus: soal nomor 19, Bank Referensi Tugas Besar.

## Anggota Kelompok

| NIM | Nama Lengkap |
|---|---|
| 103022400012 | Keihan Akhtariza Ramadhan |

## Deskripsi Studi Kasus

Pada platform e-commerce, pengguna sering mengurutkan daftar produk berdasarkan harga atau rating. Karena jumlah produknya sangat besar, algoritma pengurutan yang dipakai harus efisien.

Dataset yang dipakai adalah **Amazon Products Dataset 2023** dari Kaggle (asaniczka), berisi sekitar 1,4 juta produk. Kolom yang digunakan aplikasi:

| Kolom | Fungsi |
|---|---|
| title | Nama produk |
| price | Harga, salah satu kunci pengurutan |
| stars | Rating, salah satu kunci pengurutan |
| reviews | Jumlah ulasan |

**Penyiapan data.** File aslinya sangat besar sehingga tidak praktis dibuka di browser. Karena itu dibuat sampel acak dari dataset asli dengan skrip `data/sample_dataset.py` (reservoir sampling, seed tetap sehingga hasilnya bisa diulang). Baris dengan harga kosong atau 0 dibuang karena bukan data yang valid. Ukuran uji yang lebih besar dari sampel dibentuk dengan duplikasi acak (bootstrap) dari data asli yang sama.

Fitur yang dibangun: mengurutkan produk berdasarkan harga atau rating (naik atau turun) dengan dua versi Merge Sort yang bisa dipilih pengguna, serta menampilkan waktu eksekusi dan jumlah perbandingan.

## Algoritma yang Dipilih dan Alasan Relevansi

Kedua versi diimplementasikan sendiri di `src/sorters.js`, tanpa fungsi `sort()` bawaan bahasa.

### Merge Sort top-down (rekursif)

Daftar dibagi dua secara rekursif sampai tinggal satu elemen, lalu dua paruh terurut digabungkan dengan membandingkan elemen terdepan keduanya. Alurnya mengikuti pola *divide and conquer* secara langsung sehingga mudah dibaca dan dibuktikan kebenarannya. Kedalaman rekursinya sekitar log₂ n.

### Merge Sort bottom-up (iteratif)

Tidak ada rekursi. Daftar dianggap kumpulan *run* berukuran 1, lalu digabung berpasangan menjadi run berukuran 2, 4, 8, dan seterusnya sampai seluruh data menjadi satu run terurut. Dua buffer dipakai bergantian (ping-pong) sehingga tidak ada pembuatan array baru di setiap penggabungan.

### Relevansi

Data produk e-commerce berjumlah sangat besar dan sering diurutkan ulang. Merge Sort menjamin O(n log n) pada semua kondisi data, tidak seperti algoritma kuadratik yang melambat drastis pada data besar. Merge Sort juga **stabil**: produk dengan harga atau rating sama tetap pada urutan semula, dan itu penting agar tampilan daftar produk konsisten. Dua versi dibandingkan karena versi rekursif dan iteratif memiliki kompleksitas teoretis sama tetapi biaya praktis (overhead rekursi, alokasi memori) bisa berbeda.

### Antarmuka yang sama (Strategy)

Kedua versi diakses lewat satu fungsi, `sortProducts(nama, rows, key, order)`, sehingga dapat saling ditukar tanpa mengubah kode pemanggil.

## Cara Menjalankan Aplikasi (Lokal)

Aplikasi memakai HTML, CSS, dan JavaScript murni, tanpa instalasi library atau server.

1. Clone atau unduh repositori ini.
2. File sampel `data/amazon_sample.csv` (50.000 produk, kolom asin, title, stars, reviews, price) sudah disertakan, jadi bisa langsung dipakai. Untuk membuatnya ulang dari dataset asli Kaggle (`amazon_products.csv`, 1,4 juta baris):
   ```bash
   cd data
   python sample_dataset.py amazon_products.csv 50000
   ```
3. Buka `src/index.html` di browser (Chrome, Edge, atau Firefox).
4. Pada **Muat dataset**, pilih `data/amazon_sample.csv`.
5. Pada **Urutkan produk**, pilih algoritma, kunci (harga atau rating), dan arah urutan, lalu klik **Urutkan**.
6. Pada **Uji running time**, klik **Jalankan pengujian** dan tunggu sampai muncul tulisan "Selesai".

Struktur repositori:

```
Keihan_SE4903_MergeSortProdukAmazon/
├── README.md
├── data/
│   ├── amazon_sample.csv   → sampel 50.000 produk dari dataset asli
│   └── sample_dataset.py   → skrip pembuat sampel dataset
├── src/                    → seluruh source code aplikasi
│   ├── index.html          → tampilan
│   ├── sorters.js          → Merge Sort top-down dan bottom-up
│   └── app.js              → pembacaan CSV, pengukuran waktu, grafik
└── screenshots/            → gambar untuk README
```

## Screenshot Aplikasi

### Memuat dataset

![Memuat dataset](screenshots/01-load-dataset.png)

Dataset dimuat lewat tombol pilih file, dan aplikasi menampilkan jumlah produk yang terbaca, yaitu 50.000 produk. Tidak ada baris yang dibuang karena seluruh harga pada sampel valid (lebih dari 0).

### Hasil pengurutan

![Hasil pengurutan](screenshots/02-hasil-sort.png)

Contoh pengurutan memakai Merge Sort top-down dengan kunci harga dari kecil ke besar pada 50.000 produk. Aplikasi menampilkan algoritma yang dipakai, waktu eksekusi (16,40 ms), dan jumlah perbandingan (718.281), serta tabel 20 produk termurah. Kunci rating dan urutan menurun juga bisa dipilih dari pilihan yang sama.

## Grafik Perbandingan Running Time

**Metode pengujian**

- Waktu diukur dengan `performance.now()` hanya pada proses pengurutan, tidak termasuk pembacaan data atau penggambaran tampilan.
- Setiap kombinasi diukur 7 kali setelah satu kali pemanasan, dengan urutan kedua algoritma digilir (agar tidak ada yang selalu terkena garbage collection dari algoritma sebelumnya), lalu diambil median.
- Data uji berasal dari dataset Amazon asli (bukan data buatan sendiri).
- Ukuran data: 1.000, 5.000, 10.000, 20.000, 50.000, dan 100.000.
- Kunci pengurutan: **harga**.
- Tiga skenario data: **terurut naik**, **acak**, dan **terurut turun**.

### Data terurut naik

![Grafik data terurut naik](screenshots/03-grafik-terurut.png)

### Data acak

![Grafik data acak](screenshots/04-grafik-acak.png)

### Data terurut turun

![Grafik data terurut turun](screenshots/05-grafik-terbalik.png)

### Tabel hasil pengujian

Kunci pengurutan: harga

#### Data terurut naik

| n | Top-down (ms) | Top-down (perbandingan) | Bottom-up (ms) | Bottom-up (perbandingan) |
|---|---|---|---|---|
| 1000 | 0.10 | 4932 | 0.30 | 5052 |
| 5000 | 0.50 | 29804 | 8.30 | 33356 |
| 10000 | 1.10 | 64608 | 0.70 | 71712 |
| 20000 | 2.30 | 139216 | 1.60 | 153424 |
| 50000 | 7.60 | 382512 | 4.70 | 413984 |
| 100000 | 13.80 | 815024 | 8.20 | 877968 |

#### Data acak

| n | Top-down (ms) | Top-down (perbandingan) | Bottom-up (ms) | Bottom-up (perbandingan) |
|---|---|---|---|---|
| 1000 | 0.20 | 8712 | 0.20 | 8711 |
| 5000 | 1.10 | 55192 | 0.80 | 56802 |
| 10000 | 2.10 | 120491 | 1.90 | 123588 |
| 20000 | 4.80 | 260881 | 4.30 | 267288 |
| 50000 | 14.50 | 717988 | 12.50 | 733192 |
| 100000 | 29.70 | 1536004 | 24.70 | 1566494 |

#### Data terurut turun

| n | Top-down (ms) | Top-down (perbandingan) | Bottom-up (ms) | Bottom-up (perbandingan) |
|---|---|---|---|---|
| 1000 | 0.10 | 5469 | 0.10 | 5379 |
| 5000 | 0.60 | 33678 | 0.40 | 32672 |
| 10000 | 1.20 | 72537 | 0.90 | 71057 |
| 20000 | 2.60 | 156869 | 1.90 | 153473 |
| 50000 | 11.20 | 425854 | 6.80 | 420467 |
| 100000 | 14.80 | 906280 | 9.50 | 900311 |

Catatan: pengukuran dijalankan di laptop penulis ([ISI: nama dan versi browser, serta spesifikasi laptop]). Angka milidetik akan berbeda di komputer lain. Resolusi `performance.now()` sekitar 0,1 ms, jadi nilai yang sangat kecil (misalnya 0.10 atau 0.20 ms) hanya gambaran kasar. Dua nilai tampak menyimpang dari pola dan dibahas pada bagian analisis: Bottom-up pada data terurut naik n = 5.000 (8.30 ms) dan Top-down pada data terurut turun n = 50.000 (11.20 ms).

## Kelas Kompleksitas

| Algoritma | Best case | Average case | Worst case | Memori tambahan |
|---|---|---|---|---|
| Merge Sort top-down | O(n log n) | O(n log n) | O(n log n) | O(n) ditambah stack rekursi O(log n) |
| Merge Sort bottom-up | O(n log n) | O(n log n) | O(n log n) | O(n) |

Penjelasan singkat: ada sekitar log₂ n tingkat penggabungan (kedalaman rekursi pada top-down, jumlah putaran lebar run pada bottom-up), dan setiap tingkat memproses n elemen sehingga total O(n log n) pada kondisi data apa pun. Penggabungan memerlukan array bantu sehingga memori tambahan O(n). Karena kelas kompleksitas keduanya sama, perbedaan yang diamati pada pengujian berasal dari faktor konstan, yaitu overhead pemanggilan fungsi rekursif, pembuatan array baru (`slice`), dan penggunaan memori.

## Analisis Perbandingan

**1. Kesesuaian dengan teori.** Kurva kedua versi tumbuh mendekati n log n: hampir lurus dan sedikit melengkung ke atas, tidak membentuk parabola seperti algoritma kuadratik. Untuk n = 100.000, n log₂ n ≈ 1.660.964. Jumlah perbandingan pada data acak adalah 1.536.004 (top-down) dan 1.566.494 (bottom-up), sangat dekat dengan perkiraan teori n log₂ n − 1,25n ≈ 1.535.964. Pada data terurut naik, teori memperkirakan sekitar (n/2) log₂ n ≈ 830.482, sedangkan hasilnya 815.024 (top-down) dan 877.968 (bottom-up). Setiap n dilipatduakan, jumlah perbandingan naik 2,12 sampai 2,17 kali pada ketiga skenario, mendekati perkiraan teori 2,13 sampai 2,15 kali.

**2. Perbandingan waktu.** Pada n ≥ 10.000, bottom-up lebih cepat daripada top-down pada ketiga skenario. Pada n = 100.000, waktunya 8,20 vs 13,80 ms pada data terurut naik (sekitar 41% lebih cepat), 24,70 vs 29,70 ms pada data acak (sekitar 17%), dan 9,50 vs 14,80 ms pada data terurut turun (sekitar 36%). Selisih terkecil terjadi pada data acak (10 sampai 17% untuk n ≥ 10.000) dan terbesar pada data terurut (sekitar 25 sampai 41%). Dugaan kami, pada data acak porsi waktu untuk perbandingan lebih besar sehingga porsi overhead rekursi dan alokasi menjadi lebih kecil, tetapi ini tidak diuji langsung. Pada n kecil (1.000) kedua versi hampir sama dan selisihnya berada di sekitar batas resolusi timer.

**3. Pengaruh kondisi data.** Kelas kompleksitas tetap O(n log n) pada ketiga skenario, tetapi jumlah perbandingan berbeda. Pada n = 100.000, data terurut naik membutuhkan lebih sedikit perbandingan dibanding data acak: 815.024 vs 1.536.004 pada top-down (sekitar 1,9 kali lebih sedikit) dan 877.968 vs 1.566.494 pada bottom-up (sekitar 1,8 kali). Data terurut turun juga lebih sedikit (906.280 pada top-down, sekitar 1,7 kali lebih sedikit dari data acak). Penyebabnya, bila satu sisi penggabungan habis lebih dulu, sisa elemen sisi lain cukup disalin tanpa dibandingkan. Waktu ikut turun: data acak sekitar 2,2 kali lebih lama daripada data terurut naik pada top-down (29,70 vs 13,80 ms) dan sekitar 3 kali pada bottom-up (24,70 vs 8,20 ms). Selain jumlah perbandingan, dugaan kami data terurut membuat prediksi percabangan CPU bekerja lebih baik, tetapi ini tidak diuji langsung.

**4. Jumlah perbandingan kedua versi.** Jumlah perbandingan kedua versi hampir sama. Pada n = 100.000, bottom-up melakukan sekitar 8% lebih banyak perbandingan pada data terurut naik (877.968 vs 815.024), sekitar 2% lebih banyak pada data acak, dan justru sekitar 1% lebih sedikit pada data terurut turun. Penyebab perbedaan kecil ini, bila n bukan pangkat 2, bottom-up menggabungkan run dengan lebar tidak seimbang (run terakhir lebih pendek), sedangkan top-down selalu membagi hampir sama besar. Karena bottom-up tetap lebih cepat 17 sampai 41% walaupun perbandingannya sama atau sedikit lebih banyak, selisih waktu tidak berasal dari jumlah perbandingan. Hal ini sejalan dengan dugaan bahwa penyebabnya adalah overhead pemanggilan rekursi dan pembuatan array baru lewat `slice` pada top-down, tetapi pengujian ini tidak memisahkan faktor-faktor itu secara langsung.

**5. Pertumbuhan.** Ketika n naik dua kali dari 10.000 ke 20.000, waktu naik 2,09 sampai 2,29 kali pada kedua versi di semua skenario, sesuai perkiraan teori 2,15 kali. Dari 50.000 ke 100.000, waktu naik 1,74 sampai 2,05 kali pada data terurut naik dan acak, sedikit di bawah perkiraan teori 2,13 kali. Pada data terurut turun kenaikannya hanya 1,32 kali (top-down) dan 1,40 kali (bottom-up). Penyebabnya adalah nilai n = 50.000 yang tampak terlalu tinggi, terutama top-down pada data terurut turun (11,20 ms), padahal jumlah perbandingannya hanya sekitar 11% lebih banyak dari data terurut naik (425.854 vs 382.512) yang waktunya 7,60 ms. Jumlah perbandingan sendiri tumbuh normal (2,13 kali), sehingga penyimpangan ini ada pada pengukuran waktu, bukan pada algoritma.

**6. Keterbatasan pengukuran.** Resolusi timer browser sekitar 0,1 ms, ditambah optimasi JIT, garbage collection, dan proses lain di laptop, sehingga nilai kecil tidak stabil. Contoh paling jelas adalah bottom-up pada data terurut naik dengan n = 5.000 yang menunjukkan 8,30 ms, jauh lebih besar daripada 0,70 ms pada n = 10.000, padahal jumlah perbandingannya hanya 33.356 vs 71.712. Nilai ini tidak mungkin berasal dari algoritma dan kami anggap gangguan pengukuran. Pengukuran bergantian dan median dari 7 kali memperkecil gangguan tetapi tidak menghilangkannya, dan lokasi lonjakan berubah dari satu pengujian ke pengujian berikutnya. Walaupun begitu, pada tiga kali pengujian di laptop yang sama, arah selisih pada n = 100.000 selalu sama: bottom-up lebih cepat pada ketiga skenario. Data n = 100.000 dibentuk dari duplikasi acak sampel 50.000 produk, sehingga banyak nilai harga kembar. Hanya kunci harga yang dibuat grafiknya, dan selisih antar versi bisa berbeda di komputer lain. Jumlah perbandingan bersifat deterministik sehingga lebih andal sebagai bukti.

**7. Kesimpulan.** Hasil empiris sesuai dengan teori: kedua versi tumbuh mendekati n log n pada semua kondisi data, dan mengurutkan 100.000 produk selesai dalam sekitar 8 sampai 30 ms di browser. Pada pengujian ini, bottom-up (iteratif) konsisten lebih cepat daripada top-down untuk n ≥ 10.000, sekitar 17 sampai 41% pada n = 100.000, dengan jumlah perbandingan yang hampir sama. Karena itu bottom-up lebih tepat untuk fitur ini bila performa dan alokasi memori diprioritaskan, sedangkan top-down tetap berguna bila keterbacaan kode lebih penting. Kelas kompleksitas keduanya sama.

## ADR (Architecture Decision Record)

**Judul:** Pemilihan versi Merge Sort untuk pengurutan produk berdasarkan harga atau rating.

**Status:** Diterima.

**Konteks:** Daftar produk e-commerce berjumlah sangat besar dan sering diurutkan ulang berdasarkan harga atau rating. Pengurutan harus berwaktu O(n log n) dan stabil agar produk dengan nilai sama tidak berpindah urutan.

**Keputusan:** Menyediakan dua versi Merge Sort (top-down rekursif dan bottom-up iteratif) di balik satu antarmuka yang sama (`sortProducts`) dengan pola Strategy. Versi **bottom-up** dijadikan pilihan utama, karena pada pengujian konsisten lebih cepat untuk n ≥ 10.000 pada ketiga skenario data, sementara kelas kompleksitas dan jumlah perbandingannya hampir sama dengan top-down. Versi top-down tetap tersedia sebagai pembanding dan referensi yang lebih mudah dibaca.

**Pertimbangan:**

- **Top-down (rekursif):** kode lebih singkat dan langsung mencerminkan konsep divide and conquer sehingga mudah dipahami dan diverifikasi. Kekurangannya, ada overhead pemanggilan fungsi, stack rekursi O(log n), dan pembuatan array baru di setiap pemanggilan.
- **Bottom-up (iteratif):** tidak memakai rekursi sehingga bebas dari risiko stack dan overhead pemanggilan, serta memakai dua buffer tetap. Kekurangannya, kodenya sedikit lebih sulit dibaca karena pengelolaan indeks dan pertukaran buffer.

**Bukti dari pengujian:** pada n = 100.000, bottom-up membutuhkan 8,20 ms (terurut naik), 24,70 ms (acak), dan 9,50 ms (terurut turun), sedangkan top-down membutuhkan 13,80 ms, 29,70 ms, dan 14,80 ms. Jumlah perbandingan keduanya hampir sama (selisih paling besar sekitar 8%).

**Konsekuensi:**

- Kedua versi memakai memori tambahan O(n).
- Kode bottom-up sedikit lebih sulit diverifikasi, sehingga perlu pengujian kebenaran yang baik (hasil kedua versi sama).
- Selisih kecepatan diukur pada satu laptop dan bisa berbeda di perangkat lain, sehingga keputusan ini sebaiknya diuji ulang bila lingkungan berubah.
- Pengembangan berikutnya dapat mempertimbangkan Insertion Sort untuk bagian data yang sangat kecil (teknik hibrida) guna mengurangi overhead pada run berukuran kecil.

## Referensi

1. Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). *Introduction to Algorithms* (4th ed.). MIT Press.
2. Amazon Products Dataset 2023, Kaggle (asaniczka): https://www.kaggle.com/datasets/asaniczka/amazon-products-dataset-2023-1-4m-products
3. MDN Web Docs, `performance.now()`: https://developer.mozilla.org/en-US/docs/Web/API/Performance/now
