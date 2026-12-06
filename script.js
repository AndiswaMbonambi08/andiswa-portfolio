"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigationLinks = document.getElementById("nav-links");
const mobileQuery = window.matchMedia("(max-width: 760px)");

if (menuButton && navigationLinks) {
  function setMenuOpen(isOpen) {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    navigationLinks.hidden = !isOpen;
  }

  function updateNavigation() {
    if (mobileQuery.matches) {
      menuButton.hidden = false;
      setMenuOpen(false);
    } else {
      menuButton.hidden = true;
      navigationLinks.hidden = false;
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
    }
  }

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  navigationLinks.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest("a");

    if (link && mobileQuery.matches) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && mobileQuery.matches && isOpen) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  mobileQuery.addEventListener("change", updateNavigation);
  updateNavigation();
}

/*
  The contact form uses its normal HTML POST to Formspree.
  No success message is displayed before the service responds.

  Navigation remains visible if JavaScript is unavailable.
  Page content does not depend on JavaScript or animations to appear.
*/
