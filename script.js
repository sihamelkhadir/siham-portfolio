
// ============================
// MOBILE MENU
// ============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    if (navLinks.classList.contains("open")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});


// Close menu when clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuBtn.textContent = "☰";

    });

});


// ============================
// AUTOMATIC FOOTER YEAR
// ============================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ============================
// SCROLL REVEAL ANIMATION
// ============================

const elements = document.querySelectorAll(
    ".section, .hero-content, .hero-image"
);

elements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

elements.forEach(element => {
    observer.observe(element);
});


// ============================
// ACTIVE NAVIGATION LINK
// ============================

const sections = document.querySelectorAll("section[id]");

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navigationLinks.forEach(link => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    "#" + entry.target.id
                ) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    threshold: 0.4
});

sections.forEach(section => {
    sectionObserver.observe(section);
});
