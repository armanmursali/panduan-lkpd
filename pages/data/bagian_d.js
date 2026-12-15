window.PANDUAN_DATA = window.PANDUAN_DATA || {};

window.PANDUAN_DATA.bagian_d = {
  id: "d",
  kode: "D",
  judul: "Praktik Menjalankan LKPD di Browser",
  ringkasan:
    "Pengujian lokal di Google Chrome, pemeriksaan jawaban otomatis dengan JavaScript, hingga publikasi ke Netlify dan pengujian di telepon pintar.",
  estimasiBaca: "4 menit baca",
  blocks: [
    {
      type: "subheading",
      id: "d-1",
      number: "1",
      text: "Pengujian lokal dan penilaian otomatis"
    },
    {
      type: "paragraph",
      text: "Setelah kode disimpan, file index.html dibuka menggunakan Google Chrome. Pengujian lokal dilakukan untuk memeriksa tampilan, navigasi, dan fungsi aktivitas. Tampilan tujuan pembelajaran dapat dibaca tanpa harus mengakses internet karena berkas berada pada komputer."
    },
    {
      type: "figure_group",
      items: [
        {
          src: "../public/style/img/Picture10.jpg",
          caption: "Gambar 3.10. Pengujian petunjuk dan tujuan pembelajaran",
          alt: "Pengujian petunjuk dan tujuan pembelajaran di browser"
        },
        {
          src: "../public/style/img/Picture11.jpg",
          caption: "Gambar 3.11. Hasil pemeriksaan jawaban otomatis",
          alt: "Hasil pemeriksaan jawaban otomatis menggunakan JavaScript"
        }
      ]
    },
    {
      type: "paragraph",
      text: "JavaScript memeriksa pilihan jawaban pada Aktivitas 1. Dokumentasi menunjukkan kunyit dipilih sebagai pewarna dan gula sebagai pemanis, dengan keluaran “Jawaban benar: 2 dari 2 soal”. Hasil ini menunjukkan fungsi pemeriksaan berjalan pada percobaan tersebut, bukan hasil pengukuran kemampuan siswa secara umum."
    },
    {
      type: "subheading",
      id: "d-2",
      number: "2",
      text: "Publikasi dan pengujian melalui telepon pintar"
    },
    {
      type: "paragraph",
      text: "Folder proyek diunggah melalui Netlify agar LKPD dapat diakses melalui internet. Setelah publikasi berhasil, dashboard menampilkan status Live. Tautan hasil publikasi kemudian dibuka melalui browser pada telepon pintar untuk memeriksa tampilan halaman awal."
    },
    {
      type: "figure_group",
      items: [
        {
          src: "../public/style/img/Picture12.jpg",
          caption: "Gambar 3.12. Status publikasi LKPD pada Netlify",
          alt: "Status publikasi LKPD Digital pada dashboard Netlify"
        },
        {
          src: "../public/style/img/Picture13.jpg",
          caption: "Gambar 3.13. Tampilan LKPD melalui telepon pintar",
          alt: "Tampilan halaman awal LKPD Digital melalui telepon pintar"
        }
      ]
    },
    {
      type: "product_link",
      label: "Tautan Produk LKPD Digital (Netlify)",
      url: "https://aesthetic-chebakia-5d6faf.netlify.app/",
      note: "Dokumentasi menunjukkan halaman awal dapat ditampilkan pada perangkat seluler. Pengujian ini belum mencakup seluruh kombinasi perangkat dan browser."
    }
  ]
};

