window.PANDUAN_DATA = window.PANDUAN_DATA || {};

window.PANDUAN_DATA.bagian_b = {
  id: "b",
  kode: "B",
  judul: "Struktur Folder dan File index.html",
  ringkasan:
    "Langkah menyiapkan struktur folder proyek LKPD Digital di Visual Studio Code serta menyusun kode dasar HTML dan formulir identitas peserta didik.",
  estimasiBaca: "4 menit baca",
  blocks: [
    {
      type: "subheading",
      id: "b-1",
      number: "1",
      text: "Pembuatan struktur folder"
    },
    {
      type: "paragraph",
      text: "Tahap awal dilakukan dengan membuat folder bernama LKPD Digital, kemudian membuka folder tersebut melalui Visual Studio Code. Di dalam folder dibuat file index.html, style.css, serta subfolder images untuk menyimpan ilustrasi pembelajaran. Pemisahan berkas memudahkan pengelolaan kode dan sumber gambar."
    },
    {
      type: "figure",
      src: "../public/style/img/Picture1.jpg",
      caption: "Gambar 3.1. Struktur awal folder LKPD Digital",
      alt: "Struktur awal folder LKPD Digital di Visual Studio Code"
    },
    {
      type: "paragraph",
      text: "File index.html menjadi dokumen utama yang memuat seluruh bagian LKPD. File style.css menyimpan aturan desain, sedangkan folder images menyimpan aset visual yang dipanggil melalui alamat relatif. Struktur ini perlu dipertahankan ketika proyek dipindahkan atau diunggah ke layanan hosting."
    },
    {
      type: "paragraph",
      text: "Langkah pembuatan dilakukan melalui panel Explorer dengan memilih folder proyek, membuat file baru sesuai nama yang ditentukan, dan membuat subfolder gambar. Ekstensi .html dan .css harus ditulis dengan tepat agar browser dapat mengenali jenis berkas tersebut."
    },
    {
      type: "subheading",
      id: "b-2",
      number: "2",
      text: "Penyusunan struktur dasar HTML"
    },
    {
      type: "paragraph",
      text: "Kode awal HTML ditulis pada file index.html. Deklarasi DOCTYPE menentukan jenis dokumen, atribut lang menunjukkan bahasa Indonesia, dan bagian head memuat metadata serta hubungan dengan style.css. Bagian body berisi komponen yang ditampilkan kepada pengguna."
    },
    {
      type: "figure",
      src: "../public/style/img/Picture2.jpg",
      caption: "Gambar 3.2. Penyusunan kode HTML dan identitas peserta didik",
      alt: "Penyusunan kode HTML dan identitas peserta didik di Visual Studio Code"
    },
    {
      type: "paragraph",
      text: "Elemen header memuat judul LKPD Digital, materi zat aditif dan adiktif, serta jenjang IPA SMP kelas VIII. Elemen main dan section digunakan untuk membagi isi menjadi bagian-bagian pembelajaran. Kolom nama dan kelas dibuat menggunakan elemen input dengan label yang menjelaskan informasi yang harus diisi."
    },
    {
      type: "paragraph",
      text: "Tautan Mulai Belajar menggunakan href=\"#petunjuk\" untuk mengarahkan pengguna menuju bagian petunjuk. Mekanisme ini memungkinkan navigasi di dalam halaman tanpa membuka dokumen baru. Metadata viewport membantu halaman menyesuaikan lebar layar perangkat."
    }
  ]
};

