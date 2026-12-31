# Audit Portofolio B2B — `anrimarp.tech`

**Tanggal Audit:** 1 Januari 2027  
**Target Segmen:** Pemilik usaha menengah-besar di Medan & sekitarnya (toko bangunan/grosir, gudang, distributor, klinik, rental, instansi)  
**Target Nilai Proyek:** Rp 15 juta – Rp 35 juta+  
**Cakupan Audit:** Seluruh kode, konten, konfigurasi, API, dan aset visual di repositori `anrimarp-portfolio` (tanpa mengubah kode apa pun).

> **Ringkasan Eksekutif:**  
> Secara *craft* developer, gaya terminal-brutalist di portofolio ini unik dan berkarakter. Namun untuk menjual **stabilitas sistem, kepercayaan institusional, dan ROI operasional bernilai Rp 15–35 juta+ kepada pemilik bisnis di Medan**, posisi saat ini justru terasa seperti *portfolio hacker/mahasiswa/programmer korporat* — bukan **Arsitek Sistem & Mitra Solusi Bisnis**. Selain itu, **bukti komersial terkuat (POS Offline-First Rp 13 juta) dan sertifikasi BNSP sama sekali tidak muncul**, **tidak ada tombol WhatsApp**, dan ada beberapa **bug produksi & performa berat** (gambar 404 di build Vite, aset 5,27 MB duplikat, preloader memblokir 1,3–5,5 detik, serta nol OpenGraph untuk preview WhatsApp).

---

## 1. Skor Saat Ini (1–10)

| Aspek Audit | Skor | Alasan Singkat |
| :--- | :---: | :--- |
| **1. Positioning & Copywriting (Nilai Jual)** | **4 / 10** | Full bahasa Inggris penuh jargon developer (`bare-metal`, `DevOps pipelines`, `payloads injected`), typewriter dibuka dengan `"Staff Programmer"`, dan `ENGINE_AI` (Unreal/VR) mengaburkan fokus B2B. |
| **2. Studi Kasus & Social Proof** | **3 / 10** | Studi kasus POS offline-first Rp 13 juta dan sertifikasi BNSP/KKNI **0% tampil**. Hanya ada Fisioprime (tanpa alur bisnis Problem→Solution→Impact) dan AVRAT (terlihat jelas seperti flowchart skripsi). |
| **3. Conversion & Trust Signals (Alur Deal)** | **2 / 10** | **Tidak ada WhatsApp**, tidak ada kejelasan layanan/paket/alur kerja/garansi, tidak ada FAQ, dan CTA berupa `./contact.sh` & `./send_mail.sh` yang asing bagi pemilik bisnis. |
| **4. UX, Visual Hierarchy & Mobile Experience** | **5 / 10** | Heatmap GitHub ditaruh *di atas* studi kasus, foto profil & mockup terkunci *grayscale* di layar sentuh (mobile tidak punya `:hover`), kontras `terminal-faint` gagal WCAG AA, dan banyak teks `8–10px`. |
| **5. Teknis, SEO & WhatsApp Shareability** | **3 / 10** | **Nol tag OpenGraph/Twitter/favicon**, `avrat-blueprint.png` **broken (404)** di build produksi Vite, `fisioprime-mockup.png` **5,27 MB duplikat**, preloader memblokir tampilan awal, dan bug `theme.js` dapat membuat nav aktif hitam di atas hitam. |
| **Rata-rata Kesiapan Closing B2B** | **3,4 / 10** | Fondasi kode ringan (Vite + Tailwind), tetapi *positioning*, alur konversi, performa mobile, dan aset bukti perlu dirombak sebelum disebar ke prospek B2B. |

---

## 2. Temuan Kritis (Red Flags)

### A. Positioning & Copywriting

1. **[KRITIS] Memposisikan diri sebagai "pegawai/tukang koding", bukan Arsitek Sistem.**
   - **Lokasi:** [animations.js](file:///C:/Projects/anrimarp-portfolio/src/js/animations.js#L13-L19)
   - Typewriter dibuka dengan `'Staff Programmer'` lalu `'Fullstack Developer'`, `'System Administrator'`. Bagi pemilik bisnis, label *Staff Programmer* memicu persepsi gaji bulanan / freelancer murah, bukan konsultan arsitektur proyek Rp 15–35 juta+.
2. **[KRITIS] Bahasa & jargon mengasingkan pemilik bisnis Medan.**
   - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L164-L176), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L278-L286), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L319-L335), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L1196), [github.js](file:///C:/Projects/anrimarp-portfolio/src/js/github.js#L204)
   - Contoh copy yang terlalu teknis/klise:
     - `root@vps:~/portfolio# ./start.sh`
     - `bare-metal servers`, `DevOps pipelines`, `unauthorized lateral movement`
     - `SYS_OP: X payloads injected` (di mata awam terdengar seperti aktivitas peretasan/malware!)
     - Footer cliché: `"Engineering digital systems with code, curiosity, and caffeine."` (terkesan developer junior/mahasiswa).
   - Bahasa juga **tidak konsisten**: seluruh UI bahasa Inggris, tetapi [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L403) menulis `"Total 1 Tahun:"` dan [github.js](file:///C:/Projects/anrimarp-portfolio/src/js/github.js#L87) menulis `'Tidak ada deskripsi.'`.
3. **[TINGGI] Fokus terpecah ke Game Dev / VR / AI.**
   - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L303-L305) (`ENGINE: Unreal Engine 5 · Python` di Hero!), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L889-L945) (kuadran `ENGINE_AI` memakan 25% panel skill).
   - Klien toko bangunan, gudang, distributor, atau klinik tidak membeli Unreal Engine 5. Menampilkan ini sejajar dengan infrastruktur justru menurunkan kesan spesialisasi.
4. **[TINGGI] Label regulasi salah konteks (`HIPAA-Ready`).**
   - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L582)
   - **HIPAA** adalah regulasi kesehatan Amerika Serikat. Untuk proyek klinik/kesehatan Indonesia (`PT. Home Visit Indonesia`), istilah yang tepat dan kredibel adalah **kepatuhan UU PDP / keamanan data medis (RBAC & enkripsi)** — bukan HIPAA. Klien korporat atau konsultan TI yang teliti akan langsung menganggap klaim ini *buzzword* yang tidak akurat.

### B. Studi Kasus & Social Proof

5. **[KRITIS] Bukti komersial terkuat TIDAK ADA sama sekali di situs.**
   - Hasil pencarian repo menunjukkan **0 referensi** untuk: `POS`, `pupuk`, `offline-first`, `monitoring`, `BNSP`, `KKNI`, atau `Medan` (selain badge Diskominfo).
   - Proyek POS toko pupuk offline-first + VPS monitoring-only mobile (deal Rp 13 juta) justru **paling relevan secara persis** dengan target pasar baru (toko bangunan/grosir, gudang, distributor, rental).
6. **[KRITIS] Kredensial BNSP (KKNI) tidak ditampilkan & Diskominfo kurang diangkat secara profesional.**
   - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L187-L190)
   - Badge saat ini hanya bertuliskan `DEPLOYED @ DISKOMINFO KOTA MEDAN` dengan **titik amber `.status-dot.warning`** (terlihat seperti status peringatan/kendala).
   - Tidak ada penjelasan level arsitektur/fungsional yang *aman secara etika* (mis. *"Mengelola arsitektur server utama & integrasi API untuk layanan publik berbasis mobile"* tanpa menyebut nama sistem internal, IP, atau data sensitif).
   - Sertifikasi **BNSP** (kompetensi terverifikasi negara) sangat kuat untuk klien B2B & instansi di daerah — wajib jadi *trust badge* utama.
7. **[TINGGI] AVRAT terlihat jelas seperti tugas akhir / skripsi.**
   - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L622-L735) dan [avrat-blueprint.png](file:///C:/Projects/anrimarp-portfolio/public/avrat-blueprint.png)
   - Label sendiri tertulis `"Academic Research"` ([index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L686)).
   - Isi gambar diagramnya memuat kotak bertuliskan `"KONSEPTUAL & PERANCANGAN"`, `"Studi Literatur Review"`, `"Menentukan logika sistem & metode baseline"`, dan ikon *stick figure* Admin. Bagi pemilik bisnis, ini langsung terbaca sebagai **tugas kuliah**, bukan portofolio konsultan Rp 15–35 juta+.
8. **[TINGGI] Mockup Fisioprime mengandung artefak teks AI & URL tidak cocok.**
   - **Lokasi:** [public/fisioprime-mockup.png](file:///C:/Projects/anrimarp-portfolio/public/fisioprime-mockup.png) vs [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L555)
   - Pada inspeksi visual gambar mockup:
     - Address bar browser di dalam laptop menampilkan **`fisioprime.com`**, padahal tombol link mengarah ke **`https://fisioprime.id`**.
     - Teks di dalam layar laptop & buku jelas merupakan *generated AI text* yang salah eja (`"mananggani pemilihar pasien... fleksibel, dan tentiur tanpa karus keluar romail"`, `"Physio'herapy Review"`).
     - Layar HP di kanan bawah menampilkan teks acak AI (`"Dni Avil"`, `"Romasagoo"`, `"Bitcorin Pasts"`).
   - **Dampak:** Jika calon klien klinik/perusahaan memperbesar mockup, kepercayaan terhadap kualitas produk langsung jatuh. Ganti dengan **screenshot asli** aplikasi/website production (dengan data pasien disamarkan/dummy).
9. **[SEDANG] Klaim metrik `99% Uptime` justru terdengar rendah.**
   - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L545)
   - Secara teknis, uptime `99%` berarti **~7,2 jam downtime per bulan** (~3,65 hari/tahun). Untuk jualan "sistem anti-tumbang", tampilkan metrik yang benar dan spesifik (mis. `99,9%` *jika memang terukur di monitoring*, atau ganti ke indikator bisnis seperti `Multi-Role`, `Real-Time`, `Zero Data Loss` / `24/7 Monitoring`).
10. **[SEDANG] Foto profil profesional disamarkan menjadi tampilan CCTV.**
    - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L211-L266) dan [public/foto-profil.png](file:///C:/Projects/anrimarp-portfolio/public/foto-profil.png)
    - `public/foto-profil.png` sebenarnya adalah foto jas & dasi yang **sangat rapi dan meyakinkan** untuk klien B2B/instansi! Sayangnya foto tersebut ditutup `grayscale`, `contrast-[1.15]`, scanline CRT, label merah `REC`, `FEED_01`, dan `SYS_OP: ANRI`.

### C. Conversion & Trust Signals (Alur Deal)

11. **[KRITIS] Tidak ada kanal WhatsApp & tidak ada pre-filled message.**
    - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L1055-L1160)
    - Hanya ada Email (`mailto:` polos tanpa `?subject=`), LinkedIn, dan GitHub. Di Medan, >90% pemilik usaha menengah ingin langsung klik WhatsApp dari HP untuk tanya estimasi dan jadwal survei/meeting.
12. **[KRITIS] Tidak ada kejelasan Layanan, Alur Kerja, Garansi, atau FAQ.**
    - Prospek yang masuk tidak tahu: *bisa order apa saja? mulai dari anggaran berapa? tahapannya bagaimana? bagaimana jika internet toko mati? apakah source code diserahkan? ada training & garansi bug?*
13. **[SEDANG] Risiko konten dinamis GitHub (`pinnedItems`) menampilkan tugas kuliah/repo eksperimen.**
    - **Lokasi:** [github.js](file:///C:/Projects/anrimarp-portfolio/src/js/github.js#L40-L113)
    - Repo yang di-pin di GitHub otomatis disuntikkan ke dalam `Project Archive` sebagai `FILE_003` s.d. `FILE_008` dengan deskripsi fallback `'Tidak ada deskripsi.'`. Jika ada repo latihan/tugas kuliah yang ikut ter-pin atau deskripsinya kosong, reputasi B2B langsung turun.
14. **[SEDANG] Tidak ada social proof eksternal (testimoni klien / ringkasan serah terima).**
    - Satu kutipan singkat pemilik toko pupuk atau PT Home Visit Indonesia (nama/jabatan atau inisial bisnis jika NDA) bernilai lebih tinggi daripada 100 commit di heatmap GitHub.

### D. UX, Visual Hierarchy & Mobile Experience

15. **[KRITIS] Preloader memblokir tampilan pertama hingga 1,3–5,5 detik.**
    - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L24-L44), [src/main.js](file:///C:/Projects/anrimarp-portfolio/src/main.js#L54-L88), [animations.js](file:///C:/Projects/anrimarp-portfolio/src/js/animations.js#L57)
    - `#preloader` menutupi layar penuh menunggu `/api/github` (timeout 4 detik).
    - Jika sukses cepat pun ada jeda paksa `800ms + 500ms = 1,3s`.
    - Jika gagal/timeout di jaringan 4G lambat, pengunjung melihat `[SYNC_FAILED]` lalu menunggu **total ~5,5 detik**.
    - `initTypewriter()` dan `initScrollReveal()` baru jalan *setelah* preloader hilang — ditambah `setTimeout(typewrite, 1200)` sehingga baris peran kosong hingga **2,5–6,7 detik** setelah halaman dibuka!
    - Animasi `animate-boot-in` pada Hero sudah berjalan *di belakang* overlay sebelum pengunjung melihatnya.
16. **[TINGGI] Urutan section terbalik & tombol `scroll_down` melompati section.**
    - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L343), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L360), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L435)
    - `#git-telemetry` ditaruh **sebelum** `#experience` (Project Archive). Di layar HP, pemilik bisnis harus menggulir grafik kotak-kotak hijau teknis sebelum melihat satu pun studi kasus.
    - Uniknya, tombol `scroll_down` di Hero justru mengarah ke `#experience` (melompati `#git-telemetry`), menandakan pemilik repo sendiri secara implisit tahu proyek lebih penting daripada heatmap.
17. **[TINGGI] Efek `grayscale` berbasis `:hover` merusak pengalaman mobile.**
    - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L243-L250), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L485-L487), [style.css](file:///C:/Projects/anrimarp-portfolio/src/style.css#L186-L192)
    - Di smartphone (tanpa mouse hover), pengunjung tidak pernah melihat warna asli foto profil maupun mockup proyek.
18. **[TINGGI] Kontras warna & ukuran font terlalu kecil di mobile (gagal WCAG AA).**
    - **Lokasi:** [tailwind.config.cjs](file:///C:/Projects/anrimarp-portfolio/tailwind.config.cjs#L32), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L232) (`text-[8px]`), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L237) (`text-[8px]`), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L263) (`text-[9px]`), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L393) (`text-[10px]`), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L417) (`text-[9px]`), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L672) (`text-[9px]`), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L1297) (`text-[10px]`).
    - Pengukuran rasio kontras eksak:
      - `terminal-faint` (`#71717a`) di atas `terminal-bg` (`#09090b`) = **4,12:1** (**FAIL** WCAG AA 4,5:1 untuk teks kecil).
      - `terminal-faint` (`#71717a`) di atas `terminal-panel` (`#18181b`) = **3,67:1** (**FAIL** WCAG AA).
      - (Sebagai catatan positif: `terminal-dim` **7,76:1**, `terminal-green` **7,84:1**, `terminal-amber` **9,26:1**, `terminal-text` **13,46:1** semuanya lulus AA/AAA.)
    - Font pixel `VT323` pada ukuran kecil (`14px`–`16px`) kurang nyaman dibaca pemilik bisnis usia 35–55 tahun di layar HP luar ruangan.
19. **[SEDANG] Aksesibilitas & reduced motion belum ditangani.**
    - Tidak ada `@media (prefers-reduced-motion: reduce)` di [style.css](file:///C:/Projects/anrimarp-portfolio/src/style.css) (elemen berkedip, bouncing arrow, CRT scanline, animasi fade beruntun tetap berjalan).
    - Modal lightbox ([index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L1287)) belum memiliki `role="dialog"`, `aria-modal="true"`, atau *focus trap*. Hanya gambar AVRAT yang bisa diperbesar, Fisioprime tidak.

### E. Teknis, SEO & WhatsApp Shareability

20. **[KRITIS] Gambar AVRAT rusak (404) di build produksi Vite.**
    - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L659) vs [vite.config.js](file:///C:/Projects/anrimarp-portfolio/vite.config.js#L6)
    - HTML menulis `src="/public/avrat-blueprint.png"`, padahal `publicDir: 'public'` membuat Vite menyalin isi folder `public/` langsung ke root `dist/`. Di produksi URL validnya adalah **`/avrat-blueprint.png`**, bukan `/public/avrat-blueprint.png`.
    - Selain itu [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L485) memakai path relatif `src="fisioprime-mockup.png"` (sebaiknya absolut `/fisioprime-mockup.png` atau WebP teroptimasi).
21. **[KRITIS] Nol OpenGraph, Twitter Card, Canonical, dan Favicon (WhatsApp preview buruk).**
    - **Lokasi:** [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L4-L20)
    - Tidak ada `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `twitter:card`, `theme-color`, `canonical`, maupun `<link rel="icon">`.
    - Saat link dikirim via WhatsApp, preview card tampil **kosong tanpa thumbnail**, judul hanya `"Anri Anugerah Marpaung"`, dan deskripsi berbahasa Inggris generik.
    - `<html lang="en">` ([index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L2)) juga tidak sesuai target lokal Indonesia (`lang="id"`).
22. **[KRITIS] Aset gambar sangat berat & terduplikasi.**
    - `fisioprime-mockup.png` (**5,27 MB**, `2752×1536` PNG) ada **dua salinan identik** (hash terverifikasi sama persis): di root repo dan di `public/fisioprime-mockup.png`. Membuang 5,27 MB di repo dan memperlambat muat mobile di jaringan seluler secara drastis.
    - `public/avrat-blueprint.png` berukuran **`5140×3650` piksel** (18,7 megapiksel!). Walaupun ukuran file 430 KB, decoding bitmap 18,7 MP di browser mobile memakan **~75 MB RAM**, rawan *lag/jank*.
    - `public/foto-profil.png` (gambar hero *above the fold*) justru diberi `loading="lazy"` ([index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L249)), yang memperlambat LCP (*Largest Contentful Paint*).
23. **[TINGGI] Bug `theme.js` + `navigation.js` membuat link nav aktif tak terlihat di perangkat Light Mode.**
    - **Lokasi:** [theme.js](file:///C:/Projects/anrimarp-portfolio/src/js/theme.js#L11-L20), [navigation.js](file:///C:/Projects/anrimarp-portfolio/src/js/navigation.js#L120-L124), [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L130)
    - Meskipun [tailwind.config.cjs](file:///C:/Projects/anrimarp-portfolio/tailwind.config.cjs#L7) menetapkan *"Dark mode is permanently ON"*, `initTheme()` masih **menghapus `class="dark"`** jika HP pengguna memakai Light Mode (mayoritas pengguna awam!).
    - Di saat bersamaan, `navigation.js` memakai class legacy `text-primary` (`#09090b`!) dan `dark:text-surface` (bukannya `text-terminal-green`). Hasilnya di perangkat Light Mode: **link navigasi aktif berubah menjadi teks hitam di atas background hitam (hilang tak terbaca)**!
24. **[SEDANG] Konfigurasi GitHub API kurang aman & tidak di-cache.**
    - **Lokasi:** [api/github.js](file:///C:/Projects/anrimarp-portfolio/api/github.js#L69-L71), [github.js](file:///C:/Projects/anrimarp-portfolio/src/js/github.js#L12), [github.js](file:///C:/Projects/anrimarp-portfolio/src/js/github.js#L55-L105), [README.md](file:///C:/Projects/anrimarp-portfolio/README.md#L19)
    - `Cache-Control: no-store` memaksa setiap kunjungan menembak GitHub GraphQL API dari nol (lambat & boros rate limit); gunakan CDN cache singkat (`public, s-maxage=3600, stale-while-revalidate=86400`).
    - Jika `/api/github` gagal/timeout, `#github-heatmap` dan `#github-activity-log` terjebak selamanya pada teks loading `"Establishing secure connection..."` dan `"Waiting for telemetry data..."`.
    - `README.md` meminta Classic PAT dengan scope `repo` (akses penuh baca/tulis private repo) — terlalu berlebihan hanya untuk mengambil kontribusi & pinned repo publik.
    - `github.js` merender `repo.name`, `repo.description`, `repo.url`, dan `primaryLanguage` langsung via `insertAdjacentHTML` tanpa sanitasi/escape HTML (potensi XSS jika konten repo tidak terkontrol).
    - Ketidakselarasan label data: heatmap hanya menampilkan **36 minggu terakhir (~8 bulan)** ([github.js](file:///C:/Projects/anrimarp-portfolio/src/js/github.js#L128)), tetapi label di sebelahnya menulis `"Total 1 Tahun:"` ([index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L403)) karena angka total berasal dari 52 minggu GraphQL.
    - Copyright footer tertulis `2026` ([index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L1257)) — sebaiknya dinamis atau diperbarui ke `2027`.

---

## 3. Rekomendasi Rewrite (Before vs. After)

> **Catatan Nada & Identitas Visual:**  
> Karakter visual gelap + aksen hijau/amber tetap bisa dipertahankan sebagai *brand signature* (kesan teknis, stabil, modern), **asalkan** keterbacaan ditingkatkan (hapus scanline/noise berlebih di foto, perbaiki kontras & ukuran font, ganti copy `bash`/hacker menjadi bahasa bisnis eksekutif Indonesia yang tegas).

### A. Hero Section

**BEFORE ([index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L187-L335)):**
- Badge: `● DEPLOYED @ DISKOMINFO KOTA MEDAN` (titik kuning warning)
- Headline: `Anri Anugerah Marpaung, S.Kom`
- Role (typewriter): `> Staff Programmer` (lalu Fullstack Developer, SysAdmin, dll.)
- Bio: *"Full-stack engineer specializing in scalable system architecture, DevOps pipelines, and production-grade infrastructure. Building enterprise software from bare-metal servers to polished user interfaces."*
- Spec Sheet: `STACK: Laravel · MERN · Flutter` | `ENGINE: Unreal Engine 5 · Python`
- CTA: `./view_work.sh` dan `./contact.sh`

**AFTER (Rekomendasi Siap Pakai):**
- **Trust Badge:** `✓ Tersertifikasi BNSP · Aktif Mengelola Infrastruktur Layanan Kota (Medan)` *(titik hijau stabil, bukan warning amber)*
- **Headline (H1):** `Sistem Operasional Stabil & Anti-Tumbang untuk Bisnis Anda.`
- **Sub-headline:** `Saya **Anri Anugerah Marpaung, S.Kom** — System Architect & Fullstack Developer di Medan. Membantu pemilik toko grosir, gudang, distributor, klinik, dan instansi merapikan stok, menutup kebocoran transaksi, dan memantau bisnis langsung dari HP — bahkan saat internet sedang mati.`
- **Quick Proof Strip (menggantikan `SPEC_SHEET` teknis):**
  - `Pengalaman` : Infrastruktur server & integrasi layanan mobile skala kota
  - `Sertifikasi` : Fullstack Developer — BNSP (KKNI)
  - `Fokus Bisnis` : POS Offline-First · Manajemen Stok/Gudang · Server Stabil · Monitoring HP
  - `Area Layanan` : Medan, Sumatera Utara & Remote Indonesia
- **CTA Utama (Solid Hijau):** `Konsultasi Gratis via WhatsApp →` *(langsung ke `wa.me/628...` dengan pesan otomatis)*
- **CTA Sekunder (Outline):** `Lihat Studi Kasus`

### B. Bio / About & Framing Etis Kredensial Instansi

**BEFORE:** *(tercampur singkat di hero, tidak ada section kredensial)*

**AFTER (Rekomendasi Section "Mengapa Bisnis Mempercayakan Sistemnya pada Saya"):**
> Saya tidak sekadar membuat website atau aplikasi yang "bisa jalan di awal". Saya merancang arsitektur sistem yang **tetap berjalan saat koneksi bermasalah, aman saat diakses banyak cabang, dan mudah dipantau pemilik usaha tanpa harus duduk di depan komputer**.
>
> - **Teruji di Skala Layanan Publik:** Saat ini aktif di lingkungan Diskominfo Kota Medan dalam pengelolaan arsitektur server utama dan integrasi layanan berbasis mobile. Pengalaman menjaga reliabilitas sistem skala kota saya terapkan langsung agar sistem bisnis Anda jauh dari drama *server down* atau data hilang. *(Tanpa menampilkan data internal, alamat IP, maupun detail sistem tertutup.)*
> - **Kompetensi Tersertifikasi Negara (BNSP):** Tersertifikasi resmi Fullstack Developer oleh BNSP pada jenjang KKNI tinggi — memastikan standar perancangan database, keamanan akses, dan dokumentasi serah terima yang rapi.
> - **Bisa Diajak Bicara dengan Bahasa Bisnis:** Anda tidak perlu pusing dengan istilah server atau coding. Kita mulai dari masalah operasional Anda, ukur risikonya, lalu bangun solusi yang langsung terasa dampaknya di laporan harian.

### C. Studi Kasus 1 (BARU — WAJIB DIURUTKAN PALING ATAS): Sistem POS Offline-First & Monitoring Mobile

*(Saat ini **belum ada** di repo. Gunakan template ini; samarkan nama toko jika tidak ada izin publikasi tertulis.)*

- **Tag:** `[RETAIL & GROSIR]` `[OFFLINE-FIRST POS]` `[MONITORING HP]` `[NILAI PROYEK: Rp 13 JUTA+]`
- **Judul:** Sistem Kasir (POS) Offline-First & Pantau Toko dari HP — *Distributor / Toko Pupuk (Sumatera Utara)*
- **Alur Problem → Solution → Business Impact:**
  - **Masalah Bisnis:** Koneksi internet lokasi toko tidak selalu stabil, sehingga kasir berbasis web biasa sering macet saat antrean ramai. Risiko selisih nota, stok barang tidak sinkron, dan pemilik sulit memantau omzet harian tanpa datang langsung ke toko.
  - **Solusi Sistem:** Merancang aplikasi kasir **offline-first** (transaksi dan cetak struk tetap jalan 100% meski internet putus, lalu tersinkronisasi otomatis ke server begitu koneksi pulih). Dilengkapi **VPS monitoring-only** terpisah yang aman sehingga pemilik bisa memantau ringkasan penjualan dan stok langsung dari smartphone tanpa risiko mengganggu komputer kasir.
  - **Dampak Operasional:**
    - **0% Antrean Berhenti** akibat gangguan internet lokal.
    - **Kontrol Pemilik Real-Time** dari HP dengan pemisahan akses baca-saja (keamanan data terjaga).
    - **Serah Terima Penuh** lengkap dengan backup otomatis, setup server produksi, dan pelatihan kasir hingga siap pakai.
- **Ringkasan Teknis (dipisah kecil di bawah agar tidak mengganggu pembaca non-teknis):** `Arsitektur: Offline-First Client · Auto-Sync Queue · Dedicated VPS (Read-Only Monitoring) · Automated Backup`

### D. Studi Kasus 2 (REWRITE): Fisioprime

**BEFORE ([index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L516-L613)):**
> *"Engineered a comprehensive on-demand medical and physiotherapy ecosystem... HIPAA-Ready Architecture... lateral movement... Bare-Metal DevOps... 99% Uptime."*

**AFTER (Problem → Solution → Business Impact):**
- **Tag:** `[KESEHATAN / KLINIK]` `[OPERASIONAL & BOOKING]` `[LIVE PRODUCTION]`
- **Judul:** Platform Layanan & Penjadwalan Terapis — *Fisioprime (PT. Home Visit Indonesia)*
- **Alur Problem → Solution → Business Impact:**
  - **Masalah Bisnis:** Mengelola jadwal kunjungan fisioterapis, data pasien, dan pembayaran secara manual rawan jadwal bentrok, miskomunikasi terapis, serta kebocoran akses data sensitif pasien.
  - **Solusi Sistem:** Membangun platform web multi-peran (Admin, Terapis, Pasien) dengan pemisahan hak akses ketat (selaras prinsip perlindungan data pribadi / **UU PDP**), penjadwalan terpusat tanpa tabrakan data, integrasi pembayaran, serta server VPS berkeamanan tinggi dengan SSL ketat dan routing Cloudflare.
  - **Dampak Bisnis:**
    - **Jadwal & Transaksi Terpusat** dalam satu sistem terintegrasi (5+ modul aktif).
    - **Keamanan Data Pasien Berlapis** — setiap peran hanya bisa melihat data sesuai kewenangannya.
    - **Infrastruktur Stabil** siap melayani pemesanan serentak tanpa sistem terkunci.
- **Catatan Aset:** Ganti [public/fisioprime-mockup.png](file:///C:/Projects/anrimarp-portfolio/public/fisioprime-mockup.png) dengan **screenshot asli** `fisioprime.id` (pastikan URL bar benar, tidak ada typo AI, dan data sensitif disamarkan).

### E. Penanganan Studi Kasus AVRAT

- **Rekomendasi:** Jangan tampilkan sejajar di posisi #2 bersama proyek komersial B2B. Pindahkan ke bagian kecil **`Arsip Riset & R&D`** yang terlipat (`<details>`) di bagian bawah — **atau hapus dari halaman utama** jika ingin positioning 100% fokus bisnis/operasional.
- Jika tetap ditampilkan, ganti [avrat-blueprint.png](file:///C:/Projects/anrimarp-portfolio/public/avrat-blueprint.png) (diagram skripsi 5140×3650 px) dengan versi ringkas berukuran ≤1200 px tanpa label `"Studi Literatur Review"`.

### F. Section Baru: Layanan & Alur Kerja (Biar Prospek Siap Deal Rp 15–35 Juta+)

Tambahkan 3 kartu ringkas sebelum kontak:
1. **POS Offline-First & Kontrol Cabang** — Untuk toko bangunan, grosir, pupuk, minimarket, dan bengkel. Tetap jalan tanpa internet, sinkron otomatis saat online.
2. **Sistem Gudang, Stok & Operasional Custom** — Untuk distributor, rental, dan klinik. Hapus pencatatan ganda, selisih stok, dan laporan manual yang terlambat.
3. **Audit, Stabilisasi & Monitoring Server VPS** — Untuk bisnis yang aplikasinya sering tumbang/lambat. Backup otomatis, hardening keamanan, dan dashboard pantau dari HP.

**Alur Kerja 4 Langkah (menurunkan rasa takut):**
`01. Diskusi Masalah (Gratis)` → `02. Rancangan & Estimasi Jelas` → `03. Pengembangan & Uji Lapangan` → `04. Serah Terima, Training & Garansi Support`

### G. CTA & Template WhatsApp / Email

**BEFORE ([index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L1030-L1160)):**
- Heading: `Establish Connection`
- Channel: `EMAIL > ./send_mail.sh`, `LINKEDIN > ./connect.sh`, `GITHUB > ./view_repos.sh`

**AFTER:**
- **Heading:** `Siap Merapikan Sistem Bisnis Anda?`
- **Sub-text:** `Ceritakan singkat kendala operasional Anda (stok, kasir, cabang, atau server). Saya bantu petakan solusi yang realistis dan tahan lama — tanpa kewajiban di awal.`
- **Tombol Utama (WhatsApp — Pre-filled):**
  ```text
  https://wa.me/628XXXXXXXXXX?text=Halo%20Pak%20Anri%2C%20saya%20melihat%20portofolio%20anrimarp.tech.%20Saya%20ingin%20diskusi%20kebutuhan%20sistem%20untuk%20bisnis%20saya%3A%0A-%20Jenis%20usaha%3A%20%0A-%20Kendala%20utama%3A%20
  ```
  Label tombol: **`Diskusi Gratis via WhatsApp (Respon < 24 Jam)`**
- **Tombol Sekunder (Email Formal untuk Instansi/PT):**
  ```text
  mailto:anrianugerah9302@gmail.com?subject=Permintaan%20Konsultasi%20Sistem%20%E2%80%94%20%5BNama%20Perusahaan%5D
  ```
- **Link LinkedIn & GitHub:** diletakkan lebih kecil sebagai kanal verifikasi sekunder di baris bawah / footer.

### H. Meta Tags & WhatsApp Share Preview (`<head>`)

**AFTER (Tambahkan di [index.html](file:///C:/Projects/anrimarp-portfolio/index.html#L4-L20)):**
```html
<html lang="id" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Anri Anugerah Marpaung — Arsitek Sistem & Solusi POS/Server Bisnis Medan</title>
  <meta name="description" content="Tersertifikasi BNSP & berpengalaman mengelola server layanan publik. Membangun sistem POS offline-first, manajemen stok, dan infrastruktur server anti-tumbang untuk bisnis di Medan." />
  <meta name="theme-color" content="#09090b" />
  <link rel="canonical" href="https://anrimarp.tech/" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

  <!-- OpenGraph / WhatsApp Preview Card -->
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:url" content="https://anrimarp.tech/" />
  <meta property="og:site_name" content="anrimarp.tech" />
  <meta property="og:title" content="Anri Anugerah Marpaung — Sistem Bisnis Anti-Tumbang (Medan)" />
  <meta property="og:description" content="Tersertifikasi BNSP. Spesialis POS offline-first, sistem stok/gudang, & VPS monitoring mobile untuk toko grosir, distributor, klinik, dan instansi." />
  <meta property="og:image" content="https://anrimarp.tech/og-image.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Anri Anugerah Marpaung — Arsitek Sistem Bisnis Medan" />
  <meta name="twitter:description" content="POS offline-first, sistem operasional stabil, dan infrastruktur server skala produksi." />
  <meta name="twitter:image" content="https://anrimarp.tech/og-image.jpg" />
</head>
```
*(Buat file `public/og-image.jpg` ukuran `1200×630` px, < 200 KB: foto jas berwarna Anri di kanan, judul besar "Sistem Bisnis Stabil & Anti-Tumbang", badge "BNSP Certified · Medan", dan URL `anrimarp.tech`.)*

---

## 4. Action Plan Prioritas

### P0 — Wajib Ubah Sekarang (Dampak Terbesar ke Konversi & Menghilangkan Bug Kritis)
1. **Tambahkan Studi Kasus POS Offline-First + Monitoring HP (Rp 13 juta)** di urutan **#1** dengan alur *Problem → Solution → Business Impact*.
2. **Tambahkan Kredensial BNSP & reframe Diskominfo** di Hero (status hijau, penjelasan arsitektur/fungsional tanpa data sensitif).
3. **Tambahkan CTA WhatsApp (`wa.me`) dengan pesan pre-filled** di Hero, bawah Studi Kasus, dan section Kontak (ganti label `./contact.sh` & `./send_mail.sh` ke Bahasa Indonesia jelas).
4. **Rewrite Hero, Bio, dan Fisioprime** ke Bahasa Indonesia fokus hasil bisnis (hapus `'Staff Programmer'`, `HIPAA-Ready`, `payloads injected`, `caffeine`, dan sesuaikan klaim `99% Uptime`).
5. **Tambahkan OpenGraph lengkap + `og-image.jpg` (1200×630) + `favicon` + `lang="id"`** agar preview WhatsApp langsung menjual.
6. **Perbaiki bug produksi & aset berat:**
   - Ganti `src="/public/avrat-blueprint.png"` → `/avrat-blueprint.png` (dan hapus duplikat `fisioprime-mockup.png` di root).
   - Kompres `public/fisioprime-mockup.png` (5,27 MB PNG) ke WebP ≤200 KB — idealnya **ganti dengan screenshot asli `fisioprime.id`** tanpa typo AI.
   - Hapus `loading="lazy"` pada `foto-profil.png` di Hero.
   - **Hapus / nonaktifkan preloader blocking** (agar halaman langsung tampil < 1 detik di HP; data GitHub dimuat asinkron di background).
   - Perbaiki bug [theme.js](file:///C:/Projects/anrimarp-portfolio/src/js/theme.js) (jangan hapus `class="dark"` saat perangkat Light Mode) dan perbaiki class aktif di [navigation.js](file:///C:/Projects/anrimarp-portfolio/src/js/navigation.js#L120-L124) (`text-terminal-green`).

### P1 — Sangat Disarankan (Meningkatkan Perceived Value Rp 15–35 Juta+)
7. **Ubah urutan section:** `Hero` → `Layanan & Nilai Bisnis` → `Studi Kasus (POS, Fisioprime)` → `Alur Kerja & FAQ` → `Kredensial & Tech Stack` → `Aktivitas GitHub (opsional)` → `Kontak WhatsApp`.
8. **Matikan grayscale permanen di mobile** pada `foto-profil.png` & gambar proyek, serta hapus overlay `REC` / `FEED_01` / scanline pada foto jas Anda.
9. **Pisahkan AVRAT dari proyek komersial utama** (pindahkan ke sub-arsip R&D terlipat atau kurangi porsinya) dan turunkan porsi `ENGINE_AI` (Unreal Engine/VR/C++) di Tech Stack.
10. **Nonaktifkan auto-inject `pinnedItems` GitHub ke Project Archive** (atau kurasi manual daftar proyek agar repo tugas kuliah/tanpa deskripsi tidak bocor ke portofolio).
11. **Tambahkan 1–2 testimoni klien singkat** + kejelasan cakupan dukungan (garansi bug, training staf, backup, serah terima source code).
12. **Naikkan kontras `terminal-faint`** (mis. `#71717a` → `#a1a1aa` untuk teks kecil agar lulus WCAG AA ≥4,5:1) dan tetapkan ukuran font minimum `12px` (hilangkan `text-[8px]`–`text-[10px]`).

### P2 — Polish Tambahan
13. **Tambahkan `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`** pada [api/github.js](file:///C:/Projects/anrimarp-portfolio/api/github.js), perbaiki tampilan fallback saat API gagal, dan selaraskan label `"Total 1 Tahun"` dengan rentang 36 minggu heatmap (tambahkan keterangan *"grafik 36 minggu terakhir"*).
14. **Sanitasi/escape string di [github.js](file:///C:/Projects/anrimarp-portfolio/src/js/github.js)** (ganti `innerHTML`/`insertAdjacentHTML` dengan `textContent`/DOM builder) dan perketat dokumentasi scope token di [README.md](file:///C:/Projects/anrimarp-portfolio/README.md) (hindari scope `repo` penuh).
15. **Kecilkan resolusi `avrat-blueprint.png`** (jika masih dipakai: `5140×3650` → maks `1400px` WebP) dan aktifkan lightbox dengan `role="dialog"` + `aria-modal="true"` untuk semua gambar proyek.
16. **Tambahkan `@media (prefers-reduced-motion: reduce)`** di [style.css](file:///C:/Projects/anrimarp-portfolio/src/style.css) dan buat tahun copyright di footer dinamis (`new Date().getFullYear()`).
17. **Rencanakan font heading sekunder yang lebih bersih** (opsional: tetap pakai `JetBrains Mono` untuk aksen/tag teknis, tetapi gunakan sans-serif bersih seperti `Inter` / `Plus Jakarta Sans` untuk judul & paragraf agar terbaca mulus di HP pemilik bisnis usia 35–55 tahun).
