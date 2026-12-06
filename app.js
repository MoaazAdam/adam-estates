/**
 * Adam Estates — Interactive Landing Page Controller
 * Pure ES6+ Vanilla JavaScript (Zero external dependencies)
 */
'use strict';

/* ==========================================================================
   1. Units Catalog Data
   ========================================================================== */
const UNITS_DATA = [
  {
    id: 'ae-apt-101',
    code: 'AE-A101',
    title: 'Lagoon View Residence',
    category: 'apartment',
    categoryLabel: 'Luxury Apartment',
    area: 145,
    bedrooms: 2,
    bathrooms: 2,
    price: 4200000,
    floor: '2nd Floor',
    finishing: 'Full Hotel-Grade Finishing',
    delivery: '2027',
    image: 'assets/images/unit-apartment.jpg',
    description:
      'A refined contemporary apartment with direct views over the crystal lagoons and green promenade, featuring a spacious terrace and sound- and heat-insulated panoramic windows.',
    features: [
      'Energy-efficient central air conditioning',
      'Smart Home automation readiness',
      'Dedicated underground parking slot',
    ],
  },
  {
    id: 'ae-apt-204',
    code: 'AE-A204',
    title: 'Corner Three-Bedroom Apartment',
    category: 'apartment',
    categoryLabel: 'Luxury Apartment',
    area: 195,
    bedrooms: 3,
    bathrooms: 3,
    price: 5800000,
    floor: '4th Floor',
    finishing: 'Full Hotel-Grade Finishing',
    delivery: '2027',
    image: 'assets/images/unit-apartment-2.jpg',
    description:
      'A signature corner residence offering dual-aspect natural ventilation and privacy, complete with a master suite, walk-in dressing room, and European-style open kitchen.',
    features: [
      'Open view of the central park',
      'En-suite maid’s room',
      'High-speed panoramic elevators',
    ],
  },
  {
    id: 'ae-dup-301',
    code: 'AE-D301',
    title: 'Private Garden Duplex',
    category: 'duplex',
    categoryLabel: 'Duplex',
    area: 260,
    bedrooms: 4,
    bathrooms: 4,
    price: 8900000,
    floor: 'Ground + 1st (75 m² Garden)',
    finishing: 'Full Hotel-Grade Finishing',
    delivery: '2027',
    image: 'assets/images/unit-duplex.jpg',
    description:
      'A family duplex with a private entrance and walled landscaped garden, blending villa-like spaciousness with apartment convenience and a double-height reception area.',
    features: [
      'Private entrance & 75 m² landscaped garden',
      'Double-height reception ceiling',
      'Two dedicated underground parking slots',
    ],
  },
  {
    id: 'ae-dup-308',
    code: 'AE-D308',
    title: 'Sky Duplex with Panoramic Terrace',
    category: 'duplex',
    categoryLabel: 'Duplex',
    area: 295,
    bedrooms: 4,
    bathrooms: 4,
    price: 10400000,
    floor: 'Upper + Roof (60 m² Terrace)',
    finishing: 'Full Hotel-Grade Finishing',
    delivery: '2027',
    image: 'assets/images/unit-duplex-2.jpg',
    description:
      'Elevated panoramic vistas across Adam Estates, complemented by a private roof lounge designed for family gatherings and evening entertaining.',
    features: [
      'Private roof terrace with open views',
      'Separate upper-level family living room',
      'Superior thermal and acoustic insulation',
    ],
  },
  {
    id: 'ae-vil-401',
    code: 'AE-V401',
    title: 'Standalone Villa — Aurelia Model',
    category: 'villa',
    categoryLabel: 'Standalone Villa',
    area: 360,
    bedrooms: 5,
    bathrooms: 5,
    price: 14500000,
    floor: 'G + 1st + Roof (440 m² Land)',
    finishing: 'Core & Shell or Fully Finished',
    delivery: '2027',
    image: 'assets/images/unit-villa.jpg',
    description:
      'An independent villa with natural stone facades and warm bronze accents, surrounded by a private garden and bespoke pool for effortless relaxation and complete privacy.',
    features: [
      'Private swimming pool & wraparound garden',
      'Separate driver’s and maid’s quarters',
      'Private gated villa entrance',
    ],
  },
  {
    id: 'ae-vil-405',
    code: 'AE-V405',
    title: 'Standalone Villa — Solaris Model',
    category: 'villa',
    categoryLabel: 'Standalone Villa',
    area: 430,
    bedrooms: 6,
    bathrooms: 6,
    price: 17600000,
    floor: 'G + 1st + Roof (560 m² Land)',
    finishing: 'Core & Shell or Fully Finished',
    delivery: '2027',
    image: 'assets/images/unit-villa-2.jpg',
    description:
      'The flagship standalone villa at Adam Estates, positioned on a prime corner plot directly facing the crystal lagoon with expansive entertaining halls and an optional private elevator.',
    features: [
      'Direct frontage on the main crystal lagoon',
      'Infinity pool & shaded outdoor terrace',
      'Dedicated hybrid solar energy system',
    ],
  },
];

/* ==========================================================================
   2. Formatting & Utility Helpers
   ========================================================================== */
const numberFormatter = new Intl.NumberFormat('en-US');

/**
 * Format numeric EGP values cleanly for English UI.
 * @param {number} amount
 * @returns {string}
 */
function formatCurrency(amount) {
  return `${numberFormatter.format(Math.round(amount))} EGP`;
}

/**
 * Normalize Arabic-Indic digits (٠١٢...) to Western ASCII digits (012...).
 * @param {string} value
 * @returns {string}
 */
function normalizeArabicDigits(value) {
  return value.replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
}

/**
 * Derive the WebP sibling path for a local raster image.
 * @param {string} imagePath
 * @returns {string}
 */
function getWebpPath(imagePath) {
  return imagePath.replace(/\.(jpe?g|png)$/i, '.webp');
}

/**
 * Smooth-scroll to a target element by ID.
 * @param {string} selector
 */
function scrollToSection(selector) {
  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ==========================================================================
   3. Sticky Navigation & Mobile Drawer
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('top-header');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawerLinks = drawer.querySelectorAll('a');

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const openDrawer = () => {
    backdrop.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
      closeBtn.focus();
    });
  };

  const closeDrawer = () => {
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    setTimeout(() => {
      if (!drawer.classList.contains('is-open')) {
        backdrop.hidden = true;
      }
    }, 300);
  };

  toggleBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
      toggleBtn.focus();
    }
  });
}

/* ==========================================================================
   4. Scroll-Reveal & Animated KPI Counters (IntersectionObserver)
   ========================================================================== */
function initScrollReveal() {
  document.documentElement.classList.add('js');
  const revealElements = document.querySelectorAll('[data-reveal]');
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
}

function initKpiCounters() {
  const kpiStrip = document.getElementById('kpi-strip');
  if (!kpiStrip) return;

  const counters = kpiStrip.querySelectorAll('[data-counter]');
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hasAnimated = false;

  const setFinalValues = () => {
    counters.forEach((counter) => {
      if (counter.dataset.type === 'text') {
        counter.textContent = counter.dataset.final || '';
      } else {
        const target = Number(counter.dataset.target || 0);
        const suffix = counter.dataset.suffix || '';
        counter.textContent = `${target}${suffix}`;
      }
    });
  };

  if (prefersReducedMotion) {
    setFinalValues();
    return;
  }

  const animateCounters = () => {
    if (hasAnimated) return;
    hasAnimated = true;

    counters.forEach((counter) => {
      if (counter.dataset.type === 'text') {
        counter.textContent = counter.dataset.final || '';
        return;
      }

      const target = Number(counter.dataset.target || 0);
      const start = Number(counter.dataset.start || 0);
      const suffix = counter.dataset.suffix || '';
      const duration = 1200;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (target - start) * eased);
        counter.textContent = `${current}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    });
  };

  if (!('IntersectionObserver' in window)) {
    animateCounters();
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        animateCounters();
        obs.disconnect();
      }
    },
    { threshold: 0.25 }
  );

  observer.observe(kpiStrip);
}

/* ==========================================================================
   5. Interactive Units Showcase, Filter & Detail Modal
   ========================================================================== */
function createUnitCardElement(unit) {
  const article = document.createElement('article');
  article.className = 'unit-card';
  article.dataset.unitId = unit.id;

  article.innerHTML = `
    <div class="unit-media">
      <picture>
        <source srcset="${getWebpPath(unit.image)}" type="image/webp" />
        <img src="${unit.image}" alt="${unit.title} - ${unit.categoryLabel}" width="1200" height="896" loading="lazy" decoding="async" />
      </picture>
      <span class="unit-badge">${unit.categoryLabel}</span>
    </div>
    <div class="unit-body">
      <h3 class="unit-title">${unit.title}</h3>
      <div class="unit-meta">
        <span class="meta-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 8V4H8M20 8V4H16M4 16V20H8M20 16V20H16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>${unit.area} m²</span>
        </span>
        <span class="meta-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 7V18M3 14H21V18M21 14V11C21 9.9 20.1 9 19 9H11V14M7 11.5C7.8 11.5 8.5 10.8 8.5 10C8.5 9.2 7.8 8.5 7 8.5C6.2 8.5 5.5 9.2 5.5 10C5.5 10.8 6.2 11.5 7 11.5Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>${unit.bedrooms} Beds</span>
        </span>
        <span class="meta-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 12H20V15C20 17.2 18.2 19 16 19H8C5.8 19 4 17.2 4 15V12ZM7 12V6C7 4.9 7.9 4 9 4C10.1 4 11 4.9 11 6V7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>${unit.bathrooms} Baths</span>
        </span>
      </div>
      <div class="unit-price-row">
        <span class="price-label">Starting From</span>
        <strong class="price-value">${formatCurrency(unit.price)}</strong>
      </div>
      <div class="unit-actions">
        <button type="button" class="btn btn-outline" data-action="details" data-id="${unit.id}">
          Unit Details
        </button>
        <button type="button" class="btn btn-primary" data-action="calculate" data-id="${unit.id}">
          Calculate Plan
        </button>
      </div>
    </div>
  `;

  return article;
}

function initUnitsShowcase(calculatorApi, bookingApi) {
  const grid = document.getElementById('units-grid');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const countBadges = document.querySelectorAll('[data-count-for]');

  // Modal Elements
  const modal = document.getElementById('unit-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalWebp = document.getElementById('modal-unit-webp');
  const modalImg = document.getElementById('modal-unit-img');
  const modalCategory = document.getElementById('modal-unit-category');
  const modalCode = document.getElementById('modal-unit-code');
  const modalTitle = document.getElementById('modal-unit-title');
  const modalPrice = document.getElementById('modal-unit-price');
  const modalDesc = document.getElementById('modal-unit-desc');
  const modalSpecs = document.getElementById('modal-unit-specs');
  const modalFeatures = document.getElementById('modal-unit-features');
  const modalBookBtn = document.getElementById('modal-book-btn');
  const modalCalcBtn = document.getElementById('modal-calc-btn');

  let activeUnit = null;
  let lastFocusedTrigger = null;

  // Populate category count badges
  const counts = {
    all: UNITS_DATA.length,
    apartment: UNITS_DATA.filter((u) => u.category === 'apartment').length,
    duplex: UNITS_DATA.filter((u) => u.category === 'duplex').length,
    villa: UNITS_DATA.filter((u) => u.category === 'villa').length,
  };
  countBadges.forEach((badge) => {
    const key = badge.dataset.countFor;
    badge.textContent = counts[key] ?? 0;
  });

  const renderUnits = (filterKey) => {
    const filtered =
      filterKey === 'all'
        ? UNITS_DATA
        : UNITS_DATA.filter((unit) => unit.category === filterKey);

    grid.innerHTML = '';
    const fragment = document.createDocumentFragment();
    filtered.forEach((unit) => fragment.appendChild(createUnitCardElement(unit)));
    grid.appendChild(fragment);
  };

  const openModal = (unit, triggerEl) => {
    activeUnit = unit;
    lastFocusedTrigger = triggerEl || document.activeElement;

    if (modalWebp) {
      modalWebp.srcset = getWebpPath(unit.image);
    }
    modalImg.src = unit.image;
    modalImg.alt = `${unit.title} - ${unit.categoryLabel}`;
    modalCategory.textContent = unit.categoryLabel;
    modalCode.textContent = `Unit Code: ${unit.code}`;
    modalTitle.textContent = unit.title;
    modalPrice.textContent = formatCurrency(unit.price);
    modalDesc.textContent = unit.description;

    modalSpecs.innerHTML = `
      <div class="spec-box"><span>Built-up Area</span><strong>${unit.area} m²</strong></div>
      <div class="spec-box"><span>Beds / Baths</span><strong>${unit.bedrooms} Beds · ${unit.bathrooms} Baths</strong></div>
      <div class="spec-box"><span>Floor / Outdoor</span><strong>${unit.floor}</strong></div>
      <div class="spec-box"><span>Finishing & Delivery</span><strong>${unit.finishing} (${unit.delivery})</strong></div>
    `;

    modalFeatures.innerHTML = unit.features.map((feat) => `<li>${feat}</li>`).join('');

    modal.hidden = false;
    document.body.classList.add('no-scroll');
    modalCloseBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  };

  // Filter tab clicks
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((btn) => {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderUnits(tab.dataset.filter);
    });
  });

  // Event delegation on unit cards
  grid.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const unit = UNITS_DATA.find((u) => u.id === button.dataset.id);
    if (!unit) return;

    if (button.dataset.action === 'details') {
      openModal(unit, button);
    } else if (button.dataset.action === 'calculate') {
      calculatorApi.setPrice(unit.price);
      scrollToSection('#calculator');
    }
  });

  // Modal interactions
  modalCloseBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });

  modalCalcBtn.addEventListener('click', () => {
    if (!activeUnit) return;
    const price = activeUnit.price;
    closeModal();
    calculatorApi.setPrice(price);
    scrollToSection('#calculator');
  });

  modalBookBtn.addEventListener('click', () => {
    if (!activeUnit) return;
    const chosenUnit = activeUnit;
    closeModal();
    bookingApi.prefillUnit(chosenUnit);
    scrollToSection('#booking');
  });

  // Preserve pre-rendered cards on initial load; render only if empty
  if (grid.children.length === 0) {
    renderUnits('all');
  }
}

/* ==========================================================================
   6. Interactive Installment Calculator
   ========================================================================== */
function initCalculator(bookingApi) {
  const priceInput = document.getElementById('calc-price');
  const downInput = document.getElementById('calc-downpayment');
  const yearsInput = document.getElementById('calc-years');

  const priceDisplay = document.getElementById('calc-price-display');
  const downDisplay = document.getElementById('calc-downpayment-display');
  const yearsDisplay = document.getElementById('calc-years-display');

  const freqButtons = document.querySelectorAll('.freq-btn');
  const summaryLabel = document.getElementById('summary-installment-label');
  const summaryValue = document.getElementById('summary-installment-value');
  const summaryCount = document.getElementById('summary-installments-count');
  const summaryDown = document.getElementById('summary-downpayment-value');
  const summaryRemaining = document.getElementById('summary-remaining-value');
  const summaryYears = document.getElementById('summary-years-value');
  const bookPlanBtn = document.getElementById('book-plan-btn');

  let frequency = 'monthly'; // 'monthly' | 'quarterly'
  let latestPlan = {};

  /**
   * Paint LTR-aware progress fill on range slider track.
   * @param {HTMLInputElement} slider
   */
  const syncSliderTrack = (slider) => {
    const min = Number(slider.min);
    const max = Number(slider.max);
    const val = Number(slider.value);
    const percent = ((val - min) / (max - min)) * 100;
    // In LTR, 0% starts from the left side, so gradient goes "to right"
    slider.style.background = `linear-gradient(to right, #a67c37 ${percent}%, #e7e0d4 ${percent}%)`;
  };

  const updateCalculation = () => {
    const price = Number(priceInput.value);
    const downPercent = Number(downInput.value);
    const years = Number(yearsInput.value);

    const downAmount = price * (downPercent / 100);
    const remaining = price - downAmount;
    const periodsPerYear = frequency === 'monthly' ? 12 : 4;
    const totalInstallments = years * periodsPerYear;
    const installmentAmount = remaining / totalInstallments;

    priceDisplay.textContent = formatCurrency(price);
    downDisplay.textContent = `${downPercent}%`;
    yearsDisplay.textContent = `${years} Years`;

    summaryLabel.textContent =
      frequency === 'monthly' ? 'Monthly Installment' : 'Quarterly Installment';
    summaryValue.textContent = formatCurrency(installmentAmount);
    summaryCount.textContent = `Total of ${totalInstallments} equal interest-free installments`;

    summaryDown.textContent = formatCurrency(downAmount);
    summaryRemaining.textContent = formatCurrency(remaining);
    summaryYears.textContent = `${years} Years`;

    syncSliderTrack(priceInput);
    syncSliderTrack(downInput);
    syncSliderTrack(yearsInput);

    latestPlan = {
      price,
      downPercent,
      downAmount,
      remaining,
      years,
      frequencyLabel: frequency === 'monthly' ? 'Monthly' : 'Quarterly',
      installmentAmount,
    };
  };

  [priceInput, downInput, yearsInput].forEach((input) => {
    input.addEventListener('input', updateCalculation);
  });

  freqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      freqButtons.forEach((item) => {
        item.classList.remove('is-active');
        item.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      frequency = btn.dataset.freq;
      updateCalculation();
    });
  });

  bookPlanBtn.addEventListener('click', () => {
    bookingApi.prefillPlan(latestPlan);
    scrollToSection('#booking');
  });

  updateCalculation();

  return {
    setPrice(newPrice) {
      const clamped = Math.min(Math.max(newPrice, Number(priceInput.min)), Number(priceInput.max));
      priceInput.value = clamped;
      updateCalculation();
    },
  };
}

/* ==========================================================================
   7. Interactive FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqList = document.getElementById('faq-list');
  if (!faqList) return;

  faqList.addEventListener('click', (event) => {
    const trigger = event.target.closest('.faq-trigger');
    if (!trigger) return;

    const currentItem = trigger.closest('.faq-item');
    const isCurrentlyOpen = currentItem.classList.contains('is-open');

    // Close all items for clean single-focus reading
    faqList.querySelectorAll('.faq-item').forEach((item) => {
      item.classList.remove('is-open');
      const btn = item.querySelector('.faq-trigger');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });

    if (!isCurrentlyOpen) {
      currentItem.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
}

/* ==========================================================================
   8. Private Viewing & Brochure Request Form
   ========================================================================== */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  const successBox = document.getElementById('booking-success');
  const successMsg = document.getElementById('booking-success-message');
  const newBookingBtn = document.getElementById('new-booking-btn');

  const fullNameInput = document.getElementById('fullName');
  const phoneInput = document.getElementById('phone');
  const unitTypeSelect = document.getElementById('unitType');
  const visitDateInput = document.getElementById('visitDate');
  const notesInput = document.getElementById('notes');

  // Set minimum date to today
  const todayIso = new Date().toISOString().split('T')[0];
  visitDateInput.min = todayIso;

  const setFieldError = (input, errorId, message) => {
    const fieldWrapper = input.closest('.form-field');
    const errorEl = document.getElementById(errorId);
    if (message) {
      fieldWrapper.classList.add('has-error');
      errorEl.textContent = message;
      return false;
    }
    fieldWrapper.classList.remove('has-error');
    errorEl.textContent = '';
    return true;
  };

  const validateFullName = () => {
    const val = fullNameInput.value.trim();
    if (val.length < 3) {
      return setFieldError(fullNameInput, 'error-fullName', 'Please enter your full name (at least 3 characters).');
    }
    return setFieldError(fullNameInput, 'error-fullName', '');
  };

  const validatePhone = () => {
    const normalized = normalizeArabicDigits(phoneInput.value.trim()).replace(/[\s-]/g, '');
    const egyptianMobileRegex = /^01[0125][0-9]{8}$/;
    if (!egyptianMobileRegex.test(normalized)) {
      return setFieldError(
        phoneInput,
        'error-phone',
        'Please enter a valid 11-digit Egyptian mobile number starting with 01.'
      );
    }
    phoneInput.value = normalized;
    return setFieldError(phoneInput, 'error-phone', '');
  };

  const validateUnitType = () => {
    if (!unitTypeSelect.value) {
      return setFieldError(unitTypeSelect, 'error-unitType', 'Please select your preferred unit type.');
    }
    return setFieldError(unitTypeSelect, 'error-unitType', '');
  };

  const validateVisitDate = () => {
    if (!visitDateInput.value) {
      return setFieldError(visitDateInput, 'error-visitDate', 'Please select your preferred visit date.');
    }
    if (visitDateInput.value < todayIso) {
      return setFieldError(visitDateInput, 'error-visitDate', 'Please choose today or a future date.');
    }
    return setFieldError(visitDateInput, 'error-visitDate', '');
  };

  // Clear errors smoothly while typing
  fullNameInput.addEventListener('input', () => setFieldError(fullNameInput, 'error-fullName', ''));
  phoneInput.addEventListener('input', () => setFieldError(phoneInput, 'error-phone', ''));
  unitTypeSelect.addEventListener('change', () => setFieldError(unitTypeSelect, 'error-unitType', ''));
  visitDateInput.addEventListener('change', () => setFieldError(visitDateInput, 'error-visitDate', ''));

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isValid = [
      validateFullName(),
      validatePhone(),
      validateUnitType(),
      validateVisitDate(),
    ].every(Boolean);

    if (!isValid) return;

    const visitorName = fullNameInput.value.trim();
    const chosenType = unitTypeSelect.value;
    const chosenDate = visitDateInput.value;

    successMsg.textContent = `Welcome, ${visitorName}. Your private viewing request for a ${chosenType} on ${chosenDate} has been received. A senior property advisor will contact you shortly at ${phoneInput.value} to confirm your appointment and send the brochure.`;

    form.hidden = true;
    successBox.hidden = false;
  });

  newBookingBtn.addEventListener('click', () => {
    form.reset();
    successBox.hidden = true;
    form.hidden = false;
    fullNameInput.focus();
  });

  return {
    prefillPlan(plan) {
      notesInput.value = `Selected Payment Plan:\n• Unit Price: ${formatCurrency(plan.price)}\n• Down Payment (${plan.downPercent}%): ${formatCurrency(plan.downAmount)}\n• Duration: ${plan.years} Years (${plan.frequencyLabel})\n• Estimated Installment: ${formatCurrency(plan.installmentAmount)}`;
      if (successBox.hidden === false) {
        successBox.hidden = true;
        form.hidden = false;
      }
      fullNameInput.focus();
    },
    prefillUnit(unit) {
      unitTypeSelect.value = unit.categoryLabel;
      notesInput.value = `I would like to schedule a viewing for: ${unit.title} (${unit.code}) — ${unit.area} m², starting at ${formatCurrency(unit.price)}.`;
      if (successBox.hidden === false) {
        successBox.hidden = true;
        form.hidden = false;
      }
      fullNameInput.focus();
    },
  };
}

/* ==========================================================================
   9. Bootstrap Application
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initNavigation();
  initScrollReveal();
  initKpiCounters();

  const bookingApi = initBookingForm();
  const calculatorApi = initCalculator(bookingApi);
  initUnitsShowcase(calculatorApi, bookingApi);
  initFaqAccordion();
});
