/* ==========================
   HERO INTRO - FLERE FUGLE
========================== */

const hero = document.querySelector(".hero");
const circle = document.querySelector(".hero-circle");
const video = document.querySelector(".hero-video");

const desktop = window.matchMedia("(min-width: 960px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (hero && circle && video) {
  const root = document.documentElement;
  const heroSticky = hero.querySelector(".hero-sticky");

  // Animationens tilstand
  // idle = venter på første scroll
  // expanding = cirklen vokser
  // finished = normal scrolling
  let state = "idle";

  let animationId = null;
  let introId = 0;

  // Indstillinger
  const VIDEO_FADE_DURATION = 250;
  const VIDEO_TIMEOUT = 3500;
  const EXPANSION_TIMEOUT = 4000;

  /* ==========================
     HJÆLPEFUNKTIONER
  ========================== */

  function shouldAnimate() {
    return desktop.matches && !reducedMotion.matches;
  }

  function setScrollLock(locked) {
    root.classList.toggle("hero-intro-lock", locked);
  }

  function wait(ms) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }

  /* ==========================
     MÅL CIRKLENS STØRRELSE
  ========================== */

  function circleCoversHero() {
    const rect = circle.getBoundingClientRect();
    const heroRect = heroSticky.getBoundingClientRect();

    // Cirklens centrum
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Cirklens radius
    const radius = Math.min(rect.width, rect.height) / 2;

    // Afstand til heroens fjerneste hjørne
    const farthestX = Math.max(Math.abs(centerX - heroRect.left), Math.abs(centerX - heroRect.right));

    const farthestY = Math.max(Math.abs(centerY - heroRect.top), Math.abs(centerY - heroRect.bottom));

    const requiredRadius = Math.hypot(farthestX, farthestY);

    return radius >= requiredRadius;
  }

  /* ==========================
     VENT TIL CIRKLEN DÆKKER
     HELE HEROEN
  ========================== */

  function waitForCircleToCover() {
    return new Promise((resolve) => {
      const startTime = performance.now();

      function checkCircle() {
        // Stop hvis skærmstørrelse ændres
        if (!shouldAnimate()) {
          resolve(false);
          return;
        }

        // Cirklen dækker alle hjørner
        if (circleCoversHero()) {
          resolve(true);
          return;
        }

        // Sikkerhed mod uendelig ventetid
        if (performance.now() - startTime > EXPANSION_TIMEOUT) {
          console.warn("Cirklen nåede ikke at dække heroen");

          resolve(false);
          return;
        }

        animationId = requestAnimationFrame(checkCircle);
      }

      animationId = requestAnimationFrame(checkCircle);
    });
  }

  /* ==========================
     START VIDEO
  ========================== */

  async function startVideo() {
    try {
      video.muted = true;

      // Start videoen fra begyndelsen
      video.currentTime = 0;

      // Vent på at afspilning starter
      const result = await Promise.race([
        video.play().then(() => true),

        wait(VIDEO_TIMEOUT).then(() => {
          return false;
        }),
      ]);

      if (!result) {
        throw new Error("Videoen tog for lang tid om at starte");
      }

      return true;
    } catch (error) {
      console.error("Hero-video kunne ikke starte:", error);

      return false;
    }
  }

  /* ==========================
     AFSLUT INTRO
  ========================== */

  function finishIntro() {
    state = "finished";

    setScrollLock(false);

    console.log("Hero færdig - scrolling aktiveret");
  }

  /* ==========================
     START HERO ANIMATION
  ========================== */

  async function startIntro() {
    // Intro må kun starte én gang
    if (state !== "idle" || !shouldAnimate()) {
      return;
    }

    state = "expanding";
    const currentIntro = ++introId;

    setScrollLock(true);

    console.log("Hero-animation starter");

    // 1. Start videoen, mens cirklen vokser.
    // Den er stadig skjult i CSS.
    const videoPromise = startVideo();

    // 2. Start cirklens udvidelse
    hero.classList.add("is-expanded");

    // 3. Vent til cirklen faktisk dækker
    // hele hero-sektionen
    const covered = await waitForCircleToCover();

    if (currentIntro !== introId) return;

    if (!covered) {
      finishIntro();
      return;
    }

    console.log("Cirklen dækker hele skærmen");

    // 4. Vent på at videoen spiller
    const videoReady = await videoPromise;

    if (currentIntro !== introId) return;

    if (videoReady) {
      // Videoen ligger i et separat lag
      // oven på den store cirkel
      hero.classList.add("has-video");

      console.log("Video og overskrift vises");

      // 5. Vent på fade-in
      await wait(VIDEO_FADE_DURATION);
    } else {
      // Fallback hvis videoen ikke virker
      hero.classList.add("video-failed");

      console.warn("Viser hero-billedet i stedet");
    }

    if (currentIntro !== introId) return;

    // 6. Nu må brugeren scrolle videre
    finishIntro();
  }

  /* ==========================
     SCROLL MED MUS / TOUCHPAD
  ========================== */

  function handleWheel(event) {
    if (!shouldAnimate()) return;

    // Efter intro: normal scrolling
    if (state === "finished") return;

    // Bloker scrolling under intro
    event.preventDefault();

    // Første scroll ned starter animation
    if (state === "idle" && event.deltaY > 0) {
      startIntro();
    }
  }

  window.addEventListener("wheel", handleWheel, { passive: false });

  /* ==========================
     TASTATURNAVIGATION
  ========================== */

  window.addEventListener("keydown", (event) => {
    if (!shouldAnimate()) return;
    if (state === "finished") return;

    // Forstyrr ikke knapper og links
    if (event.target instanceof Element && event.target.closest("a, button, input, textarea, select")) {
      return;
    }

    const scrollKeys = ["ArrowDown", "PageDown", " ", "End"];

    if (scrollKeys.includes(event.key)) {
      event.preventDefault();

      if (state === "idle") {
        startIntro();
      }
    }
  });

  /* ==========================
     RESPONSIVE
  ========================== */

  function handleScreenChange() {
    // Mobil eller reduceret bevægelse:
    // ingen introanimation
    if (!shouldAnimate()) {
      introId++;

      if (animationId !== null) {
        cancelAnimationFrame(animationId);
      }

      hero.classList.remove("is-expanded", "has-video", "video-failed");

      video.pause();

      state = "finished";
      setScrollLock(false);

      return;
    }

    // Hvis introen endnu ikke er startet
    if (state === "idle") {
      setScrollLock(true);
    }
  }

  window.addEventListener("resize", handleScreenChange);

  desktop.addEventListener("change", handleScreenChange);

  reducedMotion.addEventListener("change", handleScreenChange);

  /* ==========================
     VIDEO FEJL
  ========================== */

  video.addEventListener("error", () => {
    console.error("Videofilen kunne ikke indlæses:", video.currentSrc);
  });

  /* ==========================
     STARTTILSTAND
  ========================== */

  if (shouldAnimate() && window.scrollY < 10) {
    state = "idle";
    setScrollLock(true);
  } else {
    state = "finished";
    setScrollLock(false);
  }
}
