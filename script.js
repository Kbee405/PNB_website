/* ============================================================
   DRUK PNB BANK — JAVASCRIPT (COMPLETE)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ================================================================
     1. TICKER BAR — CLOSE
  ================================================================ */
  const tickerBar   = document.getElementById('tickerBar');
  const tickerClose = document.getElementById('tickerClose');
  const navbar      = document.getElementById('navbar');
  const navMenu     = document.getElementById('navMenu');

  if (tickerClose && tickerBar) {
    tickerClose.addEventListener('click', () => {
      tickerBar.style.transition = 'max-height 0.4s ease, opacity 0.3s ease, padding 0.4s ease';
      tickerBar.style.maxHeight  = tickerBar.scrollHeight + 'px';
      tickerBar.style.overflow   = 'hidden';
      requestAnimationFrame(() => {
        tickerBar.style.maxHeight = '0';
        tickerBar.style.opacity   = '0';
        tickerBar.style.padding   = '0';
      });
      setTimeout(() => {
        tickerBar.remove();
        if (navbar) navbar.style.top = '0px';
        document.body.style.paddingTop = '68px';
        if (navMenu) navMenu.style.paddingTop = '68px';
      }, 420);
    });
  }

  /* ================================================================
     2. NAVBAR — SCROLL SHADOW
  ================================================================ */
  const handleScroll = () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ================================================================
     3. HAMBURGER / MOBILE NAV
  ================================================================ */
  const hamburger = document.getElementById('hamburger');
  let closeTimer  = null;

  function resetHamburger() {
    const spans = hamburger?.querySelectorAll('span');
    if (!spans) return;
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }

  function closeMobileMenu() {
    if (!navMenu) return;
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
    resetHamburger();
    closeAllDropdownsInstant();
  }

  function closeAllDropdownsInstant() {
    clearTimeout(closeTimer);
    document.querySelectorAll('.nav-group').forEach(g => {
      g.classList.remove('open');
      const arrow = g.querySelector('.nav-btn i');
      if (arrow) arrow.style.transform = '';
    });
  }

  function scheduleClose(group) {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      group.classList.remove('open');
      const arrow = group.querySelector('.nav-btn i');
      if (arrow) arrow.style.transform = '';
    }, 400);
  }

  function cancelClose() {
    clearTimeout(closeTimer);
  }

  if (hamburger && navMenu) {

    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('open');
      const spans  = hamburger.querySelectorAll('span');
      spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)'  : '';
      spans[1].style.opacity   = isOpen ? '0' : '';
      spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (!isOpen) closeAllDropdownsInstant();
    });

    document.querySelectorAll('.nav-group').forEach(group => {

      group.addEventListener('mouseenter', () => {
        if (window.innerWidth <= 960) return;
        cancelClose();
        document.querySelectorAll('.nav-group').forEach(g => {
          if (g !== group) {
            g.classList.remove('open');
            const arrow = g.querySelector('.nav-btn i');
            if (arrow) arrow.style.transform = '';
          }
        });
        group.classList.add('open');
      });

      group.addEventListener('mouseleave', () => {
        if (window.innerWidth <= 960) return;
        scheduleClose(group);
      });

      const panel = group.querySelector('.mega-panel');
      if (panel) {
        panel.addEventListener('mouseenter', () => {
          if (window.innerWidth <= 960) return;
          cancelClose();
        });
        panel.addEventListener('mouseleave', () => {
          if (window.innerWidth <= 960) return;
          scheduleClose(group);
        });
      }
    });

    document.querySelectorAll('.nav-group .nav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (window.innerWidth > 960) return;
        e.preventDefault();
        e.stopPropagation();
        const group  = btn.closest('.nav-group');
        const isOpen = group.classList.contains('open');
        document.querySelectorAll('.nav-group').forEach(g => {
          g.classList.remove('open');
          const arrow = g.querySelector('.nav-btn i');
          if (arrow) arrow.style.transform = '';
        });
        if (!isOpen) {
          group.classList.add('open');
          const arrow = group.querySelector('.nav-btn i');
          if (arrow) arrow.style.transform = 'rotate(180deg)';
        }
      });
    });

    document.querySelectorAll('.mega-col a').forEach(link => {
      link.addEventListener('click', (e) => {
        if (window.innerWidth > 960) return;
        const href = link.getAttribute('href');
        if (!href || href === '#') { e.preventDefault(); return; }
        closeMobileMenu();
      });
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth > 960) return;
        closeMobileMenu();
      });
    });

    document.addEventListener('click', (e) => {
      if (window.innerWidth > 960) return;
      if (navMenu.classList.contains('open') && !navbar.contains(e.target)) {
        closeMobileMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960) {
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
        resetHamburger();
        closeAllDropdownsInstant();
      }
    });
  }

  /* ================================================================
     4. RATES TABS
  ================================================================ */
  const rtabs   = document.querySelectorAll('.rtab');
  const rpanels = document.querySelectorAll('.rtab-panel');

  rtabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      rtabs.forEach(t => t.classList.remove('active'));
      rpanels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });

  /* ================================================================
     5. EMI CALCULATOR
  ================================================================ */
  var currentLoanType = 'home';
  var schedView       = 'm';
  var schedShowAll    = false;
  var calcData        = {};

  var loanConfig = {
    home:     { method: 'reducing', rateMin: 7,  rateMax: 12, amtMax: 5000000, tenMax: 20, defaultRate: 8.5,  defaultTen: 15, defaultAmt: 1500000 },
    business: { method: 'reducing', rateMin: 8,  rateMax: 14, amtMax: 5000000, tenMax: 15, defaultRate: 9.5,  defaultTen: 7,  defaultAmt: 1000000 },
    vehicle:  { method: 'flat',     rateMin: 8,  rateMax: 14, amtMax: 2000000, tenMax: 7,  defaultRate: 9.0,  defaultTen: 5,  defaultAmt: 300000  },
    personal: { method: 'flat',     rateMin: 10, rateMax: 18, amtMax: 500000,  tenMax: 5,  defaultRate: 11.0, defaultTen: 3,  defaultAmt: 100000  }
  };

  window.setLoanType = function(type) {
    currentLoanType = type;
    document.querySelectorAll('.lt-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.loan === type);
    });
    const cfg      = loanConfig[type];
    const slAmount = document.getElementById('slAmount');
    const slRate   = document.getElementById('slRate');
    const slTenure = document.getElementById('slTenure');
    if (!slAmount) return;
    slAmount.max   = cfg.amtMax;  slAmount.value = cfg.defaultAmt;
    slRate.min     = cfg.rateMin; slRate.max     = cfg.rateMax; slRate.value = cfg.defaultRate;
    slTenure.max   = cfg.tenMax;  slTenure.value = cfg.defaultTen;
    const note     = document.getElementById('methodNote');
    const noteText = document.getElementById('methodNoteText');
    if (note && noteText) {
      if (cfg.method === 'reducing') {
        note.className       = 'method-note reducing';
        noteText.textContent = 'Reducing balance method — interest recalculated monthly on outstanding principal.';
      } else {
        note.className       = 'method-note flat';
        noteText.textContent = 'Flat rate method — interest calculated on the full original loan amount for the entire tenure.';
      }
    }
    computeEMI();
  };

  function approxReducingEquiv(flatRate, years) {
    return flatRate * (2 * years) / (years + 1) * 0.9;
  }

  function formatNu(n) {
    return 'Nu. ' + Math.round(n).toLocaleString('en-IN');
  }

  function updateSliderTrack(slider) {
    if (!slider) return;
    const min = parseFloat(slider.min) || 0;
    const max = parseFloat(slider.max) || 100;
    const val = parseFloat(slider.value) || 0;
    const pct = ((val - min) / (max - min)) * 100;
    slider.style.background =
      `linear-gradient(to right, var(--saffron) ${pct}%, var(--n200) ${pct}%)`;
  }

  function computeEMI() {
    const slAmount = document.getElementById('slAmount');
    const slRate   = document.getElementById('slRate');
    const slTenure = document.getElementById('slTenure');
    if (!slAmount) return;

    const P       = parseInt(slAmount.value);
    const annRate = parseFloat(slRate.value);
    const years   = parseInt(slTenure.value);
    const n       = years * 12;
    const cfg     = loanConfig[currentLoanType];

    const dispAmount = document.getElementById('dispAmount');
    const dispRate   = document.getElementById('dispRate');
    const dispTenure = document.getElementById('dispTenure');
    if (dispAmount) dispAmount.textContent = formatNu(P);
    if (dispRate)   dispRate.textContent   = annRate.toFixed(1) + '%';
    if (dispTenure) dispTenure.textContent = years + (years === 1 ? ' Year' : ' Years');

    let emi, totalPay, totalInt;
    let schedule = [], yearlyData = [];

    if (cfg.method === 'reducing') {
      const r  = annRate / 12 / 100;
      emi      = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      totalPay = emi * n;
      totalInt = totalPay - P;
      let bal  = P;
      for (let m = 1; m <= n; m++) {
        const intPart  = bal * r;
        const prinPart = emi - intPart;
        bal = Math.max(0, bal - prinPart);
        schedule.push({ period: 'Month ' + m, emi, principal: prinPart, interest: intPart, balance: bal });
      }
      const emiSubText = document.getElementById('emiSubText');
      const equivNote  = document.getElementById('equivNote');
      if (emiSubText) emiSubText.textContent  = n + ' months · reducing balance';
      if (equivNote)  equivNote.style.display = 'none';
    } else {
      const flatIntPerMonth = (P * annRate / 100) / 12;
      const prinPerMonth    = P / n;
      emi      = prinPerMonth + flatIntPerMonth;
      totalPay = emi * n;
      totalInt = flatIntPerMonth * n;
      const equivRate = approxReducingEquiv(annRate, years);
      for (let m = 1; m <= n; m++) {
        const bal = Math.max(0, P - prinPerMonth * m);
        schedule.push({ period: 'Month ' + m, emi, principal: prinPerMonth, interest: flatIntPerMonth, balance: bal });
      }
      const emiSubText = document.getElementById('emiSubText');
      const equivNote  = document.getElementById('equivNote');
      const equivVal   = document.getElementById('equivVal');
      if (emiSubText) emiSubText.textContent  = n + ' months · flat rate';
      if (equivNote)  equivNote.style.display = 'flex';
      if (equivVal)   equivVal.textContent    = '~' + equivRate.toFixed(1) + '% p.a.';
    }

    for (let y = 0; y < years; y++) {
      const slice = schedule.slice(y * 12, (y + 1) * 12);
      yearlyData.push({
        label:     'Year ' + (y + 1),
        principal: slice.reduce((s, r) => s + r.principal, 0),
        interest:  slice.reduce((s, r) => s + r.interest,  0)
      });
    }

    const resEMI      = document.getElementById('resEMI');
    const resEMI2     = document.getElementById('resEMI2');
    const resInterest = document.getElementById('resInterest');
    const resTotal    = document.getElementById('resTotal');
    if (resEMI)      resEMI.textContent      = formatNu(emi);
    if (resEMI2)     resEMI2.textContent     = formatNu(emi);
    if (resInterest) resInterest.textContent = formatNu(totalInt);
    if (resTotal)    resTotal.textContent    = formatNu(totalPay);

    calcData     = { P, annRate, years, n, emi, totalPay, totalInt, schedule, yearlyData };
    schedShowAll = false;
    renderSchedule();
    [slAmount, slRate, slTenure].forEach(s => updateSliderTrack(s));
  }

  function renderSchedule() {
    const tbody = document.getElementById('schedBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    const rows  = schedView === 'y' ? calcData.yearlyData : calcData.schedule;
    const limit = (schedView === 'y')
                  ? rows.length
                  : (schedShowAll ? rows.length : Math.min(12, rows.length));
    let runningBalance = calcData.P;
    rows.slice(0, limit).forEach((row) => {
      let emi = row.emi, principal = row.principal, interest = row.interest, balance;
      if (schedView === 'y') {
        emi = row.principal + row.interest;
        runningBalance -= row.principal;
        balance = runningBalance;
      } else {
        balance = row.balance;
      }
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="color:var(--n700);font-weight:500">${schedView === 'y' ? row.label : row.period}</td>
        <td style="color:var(--n900);font-weight:600">${formatNu(emi)}</td>
        <td style="color:#8B1E3F;font-weight:700">${formatNu(principal)}</td>
        <td style="color:#B45309;font-weight:700">${formatNu(interest)}</td>
        <td style="color:var(--n700)">${formatNu(Math.max(0, balance))}</td>
      `;
      tbody.appendChild(tr);
    });
    const showMoreBtn = document.getElementById('showMoreBtn');
    if (showMoreBtn) {
      if (schedView === 'y' || schedShowAll || rows.length <= 12) {
        showMoreBtn.style.display = 'none';
      } else {
        showMoreBtn.style.display = 'block';
        showMoreBtn.textContent   = 'Show all ' + rows.length + ' rows ↓';
      }
    }
  }

  window.setSchedView = function(view) {
    schedView    = view;
    schedShowAll = false;
    const tabM = document.getElementById('tabM');
    const tabY = document.getElementById('tabY');
    if (tabM) tabM.classList.toggle('active', view === 'm');
    if (tabY) tabY.classList.toggle('active', view === 'y');
    renderSchedule();
  };

  window.toggleSchedule = function() {
    schedShowAll = !schedShowAll;
    renderSchedule();
  };

  ['slAmount', 'slRate', 'slTenure'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => { computeEMI(); });
  });

  computeEMI();

  /* ================================================================
     6. ANIMATED STAT COUNTERS
  ================================================================ */
  function animateCount(el, target, duration = 2000) {
    const start = performance.now();
    const step  = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = Math.floor(eased * target);
      el.textContent = current.toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('en-IN');
    };
    requestAnimationFrame(step);
  }

  const metricEls = document.querySelectorAll('.metric-val[data-target]');
  if (metricEls.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el     = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          animateCount(el, target);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    metricEls.forEach(el => counterObserver.observe(el));
  }

  /* ================================================================
     7. SCROLL REVEAL
  ================================================================ */
  const revealEls = document.querySelectorAll(
    '.scard, .why-card, .news-card, .qb-item, .cresult, .cinfo-item'
  );
  revealEls.forEach((el, idx) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(idx % 4) * 0.07}s`;
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ================================================================
     8. BANK CARD 3D TILT
  ================================================================ */
  const bankCard = document.getElementById('bankCard');
  if (bankCard) {
    bankCard.addEventListener('mousemove', (e) => {
      const rect = bankCard.getBoundingClientRect();
      const rotX = ((e.clientY - rect.top  - rect.height / 2) / rect.height) * -12;
      const rotY = ((e.clientX - rect.left - rect.width  / 2) / rect.width)  *  16;
      bankCard.style.transform  = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
      bankCard.style.transition = 'transform 0.1s ease';
    });
    bankCard.addEventListener('mouseleave', () => {
      bankCard.style.transform  = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
      bankCard.style.transition = 'transform 0.5s ease';
    });
  }

  /* ================================================================
     9. MODAL — OPEN / CLOSE
  ================================================================ */
  const modalBg = document.getElementById('modalBg');

  window.openModal = function () {
    if (!modalBg) return;
    modalBg.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeModal = function () {
    if (!modalBg) return;
    modalBg.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (modalBg) {
    modalBg.addEventListener('click', (e) => {
      if (e.target === modalBg) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      const searchDropdown = document.getElementById('searchDropdown');
      if (searchDropdown) searchDropdown.classList.remove('open');
    }
  });

  const accountForm = document.getElementById('accountForm');
  if (accountForm) {
    accountForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn  = accountForm.querySelector('button[type="submit"]');
      const orig = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
      btn.disabled  = true;
      setTimeout(() => {
        closeModal();
        showToast('✓ Application submitted! Our team will contact you within 24 hours.');
        accountForm.reset();
        btn.innerHTML = orig;
        btn.disabled  = false;
      }, 1600);
    });
  }

  /* ================================================================
     10. CONTACT FORM
  ================================================================ */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn  = contactForm.querySelector('button[type="submit"]');
      const orig = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled  = true;
      setTimeout(() => {
        btn.innerHTML        = '<i class="fas fa-check"></i> Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #0E7C7B, #1aA09F)';
        showToast('✓ Thank you! We\'ll get back to you within 1 business day.');
        contactForm.reset();
        setTimeout(() => {
          btn.innerHTML        = orig;
          btn.style.background = '';
          btn.disabled         = false;
        }, 3000);
      }, 1400);
    });
  }

  /* ================================================================
     11. TOAST
  ================================================================ */
  window.showToast = function (message, duration = 4500) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
  };

  /* ================================================================
   12. BACK TO TOP
================================================================ */
const btt = document.getElementById('btt');
if (btt) {
  window.addEventListener('scroll', () => {
    btt.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });
  btt.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

  /* ================================================================
     13. SMOOTH ANCHOR SCROLL
  ================================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') { e.preventDefault(); return; }
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - (navbar?.offsetHeight || 68) - 12;
      window.scrollTo({ top: offset, behavior: 'smooth' });
      if (window.innerWidth <= 960) closeMobileMenu();
    });
  });

  /* ================================================================
     14. QUICK BAR RIPPLE
  ================================================================ */
  document.querySelectorAll('.qb-item').forEach(item => {
    item.addEventListener('click', (e) => {
      if (item.getAttribute('href') === '#' || item.getAttribute('href') === null) e.preventDefault();
      const ripple = document.createElement('span');
      const rect   = item.getBoundingClientRect();
      ripple.style.cssText = `
        position:absolute; border-radius:50%;
        background:rgba(212,168,83,0.25);
        width:120px; height:120px;
        left:${e.clientX - rect.left - 60}px;
        top:${e.clientY - rect.top - 60}px;
        transform:scale(0); animation:ripple 0.5s ease forwards; pointer-events:none;
      `;
      item.style.position = 'relative';
      item.style.overflow = 'hidden';
      item.appendChild(ripple);
      setTimeout(() => ripple.remove(), 520);
    });
  });

  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `@keyframes ripple { to { transform: scale(3); opacity: 0; } }`;
  document.head.appendChild(rippleStyle);

  /* ================================================================
     15. SCREEN MOCKUP ANIMATION
  ================================================================ */
  const screenMockup = document.querySelector('.screen-mockup');
  if (screenMockup) {
    const txnObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.stxn').forEach((el, i) => {
            el.style.opacity    = '0';
            el.style.transform  = 'translateX(-8px)';
            el.style.transition = `all 0.4s ease ${0.3 + i * 0.15}s`;
            requestAnimationFrame(() => {
              el.style.opacity   = '1';
              el.style.transform = 'translateX(0)';
            });
          });
          txnObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    txnObserver.observe(screenMockup);
  }

  /* ================================================================
     16. ACTIVE NAV ON SCROLL
  ================================================================ */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const isActive        = link.getAttribute('href') === '#' + id;
          link.style.color      = isActive ? 'var(--saffron)' : '';
          link.style.fontWeight = isActive ? '600' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObs.observe(s));

  /* ================================================================
     17. FLOATING PILL ENTRANCE
  ================================================================ */
  const fps = document.querySelectorAll('.floating-pill');
  fps.forEach((fp, i) => {
    fp.style.opacity    = '0';
    fp.style.transform  = 'translateY(15px) scale(0.9)';
    fp.style.transition = `all 0.5s ease ${0.6 + i * 0.25}s`;
    setTimeout(() => {
      fp.style.opacity   = '1';
      fp.style.transform = 'translateY(0) scale(1)';
    }, 100);
  });

  /* ================================================================
     18. SEARCH DROPDOWN
  ================================================================ */
  const searchToggle   = document.getElementById('searchToggle');
  const searchDropdown = document.getElementById('searchDropdown');
  const searchClose    = document.getElementById('searchClose');
  const searchInput    = document.getElementById('searchInput');

  if (searchToggle && searchDropdown) {
    searchToggle.addEventListener('click', () => {
      searchDropdown.classList.toggle('open');
      if (searchDropdown.classList.contains('open') && searchInput) searchInput.focus();
    });
    if (searchClose) {
      searchClose.addEventListener('click', () => searchDropdown.classList.remove('open'));
    }
  }

  /* ================================================================
     19. HERO IMAGE SLIDER
  ================================================================ */
  (function () {

    const IMG_DURATION = 5000; // ms per slide

    const imgSlides   = Array.from(document.querySelectorAll('.hv2-img-slide'));
    const cards       = Array.from(document.querySelectorAll('.hv2-card'));
    const vdots       = Array.from(document.querySelectorAll('.hv2-vdot'));
    const bdots       = Array.from(document.querySelectorAll('.hv2-dot'));
    const curEl       = document.getElementById('hv2Cur');
    const prevBtn     = document.getElementById('hv2ImgPrev');
    const nextBtn     = document.getElementById('hv2ImgNext');
    const progressBar = document.getElementById('hv2Progress');
    const stage       = document.getElementById('hv2ImgStage');

    if (!imgSlides.length) return; // not on this page

    const totalImgs  = imgSlides.length;  // 4
    const totalCards = cards.length;      // 3
    let   current    = 0;
    let   autoTimer  = null;

    /* map image index → card index (4 images → 3 cards) */
    function cardFor(imgIdx) {
      return Math.min(imgIdx, totalCards - 1);
    }

    /* restart a CSS fill animation on a dot */
    function restartFill(el, duration) {
      if (!el) return;
      const fill = el.querySelector('.hv2-vdot-fill, .hv2-dot-fill');
      if (!fill) return;
      fill.style.animation = 'none';
      fill.offsetHeight; // force reflow
      el.style.setProperty(
        el.classList.contains('hv2-vdot') ? '--hv2-img-dur' : '--hv2-dur',
        duration + 'ms'
      );
      fill.style.animation = '';
    }

    function showSlide(idx) {

      /* --- images --- */
      imgSlides.forEach((s, i) => {
        s.classList.remove('active', 'hv2-exit');
        if (i === current && i !== idx) s.classList.add('hv2-exit');
      });
      imgSlides[idx].classList.add('active');

      /* --- info cards --- */
      const newCard = cardFor(idx);
      const oldCard = cardFor(current);
      cards.forEach((c, i) => {
        c.classList.remove('active', 'hv2-exit');
        if (i === oldCard && i !== newCard) c.classList.add('hv2-exit');
      });
      if (cards[newCard]) cards[newCard].classList.add('active');

      /* --- vertical side dots --- */
      vdots.forEach((d, i) => {
        const wasActive = d.classList.contains('active');
        d.classList.toggle('active', i === idx);
        if (i === idx) restartFill(d, IMG_DURATION);
      });

      /* --- bottom dots --- */
      bdots.forEach((d, i) => {
        d.classList.toggle('active', i === idx);
        if (i === idx) restartFill(d, IMG_DURATION);
      });

      /* --- counter (01 / 04) --- */
      if (curEl) curEl.textContent = String(idx + 1).padStart(2, '0');

      /* --- progress bar --- */
      if (progressBar) {
        progressBar.style.transition = 'none';
        progressBar.style.width      = '0%';
        progressBar.offsetHeight;    // reflow
        progressBar.style.transition = `width ${IMG_DURATION}ms linear`;
        progressBar.style.width      = '100%';
      }

      current = idx;
    }

    function goNext() { showSlide((current + 1) % totalImgs); }
    function goPrev() { showSlide((current - 1 + totalImgs) % totalImgs); }

    function startAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(goNext, IMG_DURATION);
    }

    function resetAuto() { startAuto(); }

    /* arrow buttons */
    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        goPrev();
        resetAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        goNext();
        resetAuto();
      });
    }

    /* vertical dot clicks */
    vdots.forEach((dot, i) => {
      dot.addEventListener('click', () => { showSlide(i); resetAuto(); });
    });

    /* bottom dot clicks */
    bdots.forEach((dot, i) => {
      dot.addEventListener('click', () => { showSlide(i); resetAuto(); });
    });

    /* pause on hover */
    if (stage) {
      stage.addEventListener('mouseenter', () => clearInterval(autoTimer));
      stage.addEventListener('mouseleave', () => startAuto());
    }

    /* swipe / touch support */
    let touchStartX = 0;
    if (stage) {
      stage.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
          diff > 0 ? goNext() : goPrev();
          resetAuto();
        }
      }, { passive: true });
    }

    /* keyboard navigation */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { goNext(); resetAuto(); }
      if (e.key === 'ArrowLeft')  { goPrev(); resetAuto(); }
    });

    /* initialise */
    showSlide(0);
    startAuto();

  })();

  /* ================================================================
     20. CONSOLE SIGNATURE
  ================================================================ */
  console.log('%cDruk PNB Bank — Modern Redesign ✓', 'color:#D4A853;font-size:14px;font-weight:bold;');
  console.log('%cKingdom of Bhutan 🐉 | Your Partner in Growth', 'color:#0A1628;font-size:11px;');

}); // end DOMContentLoaded