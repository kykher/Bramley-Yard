
// =================================
// MENU SCROLL REVEAL EFFECT
// =================================

document.documentElement.classList.add("js-enabled");

const menuItems = document.querySelectorAll(".menu-item");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    menuItems.forEach((item) => {
        observer.observe(item);
    });

}


// =================================
// FOOD IMAGE CLICK POPUP
// =================================

const modal = document.createElement("div");
modal.className = "food-modal";

modal.innerHTML = `
    <div class="food-modal-content"
         role="dialog"
         aria-modal="true"
         aria-labelledby="food-modal-title">

        <button type="button"
                class="food-modal-close"
                aria-label="Close popup">&times;</button>

        <img src="" alt="">

        <h2 id="food-modal-title"></h2>

        <p></p>

        <span class="food-modal-price"></span>

    </div>
`;

document.body.appendChild(modal);


// =================================
// SELECT POPUP ELEMENTS
// =================================

const modalImage = modal.querySelector("img");
const modalTitle = modal.querySelector("h2");
const modalDescription = modal.querySelector("p");
const modalPrice = modal.querySelector(".food-modal-price");
const closeButton = modal.querySelector(".food-modal-close");

let previousFocus = null;
let imageSpinAnimation = null;


// =================================
// HORIZONTAL 3D SPIN EFFECT
// =================================

function spinFoodImage() {

    if (imageSpinAnimation) {
        imageSpinAnimation.cancel();
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    imageSpinAnimation = modalImage.animate(
        [
            {
                transform: "perspective(1000px) rotateY(0deg)"
            },
            {
                transform: "perspective(1000px) rotateY(360deg)"
            }
        ],
        {
            duration: 600,
            easing: "ease-in-out",
            iterations: 1
        }
    );

}


// CLICK POPUP IMAGE TO SPIN AGAIN

modalImage.style.cursor = "pointer";

modalImage.addEventListener("click", spinFoodImage);


// =================================
// MAKE FOOD IMAGES CLICKABLE
// =================================

document.querySelectorAll(".menu-item").forEach((item) => {

    const imageArea = item.querySelector(".menu-image");
    const image = imageArea.querySelector("img");
    const title = item.querySelector(".menu-info h2");
    const description = item.querySelector(".menu-info p");
    const price = item.querySelector(".menu-price");

    imageArea.setAttribute("role", "button");
    imageArea.setAttribute("tabindex", "0");

    imageArea.setAttribute(
        "aria-label",
        "View " + title.textContent
    );


    function openFoodPopup() {

        previousFocus = imageArea;

        if (imageSpinAnimation) {
            imageSpinAnimation.cancel();
        }

        modalImage.src = image.src;
        modalImage.alt = image.alt;

        modalTitle.textContent = title.textContent;
        modalDescription.textContent = description.textContent.trim();
        modalPrice.textContent = price.textContent;

        modal.classList.add("open");

        document.body.style.overflow = "hidden";

        requestAnimationFrame(() => {
            spinFoodImage();
        });

        closeButton.focus();

    }


    imageArea.addEventListener("click", openFoodPopup);


    imageArea.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();
            openFoodPopup();

        }

    });

});


// =================================
// CLOSE POPUP
// =================================

function closeFoodPopup() {

    modal.classList.remove("open");

    document.body.style.overflow = "";

    if (imageSpinAnimation) {
        imageSpinAnimation.cancel();
        imageSpinAnimation = null;
    }

    if (previousFocus) {
        previousFocus.focus();
    }

}


// CLOSE BUTTON

closeButton.addEventListener("click", function (event) {

    event.preventDefault();
    event.stopPropagation();

    closeFoodPopup();

});


// CLICK OUTSIDE POPUP

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        closeFoodPopup();
    }

});


// ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        modal.classList.contains("open")
    ) {
        closeFoodPopup();
    }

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
            ? '<i class="bi bi-x-lg"></i>'
            : '<i class="bi bi-list"></i>';

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

}
