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
          openPhaseInGallery(phase.src, data.title, phase.caption, 'Structural / Storm / Fire Restoration', button);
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
      openPhaseInGallery(
        thumb.dataset.lightboxSrc,
        baCaseTitle ? baCaseTitle.textContent : 'Project Phase',
        thumb.dataset.lightboxCaption,
        'Structural / Storm / Fire Restoration',
        thumb
      );
    });
  });

  // 4. Interactive Project Gallery Modal (Native <dialog>)
  const galleryItems = [
    {
      src: 'assets/images/hero-cover-roof.jpg',
      category: 'roofing',
      tag: 'ARCHITECTURAL ROOFING',
      meta: 'South Georgia · Architectural Shingles',
      title: 'Waterfront Architectural Shingle Roof System',
      caption: 'Precision charcoal architectural shingle roof with high-profile ridge cap on a waterfront residence in South Georgia.',
      service: 'Roofing (Shingle / Metal / Flat)'
    },
    {
      src: 'assets/images/metal-roof.jpg',
      category: 'roofing',
      tag: 'METAL ROOFING',
      meta: 'Nov 17 · Build CCR · Metal Roof System',
      title: 'Forest Green Ribbed Metal Roof Installation',
      caption: '"Interested in a metal roof? Check out this gem!" Heavy-gauge metal roofing panels with weather-tight ridge flashing and chimney counter-flashing.',
      service: 'Roofing (Shingle / Metal / Flat)'
    },
    {
      src: 'assets/images/insurance-roof.jpg',
      category: 'roofing',
      tag: 'INSURANCE ADVOCACY',
      meta: 'Sep 11 · Insurance Claim · Multi-Gable Re-Roof',
      title: 'Insurance-Cooperated Architectural Roof',
      caption: '"This one took some time, but we finally were able to get insurance to cooperate!!" Multi-valley residential roof replacement covered through claim advocacy.',
      service: 'Mitigation & Insurance Claim Assistance'
    },
    {
      src: 'assets/images/flat-roof.jpg',
      category: 'roofing',
      tag: 'WARRANTIED FLAT ROOF',
      meta: 'Aug 28 · Warranty Attached · Low-Slope Membrane',
      title: 'Professionally Warrantied Flat Roof System',
      // unslop-anything-ignore buzzword-copy
      caption: '"This homeowner needed to make sure the flat roof was professionally installed with the proper warranty attached." Seamless poolside low-slope roof.',
      service: 'Roofing (Shingle / Metal / Flat)'
    },
    {
      src: 'assets/images/reroof-2.jpg',
      category: 'roofing',
      tag: '40-SQUARE RE-ROOF',
      meta: 'Oct 2 · 4,000+ Sq Ft Roof · Full Tear-Off',
      title: '40-Square Architectural Re-Roof Transformation',
      caption: '"40 squares later and another happy client!" Full roof replacement spanning main gables, front porch overhang, and attached two-car carport.',
      service: 'Roofing (Shingle / Metal / Flat)'
    },
    {
      src: 'assets/images/reroof-4.jpg',
      category: 'roofing',
      tag: 'ROOF DECK PREP',
      meta: 'Oct 2 · Synthetic Underlayment',
      title: 'Synthetic Moisture Barrier & Valley Engineering',
      caption: 'Every re-roof starts with clean decking inspection, premium synthetic underlayment, valley lining, and precision starter courses.',
      service: 'Roofing (Shingle / Metal / Flat)'
    },
    {
      src: 'assets/images/pine-tree-restoration.jpg',
      category: 'restoration',
      tag: 'TREE & STORM RESTORATION',
      meta: 'Nov 15 · Storm Recovery · Structural Rebuild',
      title: 'Catastrophic 4-Pine-Tree Impact Restoration',
      caption: '"Almost done with this one. Can you tell 4 mature pine trees went right through this house?" Complete truss, roof, soffit, and interior rebuild.',
      service: 'Structural / Storm / Fire Restoration'
    },
    {
      src: 'assets/images/restoration-5.jpg',
      category: 'restoration',
      tag: 'FULL HOME REVAMP',
      meta: 'Oct 27 · Turn-Key Rebuild · Roofing, Framing & Paint',
      title: 'Complete Fire-Damaged Home Exterior Rebirth',
      caption: 'Following severe roof and structural fire damage, our crew installed brand-new trusses, architectural shingles, carport ceilings, and modern white brick paint.',
      service: 'Structural / Storm / Fire Restoration'
    },
    {
      src: 'assets/images/restoration-4.jpg',
      category: 'restoration',
      tag: 'STRUCTURAL FRAMING',
      meta: 'Oct 27 · Structural Carpentry · Interior Framing',
      title: 'Gut-to-Studs Structural Framing Reconstruction',
      caption: 'Complete removal of compromised framing and installation of plumb, code-compliant new timber wall studs and ceiling framing.',
      service: 'Structural / Storm / Fire Restoration'
    },
    {
      src: 'assets/images/restoration-3.jpg',
      category: 'restoration',
      tag: 'FIRE MITIGATION',
      meta: 'Oct 27 · Mitigation Phase · Demolition & Remediation',
      title: 'Heavy Fire & Smoke Structural Mitigation',
      caption: 'Safe, thorough strip-out of smoke-saturated materials and charred trusses down to the concrete slab so the rebuild starts completely clean.',
      service: 'Mitigation & Insurance Claim Assistance'
    },
    {
      src: 'assets/images/remodel-bedroom-after.jpg',
      category: 'remodeling',
      tag: 'INTERIOR REMODEL',
      meta: 'Recent Project · Interior Renovation · Paint & LVP Flooring',
      title: 'Completed Bedroom Remodel, Crown Molding & LVP Flooring',
      caption: 'Fresh interior paint, crisp white crown molding and trim, ceiling fan installation, and wood-look LVP flooring across the full room.',
      service: 'Home Remodeling / Addition / Investor Rehab'
    },
    {
      src: 'assets/images/remodel-hallway-after.jpg',
      category: 'remodeling',
      tag: 'PAINT & FLOORING',
      meta: 'Recent Project · Interior Finish · Paint, Trim & LVP',
      title: 'Freshly Painted Hallway, Trim & Wood-Look LVP Flooring',
      caption: 'Smooth interior drywall finish, neutral wall paint, white crown molding, six-panel doors, and continuous wood-look LVP flooring.',
      service: 'Interior & Exterior Painting'
    },
    {
      src: 'assets/images/sheetrock-progress.jpg',
      category: 'remodeling',
      tag: 'SHEETROCK & DRYWALL',
      meta: 'In-Progress · Sheetrock Hanging, Taping & Mudding',
      title: 'In-Progress Sheetrock & Drywall Finishing',
      caption: 'Wall and ceiling sheetrock installation, taping, and multi-coat joint compound finishing prepped for crisp interior paint.',
      service: 'Interior & Exterior Painting'
    },
    {
      src: 'assets/images/tile-install-2.jpg',
      category: 'remodeling',
      tag: 'TILE & FLOORING',
      meta: 'Nov 18 · Interior Remodel · Custom Tile Flooring',
      title: 'Classic Octagon & Gray Dot Mosaic Bath Floor',
      caption: '"What are your thoughts on this tile install?" Crisp geometric tile layout with uniform grout lines and clean plumbing rough-in transitions.',
      service: 'Flooring & Custom Tile Installation'
    },
    {
      src: 'assets/images/tile-install-1.jpg',
      category: 'remodeling',
      tag: 'FINISH CRAFTSMANSHIP',
      meta: 'Nov 18 · Detail Inspection · Flooring & Grout Work',
      title: 'Close-Up Tile Alignment & Grout Finish',
      caption: 'Our interior finish crews bring the same discipline to bathroom tile and flooring that our structural crews bring to 40-square roofs.',
      service: 'Flooring & Custom Tile Installation'
    }
  ];

  const galleryModal = document.getElementById('galleryModal');
  const galleryClose = document.getElementById('galleryClose');
  const galleryFilterBtns = document.querySelectorAll('[data-gallery-filter]');
  const galleryStage = document.getElementById('galleryStage');
  const galleryImg = document.getElementById('galleryImg');
  const galleryTag = document.getElementById('galleryTag');
  const galleryCounter = document.getElementById('galleryCounter');
  const galleryMeta = document.getElementById('galleryMeta');
  const galleryTitle = document.getElementById('galleryTitle');
  const galleryCaption = document.getElementById('galleryCaption');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');
  const galleryThumbs = document.getElementById('galleryThumbs');
  const galleryQuoteBtn = document.getElementById('galleryQuoteBtn');

  let activeGalleryCat = 'all';
  let filteredGallery = galleryItems.slice();
  let activeGalleryIndex = 0;
  let lastGalleryFocusEl = null;

  function renderGallerySlide() {
    const item = filteredGallery[activeGalleryIndex];
    if (!item) return;

    if (galleryImg) {
      galleryImg.src = item.src;
      galleryImg.alt = item.title;
    }
    if (galleryTag) galleryTag.textContent = item.tag;
    if (galleryCounter) galleryCounter.textContent = `${activeGalleryIndex + 1} / ${filteredGallery.length}`;
    if (galleryMeta) galleryMeta.textContent = item.meta;
    if (galleryTitle) galleryTitle.textContent = item.title;
    if (galleryCaption) galleryCaption.textContent = item.caption;
    if (galleryQuoteBtn) galleryQuoteBtn.dataset.service = item.service || 'Roofing (Shingle / Metal / Flat)';

    if (galleryThumbs) {
      Array.from(galleryThumbs.children).forEach((thumbBtn, idx) => {
        thumbBtn.classList.toggle('active', idx === activeGalleryIndex);
        if (idx === activeGalleryIndex) {
          thumbBtn.scrollIntoView({ block: 'nearest', inline: 'center' });
        }
      });
    }
  }

  function renderGalleryThumbs() {
    if (!galleryThumbs) return;
    galleryThumbs.innerHTML = '';
    filteredGallery.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `gallery-thumb-btn${idx === activeGalleryIndex ? ' active' : ''}`;
      btn.setAttribute('aria-label', `View ${item.title}`);
      btn.innerHTML = `<img src="${item.src}" alt="${item.title}" />`;
      btn.addEventListener('click', () => {
        activeGalleryIndex = idx;
        renderGallerySlide();
      });
      galleryThumbs.appendChild(btn);
    });
  }

  function setGalleryCategory(cat, startIndex = 0) {
    activeGalleryCat = cat;
    filteredGallery =
      cat === 'all' ? galleryItems.slice() : galleryItems.filter((item) => item.category === cat);
    activeGalleryIndex = Math.max(0, Math.min(startIndex, filteredGallery.length - 1));

    galleryFilterBtns.forEach((btn) => {
      const isMatch = btn.dataset.galleryFilter === cat;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    renderGalleryThumbs();
    renderGallerySlide();
  }

  function stepGallery(delta) {
    if (!filteredGallery.length) return;
    activeGalleryIndex = (activeGalleryIndex + delta + filteredGallery.length) % filteredGallery.length;
    renderGallerySlide();
  }

  function openGalleryModal(cat = 'all', startIndex = 0, returnFocusEl = null) {
    if (!galleryModal) return;
    lastGalleryFocusEl =
      returnFocusEl instanceof HTMLElement
        ? returnFocusEl
        : document.activeElement instanceof HTMLElement && document.activeElement !== document.body
          ? document.activeElement
          : null;
    setGalleryCategory(cat, startIndex);
    if (!galleryModal.open) galleryModal.showModal();
    document.body.style.overflow = 'hidden';
    if (galleryClose) galleryClose.focus();
  }

  function openPhaseInGallery(src, title, caption, service, returnFocusEl) {
    const existingIdx = galleryItems.findIndex((item) => item.src === src);
    if (existingIdx !== -1) {
      openGalleryModal('all', existingIdx, returnFocusEl);
      return;
    }
    if (!galleryModal) return;
    lastGalleryFocusEl = returnFocusEl instanceof HTMLElement ? returnFocusEl : null;
    activeGalleryCat = 'all';
    filteredGallery = [
      {
        src,
        category: 'restoration',
        tag: 'PROGRESS PHASE',
        meta: 'Before & After Progress Inspection',
        title,
        caption,
        service
      },
      ...galleryItems
    ];
    activeGalleryIndex = 0;
    galleryFilterBtns.forEach((btn) => {
      const isAll = btn.dataset.galleryFilter === 'all';
      btn.classList.toggle('active', isAll);
      btn.setAttribute('aria-selected', String(isAll));
    });
    renderGalleryThumbs();
    renderGallerySlide();
    if (!galleryModal.open) galleryModal.showModal();
    document.body.style.overflow = 'hidden';
    if (galleryClose) galleryClose.focus();
  }

  function closeGalleryModal() {
    if (!galleryModal) return;
    if (galleryModal.open) galleryModal.close();
  }

  if (galleryModal) {
    galleryModal.addEventListener('close', () => {
      document.body.style.overflow = '';
      if (lastGalleryFocusEl) {
        lastGalleryFocusEl.focus();
        lastGalleryFocusEl = null;
      }
    });

    galleryModal.addEventListener('click', (e) => {
      if (e.target === galleryModal) closeGalleryModal();
    });
  }

  document.querySelectorAll('[data-open-gallery]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openGalleryModal(trigger.dataset.openGallery || 'all', 0, trigger);
    });
  });

  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setGalleryCategory(btn.dataset.galleryFilter || 'all', 0);
    });
  });

  if (galleryPrev) galleryPrev.addEventListener('click', () => stepGallery(-1));
  if (galleryNext) galleryNext.addEventListener('click', () => stepGallery(1));
  if (galleryClose) galleryClose.addEventListener('click', closeGalleryModal);

  if (galleryStage) {
    let touchStartX = 0;
    galleryStage.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0]?.clientX || 0;
      },
      { passive: true }
    );
    galleryStage.addEventListener(
      'touchend',
      (e) => {
        const deltaX = (e.changedTouches[0]?.clientX || 0) - touchStartX;
        if (Math.abs(deltaX) > 40) {
          stepGallery(deltaX < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  document.addEventListener('keydown', (e) => {
    if (!galleryModal || !galleryModal.open) return;
    if (e.key === 'ArrowLeft') stepGallery(-1);
    if (e.key === 'ArrowRight') stepGallery(1);
  });

  // 5. Scope & Budget Planner Modal (Native <dialog>)
  const plannerModal = document.getElementById('plannerModal');
  const openPlannerBtn = document.getElementById('openPlannerBtn');
  const plannerClose = document.getElementById('plannerClose');
  let lastPlannerFocusEl = null;

  function openPlannerModal(triggerEl) {
    if (!plannerModal) return;
    lastPlannerFocusEl =
      triggerEl instanceof HTMLElement
        ? triggerEl
        : document.activeElement instanceof HTMLElement && document.activeElement !== document.body
          ? document.activeElement
          : null;
    if (!plannerModal.open) plannerModal.showModal();
    document.body.style.overflow = 'hidden';
    if (plannerClose) plannerClose.focus();
  }

  function closePlannerModal() {
    if (!plannerModal) return;
    if (plannerModal.open) plannerModal.close();
  }

  if (openPlannerBtn) {
    openPlannerBtn.addEventListener('click', () => openPlannerModal(openPlannerBtn));
  }
  if (plannerClose) {
    plannerClose.addEventListener('click', closePlannerModal);
  }
  if (plannerModal) {
    plannerModal.addEventListener('close', () => {
      document.body.style.overflow = '';
      if (lastPlannerFocusEl) {
        lastPlannerFocusEl.focus();
        lastPlannerFocusEl = null;
      }
    });
    plannerModal.addEventListener('click', (e) => {
      if (e.target === plannerModal) closePlannerModal();
    });
  }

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

      lastPlannerFocusEl = null;
      closePlannerModal();
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      projectDetailsTextarea?.focus();
    });
  }

  // Gallery Modal "Request Similar Quote" button
  if (galleryQuoteBtn) {
    galleryQuoteBtn.addEventListener('click', () => {
      const targetService = galleryQuoteBtn.dataset.service;
      if (projectServiceSelect && targetService) {
        Array.from(projectServiceSelect.options).forEach((opt) => {
          if (opt.value === targetService) {
            projectServiceSelect.value = targetService;
          }
        });
      }
      if (projectDetailsTextarea && galleryTitle) {
        projectDetailsTextarea.value = `Interested in project similar to: ${galleryTitle.textContent}\n\nAdditional Notes: `;
      }
      lastGalleryFocusEl = null;
      closeGalleryModal();
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('clientName')?.focus();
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

  // 8. Floating Scroll-to-Top Button
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  function updateScrollTopBtn() {
    if (!scrollTopBtn) return;
    scrollTopBtn.classList.toggle('visible', window.scrollY > 450);
  }

  if (scrollTopBtn) {
    window.addEventListener('scroll', updateScrollTopBtn, { passive: true });
    updateScrollTopBtn();

    scrollTopBtn.addEventListener('click', () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth'
      });
    });
  }
});
