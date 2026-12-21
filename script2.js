
// =============================================
// BRAMLEY YARD - GALLERY JAVASCRIPT
// =============================================


// =============================================
// 1. GALLERY IMAGE SLIDER
// =============================================

const slider = document.querySelector("#gallerySlider");

if (slider) {

    const slides = [...slider.querySelectorAll(".slide")];
    const dots = [...slider.querySelectorAll(".dot")];

    const previousButton = slider.querySelector(".previous");
    const nextButton = slider.querySelector(".next");

    let current = 0;

    function showSlide(index) {

        if (slides.length === 0) return;

        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === current);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === current);
        });
    }

    // Previous image
    if (previousButton) {
        previousButton.addEventListener("click", () => {
            showSlide(current - 1);
        });
    }

    // Next image
    if (nextButton) {
        nextButton.addEventListener("click", () => {
            showSlide(current + 1);
        });
    }

    // Clickable indicator dots
    dots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            showSlide(i);
        });
    });

}


// =============================================
// 2. MOBILE NAVIGATION MENU
// =============================================

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {

    // Open and close navigation
    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close navigation after selecting a link
    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

    // Close navigation when clicking outside
    document.addEventListener("click", (event) => {

        if (
            !mainNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            mainNav.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        }

    });

}


// =============================================
// 3. MOBILE NAVIGATION STYLING
// =============================================

const mobileNavStyle = document.createElement("style");

mobileNavStyle.textContent = `
@media (max-width: 720px) {

    .header-inner {
        position: relative;
    }

    .main-nav.show {
        display: flex !important;

        position: absolute;
        top: 68px;
        left: 0;
        right: 0;

        z-index: 1000;

        flex-direction: column;
        align-items: flex-start;
        gap: 18px;

        padding: 24px;

        background: var(--dark);
    }

    .main-nav.show a {
        font-size: 15px;
    }

    .menu-toggle {
        cursor: pointer;
    }

}
`;

document.head.appendChild(mobileNavStyle);


// =============================================
// 4. GALLERY IMAGE LIGHTBOX
// =============================================

const lightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

// Open enlarged image
function openLightbox(image) {

    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    if (lightboxClose) {
        lightboxClose.focus();
    }

}

// Close enlarged image
function closeLightbox() {

    if (!lightbox || !lightboxImage) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    lightboxImage.src = "";

    document.body.style.overflow = "";

}

// Make gallery photos clickable
document.querySelectorAll(".photo img, .slide img").forEach(image => {

    image.addEventListener("click", () => {
        openLightbox(image);
    });

});

// Close using X button
if (lightboxClose) {

    lightboxClose.addEventListener("click", closeLightbox);

}

// Close by clicking outside the enlarged image
if (lightbox) {

    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

}

// Close using Escape key
document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        lightbox &&
        lightbox.classList.contains("active")
    ) {
        closeLightbox();
    }

});
 
