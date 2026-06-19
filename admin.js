// Password Dashboard kamu
const PASSWORD_ADMIN = "admin123";

// Mengambil database terpusat
let database_umkm = JSON.parse(localStorage.getItem('database_umkm')) || [];
let database_rw = JSON.parse(localStorage.getItem('database_rw')) || [
    "RW 01 - Bpk. Ahmad Subarjo", "RW 02 - Bpk. Heri Setiawan", "RW 03 - Ibu Sri Wahyuni"
];
let database_rt = JSON.parse(localStorage.getItem('database_rt')) || [
    "RT 01 / RW 01", "RT 02 / RW 01", "RT 01 / RW 02"
];

// Fungsi validasi password login
function cekLogin(e) {
    e.preventDefault();
    const pass = document.getElementById('passwordInput').value;
    if(pass === PASSWORD_ADMIN) {
        document.getElementById('login-screen').classList.add('hidden');
        document.getElementById('dashboard-screen').classList.remove('hidden');
        renderSemuaPreview();
    } else {
        document.getElementById('login-error').classList.remove('hidden');
    }
}

// Tambah RW Baru
function tambahRW(e) {
    e.preventDefault();
    const txt = document.getElementById('inputRWText').value;
    database_rw.push(txt);
    localStorage.setItem('database_rw', JSON.stringify(database_rw));
    document.getElementById('inputRWText').value = '';
    renderSemuaPreview();
}

// Tambah RT Baru
function tambahRT(e) {
    e.preventDefault();
    const txt = document.getElementById('inputRTText').value;
    database_rt.push(txt);
    localStorage.setItem('database_rt', JSON.stringify(database_rt));
    document.getElementById('inputRTText').value = '';
    renderSemuaPreview();
}

// Tambah UMKM Baru
function simpanUMKMBaru(e) {
    e.preventDefault();
    const nama = document.getElementById('inputNama').value;
    const kategori = document.getElementById('inputKategori').value;
    const pemilik = document.getElementById('inputPemilik').value;
    const whatsapp = document.getElementById('inputWA').value;
    const deskripsi = document.getElementById('inputDeskripsi').value;
    const fileGambar = document.getElementById('inputGambar').files[0];

    const reader = new FileReader();
    reader.onloadend = function () {
        const dataBaru = {
            nama: nama, kategori: kategori, deskripsi: deskripsi,
            pemilik: pemilik, whatsapp: whatsapp, gambar: reader.result
        };
        database_umkm.push(dataBaru);
        localStorage.setItem('database_umkm', JSON.stringify(database_umkm));
        document.getElementById('umkmForm').reset();
        renderSemuaPreview();
        alert("Produk UMKM berhasil disimpan dan dikirim ke halaman utama!");
    }
    if (fileGambar) reader.readAsDataURL(fileGambar);
}

// Hapus UMKM
function hapusUMKM(index) {
    if(confirm("Hapus produk ini?")) {
        database_umkm.splice(index, 1);
        localStorage.setItem('database_umkm', JSON.stringify(database_umkm));
        renderSemuaPreview();
    }
}

// Reset data helper
function resetRW() { if(confirm("Kosongkan data RW?")) { database_rw = []; localStorage.setItem('database_rw', JSON.stringify([])); renderSemuaPreview(); } }
function resetRT() { if(confirm("Kosongkan data RT?")) { database_rt = []; localStorage.setItem('database_rt', JSON.stringify([])); renderSemuaPreview(); } }

// Render data preview ke halaman admin
function renderSemuaPreview() {
    document.getElementById('list-rw-admin').innerHTML = database_rw.map((rw,i) => `<div class="bg-gray-50 p-1.5 rounded border border-gray-200 flex justify-between"><span>${rw}</span></div>`).join('') || 'Kosong';
    document.getElementById('list-rt-admin').innerHTML = database_rt.map((rt,i) => `<div class="bg-gray-50 p-1.5 rounded border border-gray-200 text-center font-mono">${rt}</div>`).join('') || 'Kosong';
    document.getElementById('list-umkm-admin').innerHTML = database_umkm.map((u,i) => `<div class="bg-gray-50 p-2 rounded border flex justify-between items-center"><div><strong>${u.nama}</strong> (${u.pemilik})</div><button onclick="hapusUMKM(${i})" class="text-red-500"><i class="fa-solid fa-trash"></i></button></div>`).join('') || 'Kosong';
}