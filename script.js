// Page-turn interactions are used on desktop. On smaller screens the
// booklet is displayed as a normal, scrollable page so no content is hidden.
const isMobileLayout = window.matchMedia("(max-width: 800px)").matches;

const pageTurnButtons = document.querySelectorAll(".nextprev-btn");
const pages = document.querySelectorAll(".book-page.page-right");
const contactButton = document.querySelector(".btn.contact-us");
const backProfileButton = document.querySelector(".back-profile");
const contactSection = document.querySelector(".contact-box");

if (!isMobileLayout) {
    pageTurnButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            const pageId = button.getAttribute("data-page");
            const page = document.getElementById(pageId);

            if (!page) return;

            if (page.classList.contains("turn")) {
                page.classList.remove("turn");
                window.setTimeout(() => {
                    page.style.zIndex = String(20 - index);
                }, 500);
            } else {
                page.classList.add("turn");
                window.setTimeout(() => {
                    page.style.zIndex = String(20 + index);
                }, 500);
            }
        });
    });

    if (contactButton) {
        contactButton.addEventListener("click", (event) => {
            event.preventDefault();
            pages.forEach((page, index) => {
                window.setTimeout(() => {
                    page.classList.add("turn");
                    window.setTimeout(() => {
                        page.style.zIndex = String(20 + index);
                    }, 500);
                }, (index + 1) * 200 + 100);
            });
        });
    }

    if (backProfileButton) {
        backProfileButton.addEventListener("click", (event) => {
            event.preventDefault();
            pages.forEach((page, index) => {
                window.setTimeout(() => {
                    page.classList.remove("turn");
                    window.setTimeout(() => {
                        page.style.zIndex = String(10 + pages.length - index);
                    }, 500);
                }, (pages.length - index) * 200);
            });
        });
    }

    // Opening animation for the original desktop book presentation.
    const coverRight = document.querySelector(".cover.cover-right");
    const leftPage = document.querySelector(".book-page.page-left");

    if (coverRight && leftPage) {
        window.setTimeout(() => coverRight.classList.add("turn"), 2100);
        window.setTimeout(() => { coverRight.style.zIndex = "-1"; }, 2800);
        window.setTimeout(() => { leftPage.style.zIndex = "20"; }, 3200);

        pages.forEach((page, index) => {
            window.setTimeout(() => {
                page.classList.remove("turn");
                window.setTimeout(() => {
                    page.style.zIndex = String(10 + pages.length - index);
                }, 500);
            }, (index + 1) * 200 + 2100);
        });
    }
} else {
    if (contactButton && contactSection) {
        contactButton.addEventListener("click", (event) => {
            event.preventDefault();
            contactSection.scrollIntoView({ behavior: "smooth", block: "center" });
        });
    }

    if (backProfileButton) {
        backProfileButton.addEventListener("click", (event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
}
