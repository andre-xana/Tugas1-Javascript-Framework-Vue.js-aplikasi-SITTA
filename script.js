
// 1. Modal Logic
function openModal(id) { document.getElementById(id).style.display = "block"; }
function closeModal(id) { document.getElementById(id).style.display = "none"; }
window.onclick = (e) => { if (e.target.className === 'modal') e.target.style.display = "none"; }

// 2. Greeting Logic
function setGreeting() {
    const hour = new Date().getHours();
    let greeting = "";
    if (hour >= 5 && hour < 11) greeting = "Selamat Pagi";
    else if (hour >= 11 && hour < 15) greeting = "Selamat Siang";
    else if (hour >= 15 && hour < 19) greeting = "Selamat Sore";
    else greeting = "Selamat Malam";
    
    const el = document.getElementById('greeting-text');
    if (el) el.innerText = greeting;
}

// 3. Auth
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const pass = document.getElementById('password').value;
        const user = dataPengguna.find(u => u.email === email && u.password === pass);
        if (user) {
            localStorage.setItem('user', JSON.stringify(user));
            window.location.href = 'dashboard.html';
        } else alert('Email atau password salah!');
    });
}

function checkAuth() {
    const user = localStorage.getItem('user');
    if (!user) {
        if (!window.location.href.includes('index.html')) window.location.href = 'index.html';
        return;
    }
    setGreeting();
    const parsed = JSON.parse(user);
    const msg = document.getElementById('welcome-msg');
    if (msg) msg.innerText = `${parsed.nama} | ${parsed.lokasi} (${parsed.role})`;
}

function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    window.location.href = 'index.html';
}

// 4. Katalog & Detail
function renderKatalog() {
    const container = document.getElementById('katalog-container');
    if (!container) return;
    dataBahanAjar.forEach(item => {
        container.innerHTML += `
            <div class="card" onclick="window.location.href='stok.html?kode=${item.kodeBarang}'">
                <img src="img/${item.gambar}" onerror="this.src='https://via.placeholder.com/220x280?text=Buku+UT'">
                <h3>${item.namaBarang}</h3>
                <p><strong>Rp ${parseInt(item.harga).toLocaleString()}</strong></p>
                <button onclick="event.stopPropagation(); addToCart('${item.kodeBarang}')">Beli</button>
            </div>
        `;
    });
}

function renderDetailBuku() {
    const urlParams = new URLSearchParams(window.location.search);
    const kode = urlParams.get('kode');
    const b = dataBahanAjar.find(x => x.kodeBarang === kode) || dataBahanAjar[0];
    const container = document.getElementById('detail-buku');
    if (!container) return;

    container.innerHTML = `
        <div class="stok-layout">
            <div class="stok-image">
                <img src="img/${b.gambar}" onerror="this.src='https://via.placeholder.com/300x400?text=Buku+UT'">
            </div>
            <div class="stok-info">
                <div class="info-row"><label>Kode Lokasi</label><span>${b.kodeLokasi}</span></div>
                <div class="info-row"><label>Kode Barang</label><span>${b.kodeBarang}</span></div>
                <div class="info-row"><label>Nama Barang</label><span>${b.namaBarang}</span></div>
                <div class="info-row"><label>Jenis Barang</label><span>${b.jenisBarang}</span></div>
                <div class="info-row"><label>Edisi</label><span>${b.edisi}</span></div>
                <div class="info-row"><label>Stok</label><span>${b.stok}</span></div>
                <button class="btn-stok" onclick="addToCart('${b.kodeBarang}')">TAMBAH KE KERANJANG</button>
            </div>
        </div>`;
}

// 5. Cart Logic
function addToCart(kode) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const prod = dataBahanAjar.find(b => b.kodeBarang === kode);
    const exist = cart.find(c => c.kodeBarang === kode);
    if (exist) exist.qty++; else cart.push({ ...prod, qty: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Buku berhasil ditambahkan ke pesanan!');
}

function updateCartCount() {
    const el = document.getElementById('cart-count');
    if (el) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        el.innerText = cart.reduce((a, b) => a + b.qty, 0);
    }
}

function renderKeranjang() {
    const list = document.getElementById('cart-list');
    const tot = document.getElementById('cart-total');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (!list) return;
    if (cart.length === 0) { list.innerHTML = '<h3>Keranjang kosong</h3>'; return; }
    let total = 0; list.innerHTML = '';
    cart.forEach((item, idx) => {
        let sub = item.harga * item.qty; total += sub;
        list.innerHTML += `<div class="card" style="display:flex; text-align:left; margin-bottom:10px; justify-content:space-between; align-items:center;">
            <div><h4>${item.namaBarang}</h4><p>${item.qty} x Rp ${item.harga.toLocaleString()}</p></div>
            <button style="width:100px; background:red;" onclick="remove(${idx})">Hapus</button>
        </div>`;
    });
    tot.innerText = 'Rp ' + total.toLocaleString();
}

function remove(i) {
    let cart = JSON.parse(localStorage.getItem('cart'));
    cart.splice(i, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderKeranjang(); updateCartCount();
}

function checkout() { alert('Pemesanan dikirim!'); localStorage.removeItem('cart'); window.location.href = 'dashboard.html'; }

// 6. Tracking
function lacakDO() {
    const resi = document.getElementById('noResi').value;
    const resDiv = document.getElementById('tracking-result');
    const data = dataTracking[resi];
    if (!data) { resDiv.innerHTML = '<p style="color:red">Nomor DO tidak ditemukan!</p>'; return; }
    let path = ''; data.perjalanan.forEach(p => {
        path += `<div class="timeline-item"><small>${p.waktu}</small><p>${p.keterangan}</p></div>`;
    });
    resDiv.innerHTML = `<div class="tracking-card">
        <h3>DO: ${data.nomorDO} - ${data.nama}</h3>
        <p>Status: <strong>${data.status}</strong> (${data.ekspedisi})</p>
        <div class="timeline">${path}</div>
    </div>`;
}

// Fungsi untuk menampilkan Histori Transaksi
function renderHistori() {
    const historyList = document.getElementById('history-list');
    if (!historyList) return;

    historyList.innerHTML = ''; // Kosongkan tabel sebelum diisi

    dataHistori.forEach(data => {
        historyList.innerHTML += `
            <tr>
                <td>${data.noDO}</td>
                <td>${data.tanggal}</td>
                <td>${data.item}</td>
                <td>${data.total}</td>
                <td><span class="status-badge">${data.status}</span></td>
                <td>
                    <button class="btn-detail" onclick="window.location.href='tracking.html?do=${data.noDO}'">
                        Lacak
                    </button>
                </td>
            </tr>
        `;
    });
}

// Fungsi Checkout untuk menambah ke Histori
function checkout() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) return alert("Keranjang kosong!");

    let history = JSON.parse(localStorage.getItem('userHistory')) || [];
    const randomDO = "2026" + Math.floor(1000 + Math.random() * 9000);
    
    const newTrx = {
        noDO: randomDO,
        tanggal: new Date().toISOString().split('T')[0],
        item: cart.map(i => i.namaBarang).join(", "),
        total: cart.reduce((sum, item) => sum + (item.harga * item.qty), 0),
        status: "Diproses"
    };

    history.push(newTrx);
    localStorage.setItem('userHistory', JSON.stringify(history));
    localStorage.removeItem('cart');
    alert("Pemesanan Berhasil! Nomor DO: " + randomDO);
    window.location.href = 'histori.html';
}