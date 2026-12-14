# Product Requirements Document (PRD): Personal Portfolio & Mini CMS

> **Petunjuk Singkat Peserta:** 
> Isi bagian yang berada di dalam tanda kurung siku `[seperti ini]` pada **Bab 0 (Ideate)** sesuai dengan identitas, hobi, dan konsep portofolio pribadimu. **Bab 1, 2, dan 3** tidak perlu diubah. Setelah Bab 0 selesai diisi, salin seluruh isi dokumen ini dan tempelkan ke AI pada tahap **Foundation**.

---

## Bab 0: Kompas Persona & Identitas Karya (Target 3 Tahun SMK)

- **1. Nama Pemilik:Hafa Nur Jazilah


- **2. Peran / Persona Utama: Arsitek Piksel — Calon Backend Developer & Data Enthusiast

- **3. Hook Utama (1 Kalimat): Saya adalah Arsitek Piksel, siswa RPL yang menyukai desain grafis seperti poster Canva dan pixel art. Saya memiliki gaya kerja yang rapi dan detail, serta tertarik mempelajari logika sistem, Backend, dan Data.

- **4. 3 Pilar Minat / Keahlian Utama (Agar isi halaman terstruktur dalam 3 kolom):
- Pilar 1 — System Logic & Backend/Data: Tertarik memahami cara kerja sistem, menyusun logika program, mengelola data, dan mempelajari Backend.
- Pilar 2 — Graphic Design & Pixel Art: Menyukai pembuatan poster Canva, perpaduan warna, typography, layout, serta karya pixel art.
- Pilar 3 — Organized & Detail-Oriented: Menyukai proses kerja yang rapi, terstruktur, dan detail, baik saat membuat desain maupun mengerjakan proyek teknologi.


- **5. Prinsip Kerja / Motto Penutup (1-2 Kalimat):
"Rancang dengan ide, bangun dengan logika, dan sempurnakan dengan ketelitian."


- **6. Tema Portofolio:Creative & Technology Gallery — kumpulan karya desain poster Canva, eksplorasi typography dan warna, pixel art, serta proyek teknologi dan pembelajaran Backend/Data.



- **7. Tautan Sosial Media:
GitHub: https://github.com/havanzcloud-byte
- Instagram: https://www.instagram.com/happaa.nz
- Email: happanzhappaanz@gmail.com
---

## Bab 1: Tech Stack & Arsitektur File (WAJIB DIPATUHI AI)
- **STRICT FRONTEND-ONLY STACK:** Aplikasi ini 100% hanya menggunakan **HTML5, CSS3, dan Vanilla JavaScript (ES6+)** murni yang berjalan langsung di browser.
- **LARANGAN KERAS (STRICT EXCLUSION):** **DILARANG** menggunakan Python (Flask, Django, FastAPI), PHP, Node.js, Express, React, Vue, Next.js, Tailwind CSS, atau server backend tambahan dalam bentuk apa pun. Jangan menyertakan instruksi instalasi `pip`, `npm`, atau terminal server.
- **Struktur File (Tepat 4 File dalam 1 Folder):**
  1. `index.html` — Halaman Utama Portofolio Publik (Hanya untuk dibaca pengunjung).
  2. `admin.html` — Halaman Khusus Login & Dashboard Mini CMS (Terpisah total dari halaman publik).
  3. `style.css` — Satu file stylesheet eksternal untuk mengatur tampilan kedua halaman.
  4. `app.js` — Satu file script eksternal untuk mengatur logika halaman publik, autentikasi admin, dan koneksi database.
- **Database & Autentikasi:** Menggunakan **Supabase** langsung dari sisi client melalui CDN (`https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2`).
- **Hosting:** Vercel (Static Site Deployment via GitHub).

---

## Bab 2: Fitur Wajib (Minimum Viable Product)

### 2.1 Halaman Publik (`index.html`) — Dilarang Memuat Fitur CMS
- **Aturan Pemisahan:** `index.html` **TIDAK BOLEH** memiliki form tambah data, form login, tombol edit, maupun tombol hapus. Halaman ini murni tampilan portofolio publik.
- **Struktur Bagian Berurutan (Agar ritme baca nyaman dan tidak menumpuk):**
  1. **Hero Section:** Menampilkan **Nama Pemilik**, **Peran / Persona Utama**, 1 kalimat **Hook Utama**, dan tombol **Tautan Sosial Media** dari Bab 0.
  2. **Section 3 Pilar (Grid 3 Kolom Statis):** Menampilkan **3 Pilar Minat / Keahlian Utama** dari Bab 0 secara sejajar agar pengunjung memahami sisi multidisiplin pemilik web tanpa paragraf panjang.
  3. **Galeri / Daftar Konten Dinamis (Read):**
     - Menampilkan daftar karya/artikel yang sesuai dengan **Tema Portofolio** dari database dalam bentuk *grid cards* (gambar sampul, judul, kategori, ringkasan singkat).
     - **Fallback Gambar Otomatis:** Jika kolom `image_url` kosong atau gagal dimuat (`onerror`), otomatis tampilkan gambar placeholder dari `https://placehold.co/600x400`.
     - **Modal Detail Konten:** Ketika salah satu *card* diklik, muncul *popup/modal* berisi judul lengkap, gambar, kategori, dan isi lengkap karya/artikel tersebut, disertai tombol tutup modal.
  4. **Section Penutup / Manifesto:** Menampilkan 1 blok kutipan **Prinsip Kerja / Motto Penutup** dari Bab 0 sebelum masuk ke bagian footer.
  5. **Footer:** Menampilkan hak cipta sederhana dan satu tautan kecil bertuliskan *"Admin Login"* yang mengarah ke file `admin.html`.

### 2.2 Halaman CMS Terpisah (`admin.html`) — Wajib Login
- **Proteksi Halaman (Auth Guard):** Saat `admin.html` dibuka, `app.js` wajib mengecek status sesi login terlebih dahulu:
  - **Jika BELUM login:** Sembunyikan seluruh dashboard CMS dan **hanya tampilkan Form Login** (input Email dan Password). Tidak perlu fitur Register/Sign Up karena akun admin dibuat langsung dari dashboard Supabase.
  - **Jika SUDAH login:** Sembunyikan Form Login dan tampilkan **Dashboard Mini CMS**, link kembali ke `index.html`, serta tombol **Logout**.
- **Form Tambah Konten (Create):** Form di dalam dashboard admin untuk menambahkan konten baru (Judul, Kategori, URL Gambar [opsional], Ringkasan Singkat, dan Isi Lengkap).
- **Daftar Kelola & Hapus Konten (Read & Delete):** Menampilkan daftar seluruh konten yang ada dalam bentuk tabel atau *list* sederhana khusus admin, dilengkapi tombol **Hapus** pada setiap item.

---

## Bab 3: Aturan Teknis & Output untuk AI (Tahap Foundation)

### 3.1 Standar Penamaan ID HTML & Keamanan DOM
- Berikan atribut `id` yang eksplisit dan konsisten pada setiap kontainer utama, section, form, input, modal, dan tombol di `index.html` maupun `admin.html` (contoh: `id="portfolio-grid"`, `id="detail-modal"`, `id="login-section"`, `id="login-form"`, `id="cms-dashboard"`, `id="add-content-form"`, `id="admin-content-list"`).
- **Dilarang mengubah nama-nama `id` tersebut** pada tahap *redesign*/styling berikutnya agar logika JavaScript tidak terputus.
- Karena `index.html` dan `admin.html` berbagi satu file `app.js`, wajib gunakan pengecekan elemen (`if (document.getElementById('...'))`) sebelum memasang *event listener* agar tidak terjadi error `Cannot read properties of null` saat berpindah halaman.

### 3.2 Spesifikasi Output yang Diminta dari AI
1. **Source Code Lengkap:** Berikan kode siap jalan untuk 4 file: `index.html`, `admin.html`, `style.css`, dan `app.js`.
2. **Styling Minimalis:** Pada tahap Foundation ini, buat tampilan CSS minimalis dan polos dulu (fokus pada tata letak grid/flex yang rapi dan fungsi berjalan lancar sebelum tahap styling visual).
3. **Data Dummy & Struktur Async:** Gunakan data dummy (*array of objects*) di bagian paling atas file `app.js` (serta simulasi login dummy sederhana untuk tes awal) agar aplikasi langsung bisa dicoba di browser tanpa error. Siapkan struktur fungsi `async` terpisah dengan komentar penanda `// TODO: INTEGRASI SUPABASE` (beserta placeholder variabel `SUPABASE_URL` dan `SUPABASE_ANON_KEY`) agar siap dihubungkan ke database.
4. **Skrip Database (PostgreSQL):** Sediakan SQL Query PostgreSQL siap salin untuk Supabase SQL Editor yang mencakup:
   - Pembuatan tabel `portfolios` dengan kolom: `id` (`uuid primary key default gen_random_uuid()`), `title` (`text`), `category` (`text`), `summary` (`text`), `content` (`text`), `image_url` (`text`), dan `created_at` (`timestamptz default now()`).
   - Query `INSERT` untuk mengisi 3 data dummy awal yang relevan dengan **Tema Portofolio** dan **Pilar 2 (Hobi)** pada Bab 0.
   - Pengaturan *Row Level Security (RLS)*: Aktifkan RLS pada tabel `portfolios`, buat policy agar publik (`anon`) hanya bisa membaca data (`SELECT`), sedangkan user yang terautentikasi (`authenticated`) dapat menambah (`INSERT`) dan menghapus (`DELETE`) data.