// Back to Top Button
const backToTopButton = document.getElementById("backToTop");

// Show button when scrolling down
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTopButton.style.display = "block";
  } else {
    backToTopButton.style.display = "none";
  }
});

// Scroll smoothly to the top when clicked
backToTopButton.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Active Navigation Link
const navLinks = document.querySelectorAll("nav ul li a");
const sections = document.querySelectorAll("section[id]");

function updateActiveLink() {
  let currentSection = "";

  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 150) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(function (link) {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + currentSection,
    );
  });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();
