// ===== 1. MENU NAVIGASI (hamburger) =====
const tombolMenu = document.querySelector("#tombol-menu");
const menu = document.querySelector("#menu");

tombolMenu.addEventListener("click", function () {
  menu.classList.toggle("buka");
});


// ===== 2. MODE GELAP =====
const tombolMode = document.querySelector("#tombol-mode");

tombolMode.addEventListener("click", () => {
  document.body.classList.toggle("gelap");

  // ganti tulisan tombol sesuai mode
  if (document.body.classList.contains("gelap")) {
    tombolMode.innerText = "Mode Terang";
  } else {
    tombolMode.innerText = "Mode Gelap";
  }
});


// ===== 3. HALAMAN BERANDA =====
// Salam sesuai jam (hanya jalan kalau elemen #salam ada)
const salam = document.querySelector("#salam");

if (salam) {
  const jam = new Date().getHours();

  if (jam < 10) {
    salam.innerText = "Selamat Pagi!";
  } else if (jam < 15) {
    salam.innerText = "Selamat Siang!";
  } else if (jam < 18) {
    salam.innerText = "Selamat Sore!";
  } else {
    salam.innerText = "Selamat Malam Ganteng! ";
  }
}

// Kartu skill dibuat pakai looping
const daftarSkill = document.querySelector("#daftar-skill");

if (daftarSkill) {
  const skill = [
    { nama: "HTML", deskripsi: "Membuat struktur halaman web yang semantik." },
    { nama: "CSS", deskripsi: "Mengatur tampilan dengan flexbox dan grid." },
    { nama: "JavaScript", deskripsi: "Membuat web interaktif dengan DOM." },
    { nama: "Responsif", deskripsi: "Tampilan nyaman di HP, tablet, dan desktop." },
    { nama: "Git & GitHub", deskripsi: "Menyimpan dan membagikan kode project." },
    { nama: "Bootstrap", deskripsi: "Framework CSS untuk membangun web lebih cepat." }
  ];

  for (let i = 0; i < skill.length; i++) {
    daftarSkill.innerHTML +=
      '<article class="kartu"><h3>' + skill[i].nama + "</h3><p>" + skill[i].deskripsi + "</p></article>";
  }
}

// Tombol suka (counter)
const tombolSuka = document.querySelector("#tombol-suka");
const jumlahSuka = document.querySelector("#jumlah-suka");
let suka = 0;

if (tombolSuka) {
  tombolSuka.addEventListener("click", function () {
    suka = suka + 1;
    jumlahSuka.innerText = suka;
  });
}


// ===== 4. HALAMAN PROFIL =====
const tombolFakta = document.querySelector("#tombol-fakta");
const teksFakta = document.querySelector("#teks-fakta");

if (tombolFakta) {
  const fakta = [
    "Saya sedang belajar Front End di Veterantech.",
    "Saya suka melihat tampilan web yang functional, modern dan responsif.",
    "Target saya: menjadi Software Quality Assurance."
  ];

  tombolFakta.addEventListener("click", function () {
    const acak = Math.floor(Math.random() * fakta.length);
    teksFakta.innerText = fakta[acak];
  });
}


// ===== 5. HALAMAN KONTAK =====
const formKontak = document.querySelector("#form-kontak");

if (formKontak) {
  const inputNama = document.querySelector("#nama");
  const inputEmail = document.querySelector("#email");
  const inputTopik = document.querySelector("#topik");
  const inputPesan = document.querySelector("#pesan");
  const jumlahHuruf = document.querySelector("#jumlah-huruf");
  const hasilForm = document.querySelector("#hasil-form");

  // hitung huruf saat mengetik
  inputPesan.addEventListener("keyup", () => {
    jumlahHuruf.innerText = inputPesan.value.length;
  });

  // saat form dikirim
  formKontak.addEventListener("submit", function (e) {
    e.preventDefault(); // cegah halaman reload

    const nama = inputNama.value;
    const email = inputEmail.value;
    const pesan = inputPesan.value;

    if (nama === "" || email === "" || pesan === "") {
      hasilForm.innerText = "Semua kolom harus diisi ya!";
      hasilForm.className = "hasil gagal";
    } else {
      hasilForm.innerText =
        "Terima kasih, " + nama + "! Pesan tentang '" + inputTopik.value + "' sudah terkirim.";
      hasilForm.className = "hasil sukses";
      formKontak.reset();
      jumlahHuruf.innerText = 0;
    }
  });
}
