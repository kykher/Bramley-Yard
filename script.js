
document.addEventListener("DOMContentLoaded", function () {

    console.log("Bramley Yard homepage loaded");

    // HOMEPAGE SCROLL REVEAL EFFECT
    const revealElements = document.querySelectorAll(
        ".signature-card, .about-preview, .feature, .reservation-banner"
    );

    if ("IntersectionObserver" in window) {
        revealElements.forEach((element) => {
            element.classList.add("reveal");
        });

        document.documentElement.classList.add("js-enabled");

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach((element) => {
            observer.observe(element);
        });
    }

    // HERO AUTOMATIC SLIDESHOW
    const track = document.querySelector(".hero-slides");
    const dots = document.querySelectorAll(".hero-dot");

    if (track && dots.length > 0) {
        let currentSlide = 0;

        function showSlide(index) {
            currentSlide = index;

            track.style.transform =
                `translateX(-${currentSlide * (100 / dots.length)}%)`;

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === currentSlide);
            });
        }

        function startSlideshow() {
            setInterval(function () {
                const nextSlide = (currentSlide + 1) % dots.length;
                showSlide(nextSlide);
            }, 5000);
        }

        dots.forEach((dot, index) => {
            dot.addEventListener("click", function () {
                showSlide(index);
            });
        });

        showSlide(0);
        startSlideshow();
    }

    // CAFE HIGHLIGHTS - CLICK SPARKLE
    const featureIcons = document.querySelectorAll(".feature-icon");

    featureIcons.forEach((button) => {
        button.addEventListener("click", function () {
            button.classList.remove("is-sparkling");
            void button.offsetWidth;
            button.classList.add("is-sparkling");

            setTimeout(function () {
                button.classList.remove("is-sparkling");
            }, 900);
        });
    });

});
// =================================
// MOBILE HAMBURGER MENU
// =================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

        const isOpen = mainNav.classList.toggle("show");

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

}