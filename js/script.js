
// Mengatur menu navigasi pada tampilan HP
const menuLinks = document.querySelectorAll(".nav-link");
const navbarMenu = document.getElementById("menuNavbar");

menuLinks.forEach(function(link) {
    link.addEventListener("click", function() {

        // Menghapus status aktif dari semua menu
        menuLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        // Memberikan status aktif pada menu yang diklik
        this.classList.add("active");

        // Menutup menu setelah diklik di HP
        if (navbarMenu.classList.contains("show")) {
            const menu = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
            menu.hide();
        }
    });
});

// Form kontak
document.getElementById("formKontak").addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Terima kasih! Pesan berhasil dikirim.");

    this.reset();
});

