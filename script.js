// Select navigation links and sections

const navLinks = document.querySelectorAll(".navbar a");
const sections = document.querySelectorAll("main section, body > section");

// Highlight active navigation link

function updateActiveLink() {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

// Listen for scrolling

window.addEventListener("scroll", updateActiveLink);

// Run once when website loads

updateActiveLink();