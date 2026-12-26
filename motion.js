
(function () {
  "use strict";

  var reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  var isFinePointer = window.matchMedia(
    "(pointer: fine)"
  ).matches;

  // ==========================================
  // 1. SCROLL PROGRESS BAR
  // ==========================================

  var progress = document.querySelector(".progres");

  function updateProgress() {
    if (!progress) return;

    var pageHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    var percentage =
      pageHeight > 0 ? window.scrollY / pageHeight : 0;

    progress.style.transform =
      "scaleX(" + Math.min(Math.max(percentage, 0), 1) + ")";
  }

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  window.addEventListener("resize", updateProgress);
  updateProgress();


  // ==========================================
  // 2. SCROLL REVEAL
  // Mulai dari About sampai Contact
  // ==========================================

  var revealTargets = [
    ".judul-bagian",
    ".kartu",
    ".kartu-sertifikat",
    ".linimasa li",
    ".fakta li",
    ".jenis-uji",
    ".langkah",
    ".angka",
    ".skill-kelompok",
    ".tabel-wadah",
    ".panel",
    ".kotak-kode",
    ".qa-kepala",
    ".proyek",
    ".kartu-proyek",
    ".kontak",
    ".sosial"
  ];

  var revealElements = document.querySelectorAll(
    revealTargets.join(",")
  );

  if (!reducedMotion && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("tampil");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(function (element, index) {
      element.classList.add("muncul");

      element.style.transitionDelay =
        Math.min((index % 5) * 80, 320) + "ms";

      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(function (element) {
      element.classList.add("tampil");
    });
  }


  // ==========================================
  // 3. ANIMASI ANGKA STATISTIK
  // ==========================================

  var numberElements = document.querySelectorAll(".angka b");

  function animateNumber(element) {
    var originalText = element.textContent.trim();
    var finalNumber = parseInt(originalText, 10);

    if (isNaN(finalNumber)) return;

    var startTime = null;
    var duration = 1100;

    function count(timestamp) {
      if (!startTime) startTime = timestamp;

      var progressValue = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      var eased = 1 - Math.pow(1 - progressValue, 3);

      element.textContent = Math.round(
        finalNumber * eased
      );

      if (progressValue < 1) {
        requestAnimationFrame(count);
      } else {
        element.textContent = originalText;
      }
    }

    element.textContent = "0";
    requestAnimationFrame(count);
  }

  if (!reducedMotion && "IntersectionObserver" in window) {
    var numberObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          observer.unobserve(entry.target);
          animateNumber(entry.target);
        });
      },
      { threshold: 0.6 }
    );

    numberElements.forEach(function (element) {
      numberObserver.observe(element);
    });
  }


  // ==========================================
  // 4. EFEK HOVER KARTU
  // ==========================================

  if (!reducedMotion && isFinePointer) {
    var cards = document.querySelectorAll(
      ".kartu, .kartu-sertifikat, .proyek, .kartu-proyek, .panel"
    );

    cards.forEach(function (card) {
      card.addEventListener("pointerenter", function () {
        card.classList.add("sedang-hover");
      });

      card.addEventListener("pointerleave", function () {
        card.classList.remove("sedang-hover");
      });
    });
  }


  // ==========================================
  // 5. FOTO PROFIL MENGIKUTI POINTER
  // Gambar dan bentuk bulat tetap dipertahankan
  // ==========================================

  var hero = document.querySelector(".hero");
  var profilePhoto = document.querySelector(".hero-foto img");

  if (
    !reducedMotion &&
    isFinePointer &&
    hero &&
    profilePhoto
  ) {
    hero.addEventListener("pointermove", function (event) {
      var rect = hero.getBoundingClientRect();

      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;

      profilePhoto.style.transform =
        "translate(" +
        (x * 8).toFixed(1) +
        "px, " +
        (y * 8).toFixed(1) +
        "px)";
    });

    hero.addEventListener("pointerleave", function () {
      profilePhoto.style.transform = "";
    });
  }


  // ==========================================
  // 6. NAVBAR SHADOW SAAT SCROLL
  // ==========================================

  var navbar = document.querySelector(
    "header, .navbar, nav"
  );

  function updateNavbar() {
    if (!navbar) return;

    navbar.classList.toggle(
      "navbar-scroll",
      window.scrollY > 30
    );
  }

  window.addEventListener("scroll", updateNavbar, {
    passive: true
  });

  updateNavbar();


  // ==========================================
  // 7. TOMBOL KEMBALI KE ATAS
  // ==========================================

  var backToTop = document.querySelector(
    "#backToTop, .back-to-top, .ke-atas"
  );

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
      });
    });
  }


  // ==========================================
  // 8. AKTIVITAS NAVIGASI BAGIAN
  // ==========================================

  var sections = document.querySelectorAll(
    "main section[id], section[id]"
  );

  var navLinks = document.querySelectorAll(
    'nav a[href^="#"], header a[href^="#"]'
  );

  if ("IntersectionObserver" in window && sections.length) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          navLinks.forEach(function (link) {
            var active =
              link.getAttribute("href") ===
              "#" + entry.target.id;

            link.classList.toggle("aktif", active);
          });
        });
      },
      {
        threshold: 0,
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }


  // ==========================================
  // 9. SMOOTH SCROLL NAVIGASI
  // ==========================================

  document.querySelectorAll('a[href^="#"]').forEach(
    function (link) {
      link.addEventListener("click", function (event) {
        var targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        var target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start"
        });
      });
    }
  );


  // ==========================================
  // 10. TERMINAL / KODE ANIMATION
  // ==========================================

  var terminalLines = document.querySelectorAll(
    ".terminal-line, .baris-terminal"
  );

  if (!reducedMotion && "IntersectionObserver" in window) {
    var terminalObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          terminalLines.forEach(function (line, index) {
            line.style.transitionDelay =
              index * 100 + "ms";

            line.classList.add("tampil");
          });

          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );

    var terminal = document.querySelector(
      ".terminal, .kotak-kode"
    );

    if (terminal) terminalObserver.observe(terminal);
  }

})();
