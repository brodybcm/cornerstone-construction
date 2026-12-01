// Cornerstone Construction & Restoration LLC (Build CCR) — Interactive Site Logic

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Hero Spotlight Switcher
  const spotlightImg = document.getElementById('spotlightImg');
  const spotlightTag = document.getElementById('spotlightTag');
  const spotlightTitle = document.getElementById('spotlightTitle');
  const spotlightDesc = document.getElementById('spotlightDesc');
  const showcaseThumbs = document.querySelectorAll('.showcase-thumb');

  showcaseThumbs.forEach((btn) => {
    btn.addEventListener('click', () => {
      showcaseThumbs.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (spotlightImg) {
        spotlightImg.src = btn.dataset.img;
        spotlightImg.alt = btn.dataset.title || 'Featured project photo';
      }
      if (spotlightTag) spotlightTag.textContent = btn.dataset.tag;
      if (spotlightTitle) spotlightTitle.textContent = btn.dataset.title;
      if (spotlightDesc) spotlightDesc.textContent = btn.dataset.desc;
    });
  });

  // 3. Before & After Transformation Slider & Case Switcher
  const baStage = document.getElementById('baStage');
  const baRange = document.getElementById('baRange');
  const baBeforeImg = document.getElementById('baBeforeImg');
  const baAfterImg = document.getElementById('baAfterImg');
  const baBeforeLabel = document.getElementById('baBeforeLabel');
  const baAfterLabel = document.getElementById('baAfterLabel');
  const baLegendBeforeText = document.getElementById('baLegendBeforeText');
  const baLegendAfterText = document.getElementById('baLegendAfterText');
  const baCaseBadge = document.getElementById('baCaseBadge');
  const baCaseTitle = document.getElementById('baCaseTitle');
  const baCaseQuote = document.getElementById('baCaseQuote');
  const baSpecTrades = document.getElementById('baSpecTrades');
  const baSpecScope = document.getElementById('baSpecScope');
  const baProgressThumbs = document.getElementById('baProgressThumbs');
  const presetBtns = document.querySelectorAll('.preset-btn');
  const caseTabs = document.querySelectorAll('.case-tab');

  const caseStudies = {
    restoration: {
      badge: 'CASE STUDY 01 • FULL PROPERTY RESTORATION',
      title: 'From Charred Roof Trusses to Complete Exterior & Structural Renewal',
      quote:
        '"Swipe to see some progress photos from our most recent restoration project! Are you interested in starting an investment portfolio? Or does your home simply just need to be revamped? Call us @ Build CCR we would be happy to help!"',
      beforeImg: 'assets/images/restoration-1.jpg',
      afterImg: 'assets/images/restoration-5.jpg',
      beforeLabel: 'BEFORE • FIRE DAMAGE',
      afterLabel: 'AFTER • FULL REBUILD',
      legendBefore: 'Before: Charred Trusses & Fire Damage',
      legendAfter: 'After: New Roof, Carport & Painted Brick',
      trades: 'Mitigation, Framing, Roofing, Paint & Trim',
      scope: 'Full Truss Replacement, Interior Gut & Exterior Brick Coating',
      phases: [
        {
          src: 'assets/images/restoration-1.jpg',
          label: '1. Exterior Damage',
          caption: 'Phase 1: Fire-damaged brick structure and charred roof trusses before demolition.'
        },
        {
          src: 'assets/images/restoration-3.jpg',
          label: '2. Charred Trusses',
          caption: 'Phase 2: Interior gut and inspection of fire-charred trusses and wall framing.'
        },
        {
          src: 'assets/images/restoration-4.jpg',
          label: '3. New Framing',
          caption: 'Phase 3: New interior timber stud framing and structural rebuild in progress.'
        },
        {
          src: 'assets/images/restoration-5.jpg',
          label: '4. Exterior Rebuilt',
          caption: 'Phase 4: Completed roof system, rebuilt carport, fresh white masonry coating, and new entry doors.'
        }
      ]
    },
    reroof: {
      badge: 'CASE STUDY 02 • 40-SQUARE ARCHITECTURAL RE-ROOF',
      title: '40-Square Full Tear-Off, Synthetic Moisture Barrier & Architectural Shingles',
      quote:
        '"Before and after of our most recent re-roof. 40 squares later and another happy client! Are you in the market for a new roof, home addition, or remodel? Call or message us today #buildccr"',
      beforeImg: 'assets/images/reroof-5.jpg',
      afterImg: 'assets/images/reroof-1.jpg',
      beforeLabel: 'DURING • UNDERLAYMENT',
      afterLabel: 'AFTER • 40-SQ ROOF',
      legendBefore: 'During: Tear-Off & Synthetic Underlayment',
      legendAfter: 'After: 40-Square Charcoal Architectural Roof',
      trades: 'Roof Tear-Off, Decking Prep, Synthetic Underlayment & Shingles',
      scope: '40 Squares (~4,000+ Sq Ft) Full Residential Roof & Carport Replacement',
      phases: [
        {
          src: 'assets/images/reroof-5.jpg',
          label: '1. Full Underlayment',
          caption: 'Phase 1: Complete tear-off and installation of synthetic roof underlayment across all 40 squares.'
        },
        {
          src: 'assets/images/reroof-3.jpg',
          label: '2. Front Porch Prep',
          caption: 'Phase 2: Valley flashing, drip edge, and front porch gable underlayment setup.'
        },
        {
          src: 'assets/images/reroof-4.jpg',
          label: '3. Shingle Layup',
          caption: 'Phase 3: Staggered architectural shingle installation with roof protection pads.'
        },
        {
          src: 'assets/images/reroof-1.jpg',
          label: '4. Completed 40-Sq',
          caption: 'Phase 4: Finished 40-square charcoal architectural shingle roof with clean driveway & lawn.'
        }
      ]
    }
  };

  function setSliderPosition(pos) {
    const clamped = Math.max(2, Math.min(98, Number(pos)));
    if (baStage) baStage.style.setProperty('--pos', `${clamped}%`);
    if (baRange) baRange.value = String(clamped);
    presetBtns.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.pos) === clamped);
    });
  }

  if (baRange) {
    baRange.addEventListener('input', (e) => {
      setSliderPosition(e.target.value);
    });
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setSliderPosition(btn.dataset.pos);
    });
  });

  function renderCaseStudy(caseKey) {
    const data = caseStudies[caseKey];
    if (!data) return;

    if (baBeforeImg) baBeforeImg.src = data.beforeImg;
    if (baAfterImg) baAfterImg.src = data.afterImg;
    if (baBeforeLabel) baBeforeLabel.textContent = data.beforeLabel;
    if (baAfterLabel) baAfterLabel.textContent = data.afterLabel;
    if (baLegendBeforeText) baLegendBeforeText.textContent = data.legendBefore;
    if (baLegendAfterText) baLegendAfterText.textContent = data.legendAfter;
    if (baCaseBadge) baCaseBadge.textContent = data.badge;
    if (baCaseTitle) baCaseTitle.textContent = data.title;
    if (baCaseQuote) baCaseQuote.textContent = data.quote;
    if (baSpecTrades) baSpecTrades.textContent = data.trades;
    if (baSpecScope) baSpecScope.textContent = data.scope;

    if (baProgressThumbs) {
      baProgressThumbs.innerHTML = '';
      data.phases.forEach((phase) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'prog-thumb';
        button.dataset.lightboxSrc = phase.src;
        button.dataset.lightboxCaption = phase.caption;
        button.innerHTML = `
          <img src="${phase.src}" alt="${phase.label}" />
          <span>${phase.label}</span>
        `;
        button.addEventListener('click', () => {
          openLightbox(phase.src, data.title, phase.caption);
        });
        baProgressThumbs.appendChild(button);
      });
    }

    setSliderPosition(50);
  }

  caseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      caseTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderCaseStudy(tab.dataset.case);
    });
  });

  // Bind initial progress thumbs
  document.querySelectorAll('.prog-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      openLightbox(
        thumb.dataset.lightboxSrc,
        baCaseTitle ? baCaseTitle.textContent : 'Project Phase',
        thumb.dataset.lightboxCaption
      );
    });
  });

  // 4. Filterable Portfolio Gallery
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });

  // 5. Lightbox Modal for Project Inspection
  const lightbox = document.getElementById('projectLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxQuoteBtn = document.getElementById('lightboxQuoteBtn');
  let lastFocusedEl = null;

  function openLightbox(src, title, caption, returnFocusEl) {
    if (!lightbox) return;
    lastFocusedEl =
      returnFocusEl instanceof HTMLElement
        ? returnFocusEl
        : document.activeElement instanceof HTMLElement && document.activeElement !== document.body
          ? document.activeElement
          : null;
    if (lightboxImg) {
      lightboxImg.src = src;
      lightboxImg.alt = title || 'Cornerstone Construction Project Photo';
    }
    if (lightboxTitle) lightboxTitle.textContent = title || 'Project Inspection';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl) {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  projectCards.forEach((card) => {
    card.addEventListener('click', () => {
      openLightbox(
        card.dataset.lightboxSrc,
        card.dataset.lightboxTitle,
        card.dataset.lightboxCaption,
        card.querySelector('.project-zoom-btn')
      );
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxQuoteBtn) lightboxQuoteBtn.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  // 6. Interactive Project Scope & Budget Planner
  const estPills = document.querySelectorAll('.est-pill');
  const estSizeRange = document.getElementById('estSizeRange');
  const estUnitLabel = document.getElementById('estUnitLabel');
  const estSizeReadout = document.getElementById('estSizeReadout');
  const estSummaryTitle = document.getElementById('estSummaryTitle');
  const estPriceRange = document.getElementById('estPriceRange');
  const estTimeline = document.getElementById('estTimeline');
  const estInsuranceNote = document.getElementById('estInsuranceNote');
  const estIncludesList = document.getElementById('estIncludesList');
  const estInsuranceCheck = document.getElementById('estInsuranceCheck');
  const estPaintCheck = document.getElementById('estPaintCheck');
  const estFlooringCheck = document.getElementById('estFlooringCheck');
  const estMitigationCheck = document.getElementById('estMitigationCheck');
  const applyEstimateBtn = document.getElementById('applyEstimateBtn');

  const categoryIncludes = {
    shingle: [
      'Complete tear-off, decking inspection & synthetic moisture underlayment',
      'Architectural shingles with proper manufacturer warranty attached',
      'Ridge vent system, valley flashing & magnetic nail cleanup'
    ],
    metal: [
      'Heavy-gauge ribbed or standing-seam metal roofing panels',
      'Custom ridge caps, chimney/wall flashing & high-wind fastening',
      'Long-term weather protection built for South Georgia storms'
    ],
    flat: [
      'Commercial-grade low-slope / flat roof membrane installation',
      'Proper manufacturer warranty attached & sealed perimeter flashing',
      'Positive drainage inspection & watertight seam detailing'
    ],
    restoration: [
      'Fallen-tree, wind, water, or fire structural framing & truss rebuild',
      'Full roof deck, exterior brick/siding & interior stud reconstruction',
      'Direct insurance adjuster walk-through & line-item documentation'
    ],
    remodel: [
      'Single-contractor coordination across all 6 core residential trades',
      'Structural framing, room additions, kitchen/bath & exterior curb appeal',
      'Ideal for family home revamps & turn-key investment properties'
    ],
    tilepaint: [
      'Subfloor leveling, waterproof prep & precision tile/LVP installation',
      'Interior drywall finishing, trim carpentry & stain-blocking primer',
      'High-durability exterior brick, siding & fascia coatings'
    ]
  };

  let activeEstPill = document.querySelector('.est-pill.active');

  function formatUSD(num) {
    return '$' + (Math.round(num / 50) * 50).toLocaleString('en-US');
  }

  function updateEstimator() {
    if (!activeEstPill || !estSizeRange) return;
    const cat = activeEstPill.dataset.cat;
    const name = activeEstPill.dataset.name;
    const rateLow = Number(activeEstPill.dataset.rateLow);
    const rateHigh = Number(activeEstPill.dataset.rateHigh);
    const timeline = activeEstPill.dataset.timeline;
    const units = Number(estSizeRange.value);

    const isRoof = cat === 'shingle' || cat === 'metal' || cat === 'flat';
    if (estUnitLabel) {
      estUnitLabel.textContent = `2. Approximate ${activeEstPill.dataset.unit}`;
    }
    if (estSizeReadout) {
      estSizeReadout.textContent = isRoof
        ? `${units} Squares (~${(units * 100).toLocaleString()} sq ft)`
        : `~${(units * 100).toLocaleString()} sq ft area`;
    }

    let low = units * rateLow;
    let high = units * rateHigh;

    if (estPaintCheck && estPaintCheck.checked) {
      low += 2400;
      high += 4500;
    }
    if (estFlooringCheck && estFlooringCheck.checked) {
      low += 2800;
      high += 5400;
    }
    if (estMitigationCheck && estMitigationCheck.checked) {
      low += 1200;
      high += 2500;
    }

    if (estSummaryTitle) estSummaryTitle.textContent = name;
    if (estPriceRange) {
      estPriceRange.textContent = `${formatUSD(low)} – ${formatUSD(high)}`;
    }
    if (estTimeline) estTimeline.textContent = timeline;

    if (estInsuranceNote) {
      if (estInsuranceCheck && estInsuranceCheck.checked) {
        estInsuranceNote.textContent =
          '✓ Insurance Claim Mode: We assist with adjuster documentation & carrier cooperation';
      } else {
        estInsuranceNote.textContent =
          'Direct homeowner / investor estimate — or ask about insurance claim cooperation';
      }
    }

    if (estIncludesList && categoryIncludes[cat]) {
      estIncludesList.innerHTML = categoryIncludes[cat]
        .map((item) => `<li>${item}</li>`)
        .join('');
    }
  }

  estPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      estPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeEstPill = pill;

      if (estSizeRange) {
        estSizeRange.min = pill.dataset.min;
        estSizeRange.max = pill.dataset.max;
        estSizeRange.value = pill.dataset.default;
      }
      updateEstimator();
    });
  });

  if (estSizeRange) estSizeRange.addEventListener('input', updateEstimator);
  [estInsuranceCheck, estPaintCheck, estFlooringCheck, estMitigationCheck].forEach((chk) => {
    if (chk) chk.addEventListener('change', updateEstimator);
  });

  updateEstimator();

  // Transfer Estimator Scope to Contact Form
  const projectServiceSelect = document.getElementById('projectService');
  const projectDetailsTextarea = document.getElementById('projectDetails');

  if (applyEstimateBtn) {
    applyEstimateBtn.addEventListener('click', () => {
      const addons = [];
      if (estInsuranceCheck && estInsuranceCheck.checked) addons.push('Insurance Claim Cooperation');
      if (estPaintCheck && estPaintCheck.checked) addons.push('Interior/Exterior Painting');
      if (estFlooringCheck && estFlooringCheck.checked) addons.push('Custom Tile/Flooring');
      if (estMitigationCheck && estMitigationCheck.checked) addons.push('Urgent Mitigation');

      const summaryText = [
        `Configured Project Scope: ${estSummaryTitle ? estSummaryTitle.textContent : ''}`,
        `Estimated Scale: ${estSizeReadout ? estSizeReadout.textContent : ''}`,
        `Ballpark Range: ${estPriceRange ? estPriceRange.textContent : ''}`,
        addons.length ? `Additional Selections: ${addons.join(', ')}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      if (projectDetailsTextarea) {
        projectDetailsTextarea.value = summaryText + '\n\nAdditional Notes: ';
      }

      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      projectDetailsTextarea?.focus();
    });
  }

  // Service Card "Get Estimate" quick-select buttons
  document.querySelectorAll('.select-service-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetService = btn.dataset.service;
      if (projectServiceSelect && targetService) {
        Array.from(projectServiceSelect.options).forEach((opt) => {
          if (opt.value === targetService) {
            projectServiceSelect.value = targetService;
          }
        });
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('clientName')?.focus();
    });
  });

  // 7. Interactive Estimate Form Submission & Mailto / Clipboard Brief
  const estimateForm = document.getElementById('estimateForm');
  const formSuccessPanel = document.getElementById('formSuccessPanel');
  const confirmName = document.getElementById('confirmName');
  const confirmSummaryBox = document.getElementById('confirmSummaryBox');
  const confirmMailtoLink = document.getElementById('confirmMailtoLink');
  const copyBriefBtn = document.getElementById('copyBriefBtn');
  const resetFormBtn = document.getElementById('resetFormBtn');

  if (estimateForm) {
    estimateForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('clientName')?.value.trim() || 'Valued Client';
      const phone = document.getElementById('clientPhone')?.value.trim() || 'Not provided';
      const email = document.getElementById('clientEmail')?.value.trim() || 'Not provided';
      const city = document.getElementById('clientCity')?.value.trim() || 'Valdosta / South GA';
      const service = document.getElementById('projectService')?.value || 'General Contracting';
      const urgency = document.getElementById('projectUrgency')?.value || 'Standard Estimate';
      const details = document.getElementById('projectDetails')?.value.trim() || 'Please contact me to schedule an on-site estimate.';

      const brief = [
        `CORNERSTONE CONSTRUCTION & RESTORATION LLC — ESTIMATE REQUEST`,
        `-------------------------------------------------------------`,
        `Client Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Property Location: ${city}`,
        `Primary Service: ${service}`,
        `Timeline / Urgency: ${urgency}`,
        ``,
        `Project Notes & Scope:`,
        details
      ].join('\n');

      if (confirmName) confirmName.textContent = name;
      if (confirmSummaryBox) confirmSummaryBox.textContent = brief;

      const subject = encodeURIComponent(`Free Estimate Request: ${service} (${city}) - ${name}`);
      const body = encodeURIComponent(brief);
      if (confirmMailtoLink) {
        confirmMailtoLink.href = `mailto:Admin@buildccr.com?subject=${subject}&body=${body}`;
      }

      estimateForm.hidden = true;
      if (formSuccessPanel) formSuccessPanel.hidden = false;
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const text = confirmSummaryBox ? confirmSummaryBox.textContent : '';
      try {
        await navigator.clipboard.writeText(text);
        copyBriefBtn.textContent = '✓ Copied to Clipboard!';
        setTimeout(() => {
          copyBriefBtn.textContent = 'Copy Brief to Clipboard';
        }, 2500);
      } catch {
        copyBriefBtn.textContent = 'Select text above to copy';
      }
    });
  }

  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      if (formSuccessPanel) formSuccessPanel.hidden = true;
      if (estimateForm) estimateForm.hidden = false;
    });
  }
});
