/* ==========================================================================
   Nexire Technologies — script.js
   --------------------------------------------------------------------------
   Small, independent jobs. Each one is wrapped in its own block so you can
   delete a feature without breaking the others:

     1. Sticky header state (adds a shadow once the page is scrolled)
     2. Reading-progress line in the header
     3. Mobile hamburger menu
     4. Scroll effects: reveal animations + active nav link highlighting
     5. Project enquiry form: validates the visitor's details and e-mails them
        to you through Web3Forms (see FORM_ACCESS_KEY below).
     6. Small helpers: footer year
     7. Project grid: "View all projects" reveals the remaining case studies.
     8. Booking buttons: revealed only when BOOKING_URL is filled in.
     9. "Get a quote" links: pre-fill the form's service field.

   Everything is written defensively: if an element is missing, the script
   simply skips that step instead of throwing an error.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Shared settings — edit this line only.
     ------------------------------------------------------------------------ */
  var WHATSAPP_NUMBER = '918248391050';           // country code + number, no +

  // TODO(form): paste your Web3Forms access key between the quotes.
  //   1. Open https://web3forms.com , type nexiretechnologies@gmail.com and click
  //      "Create Access Key" (free — the key is sent to that e-mail).
  //   2. Replace YOUR_WEB3FORMS_ACCESS_KEY below with that key.
  // Until the real key is here, the form opens WhatsApp with the enquiry
  // already filled in, so no lead is lost.
  var FORM_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';
  var FORM_ENDPOINT   = 'https://api.web3forms.com/submit';
  var FORM_CONFIGURED = Boolean(FORM_ACCESS_KEY) && FORM_ACCESS_KEY !== 'YOUR_WEB3FORMS_ACCESS_KEY';

  // TODO(booking): paste your scheduling link between the quotes — for example
  // a Cal.com, Calendly or Google Calendar appointment page. While the link
  // still contains "YOUR_BOOKING_LINK", every "Book a free 20-min call"
  // button stays hidden so visitors never hit a dead link.
  var BOOKING_URL = 'https://cal.com/YOUR_BOOKING_LINK';
  var BOOKING_CONFIGURED = Boolean(BOOKING_URL) && BOOKING_URL.indexOf('YOUR_BOOKING_LINK') === -1;

  var header = document.getElementById('site-header');
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


  /* ========================================================================
     0. BOOKING BUTTONS
     The buttons are hidden in the HTML. They only appear once BOOKING_URL
     above is a real link, so the site never shows a dead "Book a call" CTA.
     ======================================================================== */
  if (BOOKING_CONFIGURED) {
    Array.prototype.forEach.call(
      document.querySelectorAll('[data-booking-link]'),
      function (link) {
        link.href = BOOKING_URL;
        link.target = '_blank';
        link.rel = 'noopener';
        link.hidden = false;
      }
    );
  }


  /* ========================================================================
     1. STICKY HEADER STATE
     Adds .scrolled to the header so CSS can strengthen the background.
     ======================================================================== */
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();


  /* ========================================================================
     2. READING PROGRESS LINE
     Fills the thin gradient line along the top edge of the header as the
     visitor scrolls towards the bottom of the page.
     ======================================================================== */
  var progressBar = document.querySelector('.scroll-progress i');

  function updateProgressBar() {
    if (!progressBar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    progressBar.style.transform = 'scaleX(' + progress + ')';
  }
  window.addEventListener('scroll', updateProgressBar, { passive: true });
  window.addEventListener('resize', updateProgressBar);
  updateProgressBar();


  /* ========================================================================
     3. MOBILE HAMBURGER MENU
     ======================================================================== */
  var navToggle = document.getElementById('nav-toggle');
  var primaryNav = document.getElementById('primary-nav');

  function closeMenu() {
    if (!header || !navToggle) return;
    header.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
    document.body.classList.remove('menu-open');
  }

  function openMenu() {
    if (!header || !navToggle) return;
    header.classList.add('nav-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close navigation menu');
    document.body.classList.add('menu-open');
  }

  if (navToggle && header) {
    navToggle.addEventListener('click', function () {
      var isOpen = header.classList.contains('nav-open');
      if (isOpen) closeMenu(); else openMenu();
    });

    // Close the menu after tapping any link inside it
    if (primaryNav) {
      primaryNav.addEventListener('click', function (event) {
        if (event.target.closest('a')) closeMenu();
      });
    }

    // Close when tapping outside the menu
    document.addEventListener('click', function (event) {
      if (!header.classList.contains('nav-open')) return;
      if (header.contains(event.target)) return;
      closeMenu();
    });

    // Reset when the layout switches to the desktop navigation
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) closeMenu();
    });
  }


  /* ========================================================================
     4a. SCROLL REVEAL
     Any element with class="reveal" fades in the first time it is seen.
     ======================================================================== */
  var revealItems = document.querySelectorAll('.reveal');

  if (revealItems.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      // No animation wanted / not supported: show everything straight away
      revealItems.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);   // animate once, then stop watching
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

      revealItems.forEach(function (el) { revealObserver.observe(el); });
    }
  }


  /* ========================================================================
     4b. ACTIVE NAV LINK (scroll spy)
     Highlights the nav link of the section currently on screen.
     ======================================================================== */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[href^="#"]'));

  if (navLinks.length && 'IntersectionObserver' in window) {
    var linkForId = {};
    navLinks.forEach(function (link) {
      var id = link.getAttribute('href');
      if (id && id.charAt(0) === '#') linkForId[id.slice(1)] = link;
    });

    var sections = Object.keys(linkForId)
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    // Include the hero so scrolling back to the top clears the highlight
    var heroSection = document.getElementById('home');
    if (heroSection && sections.indexOf(heroSection) === -1) sections.push(heroSection);

    if (sections.length) {
      var spyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) { link.classList.remove('active'); });
          var active = linkForId[entry.target.id];
          if (active) active.classList.add('active');
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

      sections.forEach(function (section) { spyObserver.observe(section); });
    }
  }


  /* ========================================================================
     4c. HERO POINTER GLOW
     A very soft light that follows the pointer on desktop devices only.
     ======================================================================== */
  var hero = document.getElementById('home');
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  if (hero && finePointer && !prefersReducedMotion) {
    hero.addEventListener('pointermove', function (event) {
      var rect = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
      hero.style.setProperty('--my', (event.clientY - rect.top) + 'px');
    }, { passive: true });
  }


  /* ========================================================================
     5. PROJECT ENQUIRY FORM
     Validates the visitor's details and sends them via Web3Forms to your email.
     ======================================================================== */
  var form = document.getElementById('enquiry-form');
  var statusEl = document.getElementById('form-status');
  var submitBtn = form ? form.querySelector('button[type="submit"]') : null;
  var submitLabel = submitBtn ? submitBtn.querySelector('.btn-label') : null;
  var submitText = submitLabel ? submitLabel.textContent : '';
  var isSending = false;

  function showStatus(message, isError, isSuccess) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.classList.toggle('is-error', Boolean(isError));
    statusEl.classList.toggle('is-success', Boolean(isSuccess));
  }

  // When the Web3Forms key has not been configured yet, the enquiry is sent
  // through WhatsApp instead so the form never ends in a dead error state.
  function sendLeadViaWhatsApp(details) {
    var message = 'Hi Nexire Technologies, I would like to discuss a project.\n\n'
      + 'Name: ' + details.name + '\n'
      + 'Business: ' + details.company + '\n'
      + 'Email: ' + details.email + '\n'
      + 'Phone: ' + details.phone + '\n'
      + 'Service: ' + details.service + '\n\n'
      + 'Project: ' + details.description
      + (details.additional && details.additional !== 'None'
        ? '\n\nAdditional requirements: ' + details.additional
        : '');

    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
  }

  // Busy state: while the lead is being sent the button is disabled and says
  // "Submitting…", so the same enquiry is never posted twice.
  function setSending(sending) {
    isSending = sending;
    if (!submitBtn) return;
    submitBtn.disabled = sending;
    submitBtn.setAttribute('aria-busy', sending ? 'true' : 'false');
    if (submitLabel) {
      submitLabel.textContent = sending
        ? (submitBtn.getAttribute('data-loading-text') || 'Submitting…')
        : submitText;
    }
    // A browser drops the focus of a button the moment it is disabled, so put
    // it back afterwards.
    if (!sending && document.activeElement === document.body) submitBtn.focus();
  }

  // Posts the visitor's details to Web3Forms, which e-mails them to you.
  //   done(true)  -> the e-mail is on its way
  //   done(false) -> network problem, timeout, or the service said no
  function sendLead(details, done) {
    if (typeof window.fetch !== 'function') { done(false); return; }

    // Give up after 15 seconds so the button never stays stuck on "Submitting…"
    var controller = typeof window.AbortController === 'function' ? new window.AbortController() : null;
    var timer = controller ? window.setTimeout(function () { controller.abort(); }, 15000) : null;

    function finish(ok) {
      if (timer) window.clearTimeout(timer);
      done(ok);
    }

    window.fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: FORM_ACCESS_KEY,
        subject: 'Project enquiry from ' + details.name + ' (' + details.service + ')',
        from_name: 'Nexire Technologies website',
        name: details.name,
        company: details.company,
        email: details.email,
        phone: details.phone,
        service: details.service,
        description: details.description,
        additional: details.additional
      }),
      signal: controller ? controller.signal : undefined
    })
      .then(function (response) {
        // The service answers with JSON when it accepts and when it refuses
        return response.json().catch(function () { return null; }).then(function (result) {
          return response.ok && Boolean(result) && result.success !== false;
        });
      })
      .then(function (ok) { finish(ok); })
      .catch(function () { finish(false); });
  }

  // Marks an invalid field for screen readers as well as showing the message.
  function clearFieldError(field) {
    if (!field) return;
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  }

  function clearAllFieldErrors() {
    if (!form) return;
    Array.prototype.forEach.call(
      form.querySelectorAll('[aria-invalid="true"]'),
      clearFieldError
    );
  }

  function setFieldError(field, message) {
    clearAllFieldErrors();
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', 'form-status');
    showStatus(message, true);
    field.focus();
  }

  if (form) {
    // Typing in (or choosing) a field clears its error state immediately, and
    // removes the stale error message once the visitor starts fixing it.
    function clearErrorOnEdit(event) {
      clearFieldError(event.target);
      if (statusEl && statusEl.classList.contains('is-error')) showStatus('');
    }

    form.addEventListener('input', clearErrorOnEdit);
    form.addEventListener('change', clearErrorOnEdit);

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (isSending) return;

      // Honeypot: people never see this checkbox, so only bots tick it.
      if (form.elements.botcheck && form.elements.botcheck.checked) {
        form.reset();
        return;
      }

      clearAllFieldErrors();

      var name = form.elements.name.value.trim();
      var company = form.elements.company.value.trim();
      var email = form.elements.email.value.trim();
      var phone = form.elements.phone.value.trim();
      var service = form.elements.service.value;
      var description = form.elements.description.value.trim();
      var additional = form.elements.additional.value.trim();

      // --- Simple checks with friendly messages --------------------------
      if (name.length < 2) {
        setFieldError(form.elements.name, 'Please enter your full name.');
        return;
      }
      if (email.length === 0 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError(form.elements.email, 'Please enter a valid email address.');
        return;
      }
      if (phone.replace(/\D/g, '').length < 10) {
        setFieldError(form.elements.phone, 'Please enter a valid phone or WhatsApp number (at least 10 digits).');
        return;
      }
      if (!service) {
        setFieldError(form.elements.service, 'Please choose the service you need.');
        return;
      }
      if (description.length < 20) {
        setFieldError(form.elements.description, 'Please describe your project in more detail (at least 20 characters).');
        return;
      }

      // --- Send the lead -------------------------------------------------
      var lead = {
        name: name,
        company: company || 'Not provided',
        email: email,
        phone: phone,
        service: service,
        description: description,
        additional: additional || 'None'
      };

      if (!FORM_CONFIGURED) {
        showStatus('Opening WhatsApp with your enquiry so it reaches me directly…', false, true);
        sendLeadViaWhatsApp(lead);
        clearAllFieldErrors();
        form.reset();
        return;
      }

      showStatus('Submitting your enquiry…');
      setSending(true);

      sendLead(lead, function (sent) {
        setSending(false);
        if (!sent) {
          showStatus('Sorry, your enquiry could not be sent just now. Please try again, or message me on WhatsApp.', true);
          return;
        }
        showStatus('Thanks, ' + name + '! Your project enquiry has been sent. I\'ll get back to you soon.', false, true);
        clearAllFieldErrors();
        form.reset();
      });
    });
  }


  /* ========================================================================
     6. FOOTER YEAR
     Keeps the copyright year current without editing the HTML every January.
     ======================================================================== */
  var yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ========================================================================
     7. FLOATING WHATSAPP BUTTON
     Hides the floating button while the footer is on screen so it never
     covers the footer links.
     ======================================================================== */
  var whatsappFab = document.querySelector('.whatsapp-fab');
  var siteFooter = document.querySelector('.site-footer');

  if (whatsappFab && siteFooter && 'IntersectionObserver' in window) {
    var fabObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        whatsappFab.classList.toggle('is-hidden', entry.isIntersecting);
      });
    }, { threshold: 0.08 });

    fabObserver.observe(siteFooter);
  }


  /* ========================================================================
     8. PROJECT GRID — SHOW ALL PROJECTS
     The grid starts with the three strongest case studies. This reveals the
     remaining ones in place, so the page never jumps to another URL.
     ======================================================================== */
  var workGrid = document.getElementById('work-grid');
  var workToggle = document.getElementById('work-toggle');
  var workToggleLabel = workToggle ? workToggle.querySelector('.work-toggle-label') : null;
  var workMoreNote = document.querySelector('.work-more-note');

  function setWorkExpanded(expand) {
    workGrid.classList.toggle('is-collapsed', !expand);
    workToggle.setAttribute('aria-expanded', expand ? 'true' : 'false');
    if (workToggleLabel) {
      workToggleLabel.textContent = expand ? 'Show fewer projects' : 'View all projects';
    }
    if (workMoreNote) {
      workMoreNote.textContent = expand
        ? 'All five live projects shown'
        : 'Three featured case studies shown \u00b7 five live projects in total';
    }
    if (expand) {
      // The extra cards were display:none, so the reveal observer never saw
      // them. Mark them visible as they appear.
      Array.prototype.forEach.call(
        workGrid.querySelectorAll('.work-card-extra'),
        function (card) { card.classList.add('is-visible'); }
      );
    }
  }

  if (workGrid && workToggle) {
    setWorkExpanded(!workGrid.classList.contains('is-collapsed'));

    workToggle.addEventListener('click', function () {
      var expand = workGrid.classList.contains('is-collapsed');
      setWorkExpanded(expand);

      if (!expand) {
        // Collapsing: take the visitor back to the top of the grid instead of
        // leaving them at the bottom of a suddenly much shorter section.
        var top = workGrid.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({
          top: top,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      }
    });
  }

  /* ========================================================================
     9. "GET A QUOTE" SERVICE PREFILL
     Service and pricing cards link to #contact with data-service="..."; this
     selects the matching option so the visitor only has to describe the work.
     ======================================================================== */
  var serviceSelect = form ? form.elements.service : null;

  // Friendly phrases used on the cards mapped to the <select> option values.
  var SERVICE_ALIASES = {
    'a landing page website': 'Website Development',
    'an e-commerce website': 'E-Commerce Development',
    'a full stack web application': 'Full-Stack Application',
    'a mobile app': 'Mobile App Development',
    'crm software': 'CRM Software',
    'custom software for my company': 'Custom Software Development'
  };

  if (serviceSelect) {
    document.addEventListener('click', function (event) {
      var trigger = event.target.closest ? event.target.closest('[data-service]') : null;
      if (!trigger) return;

      var wanted = trigger.getAttribute('data-service');
      wanted = SERVICE_ALIASES[wanted.toLowerCase()] || wanted;

      var match = Array.prototype.filter.call(serviceSelect.options, function (option) {
        return option.value === wanted || option.textContent.trim() === wanted;
      })[0];

      if (!match) {
        match = new Option(wanted, wanted);
        serviceSelect.add(match);
      }

      serviceSelect.value = match.value;
      clearFieldError(serviceSelect);

      // Let the anchor finish scrolling to #contact, then focus the field
      // without moving the page again.
      window.setTimeout(function () {
        serviceSelect.focus({ preventScroll: true });
      }, 350);
    });
  }

})();
