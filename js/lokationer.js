/* ==========================
   VORES FUGLE - LOKATIONER
========================== */

/*
  VIGTIGT:
  Ret billedstier og links til de
  rigtige filer i dit eget projekt.
*/

const locationsData = {
  nordvest: [
    {
      name: "FLERE FUGLE",
      description: "Café, spisested, naturvinsbar og eventsted",
      address: "Rentemestervej 57,",
      city: "2400 København Nordvest",
      image: "img/lokationer/nordvest/flerefugle.webp",
      alt: "Flere Fugles café i Nordvest",
      readMore: "#",
      booking: "book.html",
    },
    {
      name: "FOVL",
      description: "Café, bar og mødested",
      address: "Sneppevej 2,",
      city: "2400 København Nordvest",
      image: "img/lokationer/nordvest/fovl.webp",
      alt: "Fovl i Nordvest",
      readMore: "#",
      booking: "book.html",
    },
    {
      name: "FLOK NV",
      description: "Café og kantine på biblioteket",
      address: "Rentemestervej 76,",
      city: "2400 København Nordvest",
      image: "img/lokationer/nordvest/flok-nv.webp",
      alt: "Flok NV",
      readMore: "#",
      booking: "book.html",
    },
    {
      name: "BAGERI OG BUTIK",
      description: "Bageri og butik i hjertet af Nordvest",
      address: "Rentemestervej 80,",
      city: "2400 København Nordvest",
      image: "img/lokationer/nordvest/bageri-butik.webp",
      alt: "Flere Fugles bageri og butik",
      readMore: "#",
      booking: "book.html",
    },
  ],

  indreby: [
    {
      name: "LILLE FUGL",
      description: "Café i Indre By under Kunsthallen Gammel Strand",
      address: "Gammel Strand 48,",
      city: "1202 København K",
      image: "img/lokationer/indreby/lille-fugl.webp",
      alt: "Lille Fugl i Indre By",
      readMore: "#",
      booking: "book.html",
    },
    {
      name: "FUGLENE OG FUGLENE PÅ TAGET",
      description: "Café og tagterrasse",
      address: "Gothersgade 55,",
      city: "1123 København K",
      image: "img/lokationer/indreby/fuglene-paa-taget.webp",
      alt: "Fuglene og fuglene på taget",
      readMore: "#",
      booking: "book.html",
    },
  ],

  norrebro: [
    {
      name: "FLOK NØRREBRO",
      description: "Café i Nørrebrohallen",
      address: "Nørrebrogade 208,",
      city: "2200 København N",
      image: "img/lokationer/norrebro/flok-norrebro.webp",
      alt: "Flok Nørrebro",
      readMore: "#",
      booking: "book.html",
    },
  ],

  vanlose: [
    {
      name: "VANLØSE FUGLE",
      description: "Café og bagebutik i Grøndalskvarteret",
      address: "Godthåbsvej 199,",
      city: "2720 Vanløse",
      image: "img/lokationer/vanlose/vanlose-fugle.webp",
      alt: "Vanløse Fugle",
      readMore: "#",
      booking: "book.html",
    },
  ],
};

/* ==========================
   ELEMENTER
========================== */

const locationsSection = document.querySelector(".locations");

if (locationsSection) {
  const tabs = Array.from(locationsSection.querySelectorAll(".locations-tab"));

  const panel = locationsSection.querySelector("#locations-panel");
  const track = locationsSection.querySelector("#locations-track");

  const prevButton = locationsSection.querySelector("#locations-prev");
  const nextButton = locationsSection.querySelector("#locations-next");

  /* ==========================
     OPRET LOKATIONSKORT
  ========================== */

  function createLocationCard(location) {
    const card = document.createElement("article");
    card.className = "location-card";

    const imageWrapper = document.createElement("div");
    imageWrapper.className = "location-card-image";

    const image = document.createElement("img");
    image.src = location.image;
    image.alt = location.alt;
    image.loading = "lazy";

    const frame = document.createElement("img");
    frame.src = "img/ramme.svg";
    frame.alt = "";
    frame.className = "location-frame";
    frame.setAttribute("aria-hidden", "true");

    imageWrapper.append(image, frame);

    const info = document.createElement("div");
    info.className = "location-card-info";

    const title = document.createElement("h3");
    title.textContent = location.name;

    const description = document.createElement("p");
    description.textContent = location.description;

    const address = document.createElement("address");
    address.append(document.createTextNode(location.address), document.createElement("br"), document.createTextNode(location.city));

    const readMore = document.createElement("a");
    readMore.className = "location-read-more";
    readMore.href = location.readMore;
    readMore.textContent = "Læs mere";

    const bookButton = document.createElement("a");
    bookButton.className = "hero-btn location-book";
    bookButton.href = location.booking;

    const bookText = document.createElement("span");
    bookText.className = "hero-btn-text";
    bookText.textContent = "book bord";

    bookButton.appendChild(bookText);

    info.append(title, description, address, readMore, bookButton);

    card.append(imageWrapper, info);

    return card;
  }

  /* ==========================
     OPDATER SCROLL-PILE
  ========================== */

  function updateArrows() {
    const maxScroll = track.scrollWidth - track.clientWidth;

    prevButton.disabled = track.scrollLeft <= 2;

    nextButton.disabled = maxScroll <= 2 || track.scrollLeft >= maxScroll - 2;
  }

  /* ==========================
     SKIFT BYDEL
  ========================== */

  function showArea(area) {
    const locations = locationsData[area];

    if (!locations) return;

    // Opdater den aktive fane
    tabs.forEach((tab) => {
      const active = tab.dataset.area === area;

      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    // Knyt panelet til aktiv fane
    const activeTab = tabs.find((tab) => tab.dataset.area === area);

    if (activeTab) {
      panel.setAttribute("aria-labelledby", activeTab.id);
    }

    // Fjern gamle kort
    track.replaceChildren();

    // Indsæt kort fra den valgte bydel
    locations.forEach((location) => {
      track.appendChild(createLocationCard(location));
    });

    // Start forfra ved første kort
    track.scrollLeft = 0;

    requestAnimationFrame(updateArrows);
  }

  /* ==========================
     KLIK PÅ BYDELE
  ========================== */

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      showArea(tab.dataset.area);
    });

    // Tastaturnavigation mellem fanerne
    tab.addEventListener("keydown", (event) => {
      let nextIndex = index;

      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();

      tabs[nextIndex].focus();
      showArea(tabs[nextIndex].dataset.area);
    });
  });

  /* ==========================
     HORISONTAL SCROLL MED PILE
  ========================== */

  function scrollCards(direction) {
    const firstCard = track.querySelector(".location-card");

    if (!firstCard) return;

    const gap = parseFloat(getComputedStyle(track).gap) || 0;

    const distance = firstCard.getBoundingClientRect().width + gap;

    track.scrollBy({
      left: distance * direction,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  prevButton.addEventListener("click", () => {
    scrollCards(-1);
  });

  nextButton.addEventListener("click", () => {
    scrollCards(1);
  });

  track.addEventListener("scroll", updateArrows, {
    passive: true,
  });

  window.addEventListener("resize", updateArrows);

  /* ==========================
     START MED NORDVEST
  ========================== */

  showArea("nordvest");
}
