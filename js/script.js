// side bar
const navbarNav = document.querySelector('.navbar-nav');
document.querySelector('#hamburger-menu').onclick = () => {
    navbarNav.classList.toggle('active');
};

const hamburgerMenu = document.querySelector('#hamburger-menu');
document.addEventListener('click', function(e) {
    if (!hamburgerMenu.contains(e.target) && !navbarNav.contains(e.target)) {
        navbarNav.classList.remove('active');
    }
});

const popup = document.getElementById("popup-order");

const btn = document.getElementById("btn-buy");

const closeBtn = document.querySelector(".close-icon");

// Ketika tombol Buy Now diklik, buka modal
btn.onclick = function(e) {
    e.preventDefault(); 
    popup.style.display = "flex";
}

// Ketika tombol close diklik, tutup modal
closeBtn.onclick = function(e) {
    e.preventDefault();
    popup.style.display = "none";
}

// Ketika user klik di luar kotak modal, tutup modal
window.onclick = function(e) {
    if (e.target == modal) {
        popup.style.display = "none";
    }
}