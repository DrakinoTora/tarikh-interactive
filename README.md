# Kisah Peperangan (المغازي): peta animasi interaktif

Halaman web yang menceritakan sepuluh peperangan Nabi ﷺ di atas peta semi-3D, baris demi baris seperti slide. Setiap klik memajukan satu kejadian: pasukan bergerak, tokoh berdialog, dan narasinya tampil di bawah peta.

Tidak perlu instalasi. Cukup buka `index.html` di browser.

## Mulai cepat

1. [Clone atau unduh](#clone) folder ini.
2. Buka `index.html` dengan klik dua kali (Chrome, Edge, atau Firefox versi baru).
3. Klik peta atau tekan `→` untuk maju.

Internet hanya dipakai untuk memuat font dari Google Fonts. Tanpa internet halaman tetap jalan dengan font bawaan komputer.

## Cara memainkan

### Tombol

| Aksi | Keyboard | Mouse |
|---|---|---|
| Maju satu kejadian | `→`, `Spasi`, `Enter`, `PageDown` | Klik peta, tombol ▶, atau narasi berikutnya yang pudar |
| Mundur | `←`, `Backspace`, `PageUp` | Tombol ◀ |
| Putar otomatis / berhenti | `P` | Tombol ▶▶ |
| Layar penuh | `F` | |
| Awal / akhir kisah ini | `Home` / `End` | |

Putar otomatis menyesuaikan jeda dengan panjang narasi, sekitar 4 sampai 12 detik per baris. Maju atau mundur secara manual akan menghentikannya.

### Panel daftar kisah

Panel di kanan memuat semua baris, tersusun menurut kisah, bagian, lalu baris.

- **Klik sebuah baris** untuk melompat ke kejadian itu.
- **Klik judul kisah atau bagian** untuk menciutkan atau membukanya.
- **Tombol ▶ di judul kisah** memutar kisah itu dari awal.
- **Lepas centang** pada baris, bagian, atau kisah untuk melewatinya saat diputar. Baris itu tetap bisa dibuka dengan mengekliknya.

Pilihan centang dan ciut tersimpan di browser yang sama.

Di layar sempit (lebar 980 px ke bawah) panel pindah ke bawah peta. Layar komputer lebih nyaman untuk menonton.

### Membuka baris tertentu

Tambahkan `#<kisah>-<nomor baris>` di akhir alamat, misalnya `index.html#uhud-89`. Alamat di browser berubah mengikuti baris yang sedang tampil, jadi bisa langsung disalin. Angka 0 membuka sampul kisah.

### Membaca peta

- Di semua peta, **atas = utara**.
- **Cakram dengan papan nama** adalah seorang tokoh. Cakram berbingkai emas adalah Rasulullah ﷺ.
- **Bingkai bergambar** adalah pasukan: infanteri, kavaleri, atau pemanah. **Titik-titik** adalah orang yang bukan pasukan.
- **Hijau** untuk muslimin dan **merah** untuk Quraisy. Warna pihak lain tertulis di legenda.
- Bagan keluarga muncul di pojok kiri atas bila hubungan kerabat perlu dijelaskan.

<a id="clone"></a>
## Clone atau unduh

Ganti `USERNAME` dan `NAMA-REPO` sesuai alamat repositori.

```bash
git clone https://github.com/DrakinoTora/tarikh-interactive.git
cd tarikh-interactive
```

Lalu buka `index.html`:

| Sistem | Perintah |
|---|---|
| Windows (PowerShell) | `start index.html` |
| macOS | `open index.html` |
| Linux | `xdg-open index.html` |

Untuk mengambil versi terbaru di kemudian hari:

```bash
git pull
```

**Tanpa Git:** di halaman GitHub pilih **Code → Download ZIP**, ekstrak semua isinya, lalu buka `index.html`. Jangan membukanya dari dalam ZIP, karena file pendukungnya tidak akan terbaca.