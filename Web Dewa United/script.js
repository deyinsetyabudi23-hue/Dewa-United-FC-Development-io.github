function toggleMenu() {
    const nav = document.getElementById("nav-menu");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}function openFullscreen(src) {
    document.getElementById("full-img").src = src;
    document.getElementById("fullscreen").style.display = "flex";
}

function closeFullscreen() {
    document.getElementById("fullscreen").style.display = "none";
}
// GALLERY FULLSCREEN
function openFullscreen(src) {
    document.getElementById("fullscreen").style.display = "flex";
    document.getElementById("full-img").src = src;
}

function closeFullscreen() {
    document.getElementById("fullscreen").style.display = "none";
}

// COACH PORTFOLIO
function openCoach(id) {
    const modal = document.getElementById("coachModal");
    modal.style.display = "block";

    // sembunyikan semua profil
    document.querySelectorAll(".coach-profile").forEach(el => {
        el.style.display = "none";
    });

    // tampilkan profil yg dipilih
    document.getElementById(id).style.display = "block";
}

function closeCoach() {
    document.getElementById("coachModal").style.display = "none";
}
