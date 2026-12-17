/* B1_service — main interactions (vanilla JavaScript) */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var prefersReducedMotion = reduceMotionQuery.matches;

  /* ------------------------------------------------------------------------
     Header state
     ------------------------------------------------------------------------ */
  var header = document.getElementById('site-header');
  var mobileCallBar = document.querySelector('.mobile-call-bar');
  var scrollTicking = false;
  var scrolledState = null;
  var callBarState = null;

  function updateHeader() {
    if (header) {
      var isScrolled = window.scrollY > 24;
      if (isScrolled !== scrolledState) {
        scrolledState = isScrolled;
        header.classList.toggle('is-scrolled', isScrolled);
      }
    }

    if (mobileCallBar) {
      var showCallBar = window.scrollY > Math.min(window.innerHeight * 0.7, 520);
      if (showCallBar !== callBarState) {
        callBarState = showCallBar;
        mobileCallBar.classList.toggle('is-visible', showCallBar);
      }
    }

    scrollTicking = false;
  }

  if (header) {
    updateHeader();
    window.addEventListener('scroll', function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateHeader);
        scrollTicking = true;
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Mobile navigation drawer
     ------------------------------------------------------------------------ */
  var menu = document.getElementById('mobile-menu');
  var menuToggle = document.querySelector('[aria-controls="mobile-menu"]');
  var menuPanel = menu ? menu.querySelector('.mobile-menu__panel') : null;
  var menuCloseButtons = menu ? Array.prototype.slice.call(menu.querySelectorAll('[data-menu-close]')) : [];
  var menuLinks = menu ? Array.prototype.slice.call(menu.querySelectorAll('[data-menu-link]')) : [];
  var lastFocusedElement = null;
  var focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function openMenu() {
    if (!menu || !menuToggle) return;
    lastFocusedElement = document.activeElement;
    menu.removeAttribute('inert');
    menu.setAttribute('aria-hidden', 'false');
    menu.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'بستن منوی ناوبری');
    document.body.classList.add('menu-open');

    window.setTimeout(function () {
      var closeButton = menu.querySelector('.mobile-menu__close');
      if (closeButton) closeButton.focus({ preventScroll: true });
    }, 80);
  }

  function closeMenu(restoreFocus) {
    if (!menu || !menuToggle || !menu.classList.contains('is-open')) return;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'باز کردن منوی ناوبری');
    document.body.classList.remove('menu-open');
    menu.setAttribute('inert', '');

    if (restoreFocus !== false && lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus({ preventScroll: true });
    }
  }

  if (menu && menuToggle) {
    menuToggle.addEventListener('click', function () {
      if (menu.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menuCloseButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        closeMenu();
      });
    });

    menuLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (!menu.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key === 'Tab' && menuPanel) {
        var focusable = Array.prototype.slice.call(menuPanel.querySelectorAll(focusableSelector)).filter(function (element) {
          return element.offsetParent !== null;
        });
        if (!focusable.length) return;

        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1040) closeMenu(false);
    });
  }

  /* ------------------------------------------------------------------------
     Reveal-on-scroll animation
     ------------------------------------------------------------------------ */
  var revealElements = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  if (revealElements.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach(function (element) {
        element.classList.add('is-visible');
      });
    } else {
      var revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

      revealElements.forEach(function (element) {
        revealObserver.observe(element);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Active navigation link
     ------------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var trackedSections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));

  function setActiveNav(sectionId) {
    if (sectionId === 'why') sectionId = 'services';
    if (sectionId === 'location') sectionId = 'contact';

    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('href') === '#' + sectionId;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (trackedSections.length && navLinks.length && 'IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    }, { rootMargin: '-38% 0px -54% 0px', threshold: 0 });

    trackedSections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     Footer year (Persian calendar)
     ------------------------------------------------------------------------ */
  var yearElement = document.getElementById('current-year');
  if (yearElement) {
    try {
      var persianYear = new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date());
      if (persianYear) yearElement.textContent = persianYear;
    } catch (error) {
      /* مقدار پیش‌فرض موجود در HTML حفظ می‌شود */
    }
  }

  /* ------------------------------------------------------------------------
     Appointment form — front-end validation only
     اطلاعات به هیچ سرور یا سرویسی ارسال نمی‌شود.
     ------------------------------------------------------------------------ */
  var form = document.getElementById('appointment-form');
  if (!form) return;

  var formStatus = document.getElementById('form-status');
  var fields = {
    fullName: document.getElementById('full-name'),
    mobile: document.getElementById('mobile'),
    brand: document.getElementById('vehicle-brand'),
    model: document.getElementById('vehicle-model'),
    year: document.getElementById('vehicle-year'),
    service: document.getElementById('service-type'),
    description: document.getElementById('problem-description')
  };
  var touchedFields = new Set();

  function toEnglishDigits(value) {
    return String(value)
      .replace(/[۰-۹]/g, function (digit) { return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)); })
      .replace(/[٠-٩]/g, function (digit) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)); });
  }

  function normalizeText(value) {
    return String(value).replace(/\s+/g, ' ').trim();
  }

  function getErrorElement(field) {
    return document.getElementById(field.id + '-error');
  }

  function setFieldError(field, message) {
    var wrapper = field.closest('.field');
    var errorElement = getErrorElement(field);

    if (wrapper) wrapper.classList.toggle('is-invalid', Boolean(message));
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (errorElement) errorElement.textContent = message || '';
  }

  function hideFormStatus() {
    if (formStatus) formStatus.hidden = true;
  }

  function validateField(field, options) {
    var settings = options || {};
    var value = normalizeText(field.value);
    var message = '';

    if (!field) return true;

    switch (field.id) {
      case 'full-name':
        if (!value) {
          message = 'نام و نام خانوادگی را وارد کنید.';
        } else if (value.length < 3) {
          message = 'نام و نام خانوادگی باید حداقل ۳ نویسه باشد.';
        } else if (!/^[\u0600-\u06FFA-Za-z\s\u200c'’-]+$/.test(value)) {
          message = 'نام و نام خانوادگی را فقط با حروف وارد کنید.';
        }
        break;

      case 'mobile':
        var normalizedMobile = toEnglishDigits(value).replace(/\D/g, '');
        if (!normalizedMobile) {
          message = 'شماره تماس را وارد کنید.';
        } else if (!/^09\d{9}$/.test(normalizedMobile)) {
          message = 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.';
        }
        break;

      case 'vehicle-brand':
        if (!field.value) message = 'برند خودرو را انتخاب کنید.';
        break;

      case 'service-type':
        if (!field.value) message = 'نوع خدمات مورد نیاز را انتخاب کنید.';
        break;

      case 'vehicle-model':
        if (value.length > 60) message = 'مدل خودرو حداکثر ۶۰ نویسه باشد.';
        break;

      case 'vehicle-year':
        var normalizedYear = toEnglishDigits(value).replace(/\D/g, '');
        if (normalizedYear) {
          var numericYear = parseInt(normalizedYear, 10);
          var isPersianYear = normalizedYear.length === 4 && numericYear >= 1300 && numericYear <= 1499;
          var isGregorianYear = normalizedYear.length === 4 && numericYear >= 1950 && numericYear <= 2030;
          if (!isPersianYear && !isGregorianYear) {
            message = 'سال ساخت را چهار رقمی وارد کنید؛ مثلاً ۱۴۰۲ یا ۲۰۲۲.';
          }
        }
        break;

      case 'problem-description':
        if (value.length > 1000) message = 'شرح مشکل حداکثر ۱۰۰۰ نویسه باشد.';
        break;

      default:
        break;
    }

    if (!settings.silent) setFieldError(field, message);
    return !message;
  }

  function validateAllFields() {
    var orderedFields = [fields.fullName, fields.mobile, fields.brand, fields.model, fields.year, fields.service, fields.description];
    var firstInvalid = null;

    orderedFields.forEach(function (field) {
      if (!field) return;
      touchedFields.add(field.id);
      var isValid = validateField(field);
      if (!isValid && !firstInvalid) firstInvalid = field;
    });

    return firstInvalid;
  }

  function handleBlur(event) {
    var field = event.target;
    if (!field || !field.id || !field.closest('#appointment-form')) return;
    touchedFields.add(field.id);

    if (field.id === 'mobile') {
      var normalizedMobile = toEnglishDigits(field.value).replace(/\D/g, '').slice(0, 11);
      if (/^09\d{9}$/.test(normalizedMobile)) field.value = normalizedMobile;
    }

    if (field.id === 'vehicle-year') {
      var normalizedYear = toEnglishDigits(field.value).replace(/\D/g, '').slice(0, 4);
      if (normalizedYear) field.value = normalizedYear;
    }

    validateField(field);
  }

  function handleInput(event) {
    var field = event.target;
    if (!field || !field.id || !field.closest('#appointment-form')) return;

    if (field.id === 'mobile') {
      field.value = toEnglishDigits(field.value).replace(/\D/g, '').slice(0, 11);
    }

    if (field.id === 'vehicle-year') {
      field.value = toEnglishDigits(field.value).replace(/\D/g, '').slice(0, 4);
    }

    if (touchedFields.has(field.id)) validateField(field);
    hideFormStatus();
  }

  form.addEventListener('blur', handleBlur, true);
  form.addEventListener('input', handleInput);
  form.addEventListener('change', function (event) {
    var field = event.target;
    if (!field || !field.id || !field.closest('#appointment-form')) return;
    touchedFields.add(field.id);
    validateField(field);
    hideFormStatus();
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var firstInvalid = validateAllFields();

    if (firstInvalid) {
      hideFormStatus();
      firstInvalid.focus({ preventScroll: false });
      return;
    }

    /* فرم فقط در سمت کاربر بررسی می‌شود؛ هیچ درخواستی ارسال یا ثبت نمی‌شود. */
    if (formStatus) {
      formStatus.hidden = false;
      formStatus.focus({ preventScroll: true });
      if (typeof formStatus.scrollIntoView === 'function') {
        formStatus.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
      }
    }
  });

  if (reduceMotionQuery.addEventListener) {
    reduceMotionQuery.addEventListener('change', function (event) {
      prefersReducedMotion = event.matches;
    });
  }
})();
