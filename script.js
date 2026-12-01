/* SUPIRMAN WARAE - Vanilla JavaScript interactions */
"use strict";

// Select DOM elements used by the interactive features.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const copyButton = document.getElementById("copyNim");
const copyFeedback = document.getElementById("copyFeedback");

// Toggle the mobile navigation when the menu button is clicked.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
});

// Close the mobile menu after a navigation link is selected.
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka navigasi");
  });
});

// Update the active navigation link according to the visible page section.
const pageSections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

pageSections.forEach((section) => sectionObserver.observe(section));

// Copy the student's NIM and show feedback by changing the page content.
copyButton.addEventListener("click", async () => {
  const nim = copyButton.dataset.copy;
  try {
    await navigator.clipboard.writeText(nim);
    copyFeedback.textContent = `NIM ${nim} berhasil disalin.`;
  } catch (error) {
    copyFeedback.textContent = `NIM: ${nim} (salin secara manual).`;
  }
});
