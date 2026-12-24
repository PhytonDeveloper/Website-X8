// ============================================
// JAVASCRIPT WEBSITE KELAS X-8
// NAVBAR + ABSENSI + CATUR + MUSIK + SLIDESHOW
// + ANIMASI SCROLL
// ============================================


// ============================================
// 1. NAVBAR / MENU
// ============================================

window.toggleMenu = function () {
    const navLinks =
        document.getElementById("navLinks");

    if (navLinks) {
        navLinks.classList.toggle("active");
    }
};

function aktifkanNavbar() {
    const navLinks =
        document.getElementById("navLinks");

    if (!navLinks) return;

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    const menuToggle =
        document.getElementById("menuToggle");

    if (menuToggle &&
        !menuToggle.hasAttribute("onclick")) {

        menuToggle.addEventListener(
            "click",
            window.toggleMenu
        );
    }
}


// ============================================
// 2. DATA SISWA NOMOR 11-36
// ============================================

const daftarNamaTambahan = [
    { nomor: 11, nama: "Asyifa rahman", sekolah: "MTsN 1 Langkat" },
    { nomor: 12, nama: "Atika", sekolah: "MTsN 1 Langkat" },
    { nomor: 13, nama: "Auna khariniswah", sekolah: "MTs.s Al Hidayah" },
    { nomor: 14, nama: "Aura furi ayusha", sekolah: "MTsN 1 Langkat" },
    { nomor: 15, nama: "Ayu wandira", sekolah: "MTs.s Al Hidayah" },
    { nomor: 16, nama: "Azzura", sekolah: "MTsN 1 Langkat" },
    { nomor: 17, nama: "Balqis bull ghaiturrizky ramadhani", sekolah: "MTs.s Al Hidayah" },
    { nomor: 18, nama: "Dafa almahdan", sekolah: "MTsN 1 Langkat" },
    { nomor: 19, nama: "Della puspita", sekolah: "MTs Nurul Islam" },
    { nomor: 20, nama: "Dhea ramadhani", sekolah: "SMPN 3 Tanjung pura" },
    { nomor: 21, nama: "M.Hafidz alfarabi", sekolah: "MTs Tarbiyah Waladiyah" },
    { nomor: 22, nama: "M.Hafiz shaki", sekolah: "SMP IT ARRIDHA" },
    { nomor: 23, nama: "M.Irham yusra", sekolah: "SMPN 3 Tanjung pura" },
    { nomor: 24, nama: "M.Raffa prasetya", sekolah: "MTsN 1 Langkat" },
    { nomor: 25, nama: "M.Vicky vadhil", sekolah: "SNPN 2 Labuhan deli" },
    { nomor: 26, nama: "M.Wildan ramadhan", sekolah: "MTsN 1 Langkat" },
    { nomor: 27, nama: "Nazril ahamad", sekolah: "MTs Nur Bahri" },
    { nomor: 28, nama: "Nazril sadewo", sekolah: "MTs Nurul Islam" },
    { nomor: 29, nama: "Putri khumaira", sekolah: "MTs Yaspend Muslim" },
    { nomor: 30, nama: "Safira yolanda", sekolah: "MTs Yaspend Muslim" },
    { nomor: 31, nama: "Siva humaira", sekolah: "SMPN 1 Tanjung pura" },
    { nomor: 32, nama: "Suci adelia", sekolah: "SMPN 3 Tanjung pura" },
    { nomor: 33, nama: "Surya frans nata", sekolah: "MTs Nurul Huda" },
    { nomor: 34, nama: "Syifa elya azizah", sekolah: "MTs Muhammadiyah" },
    { nomor: 35, nama: "Tengku fauzan hidayat", sekolah: "MTs Jamaiyah Mahmudiyah" },
    { nomor: 36, nama: "Zakia azzahra", sekolah: "MTs Miftahul Ula" }
];


// ============================================
// 3. MEMBUAT DAFTAR ABSENSI
// ============================================

function buatDaftarAbsen() {
    const daftarAbsen =
        document.getElementById("daftarAbsen");

    if (!daftarAbsen) return;

    const nomorSudahAda = new Set();

    daftarAbsen.querySelectorAll(".absen-card")
        .forEach(card => {

            const nomor =
                card.querySelector(".nomor");

            if (nomor) {
                nomorSudahAda.add(
                    parseInt(nomor.textContent.trim(), 10)
                );
            }
        });

    daftarNamaTambahan.forEach(siswa => {

        if (nomorSudahAda.has(siswa.nomor)) return;

        const card = document.createElement("div");
        card.className = "absen-card";

        const nomor = document.createElement("span");
        nomor.className = "nomor";
        nomor.textContent =
            String(siswa.nomor).padStart(2, "0");

        const nama = document.createElement("span");
        nama.className = "nama";
        nama.textContent = siswa.nama;

        const arrow = document.createElement("span");
        arrow.className = "arrow";
        arrow.textContent = "›";

        const sekolah = document.createElement("div");
        sekolah.className = "asal-sekolah";
        sekolah.textContent = siswa.sekolah;

        card.append(nomor, nama, arrow, sekolah);

        daftarAbsen.appendChild(card);
    });

    const info =
        document.querySelector(".absensi-info");

    if (info) {
        info.textContent =
            "Total daftar absensi: " +
            daftarAbsen.querySelectorAll(".absen-card").length +
            " siswa";
    }
}


// ============================================
// 4. PENCARIAN SISWA
// ============================================

function aktifkanPencarian() {
    const searchInput =
        document.getElementById("searchAbsen");

    const daftarAbsen =
        document.getElementById("daftarAbsen");

    if (!searchInput || !daftarAbsen) return;

    searchInput.addEventListener("input", function () {

        const kataKunci =
            this.value.toLowerCase().trim();

        const semuaCard =
            daftarAbsen.querySelectorAll(".absen-card");

        semuaCard.forEach(card => {

            const nama =
                card.querySelector(".nama")
                    ?.textContent.toLowerCase() || "";

            const nomor =
                card.querySelector(".nomor")
                    ?.textContent.toLowerCase() || "";

            const cocok =
                nama.includes(kataKunci) ||
                nomor.includes(kataKunci);

            card.style.display = cocok ? "" : "none";
        });

        tutupDetailSiswa();
    });
}


// ============================================
// 5. DETAIL SISWA
// ============================================

function tutupDetailSiswa() {
    const detail =
        document.querySelector(".detail-siswa");

    if (detail) {
        detail.remove();
    }
}

function tampilkanDetailSiswa(card) {
    const wrapper =
        document.querySelector(".absensi-wrapper");

    if (!wrapper) return;

    tutupDetailSiswa();

    const nomor =
        card.querySelector(".nomor")
            ?.textContent.trim() || "-";

    const nama =
        card.querySelector(".nama")
            ?.textContent.trim() || "Nama siswa";

    const sekolah =
        card.querySelector(".asal-sekolah")
            ?.textContent.trim() || "Belum diisi";

    const detail = document.createElement("div");
    detail.className = "detail-siswa";

    detail.innerHTML = `
        <div class="detail-header">
            <div>
                <span>STUDENT PROFILE</span>
                <h3>Detail Siswa</h3>
            </div>

            <button
                class="tutup-detail"
                type="button"
                aria-label="Tutup detail"
            >×</button>
        </div>

        <div class="detail-content">
            <div class="detail-nomor"></div>

            <div class="detail-informasi">
                <p>Nama lengkap</p>
                <h4 class="detail-nama"></h4>

                <p>Alumni :</p>
                <h4 class="detail-sekolah"></h4>

                <span class="status-siswa">
                    Siswa Kelas 10-8
                </span>
            </div>
        </div>
    `;

    detail.querySelector(".detail-nomor").textContent =
        nomor;

    detail.querySelector(".detail-nama").textContent =
        nama;

    detail.querySelector(".detail-sekolah").textContent =
        sekolah;

    detail.querySelector(".tutup-detail")
        .addEventListener("click", tutupDetailSiswa);

    wrapper.appendChild(detail);

    detail.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}


// ============================================
// 6. KLIK KARTU SISWA
// ============================================

function aktifkanKlikAbsen() {
    const daftarAbsen =
        document.getElementById("daftarAbsen");

    if (!daftarAbsen) return;

    if (daftarAbsen.dataset.listenerAktif === "true") {
        return;
    }

    daftarAbsen.dataset.listenerAktif = "true";

    daftarAbsen.addEventListener("click", function (event) {

        const card =
            event.target.closest(".absen-card");

        if (!card || !daftarAbsen.contains(card)) return;

        tampilkanDetailSiswa(card);
    });
}


// ============================================
// 7. TAHUN FOOTER
// ============================================

function perbaruiTahun() {
    const tahun = document.getElementById("tahun");

    if (tahun) {
        tahun.textContent =
            new Date().getFullYear();
    }
}


// ============================================
// 8. PERMAINAN CATUR
// ============================================

let gameCatur = null;
let kotakTerpilih = null;
let langkahTersedia = [];

const simbolBidak = {
    w: {
        k: "♔",
        q: "♕",
        r: "♖",
        b: "♗",
        n: "♘",
        p: "♙"
    },

    b: {
        k: "♚",
        q: "♛",
        r: "♜",
        b: "♝",
        n: "♞",
        p: "♟"
    }
};


// MEMULAI PERMAINAN

function mulaiCatur() {
    const papan =
        document.getElementById("chessBoard");

    if (!papan) return;

    if (typeof Chess === "undefined") {
        const status =
            document.getElementById("chessStatus");

        if (status) {
            status.textContent =
                "Library catur belum dimuat. Periksa koneksi internet.";
        }

        return;
    }

    gameCatur = new Chess();

    kotakTerpilih = null;
    langkahTersedia = [];

    gambarPapan();
    perbaruiStatusCatur();
}


// MENGGAMBAR PAPAN CATUR

function gambarPapan() {
    const papan =
        document.getElementById("chessBoard");

    if (!papan || !gameCatur) return;

    papan.innerHTML = "";

    const posisi = gameCatur.board();

    for (let baris = 0; baris < 8; baris++) {

        for (let kolom = 0; kolom < 8; kolom++) {

            const file =
                String.fromCharCode(97 + kolom);

            const rank = 8 - baris;
            const namaKotak = file + rank;

            const kotak =
                document.createElement("button");

            kotak.type = "button";
            kotak.className = "chess-square";
            kotak.dataset.square = namaKotak;

            if ((baris + kolom) % 2 === 0) {
                kotak.classList.add("chess-light");
            } else {
                kotak.classList.add("chess-dark");
            }

            const bidak = posisi[baris][kolom];

            if (bidak) {

                kotak.textContent =
                    simbolBidak[bidak.color][bidak.type];

                kotak.classList.add(
                    bidak.color === "w"
                        ? "chess-piece-white"
                        : "chess-piece-black"
                );
            }

            if (kotakTerpilih === namaKotak) {
                kotak.classList.add("selected");
            }

            const langkah =
                langkahTersedia.find(
                    item => item.to === namaKotak
                );

            if (langkah) {

                const tanda =
                    document.createElement("span");

                if (
                    langkah.captured ||
                    langkah.flags.includes("e")
                ) {
                    tanda.className = "move-capture";
                } else {
                    tanda.className = "move-dot";
                }

                kotak.appendChild(tanda);
            }

            papan.appendChild(kotak);
        }
    }
}


// MEMILIH DAN MENJALANKAN LANGKAH

function klikKotakCatur(namaKotak) {
    if (!gameCatur || gameCatur.game_over()) return;

    const bidak = gameCatur.get(namaKotak);

    if (!kotakTerpilih) {

        if (!bidak || bidak.color !== gameCatur.turn()) {
            return;
        }

        pilihBidakCatur(namaKotak);
        return;
    }

    if (bidak && bidak.color === gameCatur.turn()) {
        pilihBidakCatur(namaKotak);
        return;
    }

    const langkahSah =
        langkahTersedia.some(
            langkah => langkah.to === namaKotak
        );

    if (!langkahSah) {

        kotakTerpilih = null;
        langkahTersedia = [];

        gambarPapan();
        return;
    }

    try {

        gameCatur.move({
            from: kotakTerpilih,
            to: namaKotak,
            promotion: "q"
        });

    } catch (error) {

        console.error("Langkah catur gagal:", error);
    }

    kotakTerpilih = null;
    langkahTersedia = [];

    gambarPapan();
    perbaruiStatusCatur();
}


// MEMILIH BIDAK

function pilihBidakCatur(namaKotak) {
    kotakTerpilih = namaKotak;

    langkahTersedia = gameCatur.moves({
        square: namaKotak,
        verbose: true
    });

    gambarPapan();
}


// KLIK PAPAN CATUR

function aktifkanKlikPapan() {
    const papan =
        document.getElementById("chessBoard");

    if (!papan) return;

    if (papan.dataset.listenerAktif === "true") {
        return;
    }

    papan.dataset.listenerAktif = "true";

    papan.addEventListener("click", function (event) {

        const kotak =
            event.target.closest(".chess-square");

        if (!kotak || !papan.contains(kotak)) return;

        klikKotakCatur(kotak.dataset.square);
    });
}


// STATUS PERMAINAN

function perbaruiStatusCatur() {
    const status =
        document.getElementById("chessStatus");

    if (!status || !gameCatur) return;

    if (gameCatur.in_checkmate()) {

        status.textContent =
            "Skakmat! " +
            (gameCatur.turn() === "w" ? "Hitam" : "Putih") +
            " menang!";

    } else if (gameCatur.in_draw()) {

        status.textContent =
            "Permainan berakhir seri!";

    } else if (gameCatur.in_check()) {

        status.textContent =
            (gameCatur.turn() === "w" ? "Putih" : "Hitam") +
            " sedang skak!";

    } else {

        status.textContent =
            "Giliran " +
            (gameCatur.turn() === "w" ? "Putih" : "Hitam");
    }
}


// MENGULANG PERMAINAN

window.resetCatur = function () {

    if (!gameCatur) {
        mulaiCatur();
        return;
    }

    gameCatur.reset();

    kotakTerpilih = null;
    langkahTersedia = [];

    gambarPapan();
    perbaruiStatusCatur();
};


// ============================================
// 9. MUSIK WEBSITE
// ============================================

window.toggleMusik = function () {
    const musik =
        document.getElementById("musikWebsite");

    const ikon =
        document.getElementById("ikonMusik");

    const tombol =
        document.getElementById("tombolMusik");

    if (!musik || !ikon || !tombol) {
        console.error("Elemen musik tidak ditemukan!");
        return;
    }

    if (musik.paused) {

        musik.play()
            .then(() => {

                ikon.textContent = "🔊";

                tombol.setAttribute(
                    "aria-label",
                    "Matikan musik"
                );
            })
            .catch(error => {

                console.error("Musik gagal diputar:", error);

                alert(
                    "Musik gagal diputar. Periksa file lagu.mpeg!"
                );
            });

    } else {

        musik.pause();
        ikon.textContent = "🔇";

        tombol.setAttribute(
            "aria-label",
            "Nyalakan musik"
        );
    }
};


// ============================================
// 10. DAFTAR 23 FOTO SLIDESHOW
// ============================================

const daftarFoto = Array.from(
    { length: 23 },
    (_, i) => `foto/foto (${i + 1}).jpg`
);


// PEMBAGIAN 4 KELOMPOK FOTO

const kelompokFoto = [
    daftarFoto.slice(0, 6),
    daftarFoto.slice(6, 12),
    daftarFoto.slice(12, 18),
    daftarFoto.slice(18, 23)
];

let indeksFoto = [0, 0, 0, 0];


// ============================================
// 11. PENGATURAN MANUAL SETIAP FOTO
// ============================================

const pengaturanFoto = {

    "foto (1).jpg":  { posisi: "center 70%", zoom: 1 },
    "foto (2).jpg":  { posisi: "center 70%", zoom: 1 },
    "foto (3).jpg":  { posisi: "center 70%", zoom: 1 },
    "foto (4).jpg":  { posisi: "center 75%", zoom: 1 },
    "foto (5).jpg":  { posisi: "center 70%", zoom: 1 },
    "foto (6).jpg":  { posisi: "center 70%", zoom: 1 },

    "foto (7).jpg":  { posisi: "center 70%", zoom: 1 },
    "foto (8).jpg":  { posisi: "center 75%", zoom: 1 },
    "foto (9).jpg":  { posisi: "center 75%", zoom: 1 },
    "foto (10).jpg": { posisi: "center center", zoom: 1 },
    "foto (11).jpg": { posisi: "center center", zoom: 1 },
    "foto (12).jpg": { posisi: "center 70%", zoom: 1 },

    "foto (13).jpg": { posisi: "center center", zoom: 1 },
    "foto (14).jpg": { posisi: "center center", zoom: 1 },
    "foto (15).jpg": { posisi: "center center", zoom: 1 },
    "foto (16).jpg": { posisi: "center center", zoom: 1 },
    "foto (17).jpg": { posisi: "center center", zoom: 1 },
    "foto (18).jpg": { posisi: "center center", zoom: 1 },

    "foto (19).jpg": { posisi: "center center", zoom: 1 },
    "foto (20).jpg": { posisi: "center center", zoom: 1 },
    "foto (21).jpg": { posisi: "center 60%", zoom: 1 },
    "foto (22).jpg": { posisi: "center center", zoom: 1 },
    "foto (23).jpg": { posisi: "center 60%", zoom: 1 }
};


// ============================================
// 12. MENGATUR TAMPILAN FOTO
// ============================================

function aturTampilanFoto(gambar, sumber) {
    if (!gambar || !sumber) return;

    const namaFile = sumber.split("/").pop();

    const pengaturan =
        pengaturanFoto[namaFile] || {};

    gambar.style.width = "100%";
    gambar.style.height = "100%";
    gambar.style.display = "block";

    gambar.style.objectFit = "cover";

    gambar.style.objectPosition =
        pengaturan.posisi || "center center";

    gambar.style.transform =
        `scale(${pengaturan.zoom || 1})`;

    gambar.style.transformOrigin =
        "center center";
}


// ============================================
// 13. MENGGANTI FOTO SLIDESHOW
// ============================================

function gantiFoto() {

    for (let i = 0; i < 4; i++) {

        const gambar =
            document.getElementById("foto" + (i + 1));

        if (!gambar || kelompokFoto[i].length === 0) {
            continue;
        }

        const indeksBerikutnya =
            (indeksFoto[i] + 1) %
            kelompokFoto[i].length;

        const sumberBaru =
            kelompokFoto[i][indeksBerikutnya];

        const fotoBaru = new Image();

        fotoBaru.onload = function () {

            gambar.style.opacity = "0";

            setTimeout(() => {

                gambar.src = sumberBaru;

                aturTampilanFoto(
                    gambar,
                    sumberBaru
                );

                gambar.style.opacity = "1";

                indeksFoto[i] = indeksBerikutnya;

            }, 300);
        };

        fotoBaru.onerror = function () {

            console.error(
                "Foto gagal dimuat:",
                sumberBaru
            );
        };

        fotoBaru.src = sumberBaru;
    }
}


// ============================================
// 14. MENGAKTIFKAN SLIDESHOW
// ============================================

let slideshowSudahAktif = false;

function aktifkanSlideshow() {

    if (slideshowSudahAktif) return;

    slideshowSudahAktif = true;

    for (let i = 0; i < 4; i++) {

        const gambar =
            document.getElementById("foto" + (i + 1));

        if (!gambar) {

            console.error(
                "Elemen foto" + (i + 1) +
                " tidak ditemukan!"
            );

            continue;
        }

        const sumberAwal =
            gambar.getAttribute("src");

        aturTampilanFoto(
            gambar,
            sumberAwal
        );

        gambar.style.transition =
            "opacity 0.5s ease";
    }

    // GANTI FOTO SETIAP 4 DETIK
    setInterval(gantiFoto, 4000);
}


// ============================================
// 15. ANIMASI SELURUH WEBSITE SAAT SCROLL
// ============================================

function aktifkanAnimasiScroll() {

    const elemenAnimasi = document.querySelectorAll(`
        .hero,
        .tentang-header,
        .foto-kelas-box,
        .statistik-card,
        .struktur > h2,
        .struktur-card,
        .section-title,
        .absensi-wrapper,
        .photo-box,
        .table-wrapper,
        .chess-container,
        .footer
    `);

    if (!("IntersectionObserver" in window)) {

        elemenAnimasi.forEach(element => {
            element.classList.add("show");
        });

        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                } else {

                    entry.target.classList.remove("show");
                }
            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        }
    );

    elemenAnimasi.forEach((element, index) => {

        element.classList.add("scroll-reveal");

        if (
            element.classList.contains("statistik-card") ||
            element.classList.contains("struktur-card") ||
            element.classList.contains("photo-box")
        ) {

            element.style.transitionDelay =
                (index % 4) * 0.10 + "s";
        }

        observer.observe(element);
    });
}


// ============================================
// 16. MENJALANKAN SEMUA FITUR WEBSITE
// ============================================

function jalankanWebsite() {

    aktifkanNavbar();

    buatDaftarAbsen();
    aktifkanPencarian();
    aktifkanKlikAbsen();

    perbaruiTahun();

    aktifkanKlikPapan();
    mulaiCatur();

    aktifkanSlideshow();

    aktifkanAnimasiScroll();
}


// ============================================
// 17. WEBSITE SIAP DIJALANKAN
// ============================================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        jalankanWebsite
    );

} else {

    jalankanWebsite();
}