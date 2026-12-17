(() => {

  if (window.__AIZA_PORTFOLIO_INITIALIZED__) {
    return;
  }

  window.__AIZA_PORTFOLIO_INITIALIZED__ = true;


  // ==========================================
  // INITIALIZE PORTFOLIO
  // ==========================================

  function initializePortfolio() {

    const root = document.documentElement;
    const config = window.AIZA_PORTFOLIO_CONFIG || {};

    const themeButton = document.querySelector(".theme-toggle");
    const openEye = document.querySelector(".eye-open");
    const closedEye = document.querySelector(".eye-closed");
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;


    // ==========================================
    // 1. RESTORE SAVED THEME
    // ==========================================

    try {

      const savedTheme = localStorage.getItem(
        "aiza-portfolio-theme"
      );

      const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;

      if (savedTheme === "dark" || savedTheme === "light") {

        root.dataset.theme = savedTheme;

      } else {

        root.dataset.theme = systemPrefersDark
          ? "dark"
          : "light";

      }

    } catch {

      root.dataset.theme = "light";

    }

    root.classList.add("js-enabled");


    // ==========================================
    // 2. MAP VARIABLES
    // ==========================================

    let mapInstance = null;
    let mapTileLayer = null;

    const mapMarkers = [];


    // ==========================================
    // 3. THEME CONTROL
    // ==========================================

    function updateThemeControl() {

      const isDark = root.dataset.theme === "dark";

      // Update eye icons.
      openEye?.classList.toggle(
        "is-active",
        !isDark
      );

      closedEye?.classList.toggle(
        "is-active",
        isDark
      );


      // Update button accessibility.
      if (themeButton) {

        themeButton.setAttribute(
          "aria-pressed",
          String(isDark)
        );

        themeButton.setAttribute(
          "aria-label",
          isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
        );

        themeButton.title = isDark
          ? "Dark mode"
          : "Light mode";

      }


      // Update browser theme color.
      if (themeMeta) {

        themeMeta.content = isDark
          ? "#17191c"
          : "#f7f5f1";

      }

    }


    // ==========================================
    // 4. OPENSTREETMAP TILE LAYER
    // NO API KEY REQUIRED
    // ==========================================

    function refreshMapTiles() {

      if (!mapInstance || !window.L) {
        return;
      }

      /*
       * Direct OpenStreetMap standard tiles.
       *
       * No Google Maps.
       * No CARTO.
       * No Mapbox.
       * No API key.
       */

      if (!mapTileLayer) {

        mapTileLayer = window.L.tileLayer(
          "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            maxZoom: 19,

            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>'
          }

        ).addTo(mapInstance);

      }


      // Update marker colors when the theme changes.
      mapMarkers.forEach((marker) => {

        marker.setStyle({

          fillColor:
            root.dataset.theme === "dark"
              ? "#efa8b8"
              : "#9f5366"

        });

      });


      // Refresh map dimensions.
      window.requestAnimationFrame(() => {

        mapInstance?.invalidateSize();

      });

    }


    // ==========================================
    // 5. APPLY THEME
    // ==========================================

    function applyTheme(theme, animate = false) {

      // Only allow valid theme values.
      const selectedTheme =
        theme === "dark" ? "dark" : "light";

      // Update HTML theme attribute.
      root.dataset.theme = selectedTheme;

      // Update icons and browser color.
      updateThemeControl();

      // Update map marker colors.
      refreshMapTiles();


      // Add transition animation.
      if (
        animate &&
        !reducedMotion &&
        document.body
      ) {

        document.body.classList.remove(
          "theme-transition"
        );

        void document.body.offsetWidth;

        document.body.classList.add(
          "theme-transition"
        );

      }

    }


    // Apply restored theme immediately.
    applyTheme(root.dataset.theme);


    // ==========================================
    // 6. THEME BUTTON CLICK
    // ==========================================

    themeButton?.addEventListener("click", () => {

      const nextTheme =
        root.dataset.theme === "dark"
          ? "light"
          : "dark";


      // Save preference.
      try {

        localStorage.setItem(
          "aiza-portfolio-theme",
          nextTheme
        );

      } catch {

        // Theme still works if storage is unavailable.

      }


      // Apply selected theme.
      applyTheme(nextTheme, true);

    });


    // ==========================================
    // 7. REMOVE THEME ANIMATION
    // ==========================================

    document.body.addEventListener(
      "animationend",
      (event) => {

        if (event.animationName === "theme-flash") {

          document.body.classList.remove(
            "theme-transition"
          );

        }

      }
    );


    // ==========================================
    // 8. PROFILE IMAGE FALLBACK
    // ==========================================

    const profilePhoto = document.getElementById(
      "profile-photo"
    );

    profilePhoto?.addEventListener("error", () => {

      if (
        !profilePhoto.src.includes(
          "profile-placeholder.svg"
        )
      ) {

        profilePhoto.src =
          "images/profile-placeholder.svg";

      }

    });


    // ==========================================
    // 9. MOBILE NAVIGATION
    // ==========================================

    const menuButton = document.querySelector(
      ".menu-toggle"
    );

    const nav = document.querySelector(
      ".main-nav"
    );

    const navLinks = [
      ...document.querySelectorAll(
        '.main-nav a[href^="#"]'
      )
    ];


    // Open and close mobile menu.
    menuButton?.addEventListener("click", () => {

      const isOpen =
        nav?.classList.toggle("open") ?? false;

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuButton.textContent =
        isOpen ? "Close" : "Menu";

    });


    // Close menu after selecting a section.
    navLinks.forEach((link) => {

      link.addEventListener("click", () => {

        nav?.classList.remove("open");

        menuButton?.setAttribute(
          "aria-expanded",
          "false"
        );

        if (menuButton) {
          menuButton.textContent = "Menu";
        }

      });

    });


    // ==========================================
    // 10. AUTOMATIC COPYRIGHT YEAR
    // ==========================================

    document.querySelectorAll("[data-year]").forEach(
      (element) => {

        element.textContent =
          new Date().getFullYear();

      }
    );


    // ==========================================
    // 11. SCROLL REVEAL AND SKILL ANIMATIONS
    // ==========================================

    // Include skill cards so their counters and
    // progress bars are properly animated.
    const revealItems = document.querySelectorAll(
      ".reveal, .hobby-card, .skill-card"
    );

    const skillCards = document.querySelectorAll(
      ".skill-card"
    );


    // Animate skill percentages.
    function animateSkillCard(
      card,
      useMotion = !reducedMotion
    ) {

      if (card.classList.contains("is-animated")) {
        return;
      }

      card.classList.add("is-animated");


      card.querySelectorAll(
        ".skill-percent[data-target]"
      ).forEach((counter) => {

        const target = Number(
          counter.dataset.target
        );

        if (!Number.isFinite(target)) {
          return;
        }


        // Show final percentage without animation.
        if (!useMotion) {

          counter.textContent = `${target}%`;

          return;

        }


        const duration = 950;
        const startTime = performance.now();

        counter.textContent = "0%";


        function updateCounter(currentTime) {

          const progress = Math.min(
            1,
            (currentTime - startTime) / duration
          );

          const easedProgress =
            1 - Math.pow(1 - progress, 3);

          counter.textContent =
            `${Math.round(target * easedProgress)}%`;


          if (progress < 1) {

            window.requestAnimationFrame(
              updateCounter
            );

          } else {

            counter.textContent =
              `${target}%`;

          }

        }


        window.requestAnimationFrame(
          updateCounter
        );

      });

    }


    // Observe elements entering the screen.
    if (
      "IntersectionObserver" in window &&
      !reducedMotion
    ) {

      const revealObserver = new IntersectionObserver(
        (entries) => {

          entries.forEach((entry) => {

            if (!entry.isIntersecting) {
              return;
            }

            entry.target.classList.add("visible");


            // Animate skill cards when visible.
            if (
              entry.target.matches(".skill-card")
            ) {

              animateSkillCard(entry.target);

            }


            revealObserver.unobserve(entry.target);

          });

        },

        {
          threshold: 0.12,
          rootMargin: "0px 0px -35px 0px"
        }
      );


      revealItems.forEach((item) => {

        revealObserver.observe(item);

      });

    } else {

      // Display everything immediately if reduced motion
      // is enabled or IntersectionObserver is unavailable.
      revealItems.forEach((item) => {

        item.classList.add("visible");

      });

      skillCards.forEach((card) => {

        animateSkillCard(card, false);

      });

    }


    // ==========================================
    // 12. ACTIVE NAVIGATION SECTION
    // ==========================================

    const observedSections = navLinks

      .map((link) => {

        return document.querySelector(
          link.getAttribute("href")
        );

      })

      .filter(Boolean);


    if ("IntersectionObserver" in window) {

      const sectionObserver = new IntersectionObserver(
        (entries) => {

          const visible = entries

            .filter((entry) => entry.isIntersecting)

            .sort(
              (a, b) =>
                b.intersectionRatio - a.intersectionRatio
            )[0];


          if (!visible) {
            return;
          }


          navLinks.forEach((link) => {

            const isActive =
              link.getAttribute("href") ===
              `#${visible.target.id}`;


            link.classList.toggle(
              "active",
              isActive
            );


            if (isActive) {

              link.setAttribute(
                "aria-current",
                "location"
              );

            } else {

              link.removeAttribute(
                "aria-current"
              );

            }

          });

        },

        {
          rootMargin: "-25% 0px -60% 0px",
          threshold: [0, 0.1, 0.25, 0.5]
        }

      );


      observedSections.forEach((section) => {

        sectionObserver.observe(section);

      });

    }


    // ==========================================
    // 13. SCROLL PROGRESS BAR
    // ==========================================

    const progressBar = document.getElementById(
      "scroll-progress-bar"
    );

    let scrollUpdatePending = false;


    function updateScrollProgress() {

      const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;


      const progress =
        scrollableHeight > 0
          ? (window.scrollY / scrollableHeight) * 100
          : 0;


      if (progressBar) {

        progressBar.style.width =
          `${Math.min(100, Math.max(0, progress))}%`;

      }

      scrollUpdatePending = false;

    }


    // Optimize scroll event using requestAnimationFrame.
    window.addEventListener(
      "scroll",
      () => {

        if (scrollUpdatePending) {
          return;
        }

        window.requestAnimationFrame(
          updateScrollProgress
        );

        scrollUpdatePending = true;

      },

      { passive: true }
    );


    updateScrollProgress();


    // ==========================================
    // 14. CONTACT INFORMATION
    // ==========================================

    const configuredEmail = String(
      config.email || ""
    ).trim();


    const emailIsReady =
      configuredEmail &&
      !configuredEmail.includes(
        "YOUR_GMAIL_ADDRESS"
      );


    const emailLink = document.getElementById(
      "contact-email-link"
    );

    const emailText = document.getElementById(
      "contact-email-text"
    );

    const githubLink = document.getElementById(
      "contact-github-link"
    );

    const githubText = document.getElementById(
      "contact-github-text"
    );

    const formNote = document.getElementById(
      "form-note"
    );


    // Set email address.
    if (
      emailIsReady &&
      emailLink &&
      emailText
    ) {

      emailLink.href =
        `mailto:${configuredEmail}`;

      emailText.textContent =
        configuredEmail;

    }


    // Set GitHub profile.
    if (
      githubLink &&
      githubText &&
      config.githubProfileUrl
    ) {

      githubLink.href =
        config.githubProfileUrl;

      githubText.textContent =
        config.githubProfileUrl.replace(
          /^https?:\/\//,
          ""
        );

    }


    // Set GitHub repository.
    const repoLink = document.querySelector(
      ".github-repo-link"
    );


    if (
      repoLink &&
      config.githubRepositoryUrl
    ) {

      repoLink.href =
        config.githubRepositoryUrl;

    }


    // ==========================================
    // 15. CONTACT FORM
    // ==========================================

    const contactForm = document.querySelector(
      "#contact-form"
    );


    contactForm?.addEventListener(
      "submit",
      (event) => {

        event.preventDefault();


        if (!emailIsReady) {

          if (formNote) {

            formNote.textContent =
              "Add your email address in js/config.js first.";

          }

          return;

        }


        const data = new FormData(contactForm);


        const senderName = String(
          data.get("name") || ""
        ).trim();

        const senderEmail = String(
          data.get("email") || ""
        ).trim();

        const message = String(
          data.get("message") || ""
        ).trim();


        const subject = encodeURIComponent(
          `Portfolio message from ${senderName}`
        );


        const body = encodeURIComponent(
          `Name: ${senderName}\nEmail: ${senderEmail}\n\n${message}`
        );


        // Open visitor's default email application.
        window.location.href =
          `mailto:${configuredEmail}?subject=${subject}&body=${body}`;

      }
    );


    // ==========================================
    // 16. OPENSTREETMAP INITIALIZATION
    // ==========================================

    const mapElement = document.getElementById(
      "contact-map"
    );


    if (mapElement && window.L) {

      /*
       * Initialize Leaflet.
       * Uses standard OpenStreetMap tiles.
       * No API key or token required.
       */

      mapInstance = window.L.map(
        mapElement,
        {
          scrollWheelZoom: false,

          zoomControl: true,

          zoomControlOptions: {
            position: "topright"
          }
        }
      );


      // Load OpenStreetMap tiles.
      refreshMapTiles();


      // ==========================================
      // 17. MAP LOCATIONS
      // ==========================================

      const locations = [

        {
          name: "My Home",

          coordinates: [8.335810105478313, 124.73769283406158],

          details:
            "Poblacion, Libona, Bukidnon. My Home."
        },

        {
          name: "Northern Bukidnon State College (NBSC)",

          coordinates: [8.360267345945015, 124.86815973434554],

          details:
            "Sitio Kihare, Tankulan, Manolo Fortich, Bukidnon."
        },

        {
          name: "Jollibee Manolo Fortich",

          coordinates: [8.3674375, 124.865390625],

          details:
            "Jollibee branch in the Manolo Fortich town-centre area."
        },

        {
          name: "Immaculate Conception Church",

          coordinates: [8.36855, 124.86583],

          details:
            "Manolo Fortich, Bukidnon."
        },

        {
          name: "Manolo Fortich Municipal Police Station",

          coordinates: [8.36954, 124.86806],

          details:
            "Sayre Highway area, Manolo Fortich, Bukidnon."
        },

        {
          name: "Manolo Fortich Fire Station",

          coordinates: [8.36935, 124.86795],

          details:
            "Manolo Fortich, Bukidnon."
        },

        {
          name: "Manolo Fortich Municipal Hall",

          coordinates: [8.37173, 124.85643],

          details:
            "Sayre Highway, Tankulan, Manolo Fortich, Bukidnon."
        },

        {
          name: "Manolo Fortich Public Market",

          coordinates: [8.36571, 124.865],

          details:
            "Manolo Fortich, Bukidnon."
        },

        {
          name: "Manolo Fortich Central Station",

          coordinates: [8.36628, 124.86506],

          details:
            "Public transport terminal, Manolo Fortich, Bukidnon."
        },

        {
          name: "Manolo Fortich Gymnasium",

          coordinates: [8.36842, 124.86674],

          details:
            "Sports venue in Manolo Fortich, Bukidnon."
        },

        {
          name: "Libona Municipal Hall",

          coordinates: [8.33297, 124.74854],

          details:
            "Poblacion, Libona, Bukidnon."
        },

        {
          name: "Libona Rural Health Unit (RHU)",

          coordinates: [8.33393, 124.74163],

          details:
            "Poblacion, Libona, Bukidnon."
        },

        {
          name: "Libona Central School",

          coordinates: [8.33448, 124.74017],

          details:
            "Poblacion, Libona, Bukidnon."
        },

      ];


      // ==========================================
      // 18. ADD MAP MARKERS
      // ==========================================

      const markerBounds = [];


      locations.forEach((location, index) => {

        const marker = window.L.circleMarker(
          location.coordinates,
          {
            radius: index === 0 ? 9 : 7,

            color: "#ffffff",

            weight: 2,

            fillColor:
              root.dataset.theme === "dark"
                ? "#ff0000"
                : "#9f5366",

            fillOpacity: 1
          }
        ).addTo(mapInstance);


        // Create popup safely using DOM elements.
        const popupContent =
          document.createElement("div");

        const popupTitle =
          document.createElement("strong");

        popupTitle.textContent =
          location.name;


        const popupDetails =
          document.createElement("p");

        popupDetails.textContent =
          location.details;


        popupContent.appendChild(popupTitle);
        popupContent.appendChild(popupDetails);


        marker.bindPopup(popupContent);


        mapMarkers.push(marker);

        markerBounds.push(
          location.coordinates
        );

      });


      // ==========================================
      // 19. MAP VIEW SETTINGS
      // ==========================================

      mapInstance.fitBounds(
        markerBounds,
        {
          padding: [30, 30],
          maxZoom: 12
        }
      );


      // Add scale control.
      window.L.control.scale({
        imperial: false
      }).addTo(mapInstance);


      // Enable scroll zoom when visitor clicks map.
      mapInstance.on("click", () => {

        mapInstance.scrollWheelZoom.enable();

      });


    } else if (mapElement) {

      // Leaflet did not load.
      mapElement.textContent =
        "The map could not load. Please check your internet connection and make sure Leaflet is included in your HTML.";

      mapElement.classList.add(
        "map-unavailable"
      );

    }

  }


  // ==========================================
  // START PORTFOLIO
  // ==========================================

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializePortfolio,
      { once: true }
    );

  } else {

    initializePortfolio();

  }

})();
