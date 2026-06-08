(function () {
  "use strict";

  var navbarHeight = 70;

  function scrollToSection(sectionId) {
    var section = document.getElementById(sectionId);
    if (!section) return;

    var top = section.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
    window.scrollTo({ top: top, behavior: "smooth" });
  }

  function closeMobileNav() {
    var collapse = document.getElementById("navbarNavAltMarkup");
    if (collapse && collapse.classList.contains("show") && typeof $ !== "undefined") {
      $(collapse).collapse("hide");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var viewMenuBtn = document.getElementById("viewMenuBtn");
    var orderNowBannerBtn = document.getElementById("orderNowBannerBtn");
    var orderNowDeliveryBtn = document.getElementById("orderNowDeliveryBtn");
    var navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    if (viewMenuBtn) {
      viewMenuBtn.addEventListener("click", function () {
        scrollToSection("exploreMenuSection");
      });
    }

    if (orderNowBannerBtn) {
      orderNowBannerBtn.addEventListener("click", function () {
        scrollToSection("deliveryPaymentSection");
      });
    }

    if (orderNowDeliveryBtn) {
      orderNowDeliveryBtn.addEventListener("click", function () {
        scrollToSection("followUsSection");
      });
    }

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMobileNav);
    });

  });

  if (typeof $ !== "undefined") {
    $("#videoModal").on("hidden.bs.modal", function () {
      var iframe = document.getElementById("videoIframe");
      if (iframe) {
        var src = iframe.getAttribute("src");
        iframe.setAttribute("src", "");
        iframe.setAttribute("src", src);
      }
    });
  }
})();
