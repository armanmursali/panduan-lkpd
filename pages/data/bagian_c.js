window.PANDUAN_DATA = window.PANDUAN_DATA || {};

window.PANDUAN_DATA.bagian_c = {
  id: "c",
  kode: "C",
  judul: "Penyusunan Tampilan, Petunjuk, Gambar, dan Aktivitas dengan HTML dan CSS",
  ringkasan:
    "Pengaturan gaya visual dengan CSS, penyusunan identitas, petunjuk, tujuan pembelajaran, materi bergambar, serta aktivitas interaktif.",
  estimasiBaca: "6 menit baca",
  blocks: [
    {
      type: "subheading",
      id: "c-1",
      number: "1",
      text: "Pengaturan tampilan menggunakan CSS"
    },
    {
      type: "paragraph",
      text: "Desain LKPD menggunakan kombinasi warna hijau dan putih. Warna hijau diterapkan pada judul dan tombol, sedangkan bagian materi disajikan pada bidang putih agar teks mudah dibaca. Aturan CSS ditulis secara terpisah sehingga perubahan desain tidak memerlukan perubahan isi HTML."
    },
    {
      type: "figure",
      src: "../public/style/img/Picture3.jpg",
      caption: "Gambar 3.3. Pengaturan warna, tombol, dan jarak menggunakan CSS",
      alt: "Kode CSS untuk pengaturan warna, tombol, dan jarak"
    },
    {
      type: "paragraph",
      text: "Pada kode yang ditampilkan, properti background-color mengatur warna latar tombol, padding memberikan ruang di dalam elemen, border-radius membentuk sudut melengkung, dan text-align mengatur posisi teks. Selektor a:hover mengubah warna tautan saat penunjuk berada di atasnya. Properti line-height dan margin-bottom pada elemen daftar membantu keterbacaan petunjuk."
    },
    {
      type: "subheading",
      id: "c-2",
      number: "2",
      text: "Identitas, petunjuk, dan tujuan pembelajaran"
    },
    {
      type: "paragraph",
      text: "Identitas peserta didik ditempatkan pada awal halaman. Petunjuk penggunaan disusun dalam daftar bernomor agar peserta didik memahami urutan kegiatan, mulai dari pengisian identitas hingga menjawab pertanyaan."
    },
    {
      type: "figure_group",
      items: [
        {
          src: "../public/style/img/Picture4.jpg",
          caption: "Gambar 3.4. Tampilan identitas dan petunjuk penggunaan",
          alt: "Tampilan identitas peserta didik dan petunjuk penggunaan"
        },
        {
          src: "../public/style/img/Picture5.jpg",
          caption: "Gambar 3.5. Kode HTML petunjuk dan tujuan pembelajaran",
          alt: "Kode HTML petunjuk dan tujuan pembelajaran"
        }
      ]
    },
    {
      type: "paragraph",
      text: "Tujuan pembelajaran mencakup kemampuan menjelaskan pengertian zat aditif dan adiktif, mengidentifikasi jenisnya, menganalisis label komposisi, serta menjelaskan dampaknya terhadap kesehatan. Elemen ol dan li digunakan untuk menyusun tujuan secara berurutan."
    },
    {
      type: "subheading",
      id: "c-3",
      number: "3",
      text: "Penyusunan materi dan ilustrasi"
    },
    {
      type: "paragraph",
      text: "Materi disajikan melalui teks singkat dan ilustrasi. Zat aditif diperkenalkan melalui contoh pewarna, pemanis, pengawet, dan penyedap. Zat adiktif dijelaskan sebagai zat yang dapat menimbulkan ketergantungan, dengan contoh nikotin, kafein, dan alkohol."
    },
    {
      type: "figure_group",
      items: [
        {
          src: "../public/style/img/Picture6.jpg",
          caption: "Gambar 3.6. Materi zat aditif dengan ilustrasi",
          alt: "Tampilan materi zat aditif lengkap dengan ilustrasi"
        },
        {
          src: "../public/style/img/Picture7.jpg",
          caption: "Gambar 3.7. Materi zat adiktif dengan ilustrasi",
          alt: "Tampilan materi zat adiktif lengkap dengan ilustrasi"
        }
      ]
    },
    {
      type: "paragraph",
      text: "Ilustrasi berfungsi menghubungkan konsep IPA dengan benda yang dikenal peserta didik. Gambar disimpan dalam folder proyek dan ditampilkan pada halaman HTML. Informasi pada ilustrasi perlu diperiksa agar sesuai dengan materi dan tidak menimbulkan miskonsepsi."
    },
    {
      type: "subheading",
      id: "c-4",
      number: "4",
      text: "Penyusunan aktivitas pembelajaran"
    },
    {
      type: "paragraph",
      text: "Aktivitas pertama dirancang untuk mengidentifikasi fungsi zat aditif melalui pilihan jawaban. Peserta didik menentukan fungsi kunyit dan gula, kemudian menekan tombol Periksa Jawaban. Aktivitas ini memberikan kesempatan untuk menerapkan konsep yang telah dibaca."
    },
    {
      type: "figure_group",
      items: [
        {
          src: "../public/style/img/Picture8.jpg",
          caption: "Gambar 3.8. Aktivitas 1: identifikasi zat aditif",
          alt: "Tampilan Aktivitas 1 identifikasi zat aditif"
        },
        {
          src: "../public/style/img/Picture9.jpg",
          caption: "Gambar 3.9. Aktivitas 2: investigasi label makanan",
          alt: "Tampilan Aktivitas 2 investigasi label makanan"
        }
      ]
    },
    {
      type: "paragraph",
      text: "Aktivitas kedua mengarahkan peserta didik mengamati kemasan makanan atau minuman dan membaca komposisinya. Ilustrasi kemasan merupakan contoh pembelajaran; komposisi produk sebenarnya harus diperiksa pada label asli. Kegiatan ini menghubungkan pengetahuan IPA dengan pengamatan dalam kehidupan sehari-hari."
    }
  ]
};

