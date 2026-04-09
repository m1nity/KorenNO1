(function () {
  const header = document.getElementById("site-header");
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");

  // скролл
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // моб меню
  hamburger.addEventListener("click", function () {
    const expanded = this.getAttribute("aria-expanded") === "true";
    this.setAttribute("aria-expanded", String(!expanded));
    mobileMenu.style.display = expanded ? "none" : "block";
    mobileMenu.setAttribute("aria-hidden", String(expanded));
  });

  // закрыть моб меню
  mobileMenu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      mobileMenu.style.display = "none";
      hamburger.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    }
  });

  // закрыть мобильное меню ресайз
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
      mobileMenu.style.display = "none";
      mobileMenu.setAttribute("aria-hidden", "true");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });

  // послуги поиск
  let activeTab = "all";

  window.setTab = function (cat, btn) {
    activeTab = cat;
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilters();
  };

  window.applyFilters = function () {
    const q = document
      .getElementById("services-search")
      .value.trim()
      .toLowerCase();
    const cards = document.querySelectorAll("#services-grid .service-card");
    let visible = 0;

    cards.forEach((card) => {
      const matchCat = activeTab === "all" || card.dataset.cat === activeTab;
      const matchQ =
        !q ||
        card
          .querySelector(".service-card-name")
          .textContent.toLowerCase()
          .includes(q);

      card.style.display = matchCat && matchQ ? "" : "none";
      if (matchCat && matchQ) visible++;
    });

    document.getElementById("services-empty").style.display =
      visible === 0 ? "block" : "none";
  };

  // Navigate to service category from nav dropdown
  window.scrollToCategory = function (cat) {
    // Activate matching tab
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.textContent.trim() === cat);
    });
    activeTab = cat;
    applyFilters();

    // Скролл
    setTimeout(function () {
      const el = document.getElementById("service-controls");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 50);

    // Close mobile menu
    mobileMenu.style.display = "none";
    hamburger.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
  };

  // фото карусель
  let carouselIdx = 0;
  const totalSlides = 6;

  function carouselRender() {
    document.getElementById("carouselTrack").style.transform =
      `translateX(-${carouselIdx * 100}%)`;
    document
      .querySelectorAll(".carousel-dot")
      .forEach((d, i) => d.classList.toggle("active", i === carouselIdx));
  }

  window.carouselMove = function (dir) {
    carouselIdx = (carouselIdx + dir + totalSlides) % totalSlides;
    carouselRender();
  };

  window.carouselGo = function (i) {
    carouselIdx = i;
    carouselRender();
  };

  setInterval(() => carouselMove(1), 4000);

  // отзывы карусель
  let reviewsIdx = 0;
  const totalReviews = 4;

  function reviewsRender() {
    document.getElementById("reviewsTrack").style.transform =
      `translateX(-${reviewsIdx * 100}%)`;
    document
      .querySelectorAll(".reviews-dot")
      .forEach((d, i) => d.classList.toggle("active", i === reviewsIdx));
  }

  window.reviewsMove = function (dir) {
    reviewsIdx = (reviewsIdx + dir + totalReviews) % totalReviews;
    reviewsRender();
  };

  window.reviewsGo = function (i) {
    reviewsIdx = i;
    reviewsRender();
  };

  setInterval(() => reviewsMove(1), 5000);
})();
