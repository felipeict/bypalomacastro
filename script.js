/**
 * BY PALOMA CASTRO - LANDING PAGE INTERACTIONS
 * JavaScript minimalista para interactividad esencial
 */

// =========================================
// INICIALIZACIÓN
// =========================================

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initMobileMenu();
  initHeroParallax();
  initLazyLoad();
  initBeforeAfterSliders();
  // initResultsSlider(); // Desactivado: ahora usa scroll horizontal nativo
  initBenefitsSlider();
  initTestimonials();
  initFAQ();
  initScrollReveal();
  initSmoothScroll();
  initScrollIndicator();
  initAboutModal();
  initServiceFlip();
});

// =========================================
// FLIP 3D CARDS SERVICIOS
// =========================================
function initServiceFlip() {
  document.querySelectorAll(".service-flip").forEach((card) => {
    const moreBtns = card.querySelectorAll(".cta-more-info");
    moreBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        card.classList.toggle("flipped");
      });
    });
  });
}

// =========================================
// HEADER STICKY
// =========================================

function initHeader() {
  const header = document.getElementById("header");
  if (!header) return;

  let lastScroll = 0;

  window.addEventListener(
    "scroll",
    () => {
      const currentScroll = window.pageYOffset;

      // Añadir clase sticky después de 100px
      if (currentScroll > 100) {
        header.classList.add("sticky");
      } else {
        header.classList.remove("sticky");
      }

      lastScroll = currentScroll;
    },
    { passive: true },
  );
}

// =========================================
// MENU MOBILE (HAMBURGUESA)
// =========================================

function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navMobile = document.getElementById("navMobile");
  const navLinks = document.querySelectorAll(".nav-link-mobile");

  if (!menuToggle || !navMobile) return;

  // Toggle menu
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navMobile.classList.toggle("active");
    document.body.classList.toggle("menu-open");
  });

  // Cerrar al hacer click en link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      navMobile.classList.remove("active");
      document.body.classList.remove("menu-open");
    });
  });
}

// =========================================
// HERO PARALLAX (Scale suave)
// =========================================

function initHeroParallax() {
  const heroBg = document.querySelector(".hero-bg");
  if (!heroBg) return;

  window.addEventListener(
    "scroll",
    () => {
      const scrolled = window.pageYOffset;
      const heroHeight = document.querySelector(".hero").offsetHeight;

      if (scrolled < heroHeight) {
        // Scale muy sutil (1 a 1.1)
        const scale = 1 + scrolled * 0.0001;
        heroBg.style.transform = `scale(${Math.min(scale, 1.1)})`;
      }
    },
    { passive: true },
  );
}

// =========================================
// LAZY LOADING DE IMÁGENES
// =========================================

function initLazyLoad() {
  if ("IntersectionObserver" in window) {
    const lazyImages = document.querySelectorAll("img.lazy");

    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add("loaded");
          img.classList.remove("lazy");
          observer.unobserve(img);
        }
      });
    });

    lazyImages.forEach((img) => imageObserver.observe(img));
  } else {
    // Fallback para navegadores antiguos
    const lazyImages = document.querySelectorAll("img.lazy");
    lazyImages.forEach((img) => {
      img.src = img.dataset.src;
      img.classList.add("loaded");
    });
  }
}

// =========================================
// BEFORE/AFTER COMPARISON SLIDERS
// =========================================

function initBeforeAfterSliders() {
  const comparisonItems = document.querySelectorAll(".comparison-item");

  if (!comparisonItems.length) return;

  comparisonItems.forEach((item) => {
    const container = item.querySelector(".comparison-image-wrapper");
    const beforeImage = item.querySelector(".comparison-before");
    const sliderLine = item.querySelector(".comparison-slider-line");
    const handle = item.querySelector(".comparison-slider-handle");

    if (!container || !beforeImage || !sliderLine || !handle) return;

    let isDragging = false;
    let touchStartX = 0;
    let touchStartY = 0;

    // Función para actualizar la posición
    function updateSliderPosition(x) {
      const rect = container.getBoundingClientRect();
      const offsetX = x - rect.left;
      const percentage = Math.max(
        0,
        Math.min(100, (offsetX / rect.width) * 100),
      );

      // Actualizar clip-path de la imagen before
      beforeImage.style.clipPath = `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`;

      // Actualizar posición de la línea
      sliderLine.style.left = `${percentage}%`;
    }

    // Mouse events (solo desktop)
    if (window.innerWidth >= 768) {
      container.addEventListener("mousedown", (e) => {
        isDragging = true;
        updateSliderPosition(e.clientX);
        container.style.cursor = "ew-resize";
      });

      document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        e.preventDefault();
        updateSliderPosition(e.clientX);
      });

      document.addEventListener("mouseup", () => {
        if (isDragging) {
          isDragging = false;
          container.style.cursor = "";
        }
      });
    }

    // Touch events mejorados para mobile
    let scrollContainer = null;

    container.addEventListener(
      "touchstart",
      (e) => {
        const touch = e.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
        isDragging = false;

        // Encontrar el contenedor con scroll
        scrollContainer = item.closest(".results-slider");
      },
      { passive: true },
    );

    container.addEventListener(
      "touchmove",
      (e) => {
        const touch = e.touches[0];
        const deltaX = Math.abs(touch.clientX - touchStartX);
        const deltaY = Math.abs(touch.clientY - touchStartY);

        // Solo activar slider si movimiento es más horizontal que vertical
        if (deltaX > deltaY && deltaX > 10) {
          // Prevenir scroll del contenedor padre
          e.preventDefault();
          e.stopPropagation();

          isDragging = true;

          // Deshabilitar scroll del contenedor mientras arrastramos
          if (scrollContainer) {
            scrollContainer.style.overflowX = "hidden";
          }

          updateSliderPosition(touch.clientX);
        }
      },
      { passive: false }, // Cambiado a false para poder usar preventDefault
    );

    container.addEventListener("touchend", () => {
      isDragging = false;

      // Reactivar scroll del contenedor
      if (scrollContainer) {
        scrollContainer.style.overflowX = "auto";
      }
    });

    container.addEventListener("touchcancel", () => {
      isDragging = false;

      // Reactivar scroll del contenedor
      if (scrollContainer) {
        scrollContainer.style.overflowX = "auto";
      }
    });

    // Hover effect en el handle
    handle.addEventListener("mouseenter", () => {
      handle.style.transform = "translate(-50%, -50%) scale(1.1)";
    });

    handle.addEventListener("mouseleave", () => {
      if (!isDragging) {
        handle.style.transform = "translate(-50%, -50%) scale(1)";
      }
    });
  });
}

// =========================================
// SLIDER HORIZONTAL RESULTADOS (MOBILE)
// =========================================

function initResultsSlider() {
  const slider = document.querySelector(".results-slider");
  const items = document.querySelectorAll(".comparison-item");
  const prevBtn = document.querySelector(".slider-prev");
  const nextBtn = document.querySelector(".slider-next");
  const dotsContainer = document.querySelector(".slider-dots");

  if (!slider || items.length === 0) return;

  let currentIndex = 0;
  const totalSlides = items.length;

  // Crear dots
  items.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.classList.add("slider-dot");
    dot.setAttribute("aria-label", `Ir a imagen ${index + 1}`);
    if (index === 0) dot.classList.add("active");

    dot.addEventListener("click", () => {
      goToSlide(index);
    });

    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".slider-dot");

  function updateSlider() {
    // Mover slider
    const offset = -currentIndex * 100;
    slider.style.transform = `translateX(${offset}%)`;

    // Actualizar dots
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });

    // Actualizar botones
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === totalSlides - 1;
  }

  function goToSlide(index) {
    currentIndex = Math.max(0, Math.min(index, totalSlides - 1));
    updateSlider();
  }

  function nextSlide() {
    if (currentIndex < totalSlides - 1) {
      currentIndex++;
      updateSlider();
    }
  }

  function prevSlide() {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  }

  // Event listeners
  prevBtn.addEventListener("click", prevSlide);
  nextBtn.addEventListener("click", nextSlide);

  // Inicializar
  updateSlider();

  // Touch swipe (opcional, pero sin conflicto con comparador)
  let touchStartX = 0;
  let touchEndX = 0;

  slider.addEventListener(
    "touchstart",
    (e) => {
      // Solo capturar si el touch NO está sobre un handle del comparador
      if (e.target.closest(".comparison-slider-handle")) {
        return;
      }
      touchStartX = e.touches[0].clientX;
    },
    { passive: true },
  );

  slider.addEventListener(
    "touchend",
    (e) => {
      if (e.target.closest(".comparison-slider-handle")) {
        return;
      }
      touchEndX = e.changedTouches[0].clientX;
      handleSwipe();
    },
    { passive: true },
  );

  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (window.innerWidth >= 768) return;

    if (e.key === "ArrowLeft") {
      prevSlide();
    } else if (e.key === "ArrowRight") {
      nextSlide();
    }
  });

  // Reiniciar en desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      currentIndex = 0;
      updateSlider();
    }
  });
}

// =========================================
// SLIDER DE DIFERENCIADORES
// =========================================

// =========================================
// TABS DE BENEFICIOS
// =========================================

function initBenefitsSlider() {
  const tabs = document.querySelectorAll(".benefit-tab");
  const panels = document.querySelectorAll(".benefit-panel");

  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetTab = tab.dataset.tab;

      // Remover active de todos los tabs y panels
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));

      // Activar el tab y panel seleccionado
      tab.classList.add("active");
      const targetPanel = document.querySelector(`[data-panel="${targetTab}"]`);
      if (targetPanel) {
        targetPanel.classList.add("active");
      }
    });
  });
}

// =========================================
// CARRUSEL DE TESTIMONIOS
// =========================================

function initTestimonials() {
  const cards = document.querySelectorAll(".testimonial-card");
  const dots = document.querySelectorAll(".dot");

  if (!cards.length || !dots.length) return;

  let currentIndex = 0;
  const autoPlayInterval = 5000; // 5 segundos

  function showTestimonial(index) {
    // Ocultar todos
    cards.forEach((card) => card.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    // Mostrar seleccionado
    cards[index].classList.add("active");
    dots[index].classList.add("active");

    currentIndex = index;
  }

  // Click en dots
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showTestimonial(index);
      resetAutoPlay();
    });
  });

  // Auto-play
  let autoPlayTimer = setInterval(() => {
    const nextIndex = (currentIndex + 1) % cards.length;
    showTestimonial(nextIndex);
  }, autoPlayInterval);

  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % cards.length;
      showTestimonial(nextIndex);
    }, autoPlayInterval);
  }

  // Swipe touch para mobile
  let touchStartX = 0;
  let touchEndX = 0;

  const container = document.querySelector(".testimonials-container");

  container.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );

  container.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    },
    { passive: true },
  );

  function handleSwipe() {
    const swipeThreshold = 50;

    if (touchStartX - touchEndX > swipeThreshold) {
      // Swipe left - siguiente
      const nextIndex = (currentIndex + 1) % cards.length;
      showTestimonial(nextIndex);
      resetAutoPlay();
    }

    if (touchEndX - touchStartX > swipeThreshold) {
      // Swipe right - anterior
      const prevIndex = (currentIndex - 1 + cards.length) % cards.length;
      showTestimonial(prevIndex);
      resetAutoPlay();
    }
  }
}

// =========================================
// ACORDEÓN FAQ
// =========================================

function initFAQ() {
  const faqItems = document.querySelectorAll(".faq-item");

  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Cerrar todos los demás
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
        }
      });

      // Toggle actual
      if (isActive) {
        item.classList.remove("active");
      } else {
        item.classList.add("active");
      }
    });
  });
}

// =========================================
// SCROLL REVEAL (Animación al hacer scroll)
// =========================================

function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    ".benefit-card, .service-card, .gallery-item",
  );

  if (!revealElements.length) return;

  // Agregar clase reveal
  revealElements.forEach((el) => el.classList.add("reveal"));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

// =========================================
// SMOOTH SCROLL PARA ENLACES INTERNOS
// =========================================

function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");

      // Ignorar si es solo "#"
      if (href === "#") return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        const offsetTop = target.offsetTop - 20; // 20px de margen

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
}

// =========================================
// INDICADOR DE SCROLL (mostrar CTA flotante)
// =========================================

function initScrollIndicator() {
  const ctaFloating = document.querySelector(".cta-floating");

  if (!ctaFloating) return;

  let lastScroll = 0;
  const heroHeight = document.querySelector(".hero")?.offsetHeight || 600;

  window.addEventListener(
    "scroll",
    () => {
      const currentScroll = window.pageYOffset;

      // Mostrar CTA flotante después del hero
      if (currentScroll > heroHeight * 0.7) {
        document.body.classList.add("scrolled");
        ctaFloating.style.display = "flex";
      } else {
        document.body.classList.remove("scrolled");
        if (window.innerWidth < 768) {
          ctaFloating.style.display = "none";
        }
      }

      lastScroll = currentScroll;
    },
    { passive: true },
  );
}

// =========================================
// UTILIDADES
// =========================================

// Prefetch de WhatsApp al pasar mouse sobre CTAs (desktop)
if (window.innerWidth >= 768) {
  const whatsappLinks = document.querySelectorAll('a[href^="https://wa.me"]');

  whatsappLinks.forEach((link) => {
    link.addEventListener(
      "mouseenter",
      () => {
        const prefetchLink = document.createElement("link");
        prefetchLink.rel = "prefetch";
        prefetchLink.href = link.href;
        document.head.appendChild(prefetchLink);
      },
      { once: true },
    );
  });
}

// Logging simple de interacciones (opcional - remover en producción)
const DEBUG = false;

if (DEBUG) {
  console.log("✅ Landing Page By Paloma Castro inicializada");
  console.log("📱 Ancho de pantalla:", window.innerWidth);
  console.log(
    "🖼️ Imágenes lazy:",
    document.querySelectorAll("img.lazy").length,
  );
}

// =========================================
// PERFORMANCE OPTIMIZATION
// =========================================

// Marcar imágenes críticas como eager (hero)
const heroImages = document.querySelectorAll(".hero img");
heroImages.forEach((img) => {
  img.loading = "eager";
});

// Preload de fuentes críticas (ya está en HTML pero reforzamos)
if ("fonts" in document) {
  Promise.all([
    document.fonts.load("400 1em Cormorant Garamond"),
    document.fonts.load("400 1em Inter"),
  ]).then(() => {
    if (DEBUG) console.log("✅ Fuentes críticas cargadas");
  });
}

// =========================================
// MODAL ABOUT ME
// =========================================

function initAboutModal() {
  const btnKnowMore = document.getElementById("btnKnowMore");
  const btnCloseModal = document.getElementById("btnCloseModal");
  const modalOverlay = document.getElementById("modalAbout");

  if (!btnKnowMore || !modalOverlay) return;

  // Abrir modal
  btnKnowMore.addEventListener("click", () => {
    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevenir scroll del body
  });

  // Cerrar modal con botón X
  btnCloseModal.addEventListener("click", () => {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = ""; // Restaurar scroll
  });

  // Cerrar modal al hacer clic fuera de la card
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove("active");
      document.body.style.overflow = "";
    }
  });

  // Cerrar modal con tecla ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
      modalOverlay.classList.remove("active");
      document.body.style.overflow = "";
    }
  });
}
