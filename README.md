# Portofolio Muhammad Said Abdillah

Situs portofolio statis: HTML, CSS, dan JavaScript tanpa build step.

**Live:** https://saidabdillah.github.io/portofolio-2026/

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```powershell
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Mengubah konten

- **Nama, peran, kontak, teks:** `index.html`.
- **Studi kasus proyek:** objek `projects` di bagian atas `script.js`.
- **Warna, tipografi, jarak:** token di bagian `:root` pada `styles.css`. Warna tema terang ada di `:root[data-theme="light"]` tepat di bawahnya.
- **Foto:** `assets/portrait.webp` (latar biru sudah dihapus, warna asli). Nada potret tiap tema diatur token `--portrait-filter` di `styles.css`. Di tema terang jas ditipiskan oleh `assets/portrait-mask.css`, yang dibuat khusus untuk foto ini; hapus berkas itu beserta `<link>`-nya bila foto diganti.
- **Pratinjau proyek:** `assets/project-sirusa.webp`, tangkapan layar halaman utama SIRUSA.
- **Gambar preview tautan (Open Graph):** `assets/og.jpg`. Ganti dengan gambar 1200 × 630, lalu perbarui URL absolut di `og:image` bila alamat situs berubah.

## Catatan

- Tema gelap dan terang: kunjungan pertama mengikuti preferensi sistem, lalu tombol di topbar menyimpan pilihan di `localStorage` (`portofolio-theme`). Tanpa JavaScript situs tampil gelap. Bila `--bg` diubah, samakan warna `theme-color` di `index.html` dan `script.js`.
- Satu-satunya proyek yang ditampilkan adalah SIRUSA (`https://sirusa.badakbalangan.id`). Tidak ada proyek, angka, atau pengalaman fiktif.
- Bagian pendidikan sengaja tidak ditampilkan.
- Studi kasus memakai elemen native `<dialog>`; tombol tutup, Escape, dan klik latar semuanya berfungsi.
- Tidak ada backend atau form kontak; semua kontak memakai `mailto:` dan WhatsApp.
- Animasi partikel memakai Three.js dari CDN (`three@0.128.0`): galaksi spiral berputar di belakang hero, hanya aktif bila WebGL tersedia serta pengguna tidak mengaktifkan *reduced motion*. Tanpa Three.js, situs tetap tampil normal.
- Animasi lain: layar muat singkat dengan penghitung, koreografi masuk elemen hero, blok muncul saat digulir (`.reveal` + IntersectionObserver), dan efek ketik pada peran hero. Semuanya berhenti atau tampil statis saat `prefers-reduced-motion` aktif.
- Navigasi menuju judul bagian (`#proyek-title`, `#profil-title`, `#kontak-title`) agar judul mendarat tepat di bawah topbar; posisi ini diatur `scroll-padding-top` di `styles.css`.
