
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            });
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
                menuToggle.focus();
            }
        });
    }


    // SCROLL REVEAL

    const revealElements = document.querySelectorAll(".reveal");

    const showAllRevealElements = () => {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    };

    if (
        "IntersectionObserver" in window &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.08
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

        // Safety fallback: reveal everything after 3 seconds.
        window.setTimeout(showAllRevealElements, 3000);

    } else {
        showAllRevealElements();
    }


    // ACTIVE NAVIGATION

    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(".nav-links a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navigationLinks.forEach(link => {
                        const active =
                            link.getAttribute("href") ===
                            "#" + entry.target.id;

                        if (active) {
                            link.classList.add("active");
                        } else {
                            link.classList.remove("active");
                        }
                    });

                }

            });

        }, {
            rootMargin: "-25% 0px -60% 0px"
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }


    // BACK TO TOP

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        const updateBackToTop = () => {
            backToTop.classList.toggle(
                "show",
                window.scrollY > 400
            );
        };

        window.addEventListener("scroll", updateBackToTop, {
            passive: true
        });

        updateBackToTop();

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // CONTACT FORM VALIDATION

// CONTACT FORM - FORMSPREE

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            formStatus.textContent = "Please complete all required fields.";
            return;
        }

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        formStatus.textContent = "Sending your message...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                formStatus.textContent =
                    "Message sent successfully! Thank you.";
                contactForm.reset();
            } else {
                formStatus.textContent =
                    "Could not send your message. Please try again.";
            }
        } catch (error) {
            formStatus.textContent =
                "Network error. Please check your connection.";
        } finally {
            submitButton.disabled = false;
        }
    });
}

    // AUTOMATIC FOOTER YEAR

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // CONSOLE MESSAGE

    console.info("Portfolio loaded successfully.");

});
