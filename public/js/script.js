/* ========================= */
/*        DARK MODE          */
/* ========================= */

const btnTheme = document.getElementById('btn-theme');

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    btnTheme.innerText = "Mode Terang";
}

btnTheme.addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        btnTheme.innerText = "Mode Terang";
    } else {
        localStorage.removeItem('theme');
        btnTheme.innerText = "Mode Gelap";
    }
});


/* ========================= */
/*           BELI            */
/* ========================= */

document.querySelectorAll('.btn-detail').forEach(function (btn) {
    btn.addEventListener('click', function (e) {

        let card = e.target.closest('.card-body');
        let stokText = card.querySelector('.stok-text');
        let stok = parseInt(stokText.innerText.replace("Stok: ", ""));

        if (stok > 0) {
            stok--;
            stokText.innerText = "Stok: " + stok;
            alert("Berhasil membeli " + card.querySelector('.card-title').innerText);
        } else {
            alert("Stok Habis!");
            btn.disabled = true;
        }
    });
});

/* =========================
   WISHLIST ONLY
========================= */

let wishlist = [];

/* Update angka di navbar */
function updateWishlistCount() {
    document.getElementById('wishlist-count').innerText = wishlist.length;
}

/* Tampilkan isi wishlist di modal */
function tampilkanWishlist() {
    const daftar = document.getElementById('daftar-wishlist');
    daftar.innerHTML = "";

    if (wishlist.length === 0) {
        daftar.innerHTML =
            '<li class="list-group-item text-center">Wishlist kosong</li>';
        return;
    }

    wishlist.forEach(function(item, index) {
        const li = document.createElement('li');
        li.className =
            'list-group-item d-flex justify-content-between align-items-center';

        li.innerHTML = `
            ${item}
            <button class="btn btn-sm btn-danger"
                onclick="hapusItem(${index})">
                Hapus
            </button>
        `;

        daftar.appendChild(li);
    });
}

/* Tambah ke wishlist */
document.querySelectorAll('.btn-wishlist').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
        let nama = e.target
                     .closest('.card-body')
                     .querySelector('.card-title')
                     .innerText;

        wishlist.push(nama);
        updateWishlistCount();

        alert(nama + " ditambahkan ke Wishlist");
    });
});

/* Hapus satu item */
function hapusItem(index) {
    wishlist.splice(index, 1);
    updateWishlistCount();
    tampilkanWishlist();
}

/* Kosongkan semua */
function hapusWishlist() {
    wishlist = [];
    updateWishlistCount();
    tampilkanWishlist();
}