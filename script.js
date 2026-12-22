

// ================= Contact Form =================

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const formData = new FormData(contactForm);

    const sendButton = contactForm.querySelector(".send-btn");

    sendButton.disabled = true;
    sendButton.textContent = "Sending...";

    formStatus.textContent = "Sending your message...";
    formStatus.style.color = "#a78bfa";

    try {

        const response = await fetch(contactForm.action, {

            method: "POST",

            body: formData,

            headers: {
                "Accept": "application/json"
            }

        });

        if (response.ok) {

            formStatus.textContent =
                "Thank you! Your message has been sent successfully.";

            formStatus.style.color = "#4ade80";

            contactForm.reset();

        } else {

            formStatus.textContent =
                "Unable to send your message. Please try again.";

            formStatus.style.color = "#ef4444";

        }

    } catch (error) {

        formStatus.textContent =
            "Network error. Please check your internet connection.";

        formStatus.style.color = "#ef4444";

    } finally {

        sendButton.disabled = false;
        sendButton.textContent = "Send Message";

    }

});



// ================= Dynamic Footer Year =================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// ================= Mobile Navigation =================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close menu after clicking a navigation link

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// ================= Typing Animation =================

const typingText = document.getElementById("typingText");

const roles = [
    "Software Developer",
    "Web Developer",
    "Java Developer",
    "MCA Graduate"
];

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    typingText.textContent =
        currentRole.substring(0, charIndex);

    let typingSpeed = 100;

    if (isDeleting) {

        charIndex--;

        typingSpeed = 50;

    } else {

        charIndex++;

    }

    if (!isDeleting && charIndex > currentRole.length) {

        isDeleting = true;

        charIndex = currentRole.length;

        typingSpeed = 1500;

    } else if (isDeleting && charIndex < 0) {

        isDeleting = false;

        charIndex = 0;

        roleIndex = (roleIndex + 1) % roles.length;

        typingSpeed = 400;

    }

    setTimeout(typeEffect, typingSpeed);

}

if (typingText && !reducedMotion) {

    typeEffect();

}


// ================= Scroll Reveal Animation =================

const revealElements = document.querySelectorAll(
    ".about-container, " +
    ".skill-card, " +
    ".experience-card, " +
    ".project-card, " +
    ".education-card, " +
    ".resume-card, " +
    ".contact-info, " +
    ".contact-form-container"
);

if ("IntersectionObserver" in window && !reducedMotion) {

    const revealObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}


// ================= Active Navigation Link =================

const portfolioSections =
    document.querySelectorAll("section[id]");

const navigationItems =
    document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {

    let currentSection = "";

    portfolioSections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationItems.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );

    });

}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();


// ================= Back to Top Button =================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    function updateBackToTop() {

        backToTop.classList.toggle(
            "show",
            window.scrollY > 300
        );

    }

    window.addEventListener("scroll", updateBackToTop);

    updateBackToTop();

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });

    });

}
