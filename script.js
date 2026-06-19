// ==========================================
// 1. DATA AWAL & CONFIGURATION
// ==========================================

// Mengambil data dari LocalStorage jika ada, jika kosong gunakan data bawaan awal
let dataUMKM = JSON.parse(localStorage.getItem('database_umkm')) || [
    {
        nama: "Keripik Singkong Renyah Margasari",
        kategori: "kuliner",
        deskripsi: "Keripik singkong buatan rumahan asli Margasari. Tersedia varian rasa original yang gurih dan pedas daun jeruk yang bikin nagih!",
        pemilik: "Ibu Siti",
        whatsapp: "6281234567890",
        gambar: "https://images.unsplash.com/photo-1566478989037-eec170784d47?auto=format&fit=crop&w=500&q=80"
    }
];

// Data RW Kelurahan Margasari (Terbaca secara dinamis, atau mengambil dari database_rw jika admin melakukan update)
const dataRW = JSON.parse(localStorage.getItem('database_rw')) || [
    "RW 01 - Bpk. Ahmad Subarjo",
    "RW 02 - Bpk. Heri Setiawan",
    "RW 03 - Ibu Sri Wahyuni",
    "RW 04 - Bpk. M. Aulani",
    "RW 05 - Bpk. Bambang Tri",
    "RW 06 - Ibu Kartini",
    "RW 07 - Bpk. Joko Susilo",
    "RW 08 - Bpk. Ridwan Kamil",
    "RW 09 - Ibu Siti Aminah",
    "RW 10 - Bpk. Dedi Mulyadi",
    "RW 11 - Bpk. Hendra Wijaya",
    "RW 12 - Bpk. Agus Sulistyo"
];

// Generate otomatis simulasi data RT dari RW 01 sampai RW 12 (Atau mengambil hasil update admin)
let dataRT = JSON.parse(localStorage.getItem('database_rt'));
if (!dataRT) {
    dataRT = [];
    for (let i = 1; i <= 12; i++) {
        const formatRW = i < 10 ? `0${i}` : i;
        dataRT.push(`RT 01 / RW ${formatRW}`, `RT 02 / RW ${formatRW}`, `RT 03 / RW ${formatRW}`, `RT 04 / RW ${formatRW}`);
    }
    // Tambahan sisa RT agar pas berjumlah 54 sesuai counter card bawaan
    dataRT.push("RT 05 / RW 01", "RT 05 / RW 02", "RT 05 / RW 03", "RT 05 / RW 04");
}

// ==========================================
// 2. RENDERING & FILTER INTERFACE (WARGA)
// ==========================================

// Fungsi menampilkan katalog UMKM ke layar HTML (Murni tanpa tombol hapus untuk keamanan publik)
function renderUMKM(produk) {
    const grid = document.getElementById('umkm-grid');
    if (!grid) return;
    grid.innerHTML = "";

    if (produk.length === 0) {
        grid.innerHTML = `<p class="col-span-3 text-center text-gray-500 py-8">Belum ada UMKM di kategori ini.</p>`;
        return;
    }

    produk.forEach((item) => {
        const pesanWA = encodeURIComponent(`Halo ${item.pemilik}, saya melihat produk ${item.nama} di website Kelurahan Margasari. Apakah bisa order?`);
        const linkWA = `https://wa.me/${item.whatsapp}?text=${pesanWA}`;

        const card = `
            <div class="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 flex flex-col justify-between hover:shadow-lg transition relative">
                <div>
                    <img src="${item.gambar}" alt="${item.nama}" class="w-full h-48 object-cover">
                    <div class="p-5">
                        <span class="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize">${item.kategori}</span>
                        <h3 class="text-xl font-bold text-gray-900 mt-2">${item.nama}</h3>
                        <p class="text-sm text-gray-500 mt-1">Pemilik: <strong>${item.pemilik}</strong></p>
                        <p class="text-gray-600 text-sm mt-3 line-clamp-3">${item.deskripsi}</p>
                    </div>
                </div>
                <div class="p-5 pt-0">
                    <a href="${linkWA}" target="_blank" class="w-full text-center bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition text-sm">
                        <i class="fa-brands fa-whatsapp text-lg"></i> Hubungi via WhatsApp
                    </a>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

// Fungsi Filter Kategori Tombol UMKM
function filterUMKM(kategori) {
    if (kategori === 'semua') {
        renderUMKM(dataUMKM);
    } else {
        const hasilFilter = dataUMKM.filter(item => item.kategori === kategori);
        renderUMKM(hasilFilter);
    }

    const tombols = document.querySelectorAll('.btn-filter');
    tombols.forEach(btn => {
        if (btn.getAttribute('onclick').includes(`'${kategori}'`)) {
            btn.className = "btn-filter bg-blue-600 text-white px-5 py-2 rounded-full font-medium text-sm shadow transition";
        } else {
            btn.className = "btn-filter bg-white text-gray-600 hover:bg-gray-200 px-5 py-2 rounded-full font-medium text-sm shadow transition";
        }
    });
}

// ==========================================
// 3. STRUKTUR STATISTIK INTERAKTIF (RW / RT)
// ==========================================

// Fungsi untuk menampilkan detail list RW atau RT saat kartu diklik
function tampilkanDetailStatistik(jenis) {
    const container = document.getElementById('detail-statistik-container');
    const title = document.getElementById('detail-statistik-title');
    const content = document.getElementById('detail-statistik-content');
    
    if (!container || !title || !content) return;

    // Reset isi kontainer terlebih dahulu
    content.innerHTML = '';
    container.classList.remove('hidden');

    if (jenis === 'rw') {
        title.innerHTML = `<i class="fa-solid fa-users text-blue-600 mr-2"></i> Struktur Rukun Warga (RW) - Total: ${dataRW.length}`;
        dataRW.forEach(rw => {
            const item = document.createElement('div');
            item.className = "bg-white p-2.5 rounded-lg border border-blue-100 shadow-xs font-medium text-blue-950";
            item.innerText = rw;
            content.appendChild(item);
        });
    } else if (jenis === 'rt') {
        title.innerHTML = `<i class="fa-solid fa-user-group text-blue-600 mr-2"></i> Daftar Wilayah Rukun Tetangga (RT) - Total: ${dataRT.length}`;
        dataRT.forEach(rt => {
            const item = document.createElement('div');
            item.className = "bg-white p-2.5 rounded-lg border border-blue-100 shadow-xs text-center font-mono";
            item.innerText = rt;
            content.appendChild(item);
        });
    }
}

// Fungsi menutup dropdown list data statistik
function tutupDetailStatistik() {
    const container = document.getElementById('detail-statistik-container');
    if (container) container.classList.add('hidden');
}

// Fungsi memperbarui seluruh data angka indikator statistik secara real-time
function updateSemuaStatistikCounter() {
    const statRW = document.getElementById('stat-rw-count');
    const statRT = document.getElementById('stat-rt-count');
    const statUMKM = document.getElementById('stat-umkm-count');

    if (statRW) statRW.innerText = dataRW.length;
    if (statRT) statRT.innerText = dataRT.length;
    if (statUMKM) statUMKM.innerText = dataUMKM.length;
}

// ==========================================
// 4. INITIALIZATION / BOOTSTRAPPER
// ==========================================

// Panggil fungsi inisiasi saat struktur HTML halaman selesai dimuat sepenuhnya
document.addEventListener("DOMContentLoaded", () => {
    renderUMKM(dataUMKM);
    updateSemuaStatistikCounter();
});