const THEME_KEY = "fbm-theme";

// The initial theme is set by the inline script in each page's <head>,
// before first paint, so that dark mode does not flash light on load.
function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
}

document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.querySelector(".theme-toggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const isDark = document.documentElement.dataset.theme === "dark";
            const nextTheme = isDark ? "light" : "dark";
            applyTheme(nextTheme);
            try {
                localStorage.setItem(THEME_KEY, nextTheme);
            } catch (error) {
                // Storage can be unavailable (e.g. private browsing); the toggle still works.
            }
        });
    }

    const backToTop = document.querySelector(".back-to-top");
    if (backToTop) {
        const updateBackToTop = () => {
            if (window.scrollY > 250) {
                backToTop.classList.add("show-back-to-top");
            } else {
                backToTop.classList.remove("show-back-to-top");
            }
        };

        window.addEventListener("scroll", updateBackToTop, { passive: true });
        updateBackToTop();
    }

    // GitHub Pages stamps every file with the time of the last deploy, so the
    // footer date follows each push without being edited by hand.
    const lastUpdated = document.querySelector(".last-updated");
    const modified = new Date(document.lastModified);
    if (lastUpdated && !Number.isNaN(modified.getTime())) {
        const stamp = lastUpdated.querySelector("time");
        stamp.dateTime = modified.toISOString().slice(0, 10);
        stamp.textContent = modified.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
        lastUpdated.hidden = false;
    }

    const EMAIL_ADDRESSES = {
        unipr: [
            102, 105, 108, 105, 112, 112, 111, 46,
            98, 101, 114, 116, 105, 109, 101, 99, 111, 99, 99, 105,
            64,
            117, 110, 105, 112, 114, 46, 105, 116
        ],
        personal: [
            102, 46, 98, 101, 114, 116, 105, 57, 51,
            64,
            103, 109, 97, 105, 108, 46, 99, 111, 109
        ]
    };

    document.querySelectorAll("[data-email]").forEach((emailLink) => {
        emailLink.addEventListener("click", (event) => {
            event.preventDefault();
            const key = emailLink.dataset.email || "unipr";
            const codes = EMAIL_ADDRESSES[key] || EMAIL_ADDRESSES.unipr;
            const address = codes.map((code) => String.fromCharCode(code)).join("");
            window.location.href = `mailto:${address}`;
        });
    });

    // Count PDF opens in GoatCounter as events named after the file (e.g. "papers/icc.pdf").
    // Links are found here rather than tagged in the markup, so a new PDF link is counted
    // without further changes. PDFs opened from outside the site are not seen by this script.
    document.querySelectorAll("a[href]").forEach((link) => {
        const url = new URL(link.href, window.location.href);
        if (url.origin !== window.location.origin || !url.pathname.toLowerCase().endsWith(".pdf")) {
            return;
        }

        const entry = link.closest(".section-list li");
        const heading = entry ? entry.querySelector("strong") : null;
        const countOpen = () => {
            if (!window.goatcounter || !window.goatcounter.count) {
                return;
            }
            window.goatcounter.count({
                path: url.pathname.replace(/^\//, ""),
                title: heading ? heading.textContent.replace(/\s+/g, " ").trim() : "CV",
                event: true
            });
        };

        // "auxclick" covers middle-click, which opens the file without firing "click".
        link.addEventListener("click", countOpen);
        link.addEventListener("auxclick", countOpen);
    });

    document.querySelectorAll(".toggle-abstract").forEach((button) => {
        button.addEventListener("click", () => {
            const abstract = button.nextElementSibling;
            if (!abstract || !abstract.classList.contains("abstract-content")) {
                return;
            }

            const isOpen = abstract.classList.toggle("open");
            button.textContent = isOpen ? "Hide Abstract" : "Show Abstract";
        });
    });
});
