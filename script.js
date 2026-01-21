// 1. Inisialisasi Nama Tamu
window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const nama = urlParams.get('to') || "Tamu Undangan";
    const namaTamu = document.getElementById('nama-tamu-cover');
    if (namaTamu) namaTamu.innerText = nama;
    
    // Kunci scroll agar tidak bisa digeser sebelum dibuka
    document.body.style.overflow = "hidden";
};

// 2. Fungsi Buka Undangan
function bukaUndangan() {
    const welcome = document.getElementById('welcome-screen');
    const main = document.getElementById('main-content');
    const audio = document.getElementById('musikUndangan');

    // Cek apakah elemen ditemukan
    if (welcome && main) {
        // Putar musik
        if (audio) {
            audio.play().catch(e => console.log("Musik gagal putar:", e));
        }

        // Animasi transisi: Sampul diangkat ke atas
        welcome.style.transform = "translateY(-100%)";
        welcome.style.transition = "transform 1s ease-in-out";

        // Munculkan isi aplikasi
        main.style.display = "block";
        document.body.style.overflow = "auto";

        // Jalankan Library Luar
        setTimeout(() => {
            welcome.style.display = "none";
            
            // Jalankan AOS (Animasi Muncul)
            AOS.init({ duration: 1000, once: true });

            // Jalankan Swiper (Foto Berputar)
            new Swiper(".mySwiper", {
                effect: "coverflow",
                grabCursor: true,
                centeredSlides: true,
                slidesPerView: "auto",
                autoplay: { delay: 2500 },
                coverflowEffect: {
                    rotate: 50, stretch: 0, depth: 100, modifier: 1, slideShadows: true,
                },
                pagination: { el: ".swiper-pagination" },
            });
        }, 1000);
    } else {
        alert("Error: Elemen ID tidak ditemukan di HTML!");
    }
}

// 3. Fungsi Navigasi Pindah Section
function pindahKe(id, element) {
    const target = document.getElementById(id);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
    }
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    element.classList.add('active');
}

// 4. Countdown Timer
const weddingDate = new Date("Dec 31, 2026 08:00:00").getTime();
setInterval(() => {
    const now = new Date().getTime();
    const diff = weddingDate - now;
    if (document.getElementById("hari")) {
        document.getElementById("hari").innerText = Math.floor(diff / 86400000);
        document.getElementById("jam").innerText = Math.floor((diff % 86400000) / 3600000);
        document.getElementById("menit").innerText = Math.floor((diff % 3600000) / 60000);
        document.getElementById("detik").innerText = Math.floor((diff % 60000) / 1000);
    }
}, 1000);

// 5. RSVP WhatsApp
function kirimWA() {
    const nama = document.getElementById('rsvp-nama').value;
    const status = document.getElementById('rsvp-status').value;
    const pesan = document.getElementById('rsvp-pesan').value;
    const wa = "628123456789"; 
    window.open(`https://wa.me/${wa}?text=Halo, saya ${nama} menyatakan ${status}. Pesan: ${pesan}`);
}