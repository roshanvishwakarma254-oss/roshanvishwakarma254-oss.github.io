<script src="script.js"></script>
const links = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {
  let current = "";

  sections.forEach(function (section) {
    const top = section.offsetTop - 150;
    if (window.scrollY >= top) {
      current = section.getAttribute("id");
    }
  });

  links.forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});