// /* Mobil Menu */
// const navicon = document.querySelector(".navicon");
// const mobileMenu = document.querySelector(".mobile-menu");
// const logo = document.querySelector(".logo");

// const toggleMobileMenu = () => {
//   mobileMenu.classList.toggle("hidden");
//   mobileMenu.classList.toggle("flex");
// };

// navicon.addEventListener("click", toggleMobileMenu);
// mobileMenu.addEventListener("click", toggleMobileMenu);
// logo.addEventListener("click", () => {
//   if (mobileMenu.classList.contains("flex")) {
//     toggleMobileMenu();
//   }
// });

/* ==========================
   NAVIGATION - FLERE FUGLE
========================== */

/* ==========================
   NAVIGATION - FLERE FUGLE
========================== */

const navbar = document.querySelector(".navbarfixed");

if (navbar) {
  /* ==========================
     MOBILMENU
  ========================== */

  const burgerToggle = navbar.querySelector(".burger-toggle");
  const mobileNavigation = navbar.querySelector(".mobile-navigation");

  function setMobileMenu(open) {
    if (!burgerToggle || !mobileNavigation) return;

    navbar.classList.toggle("menu-open", open);

    burgerToggle.setAttribute("aria-expanded", String(open));

    burgerToggle.setAttribute("aria-label", open ? "Luk menu" : "Åbn menu");

    mobileNavigation.inert = !open;

    document.documentElement.classList.toggle("mobile-nav-open", open);
  }

  if (burgerToggle && mobileNavigation) {
    burgerToggle.addEventListener("click", () => {
      const isOpen = navbar.classList.contains("menu-open");
      setMobileMenu(!isOpen);
    });

    /* ==========================
       MOBIL - UNDERMENUER
    ========================== */

    const mobileAccordions = navbar.querySelectorAll(".mobile-accordion");

    mobileAccordions.forEach((accordion) => {
      const trigger = accordion.querySelector(".mobile-accordion-trigger");

      if (!trigger) return;

      trigger.addEventListener("click", () => {
        const isOpen = accordion.classList.toggle("is-open");

        trigger.setAttribute("aria-expanded", String(isOpen));
      });
    });

    /* ==========================
       LUK MOBILMENU VED LINK
    ========================== */

    mobileNavigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        setMobileMenu(false);
      });
    });
  }

  /* ==========================
     DESKTOP DROPDOWN
  ========================== */

  const navGroups = navbar.querySelectorAll(".nav-group");

  let closeTimer = null;

  function clearCloseTimer() {
    if (closeTimer !== null) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  /* Luk alle dropdowns undtagen eventuelt én */
  function closeDropdowns(except = null) {
    clearCloseTimer();

    navGroups.forEach((group) => {
      if (group === except) return;

      group.classList.remove("is-open");

      const trigger = group.querySelector(".nav-trigger");

      if (trigger) {
        trigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Åbn valgt dropdown */
  function openDropdown(group) {
    if (window.innerWidth < 960) return;

    clearCloseTimer();

    closeDropdowns(group);

    group.classList.add("is-open");

    const trigger = group.querySelector(".nav-trigger");

    if (trigger) {
      trigger.setAttribute("aria-expanded", "true");
    }
  }

  /* Luk dropdown lidt forsinket */
  function scheduleCloseDropdowns() {
    clearCloseTimer();

    closeTimer = setTimeout(() => {
      // Behold menuen åben, hvis musen
      // stadig er på et hovedlink eller dropdown
      const pointerInside = Array.from(navGroups).some((group) => {
        const trigger = group.querySelector(".nav-trigger");
        const megaMenu = group.querySelector(".mega-menu");

        return trigger?.matches(":hover") || megaMenu?.matches(":hover");
      });

      if (!pointerInside) {
        closeDropdowns();
      }
    }, 250);
  }

  /* ==========================
     HOVER OG KLIK
  ========================== */

  navGroups.forEach((group) => {
    const trigger = group.querySelector(".nav-trigger");
    const megaMenu = group.querySelector(".mega-menu");

    if (!trigger || !megaMenu) return;

    /* Hover på hovedmenupunkt */
    trigger.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" && window.innerWidth >= 960) {
        openDropdown(group);
      }
    });

    /* Når musen forlader hovedlinket */
    trigger.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse" && window.innerWidth >= 960) {
        scheduleCloseDropdowns();
      }
    });

    /* Når musen kommer ind i dropdown */
    megaMenu.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" && window.innerWidth >= 960) {
        openDropdown(group);
      }
    });

    /* Når musen forlader dropdown */
    megaMenu.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse" && window.innerWidth >= 960) {
        scheduleCloseDropdowns();
      }
    });

    /* Klik fungerer også */
    trigger.addEventListener("click", () => {
      if (group.classList.contains("is-open")) {
        closeDropdowns();
      } else {
        openDropdown(group);
      }
    });
  });

  /* ==========================
     LUK VED KLIK UDENFOR
  ========================== */

  document.addEventListener("pointerdown", (event) => {
    if (!navbar.contains(event.target)) {
      closeDropdowns();
    }
  });

  /* ==========================
     ESCAPE - LUK MENUKORT
  ========================== */

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    closeDropdowns();

    if (navbar.classList.contains("menu-open")) {
      setMobileMenu(false);

      if (burgerToggle) {
        burgerToggle.focus();
      }
    }
  });

  /* ==========================
     RESPONSIVE
  ========================== */

  window.addEventListener("resize", () => {
    /* Skift fra mobil til desktop */
    if (window.innerWidth >= 960) {
      if (navbar.classList.contains("menu-open")) {
        setMobileMenu(false);
      }
    } else {
      /* Luk desktop-dropdowns på mobil */
      closeDropdowns();
    }
  });

  /* ==========================
     STARTTILSTAND
  ========================== */

  if (mobileNavigation) {
    mobileNavigation.inert = true;
  }
}
