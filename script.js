
// ============================
// 1. LOADER
// ============================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 700);

});


// ============================
// 2. MOBILE MENU
// ============================

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {

    nav.classList.toggle("active");

});

// Менюдан шилтеме тандалганда жабылат

document.querySelectorAll(".nav a").forEach(link => {

    link.addEventListener("click", function () {
        nav.classList.remove("active");
    });

});


// ============================
// 3. HEADER SCROLL EFFECT
// ============================

const header = document.getElementById("header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        header.style.background = "rgba(8,13,19,0.97)";
    } else {
        header.style.background = "rgba(8,13,19,0.85)";
    }

});


// ============================
// 4. SCROLL ANIMATION
// ============================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ============================
// 5. COUNTER ANIMATION
// ============================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(function (entries) {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = Number(counter.dataset.target);

            let current = 0;

            const interval = setInterval(function () {

                current += 1;

                counter.textContent = current;

                if (current >= target) {
                    clearInterval(interval);
                }

            }, 20);

            counterObserver.unobserve(counter);

        }

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});


// ============================
// 6. GALLERY IMAGE MODAL
// ============================

const galleryImages = document.querySelectorAll(".gallery-item");

const imageModal = document.getElementById("imageModal");

const modalImage = document.getElementById("modalImage");

const closeModal = document.getElementById("closeModal");


galleryImages.forEach(image => {

    image.addEventListener("click", function () {

        modalImage.src = image.src;

        imageModal.classList.add("active");

    });

});


closeModal.addEventListener("click", function () {

    imageModal.classList.remove("active");

});


imageModal.addEventListener("click", function (event) {

    if (event.target === imageModal) {

        imageModal.classList.remove("active");

    }

});


// ESC баскычы менен сүрөттү жабуу

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        imageModal.classList.remove("active");

    }

});


// ============================
// 7. BACK TO TOP
// ============================

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        topButton.classList.add("show");

    } else {

        topButton.classList.remove("show");

    }

});


topButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ============================
// 8. CONTACT FORM
// ============================

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const message = document.getElementById("message").value.trim();


    if (name === "" || phone === "" || message === "") {

        formMessage.textContent = "Бардык талааларды толтуруңуз!";

        return;

    }


    formMessage.textContent =
        "Маалымат туура толтурулду! Серверге жөнөтүү азырынча туташтырыла элек.";

    contactForm.reset();

});


// ============================
// 9. CURRENT YEAR
// ============================

document.getElementById("year").textContent =
    new Date().getFullYear();
