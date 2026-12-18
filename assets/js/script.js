
// Wait until HTML is loaded
document.addEventListener("DOMContentLoaded", () => {

    // Mobile Navigation
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.textContent = isOpen ? "×" : "☰";

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";

            });

        });
    }

    // Profile Image Fallback
    const profileImage = document.querySelector(".profile-image");

    if (profileImage) {

        const hideBrokenImage = () => {
            profileImage.style.display = "none";
        };

        profileImage.addEventListener("error", hideBrokenImage);

        if (profileImage.complete && profileImage.naturalWidth === 0) {
            hideBrokenImage();
        }
    }

    console.log("Portfolio JavaScript loaded successfully");

});

// =====================================
// CONTACT PAGE INTERACTIONS
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const emailElement =
        document.getElementById("contact-email");

    const copyButton =
        document.getElementById("copy-email");

    const copyFeedback =
        document.getElementById("copy-feedback");

    const contactForm =
        document.getElementById("contact-form");

    const formFeedback =
        document.getElementById("form-feedback");

    let feedbackTimer;

    // Copy Email Address

    if (copyButton && emailElement && copyFeedback) {

        copyButton.addEventListener("click", async () => {

            const email =
                emailElement.textContent.trim();

            clearTimeout(feedbackTimer);

            try {

                await navigator.clipboard.writeText(email);

                copyButton.innerHTML =
                    '<i class="fa-solid fa-check"></i>';

                copyFeedback.textContent =
                    "Email address copied successfully!";

            } catch (error) {

                copyFeedback.textContent =
                    "Unable to copy automatically. Please copy the email manually.";

            }

            feedbackTimer = setTimeout(() => {

                copyButton.innerHTML =
                    '<i class="fa-regular fa-copy"></i>';

                copyFeedback.textContent = "";

            }, 3000);

        });

    }

    // Contact Form

    if (contactForm && emailElement && formFeedback) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const recipient =
                emailElement.textContent.trim();

            const name =
                document.getElementById("sender-name")
                    .value.trim();

            const email =
                document.getElementById("sender-email")
                    .value.trim();

            const subject =
                document.getElementById("message-subject")
                    .value.trim();

            const message =
                document.getElementById("message-content")
                    .value.trim();

            // Check empty fields

            if (!name || !email || !subject || !message) {

                formFeedback.textContent =
                    "Please complete all required fields.";

                return;

            }

            // Check recipient configuration

            if (recipient === "your-email@example.com") {

                formFeedback.textContent =
                    "The contact email has not been configured yet.";

                return;

            }

            const emailBody =
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `Message:\n${message}`;

            const mailtoLink =
                `mailto:${recipient}` +
                `?subject=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(emailBody)}`;

            formFeedback.textContent =
                "Your email is ready. Please review and send it using your email application.";

            window.location.href = mailtoLink;

        });

    }

});

// =====================================
// PHASE 5.1 - DARK / LIGHT MODE
// =====================================

function getSavedTheme() {

    try {

        const savedTheme =
            localStorage.getItem("portfolio-theme");

        return savedTheme === "light"
            ? "light"
            : "dark";

    } catch (error) {

        return "dark";

    }
}

// Apply Saved Theme

document.documentElement.setAttribute(
    "data-theme",
    getSavedTheme()
);

document.addEventListener("DOMContentLoaded", () => {

    const navbar =
        document.querySelector(".navbar");

    const menuToggle =
        document.getElementById("menu-toggle");

    if (!navbar) return;

    // Sun Icon

    const sunIcon = `
        <svg xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="2"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            <circle cx="12" cy="12" r="4"/>

            <path d="M12 2v2"/>
            <path d="M12 20v2"/>
            <path d="m4.93 4.93 1.42 1.42"/>
            <path d="m17.65 17.65 1.42 1.42"/>
            <path d="M2 12h2"/>
            <path d="M20 12h2"/>
            <path d="m6.35 17.65-1.42 1.42"/>
            <path d="m19.07 4.93-1.42 1.42"/>

        </svg>
    `;

    // Moon Icon

    const moonIcon = `
        <svg xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="2"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            <path d="M20.985 12.486
                     A9 9 0 1 1 11.514 3
                     a7 7 0 0 0 9.471 9.486"/>

        </svg>
    `;

    // Create Navigation Actions Container

    const navActions =
        document.createElement("div");

    navActions.className = "nav-actions";

    // Create Theme Button

    const themeToggle =
        document.createElement("button");

    themeToggle.type = "button";

    themeToggle.className = "theme-toggle";

    themeToggle.id = "theme-toggle";

    // Insert Theme Button

    navActions.appendChild(themeToggle);

    // Move Existing Mobile Menu Button

    if (menuToggle) {

        navActions.appendChild(menuToggle);

    }

    navbar.appendChild(navActions);

    // Update Theme Interface

    function updateThemeButton(theme) {

        const isDark = theme === "dark";

        const buttonLabel = isDark
            ? "Switch to light mode"
            : "Switch to dark mode";

        themeToggle.innerHTML = isDark
            ? sunIcon
            : moonIcon;

        themeToggle.setAttribute(
            "aria-label",
            buttonLabel
        );

        themeToggle.title = buttonLabel;

    }

    // Change Theme

    function applyTheme(theme) {

        document.documentElement.setAttribute(
            "data-theme",
            theme
        );

        try {

            localStorage.setItem(
                "portfolio-theme",
                theme
            );

        } catch (error) {

            console.warn(
                "Unable to save theme preference."
            );

        }

        updateThemeButton(theme);

    }

    // Theme Toggle Interaction

    themeToggle.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.getAttribute(
                "data-theme"
            );

        const newTheme =
            currentTheme === "dark"
                ? "light"
                : "dark";

        applyTheme(newTheme);

    });

    // Initial Button State

    updateThemeButton(getSavedTheme());

});

// =====================================
// PHASE 5.2 - SCROLL REVEAL ANIMATION
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // Accessibility and browser support

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }

    // Elements to animate

    const revealElements = document.querySelectorAll(`
        .page-heading,
        .section-heading,
        .hero-content,
        .hero-visual,
        .info-card,
        .about-image,
        .about-content,
        .quality-card,
        .career-card,
        .interests-list,
        .timeline-item,
        .course-card,
        .project-card,
        .project-stat,
        .technical-skill-card,
        .tool-card,
        .soft-skill-card,
        .contact-card,
        .contact-form-card,
        .social-section,
        .cv-card,
        .page-navigation
    `);

    // Create animation observer

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    // Animate only once

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.05,
            rootMargin: "0px 0px -20px 0px"
        }
    );

    // Apply animation

    revealElements.forEach((element, index) => {

        element.classList.add("reveal");

        const delay = index % 4;

        if (delay > 0) {

            element.classList.add(
                `reveal-delay-${delay}`
            );

        }

        revealObserver.observe(element);

    });

});

// =====================================
// PHASE 5.3 - BACK TO TOP BUTTON
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // Create Button

    const backToTop = document.createElement("button");

    backToTop.type = "button";

    backToTop.className = "back-to-top";

    backToTop.id = "back-to-top";

    backToTop.setAttribute(
        "aria-label",
        "Back to top"
    );

    backToTop.title = "Back to top";

    // Arrow Icon

    backToTop.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="2"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            <path d="M12 19V5"/>
            <path d="m5 12 7-7 7 7"/>

        </svg>
    `;

    // Add Button to Website

    document.body.appendChild(backToTop);

    // Show or Hide Button

    function updateBackToTop() {

        backToTop.classList.toggle(
            "show",
            window.scrollY > 400
        );

    }

    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    // Scroll Back to Top

    backToTop.addEventListener("click", () => {

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({

            top: 0,

            behavior: reduceMotion
                ? "instant"
                : "smooth"

        });

    });

    // Initial State

    updateBackToTop();

});

// =====================================
// PHASE 5.4 - NAVIGATION ENHANCEMENT
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const header = document.querySelector(".header");
    const navbar = document.querySelector(".navbar");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    // Reading Progress Indicator

    if (header) {

        const progressContainer =
            document.createElement("div");

        progressContainer.className = "reading-progress";

        progressContainer.setAttribute(
            "aria-hidden",
            "true"
        );

        const progressBar =
            document.createElement("div");

        progressBar.className = "reading-progress-bar";

        progressContainer.appendChild(progressBar);

        header.appendChild(progressContainer);

        function updateReadingProgress() {

            const scrollTop = window.scrollY;

            const scrollHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const progress = scrollHeight > 0
                ? Math.min(1, Math.max(0, scrollTop / scrollHeight))
                : 0;

            progressBar.style.transform =
                `scaleX(${progress})`;

        }

        window.addEventListener(
            "scroll",
            updateReadingProgress,
            { passive: true }
        );

        window.addEventListener(
            "resize",
            updateReadingProgress
        );

        window.addEventListener(
            "load",
            updateReadingProgress
        );

        if ("ResizeObserver" in window) {

            const resizeObserver = new ResizeObserver(
                updateReadingProgress
            );

            resizeObserver.observe(document.body);

        }

        updateReadingProgress();

    }

    // Mobile Navigation Enhancement

    if (!navbar || !menuToggle || !navLinks) {
        return;
    }

    function closeMobileMenu() {

        navLinks.classList.remove("show");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.textContent = "☰";

    }

    // Close menu when clicking outside

    document.addEventListener("click", event => {

        if (
            navLinks.classList.contains("show") &&
            !navbar.contains(event.target)
        ) {

            closeMobileMenu();

        }

    });

    // Close menu using Escape key

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            navLinks.classList.contains("show")
        ) {

            closeMobileMenu();

            menuToggle.focus();

        }

    });

    // Reset mobile menu on desktop

    const desktopMedia =
        window.matchMedia("(min-width: 901px)");

    desktopMedia.addEventListener("change", event => {

        if (event.matches) {

            closeMobileMenu();

        }

    });

});

// =====================================
// PHASE 5.5 - PAGE TRANSITION
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const mainContent = document.querySelector("main");

    if (!mainContent) return;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    // Apply entrance animation

    mainContent.classList.add("page-enter");

    // Remove animation class after completion

    mainContent.addEventListener(
        "animationend",
        event => {

            if (
                event.target === mainContent &&
                event.animationName === "pageEnter"
            ) {
                mainContent.classList.remove("page-enter");
            }

        }
    );

    // Reset animation when returning using browser history

    window.addEventListener("pageshow", event => {

        if (event.persisted) {
            mainContent.classList.remove("page-enter");
        }

    });

});

// =====================================
// PHASE 5.6 - AUTOMATIC COPYRIGHT YEAR
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const currentYear = new Date().getFullYear();

    const footerText = document.querySelector(
        ".footer p:first-child"
    );

    if (footerText) {

        footerText.textContent =
            `© ${currentYear} Ahmad Muaz Salimi.`;

    }

});

// =====================================
// PROJECT PAGE INTERACTIONS
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const projectPage = document.querySelector(
        ".portfolio-projects"
    );

    if (!projectPage) return;

    const filterButtons = projectPage.querySelectorAll(
        ".portfolio-filter"
    );

    const projectCards = projectPage.querySelectorAll(
        ".project-card"
    );

    const projectCount = document.getElementById(
        "portfolio-project-count"
    );

    // Category Filtering

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(btn => {

                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            let visibleCount = 0;

            projectCards.forEach(card => {

                const matches =
                    selectedCategory === "all" ||
                    card.dataset.category === selectedCategory;

                card.hidden = !matches;

                if (matches) {

                    visibleCount++;

                }

            });

            if (projectCount) {

                projectCount.textContent =
                    `Showing ${visibleCount} ${
                        visibleCount === 1
                            ? "project"
                            : "projects"
                    }`;

            }

        });

    });

    // Image Error Handling

    const projectImages = projectPage.querySelectorAll(
        ".project-image img"
    );

    projectImages.forEach(img => {

        const hideBrokenImage = () => {

            img.hidden = true;

        };

        img.addEventListener("error", hideBrokenImage);

        if (img.complete && img.naturalWidth === 0) {

            hideBrokenImage();

        }

    });

});

