// ===== DATA SISWA (nama | asal sekolah), urut sesuai nomor absen =====
const siswa = `Abdul mujib|MTsN 1 Langkat
Abdul raziq|MTs.s Al Hidayah
Adinda syuhada|SMPN 2 Tanjung pura
Ahamad parsha arriziq|MTsN 1 Langkat
Alfira khairunisa|MTs.s Al Hidayah
Alya syakira|MTs Muhammadiyah
Amelia habsari|MTsN 1 Langkat
Anhika putra adana|MTsN 1 Langkat
Anisa balqis siregar|MTsN 1 Langkat
Apriel sulistiono|MTsN 1 Langkat
Asyifa rahman|MTsN 1 Langkat
Atika|MTsN 1 Langkat
Auna khariniswah|MTs.s Al Hidayah
Aura furi ayusha|MTsN 1 Langkat
Ayu wandira|MTs.s Al Hidayah
Azzura|MTsN 1 Langkat
Balqis bull ghaiturrizky ramadhani|MTs.s Al Hidayah
Dafa almahdan|MTsN 1 Langkat
Della puspita|MTs Nurul Islam
Dhea ramadhani|SMPN 3 Tanjung pura
M.Hafidz alfarabi|MTs Tarbiyah Waladiyah
M.Hafiz shaki|SMP IT ARRIDHA
M.Irham yusra|SMPN 3 Tanjung pura
M.Raffa prasetya|MTsN 1 Langkat
M.Vicky vadhil|SNPN 2 Labuhan deli
M.Wildan ramadhan|MTsN 1 Langkat
Nazril ahamad|MTs Nur Bahri
Nazril sadewo|MTs Nurul Islam
Putri khumaira|MTs Yaspend Muslim
Safira yolanda|MTs Yaspend Muslim
Siva humaira|SMPN 1 Tanjung pura
Suci adelia|SMPN 3 Tanjung pura
Surya frans nata|MTs Nurul Huda
Syifa elya azizah|MTs Muhammadiyah
Tengku fauzan hidayat|MTs Jamaiyah Mahmudiyah
Zakia azzahra|MTs Miftahul Ula`.split("\n").map(baris => baris.split("|"));

const $ = id => document.getElementById(id);


// ===== ABSENSI =====
const daftar = $("daftarAbsen");

function tutupDetail() {
    document.querySelector(".detail-siswa")?.remove();
}

function tampilkanDetail(nomor, nama, sekolah) {
    tutupDetail();
    const detail = document.createElement("div");
    detail.className = "detail-siswa";
    detail.innerHTML = `
        <div class="detail-header">
            <div><span>STUDENT PROFILE</span><h3>Detail Siswa</h3></div>
            <button type="button" class="tutup-detail" aria-label="Tutup detail">×</button>
        </div>
        <div class="detail-content">
            <div class="detail-nomor">${nomor}</div>
            <div class="detail-informasi">
                <p>Nama lengkap</p><h4>${nama}</h4>
                <p>Alumni :</p><h4>${sekolah}</h4>
                <span class="status-siswa">Siswa Kelas 10-8</span>
            </div>
        </div>`;
    detail.querySelector("button").onclick = tutupDetail;
    document.querySelector(".absensi-wrapper").appendChild(detail);
    detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

siswa.forEach(([nama, sekolah], i) => {
    const nomor = String(i + 1).padStart(2, "0");
    const kartu = document.createElement("div");
    kartu.className = "absen-card";
    kartu.innerHTML = `<span class="nomor">${nomor}</span><span class="nama">${nama}</span><span class="arrow">›</span>`;
    kartu.onclick = () => tampilkanDetail(nomor, nama, sekolah);
    daftar.appendChild(kartu);
});

$("searchAbsen").addEventListener("input", function () {
    const kata = this.value.toLowerCase().trim();
    [...daftar.children].forEach(kartu => {
        kartu.style.display = kartu.textContent.toLowerCase().includes(kata) ? "" : "none";
    });
    tutupDetail();
});


// ===== JADWAL (ganti "Mapel" dengan nama pelajaran) =====
const mapel = n => Array.from({ length: n }, (_, i) => "Mapel " + (i + 1));
const jadwal = {
    Senin: ["PKN", ...mapel(10).slice(1)],
    Selasa: mapel(10),
    Rabu: mapel(10),
    Kamis: mapel(10),
    Jumat: mapel(6),
    Sabtu: [...mapel(6), "Ekstrakurikuler", "Kelas keterampilan", "Kelas keterampilan", "Kelas keterampilan"]
};

$("jadwal").innerHTML =
    "<thead><tr><th>Hari</th>" +
    mapel(10).map((_, i) => `<th>Jam ${i + 1}</th>`).join("") +
    "</tr></thead><tbody>" +
    Object.entries(jadwal).map(([hari, isi]) =>
        `<tr><td>${hari}</td>${Array.from({ length: 10 }, (_, i) => `<td>${isi[i] || ""}</td>`).join("")}</tr>`
    ).join("") +
    "</tbody>";


// ===== CATUR =====
const simbol = {
    w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
    b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" }
};
let game = null, terpilih = null, langkah = [];

function gambarPapan() {
    const papan = $("chessBoard");
    papan.innerHTML = "";

    game.board().forEach((baris, y) => baris.forEach((bidak, x) => {
        const nama = "abcdefgh"[x] + (8 - y);
        const kotak = document.createElement("button");
        kotak.type = "button";
        kotak.className = "chess-square " + ((x + y) % 2 ? "chess-dark" : "chess-light");

        if (bidak) {
            kotak.textContent = simbol[bidak.color][bidak.type];
            kotak.classList.add(bidak.color === "w" ? "chess-piece-white" : "chess-piece-black");
        }
        if (nama === terpilih) kotak.classList.add("selected");

        const tujuan = langkah.find(l => l.to === nama);
        if (tujuan) {
            const tanda = document.createElement("span");
            tanda.className = tujuan.captured ? "move-capture" : "move-dot";
            kotak.appendChild(tanda);
        }

        kotak.onclick = () => klikKotak(nama);
        papan.appendChild(kotak);
    }));

    const warna = game.turn() === "w" ? "Putih" : "Hitam";
    $("chessStatus").textContent =
        game.in_checkmate() ? "Skakmat! " + (warna === "Putih" ? "Hitam" : "Putih") + " menang!" :
        game.in_draw() ? "Permainan berakhir seri!" :
        game.in_check() ? warna + " sedang skak!" :
        "Giliran " + warna;
}

function klikKotak(nama) {
    if (game.game_over()) return;
    const bidak = game.get(nama);

    if (bidak && bidak.color === game.turn()) {
        terpilih = nama;
        langkah = game.moves({ square: nama, verbose: true });
    } else {
        if (langkah.some(l => l.to === nama)) {
            game.move({ from: terpilih, to: nama, promotion: "q" });
        }
        terpilih = null;
        langkah = [];
    }
    gambarPapan();
}

if (typeof Chess === "undefined") {
    $("chessStatus").textContent = "Library catur belum dimuat. Periksa koneksi internet.";
} else {
    game = new Chess();
    gambarPapan();
}

$("resetCatur").onclick = () => {
    if (!game) return;
    game.reset();
    terpilih = null;
    langkah = [];
    gambarPapan();
};


// ===== MUSIK =====
const musik = $("musikWebsite");
const tombol = $("tombolMusik");

tombol.onclick = () => {
    if (musik.paused) {
        musik.play().catch(() => alert("Musik gagal diputar. Cek file lagu di folder assets."));
    } else {
        musik.pause();
    }
};
musik.onplay = () => { tombol.textContent = "🔊"; tombol.setAttribute("aria-label", "Matikan musik"); };
musik.onpause = () => { tombol.textContent = "🔇"; tombol.setAttribute("aria-label", "Nyalakan musik"); };


// ===== SLIDESHOW 23 FOTO =====
const foto = Array.from({ length: 23 }, (_, i) => `foto/foto (${i + 1}).jpg`);
const kelompok = [foto.slice(0, 6), foto.slice(6, 12), foto.slice(12, 18), foto.slice(18)];
const indeks = [0, 0, 0, 0];

// Posisi khusus per nomor foto (selain ini: center center)
const posisi = {
    1: "70%", 2: "70%", 3: "70%", 4: "75%", 5: "70%", 6: "70%",
    7: "70%", 8: "75%", 9: "75%", 12: "70%", 21: "60%", 23: "60%"
};

function aturPosisi(gambar, sumber) {
    const nomor = sumber.match(/\((\d+)\)/)[1];
    gambar.style.objectPosition = "center " + (posisi[nomor] || "center");
}

for (let i = 0; i < 4; i++) aturPosisi($("foto" + (i + 1)), kelompok[i][0]);

setInterval(() => {
    kelompok.forEach((grup, i) => {
        const gambar = $("foto" + (i + 1));
        const berikut = (indeks[i] + 1) % grup.length;
        const baru = new Image();

        baru.onload = () => {
            gambar.style.opacity = "0";
            setTimeout(() => {
                gambar.src = grup[berikut];
                aturPosisi(gambar, grup[berikut]);
                gambar.style.opacity = "1";
                indeks[i] = berikut;
            }, 300);
        };
        baru.src = grup[berikut];
    });
}, 4000);


// ===== TAHUN FOOTER =====
$("tahun").textContent = new Date().getFullYear();


// ===== ANIMASI SCROLL =====
const elemen = document.querySelectorAll(
    ".hero, .tentang-header, .foto-kelas-box, .statistik-card, .struktur > h2, .struktur-card, " +
    ".section-title, .absensi-wrapper, .photo-box, .table-wrapper, .chess-container, .footer"
);

if ("IntersectionObserver" in window) {
    const pengamat = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                pengamat.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

    elemen.forEach((el, i) => {
        el.classList.add("scroll-reveal");
        if (el.matches(".statistik-card, .struktur-card, .photo-box")) {
            el.style.transitionDelay = (i % 4) * 0.08 + "s";
        }
        pengamat.observe(el);
    });
}
