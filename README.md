# Kisah Peperangan (المغازي): peta animasi interaktif

Halaman web yang menceritakan kisah Nabi ﷺ dan masa Khulafaur Rasyidin di atas peta semi-3D. Setiap klik memajukan satu kejadian (interaktif).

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
| Sembunyikan / tampilkan panel daftar kisah | `M` | Tombol garis tiga di kanan atas |
| Awal / akhir kisah ini | `Home` / `End` | |

Putar otomatis menyesuaikan jeda dengan panjang narasi, sekitar 4 sampai 12 detik per baris. Maju atau mundur secara manual akan menghentikannya.

### Panel daftar kisah

Panel di kanan memuat semua baris, tersusun menurut zaman (Zaman Nabi ﷺ, Khulafaur Rasyidin), kisah, bagian, lalu baris.

- **Klik sebuah baris** untuk melompat ke kejadian itu.
- **Klik judul zaman, kisah, atau bagian** untuk menciutkan atau membukanya.
- **Tombol ▶ di judul kisah** memutar kisah itu dari awal.
- **Lepas centang** pada baris, bagian, atau kisah untuk melewatinya saat diputar. Baris itu tetap bisa dibuka dengan mengekliknya.

Pilihan centang dan ciut tersimpan di browser yang sama.

### Membuka baris tertentu

Tambahkan `#<kisah>-<nomor baris>` di akhir alamat, misalnya `index.html#uhud-89`. Alamat di browser berubah mengikuti baris yang sedang tampil, jadi bisa langsung disalin. Angka 0 membuka sampul kisah.

<a id="clone"></a>
## Clone atau unduh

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