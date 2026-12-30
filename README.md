# Nayla & Arga — The Wedding Estate / V4

Undangan interaktif layar penuh dengan eksplorasi venue: miniatur arsitektur, lima titik walkthrough, dan denah.

## Menjalankan
Ekstrak ZIP. Dari folder yang memiliki `index.html`, jalankan:

```bash
python -m http.server 8000
```

Buka http://localhost:8000. Gunakan HTTP, bukan file://, karena Three.js dimuat sebagai ES module. Tidak perlu npm atau build.

## Deployment
- Vercel: import repositori Git dengan Framework Preset Other, tanpa build command, output root.
- Netlify: upload folder hasil ekstraksi, atau hubungkan Git dengan publish directory `.`.
- Aset WebP, font dan library Three.js disimpan lokal; tidak perlu CDN. Google Maps adalah tautan keluar.

## Cara menjelajahi
- Miniatur: pilih hotspot di visual venue atau lokasi di navigasi bawah.
- Jelajahi: kamera transisi antar lokasi. W/S atau panah atas/bawah, wheel atau tombol navigasi berpindah lokasi. Drag atau A/D untuk melihat sekitar.
- Denah: pilih ruangan dari gambar denah skematis; minimap memperlihatkan posisi lokasi yang aktif.
- Cahaya hangat, kelopak bunga dan penanda lokasi dapat diaktifkan/dinonaktifkan.
- Pilih hotspot untuk membuka informasi acara, galeri, kalender, dan RSVP.
- Mode reduced motion dan fallback CSS bila WebGL tidak tersedia.

## Personalisasi
Ganti nama, tanggal, lokasi dan teks pada `index.html` dan daftar `stops` di `app.js`. Perbarui tanggal countdown dan isi kalender ICS, tautan Maps, gambar di assets/. Tambahkan `?to=Nama%20Tamu` ke URL untuk nama undangan personal.

Foto, venue, nama dan jadwal merupakan data contoh/ilustrasi. Denah bukan denah venue riil. RSVP hanya disimpan di localStorage pada perangkat tamu, belum dikumpulkan oleh mempelai. Hubungkan formulir ke layanan penyimpanan yang sesuai sebelum penggunaan riil. Tautan peta saat ini ke area Bandung.

## Arsitektur teknis
Three.js 0.180.0 menampilkan dua tekstur dengan shader untuk transisi, camera-fit, zoom, dan pan. Bila browser tidak mendukung WebGL, dua lapisan foto CSS memberikan fungsi yang sama. Miniatur adalah visual arsitektur isometrik hasil generasi gambar, bukan geometri 3D yang dapat diorbit penuh. Walkthrough memakai rangkaian still images, bukan klip MP4/WebCodecs. Seluruh UI dibuat HTML dan CSS khusus, JavaScript vanilla, tanpa framework.

Lisensi Three.js dan font berada di folder assets.
