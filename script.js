/* =========================================================================
   Kimuahs Mada Coffee Collective — Phase 1 script
   Kept intentionally minimal: mobile nav toggle, header shadow on scroll,
   footer year, and a temporary mailto handler for the contact form.
   ========================================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------------------- Mobile nav toggle --------------------------- */
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close the mobile menu whenever a nav link is tapped
    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------------- Footer year ---------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------------------------
     TEMPORARY contact form handling.
     GitHub Pages cannot process form submissions (static hosting only),
     so this builds a mailto: link from the form fields and opens the
     visitor's email client instead of submitting anywhere.

     REPLACE "hello@yourdomain.com" below with your real email address.

     To wire up a real form backend later (Formspree, Netlify Forms, etc.):
       1. Remove this submit handler (or the preventDefault call in it).
       2. Set the <form> tag's "action" attribute to your form service's
          endpoint URL, per that service's instructions.
     ------------------------------------------------------------------- */
  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = contactForm.name.value.trim();
      var email = contactForm.email.value.trim();
      var buyerType = contactForm.buyerType.value;
      var message = contactForm.message.value.trim();

      var subject = "Sourcing conversation request";
      var body =
        "Name: " + name +
        "\nEmail: " + email +
        "\nI am a: " + buyerType +
        "\n\nMessage:\n" + message;

      var mailto =
        "mailto:hello@yourdomain.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      window.location.href = mailto;
    });
  }

});
