/* ==========================
   FLERE FUGLE - BOOKINGFLOW
   FRONTEND-DEMO
========================== */

(() => {
  /* ==========================
     ELEMENTER
  ========================== */

  const app = document.querySelector("#booking-app");
  const success = document.querySelector("#booking-success");

  if (!app || !success) return;

  const $ = (selector) => app.querySelector(selector);

  const steps = [...app.querySelectorAll(".booking-step")];

  const progress = [...app.querySelectorAll("[data-progress]")];

  const back = $("#booking-back");
  const next = $("#booking-next");

  const form = $("#booking-details-form");
  const status = $("#booking-status");

  if (!back || !next || !form || !status) return;

  /* ==========================
     LOKATIONER
  ========================== */

  const places = [
    {
      id: "flere-fugle",
      name: "FLERE FUGLE",
      area: "Nordvest",
      address: "Rentemestervej 57, 2400 København NV",
    },
    {
      id: "lille-fugl",
      name: "LILLE FUGL",
      area: "Indre By",
      address: "Gammel Strand 48, København K",
    },
    {
      id: "fovl",
      name: "FOVL",
      area: "Nordvest",
      address: "Sneppevej 2, 2400 København NV",
    },
    {
      id: "flok-nv",
      name: "FLOK NV",
      area: "Nordvest",
      address: "Rentemestervej 76, 2400 København NV",
    },
    {
      id: "bageri",
      name: "BAGERI OG BUTIK",
      area: "Nordvest",
      address: "Rentemestervej 80, 2400 København NV",
    },
    {
      id: "flok-n",
      name: "FLOK NØRREBRO",
      area: "Nørrebro",
      address: "Nørrebrogade 208, 2200 København N",
    },
    {
      id: "fuglene",
      name: "FUGLENE PÅ TAGET",
      area: "Indre By",
      address: "Gothersgade 55, København K",
    },
    {
      id: "vanlose",
      name: "VANLØSE FUGLE",
      area: "Vanløse",
      address: "Godthåbsvej 199, 2720 Vanløse",
    },
  ];

  /* ==========================
     STATE OG DATOER
  ========================== */

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const state = {
    step: 0,
    place: null,
    guests: null,
    date: null,
    time: null,

    month: new Date(today.getFullYear(), today.getMonth(), 1),
  };

  const monthFormatter = new Intl.DateTimeFormat("da-DK", {
    month: "long",
    year: "numeric",
  });

  const dateFormatter = new Intl.DateTimeFormat("da-DK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  function dateKey(date) {
    const year = date.getFullYear();

    const month = String(date.getMonth() + 1).padStart(2, "0");

    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  /* ==========================
     FEJLBESKEDER
  ========================== */

  function clearError() {
    status.textContent = "";
  }

  function showError(message) {
    status.textContent = message;
  }

  /* ==========================
     TRIN 1 - LOKATIONER
  ========================== */

  function renderPlaces() {
    const container = $("#booking-places");

    container.replaceChildren();

    places.forEach((place) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "booking-place";

      button.setAttribute("role", "radio");

      button.setAttribute("aria-checked", String(state.place === place.id));

      const name = document.createElement("span");
      name.className = "booking-place-name";
      name.textContent = place.name;

      const area = document.createElement("span");
      area.className = "booking-place-area";
      area.textContent = place.area;

      const address = document.createElement("span");
      address.className = "booking-place-address";
      address.textContent = place.address;

      button.append(name, area, address);

      /* VÆLG LOKATION */
      button.addEventListener("click", () => {
        state.place = place.id;

        clearError();

        /* Behold kortets valgte farve */
        container.querySelectorAll(".booking-place").forEach((card) => {
          card.setAttribute("aria-checked", String(card === button));
        });
      });

      container.append(button);
    });
  }

  /* ==========================
     TRIN 2 - ANTAL GÆSTER
  ========================== */

  function renderGuests() {
    const container = $("#booking-guests");

    container.replaceChildren();

    for (let count = 1; count <= 8; count++) {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "booking-choice";

      button.textContent = String(count);

      button.setAttribute("role", "radio");

      button.setAttribute("aria-checked", String(state.guests === count));

      button.addEventListener("click", () => {
        state.guests = count;

        clearError();

        container.querySelectorAll(".booking-choice").forEach((choice) => {
          choice.setAttribute("aria-checked", String(choice === button));
        });
      });

      container.append(button);
    }
  }

  /* ==========================
     TRIN 3 - KALENDER
  ========================== */

  function renderCalendar() {
    const month = state.month;

    $("#booking-month-label").textContent = monthFormatter.format(month);

    const previousMonth = $("#booking-prev-month");

    /* Kan ikke gå til tidligere måneder */
    previousMonth.disabled = month.getFullYear() === today.getFullYear() && month.getMonth() === today.getMonth();

    const container = $("#booking-days");

    container.replaceChildren();

    /* Mandag er første ugedag */
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);

    const offset = (firstDay.getDay() + 6) % 7;

    /* Tomme felter i starten */
    for (let i = 0; i < offset; i++) {
      const blank = document.createElement("span");

      blank.className = "booking-day-spacer";
      blank.setAttribute("aria-hidden", "true");

      container.append(blank);
    }

    /* Antal dage i måneden */
    const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();

    /* Opret datoer */
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(month.getFullYear(), month.getMonth(), day);

      const key = dateKey(date);

      const button = document.createElement("button");

      button.type = "button";
      button.className = "booking-day";

      button.textContent = String(day);

      /* Tidligere datoer er deaktiverede */
      button.disabled = date < today;

      button.setAttribute("aria-label", dateFormatter.format(date));

      button.setAttribute("aria-pressed", String(state.date === key));

      /* VÆLG DATO */
      button.addEventListener("click", () => {
        state.date = key;

        /* Dato er ændret - nulstil tidspunkt */
        state.time = null;

        clearError();

        container.querySelectorAll(".booking-day").forEach((dayButton) => {
          dayButton.setAttribute("aria-pressed", String(dayButton === button));
        });
      });

      container.append(button);
    }
  }

  /* ==========================
     MÅNEDSNAVIGATION
  ========================== */

  $("#booking-prev-month").addEventListener("click", () => {
    state.month = new Date(state.month.getFullYear(), state.month.getMonth() - 1, 1);

    renderCalendar();
  });

  $("#booking-next-month").addEventListener("click", () => {
    state.month = new Date(state.month.getFullYear(), state.month.getMonth() + 1, 1);

    renderCalendar();
  });

  /* ==========================
     TRIN 4 - TIDSPUNKTER
  ========================== */

  function renderTimes() {
    const container = $("#booking-times");

    container.replaceChildren();

    /* Eksempeltider fra 17:00 til 20:15 */
    for (let minutes = 17 * 60; minutes <= 20 * 60 + 15; minutes += 15) {
      const hours = String(Math.floor(minutes / 60)).padStart(2, "0");

      const mins = String(minutes % 60).padStart(2, "0");

      const time = `${hours}:${mins}`;

      const button = document.createElement("button");

      button.type = "button";
      button.className = "booking-choice";

      /* Vis punktum som i Figma */
      button.textContent = time.replace(":", ".");

      button.setAttribute("role", "radio");

      button.setAttribute("aria-checked", String(state.time === time));

      button.addEventListener("click", () => {
        state.time = time;

        clearError();

        container.querySelectorAll(".booking-choice").forEach((choice) => {
          choice.setAttribute("aria-checked", String(choice === button));
        });
      });

      container.append(button);
    }
  }

  /* ==========================
     VIS AKTUELT TRIN
  ========================== */

  function renderStep() {
    clearError();

    /* Vis kun ét trin */
    steps.forEach((section, index) => {
      section.hidden = index !== state.step;
    });

    /* Progressbar */
    progress.forEach((item, index) => {
      item.classList.toggle("is-current", index === state.step);

      item.classList.toggle("is-done", index < state.step);

      if (index === state.step) {
        item.setAttribute("aria-current", "step");
      } else {
        item.removeAttribute("aria-current");
      }
    });

    /* Tilbage er deaktiveret på trin 1 */
    back.disabled = state.step === 0;

    /* Skift tekst på sidste trin */
    next.querySelector(".hero-btn-text").textContent = state.step === 4 ? "bekræft" : "næste";

    if (state.step === 2) {
      renderCalendar();
    }

    if (state.step === 3) {
      renderTimes();
    }
  }

  /* ==========================
     VALIDÉR TRIN
  ========================== */

  function validateStep() {
    if (state.step === 0 && !state.place) {
      return "Vælg først en café.";
    }

    if (state.step === 1 && !state.guests) {
      return "Vælg først antal gæster.";
    }

    if (state.step === 2 && !state.date) {
      return "Vælg først en dato.";
    }

    if (state.step === 3 && !state.time) {
      return "Vælg først et tidspunkt.";
    }

    return "";
  }

  /* ==========================
     TILBAGE
  ========================== */

  back.addEventListener("click", () => {
    if (state.step === 0) return;

    state.step--;

    renderStep();
  });

  /* ==========================
     SIDSTE SKÆRM - KVITTERING
  ========================== */

  function showSuccess() {
    const chosenPlace = places.find((place) => place.id === state.place);

    const summary = document.querySelector("#booking-summary");

    summary.replaceChildren();

    /* Opsummering */
    const items = [
      ["Sted", chosenPlace.name],

      ["Adresse", chosenPlace.address],

      ["Dato og tid", `${dateFormatter.format(new Date(`${state.date}T12:00:00`))} kl. ${state.time}`],

      ["Antal", `${state.guests} ${state.guests === 1 ? "person" : "personer"}`],
    ];

    items.forEach(([label, value]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");

      dt.textContent = label;
      dd.textContent = value;

      summary.append(dt, dd);
    });

    /* Skjul formularen */
    app.hidden = true;

    /* Vis kvitteringen */
    success.hidden = false;

    /* Flyt fokus til overskriften */
    const heading = document.querySelector("#booking-success-heading");

    heading.setAttribute("tabindex", "-1");

    heading.focus({
      preventScroll: true,
    });

    /* Scroll til bookingområdet */
    document.querySelector(".booking-layout").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    /*
      Dette er kun en frontend-demo.
      Der sendes ingen reservation eller mail.
    */
  }

  /* ==========================
     NÆSTE / BEKRÆFT
  ========================== */

  next.addEventListener("click", () => {
    const error = validateStep();

    if (error) {
      showError(error);
      return;
    }

    /* Gå til næste trin */
    if (state.step < 4) {
      state.step++;

      renderStep();
      return;
    }

    /* Sidste trin:
       Kontrollér obligatoriske felter */
    if (!form.reportValidity()) {
      return;
    }

    /* Vis kvitteringen */
    showSuccess();
  });

  /* ==========================
     FORHINDR ALMINDELIG SUBMIT
  ========================== */

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    next.click();
  });

  /* ==========================
     START BOOKINGFLOWET
  ========================== */

  renderPlaces();
  renderGuests();
  renderStep();
})();
