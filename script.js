// ============================================
// JAVASCRIPT WEBSITE KELAS X-8
// NAVBAR + ABSENSI + CATUR + MUSIK
// + SLIDESHOW + SCROLL REVEAL
// ============================================


// ============================================
// 1. NAVBAR / MENU HP
// ============================================

window.toggleMenu = function () {
    const navLinks = document.getElementById("navLinks");

    if (navLinks) {
        navLinks.classList.toggle("active");
    }
};

// Tutup menu setelah link diklik
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks")?.classList.remove("active");
    });
});


// ============================================
// 2. ABSENSI SISWA 1-36
// ============================================

const daftarAbsen = document.getElementById("daftarAbsen");
const searchAbsen = document.getElementById("searchAbsen");

// Membuat kartu siswa nomor 11 sampai 36
if (daftarAbsen) {
    for (let i = 11; i <= 36; i++) {
        const kartu = document.createElement("button");

        kartu.type = "button";
        kartu.className = "absen-card";
        kartu.dataset.nomor = i;
        kartu.dataset.nama = `Siswa ${i}`;
        kartu.dataset.asal = "Asal sekolah";

        kartu.innerHTML = `
            <span class="nomor">${String(i).padStart(2, "0")}</span>
            <span class="nama">Siswa ${i}</span>
        `;

        daftarAbsen.appendChild(kartu);
    }
}

// Pencarian nama siswa
if (searchAbsen && daftarAbsen) {
    searchAbsen.addEventListener("input", function () {
        const kataKunci = this.value.toLowerCase().trim();

        daftarAbsen.querySelectorAll(".absen-card").forEach(kartu => {
            const nama = kartu.dataset.nama.toLowerCase();
            kartu.hidden = !nama.includes(kataKunci);
        });
    });
}

// Detail siswa saat kartu diklik
if (daftarAbsen) {
    daftarAbsen.addEventListener("click", function (event) {
        const kartu = event.target.closest(".absen-card");
        if (!kartu) return;

        const nomor = kartu.dataset.nomor;
        const nama = kartu.dataset.nama;
        const asal = kartu.dataset.asal;

        let detail = document.getElementById("detailAbsen");

        if (!detail) {
            detail = document.createElement("div");
            detail.id = "detailAbsen";

            Object.assign(detail.style, {
                position: "fixed",
                inset: "0",
                zIndex: "2000",
                background: "rgba(0,0,0,.65)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px"
            });

            document.body.appendChild(detail);
        }

        detail.innerHTML = `
            <div style="
                width:100%;
                max-width:350px;
                padding:25px;
                background:#F2F3F0;
                color:#17212B;
                border-radius:16px;
                text-align:center;
            ">
                <h2 style="color:#244B6B;margin-bottom:18px">
                    Detail Siswa
                </h2>
                <p style="margin:10px 0">Nomor Absen: ${nomor}</p>
                <p style="margin:10px 0">Nama: ${nama}</p>
                <p style="margin:10px 0">Asal Sekolah:</p>
                <p style="font-weight:bold;margin-bottom:20px">${asal}</p>
                <button id="tutupDetail" type="button" style="
                    padding:10px 25px;
                    background:#244B6B;
                    color:white;
                    border:0;
                    border-radius:20px;
                    cursor:pointer;
                ">Tutup</button>
            </div>
        `;

        document.getElementById("tutupDetail").addEventListener("click", () => {
            detail.remove();
        });

        detail.addEventListener("click", function (e) {
            if (e.target === detail) detail.remove();
        }, { once: true });
    });
}


// ============================================
// 3. MUSIK WEBSITE
// ============================================

const musik = document.getElementById("musikWebsite");
const ikonMusik = document.getElementById("ikonMusik");
const tombolMusik = document.getElementById("tombolMusik");

function perbaruiIkonMusik() {
    if (!musik || !ikonMusik || !tombolMusik) return;

    if (musik.paused) {
        ikonMusik.textContent = "🔇";
        tombolMusik.setAttribute("aria-label", "Nyalakan musik");
    } else {
        ikonMusik.textContent = "🔊";
        tombolMusik.setAttribute("aria-label", "Matikan musik");
    }
}

// Fungsi tombol musik
window.toggleMusik = function () {
    if (!musik) return;

    if (musik.paused) {
        musik.volume = 0.5;

        musik.play()
            .then(() => {
                perbaruiIkonMusik();
            })
            .catch(error => {
                console.error("Musik gagal diputar:", error);
                perbaruiIkonMusik();
            });
    } else {
        musik.pause();
        perbaruiIkonMusik();
    }
};

if (musik) {
    musik.volume = 0.5;

    musik.addEventListener("play", perbaruiIkonMusik);
    musik.addEventListener("pause", perbaruiIkonMusik);
    musik.addEventListener("ended", perbaruiIkonMusik);

    perbaruiIkonMusik();
}


// ============================================
// 4. SLIDESHOW GALERI 23 FOTO
// ============================================

const kelompokFoto = [
    Array.from({ length: 6 }, (_, i) => `foto/foto (${i + 1}).jpg`),
    Array.from({ length: 6 }, (_, i) => `foto/foto (${i + 7}).jpg`),
    Array.from({ length: 6 }, (_, i) => `foto/foto (${i + 13}).jpg`),
    Array.from({ length: 5 }, (_, i) => `foto/foto (${i + 19}).jpg`)
];

const indeksFoto = [0, 0, 0, 0];

function gantiFoto() {
    for (let i = 0; i < 4; i++) {
        const gambar = document.getElementById(`foto${i + 1}`);
        if (!gambar) continue;

        indeksFoto[i] = (indeksFoto[i] + 1) % kelompokFoto[i].length;

        gambar.style.opacity = "0";

        setTimeout(() => {
            gambar.src = kelompokFoto[i][indeksFoto[i]];
            gambar.style.opacity = "1";
        }, 300);
    }
}

setInterval(gantiFoto, 4000);


// ============================================
// 5. ANIMASI SCROLL REVEAL
// ============================================

const elemenReveal = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observerReveal = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    elemenReveal.forEach(elemen => {
        observerReveal.observe(elemen);
    });
} else {
    elemenReveal.forEach(elemen => {
        elemen.classList.add("show");
    });
}


// ============================================
// 6. GAME CATUR
// ============================================

const papanCatur = document.getElementById("chessBoard");
const statusCatur = document.getElementById("chessStatus");
const tombolResetCatur = document.getElementById("resetChess");

let gameCatur = null;
let kotakTerpilih = null;
let langkahLegal = [];

const simbolCatur = {
    wk: "♔",
    wq: "♕",
    wr: "♖",
    wb: "♗",
    wn: "♘",
    wp: "♙",
    bk: "♚",
    bq: "♛",
    br: "♜",
    bb: "♝",
    bn: "♞",
    bp: "♟"
};

function mulaiCatur() {
    if (typeof Chess === "undefined") {
        if (statusCatur) {
            statusCatur.textContent = "Game catur gagal dimuat. Periksa koneksi internet.";
        }
        return;
    }

    gameCatur = new Chess();
    kotakTerpilih = null;
    langkahLegal = [];
    gambarPapanCatur();
    perbaruiStatusCatur();
}

function gambarPapanCatur() {
    if (!papanCatur || !gameCatur) return;

    papanCatur.innerHTML = "";

    const posisi = gameCatur.board();
    const huruf = "abcdefgh";

    for (let baris = 0; baris < 8; baris++) {
        for (let kolom = 0; kolom < 8; kolom++) {
            const kotak = document.createElement("button");
            const namaKotak = huruf[kolom] + (8 - baris);
            const bidak = posisi[baris][kolom];

            kotak.type = "button";
            kotak.className =
                "chess-square " +
                ((baris + kolom) % 2 === 0 ? "light" : "dark");

            kotak.dataset.square = namaKotak;

            if (bidak) {
                kotak.textContent = simbolCatur[bidak.color + bidak.type];
            }

            if (kotakTerpilih === namaKotak) {
                kotak.classList.add("selected");
            }

            const langkah = langkahLegal.find(move => move.to === namaKotak);

            if (langkah) {
                if (langkah.captured) {
                    kotak.classList.add("capture-hint");
                } else {
                    kotak.classList.add("hint");
                }
            }

            kotak.addEventListener("click", () => klikKotakCatur(namaKotak));

            papanCatur.appendChild(kotak);
        }
    }
}

function klikKotakCatur(namaKotak) {
    if (!gameCatur || gameCatur.game_over()) return;

    const bidak = gameCatur.get(namaKotak);

    // Jika sudah memilih bidak, coba jalankan langkah
    if (kotakTerpilih) {
        const langkah = gameCatur.move({
            from: kotakTerpilih,
            to: namaKotak,
            promotion: "q"
        });

        if (langkah) {
            kotakTerpilih = null;
            langkahLegal = [];
            gambarPapanCatur();
            perbaruiStatusCatur();
            return;
        }
    }

    // Pilih bidak milik pemain yang sedang berjalan
    if (bidak && bidak.color === gameCatur.turn()) {
        kotakTerpilih = namaKotak;

        langkahLegal = gameCatur.moves({
            square: namaKotak,
            verbose: true
        });

        gambarPapanCatur();
    } else {
        kotakTerpilih = null;
        langkahLegal = [];
        gambarPapanCatur();
    }
}

function perbaruiStatusCatur() {
    if (!gameCatur || !statusCatur) return;

    if (gameCatur.in_checkmate()) {
        statusCatur.textContent =
            "Skakmat! " + (gameCatur.turn() === "w" ? "Hitam" : "Putih") + " menang.";
    } else if (gameCatur.in_draw()) {
        statusCatur.textContent = "Permainan berakhir seri.";
    } else if (gameCatur.in_check()) {
        statusCatur.textContent =
            (gameCatur.turn() === "w" ? "Putih" : "Hitam") + " sedang skak!";
    } else {
        statusCatur.textContent =
            "Giliran: " + (gameCatur.turn() === "w" ? "Putih" : "Hitam");
    }
}

if (tombolResetCatur) {
    tombolResetCatur.addEventListener("click", mulaiCatur);
}

mulaiCatur();


// ============================================
// 7. NAVBAR ACTIVE LINK
// ============================================

const semuaSection = document.querySelectorAll("main section[id], header[id]");
const semuaLinkNavbar = document.querySelectorAll(".nav-menu a");

if ("IntersectionObserver" in window) {
    const observerNavbar = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                semuaLinkNavbar.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            }
        });
    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    semuaSection.forEach(section => observerNavbar.observe(section));
}
