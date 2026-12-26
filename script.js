/* ============================================================
   QuickSahayak — Frontend Interactivity (Vanilla JavaScript)
   Simulated client-side AI triage & booking demo.
   No backend, database, or live AI API connected.
   ============================================================ */

(() => {
  "use strict";

  /* ----------------------------------------------------------
     Sample Knowledge Base for Simulated AI Problem Detection
     ---------------------------------------------------------- */
  const SCENARIOS = {
    plumbing: {
      key: "plumbing",
      category: "Plumbing",
      service: "Plumber",
      roomDefault: "Kitchen",
      prompt: "Water is dripping slowly from the pipe beneath my kitchen sink and leaving moisture inside the cabinet.",
      title: "Possible under-sink trap or seal leak",
      heroLine: "Possible plumbing issue detected – Recommended service: Plumber.",
      heroCause: "Loose P-trap / washer",
      priority: "Medium Priority",
      priorityClass: "priority-medium",
      confidence: 94,
      estimate: "₹450 – ₹1,200",
      breakdown: [
        { label: "Inspection / Visit", value: "₹199" },
        { label: "Typical Labor", value: "₹250 – ₹650" },
        { label: "Minor Parts (est.)", value: "₹150 – ₹350" },
      ],
      causes: [
        "Loose P-trap slip nut or worn rubber washer",
        "Hairline crack in drain pipe joint or coupling",
        "Slow seepage around the braided supply valve",
      ],
      tips: [
        "Place a dry bowl or towel underneath the drip",
        "Close the angle shut-off valve gently if flow rises",
        "Avoid overtightening PVC nuts by hand",
      ],
      pro: {
        name: "Rajesh Verma",
        meta: "Master Plumber · 4.9 ★ · 11 yrs exp",
        eta: "Est. 45 min slot",
        img: "assets/images/pro-2.jpg",
      },
      keywords: ["water", "leak", "leaking", "drip", "dripping", "pipe", "sink", "faucet", "tap", "drain", "clog", "choke", "blocked", "flush", "toilet", "bathroom", "plumb", "seepage", "moisture", "basin", "shower", "valve"],
    },
    electrical: {
      key: "electrical",
      category: "Electrical",
      service: "Electrician",
      roomDefault: "Hallway / Main Panel",
      prompt: "The MCB circuit breaker keeps tripping whenever we switch on the bathroom geyser or iron.",
      title: "Likely circuit overload or earth leakage fault",
      heroLine: "Possible electrical issue detected – Recommended service: Electrician.",
      heroCause: "MCB overload / leakage",
      priority: "High Priority",
      priorityClass: "priority-high",
      confidence: 92,
      estimate: "₹399 – ₹1,400",
      breakdown: [
        { label: "Safety Inspection", value: "₹199" },
        { label: "Fault Diagnostics", value: "₹200 – ₹700" },
        { label: "MCB / Switch (est.)", value: "₹250 – ₹500" },
      ],
      causes: [
        "Overloaded branch circuit sharing high-wattage loads",
        "Faulty geyser heating element causing earth leakage",
        "Loose neutral terminal or aging MCB breaker",
      ],
      tips: [
        "Keep the tripping appliance switched off at the wall",
        "Never force a breaker back on repeatedly",
        "Check for burning smell or warm switch plates",
      ],
      pro: {
        name: "Daniel Fernandes",
        meta: "Master Electrician · 4.9 ★ · 9 yrs exp",
        eta: "Est. 40 min slot",
        img: "assets/images/pro-1.jpg",
      },
      keywords: ["mcb", "breaker", "trip", "tripping", "switch", "socket", "wire", "wiring", "spark", "shock", "power", "light", "bulb", "fan", "inverter", "voltage", "geyser", "short", "circuit", "electric", "plug", "fuse"],
    },
    hvac: {
      key: "hvac",
      category: "AC & HVAC",
      service: "AC Technician",
      roomDefault: "Bedroom",
      prompt: "My bedroom split AC is running continuously but blowing warm air and not cooling the room.",
      title: "Reduced cooling efficiency or airflow restriction",
      heroLine: "Possible cooling issue detected – Recommended service: AC Technician.",
      heroCause: "Clogged filter / low gas",
      priority: "Medium Priority",
      priorityClass: "priority-medium",
      confidence: 95,
      estimate: "₹599 – ₹2,100",
      breakdown: [
        { label: "Diagnostic Visit", value: "₹249" },
        { label: "Foam-Jet Service", value: "₹350 – ₹850" },
        { label: "Gas Top-up (if req.)", value: "₹900 – ₹1,200" },
      ],
      causes: [
        "Dust-clogged indoor air filters or evaporator coil",
        "Low refrigerant pressure from a minor coil leak",
        "Capacitor weakening or outdoor condenser blockage",
      ],
      tips: [
        "Confirm thermostat is set to Cool mode around 22–24°C",
        "Rinse removable indoor mesh filters gently if dusty",
        "Ensure outdoor unit vents have clear airflow",
      ],
      pro: {
        name: "Ananya Sharma",
        meta: "HVAC & Smart Home Eng. · 4.8 ★ · 8 yrs exp",
        eta: "Est. 60 min slot",
        img: "assets/images/pro-3.jpg",
      },
      keywords: ["ac", "air conditioner", "cooling", "cool", "warm air", "hvac", "thermostat", "refrigerant", "gas", "compressor", "split ac", "vent", "filter", "coil", "condenser", "freezing", "ice", "heating"],
    },
    appliance: {
      key: "appliance",
      category: "Appliances",
      service: "Appliance Technician",
      roomDefault: "Laundry / Utility",
      prompt: "Our front-load washing machine stops mid-cycle and refuses to drain water properly.",
      title: "Possible drain pump blockage or sensor fault",
      heroLine: "Possible appliance issue detected – Recommended service: Appliance Technician.",
      heroCause: "Drain filter / pump jam",
      priority: "Medium Priority",
      priorityClass: "priority-medium",
      confidence: 90,
      estimate: "₹499 – ₹1,800",
      breakdown: [
        { label: "Inspection / Visit", value: "₹249" },
        { label: "Cleaning & Labor", value: "₹250 – ₹850" },
        { label: "Pump / Seal (if req.)", value: "₹400 – ₹750" },
      ],
      causes: [
        "Coins, lint, or debris obstructing the drain pump filter",
        "Kinked rear drain hose restricting water exit",
        "Door-latch interlock or pressure sensor error",
      ],
      tips: [
        "Unplug the machine before opening the lower drain trap",
        "Keep a shallow tray ready to catch residual water",
        "Check that the rear drain hose is not pinched",
      ],
      pro: {
        name: "Ananya Sharma",
        meta: "HVAC & Appliance Eng. · 4.8 ★ · 8 yrs exp",
        eta: "Est. 75 min slot",
        img: "assets/images/pro-3.jpg",
      },
      keywords: ["washing machine", "washer", "fridge", "refrigerator", "microwave", "oven", "dishwasher", "purifier", "ro", "chimney", "dryer", "appliance", "spin", "drum", "noise", "vibrating", "not draining", "error code"],
    },
    carpentry: {
      key: "carpentry",
      category: "Carpentry",
      service: "Carpenter",
      roomDefault: "Kitchen",
      prompt: "Two modular kitchen cabinet doors are sagging and the soft-close hinge screw has loosened.",
      title: "Loose hinge anchor or misaligned cabinet hardware",
      heroLine: "Possible woodwork issue detected – Recommended service: Carpenter.",
      heroCause: "Stripped hinge screw",
      priority: "Low Priority",
      priorityClass: "priority-low",
      confidence: 91,
      estimate: "₹399 – ₹1,500",
      breakdown: [
        { label: "Inspection / Visit", value: "₹199" },
        { label: "Hardware Alignment", value: "₹200 – ₹650" },
        { label: "Soft-Close Hinges", value: "₹180 – ₹650" },
      ],
      causes: [
        "Stripped screw holes in MDF or particleboard carcass",
        "Worn hydraulic damper inside soft-close hinge cup",
        "Drawer channel runners bent from heavy cookware",
      ],
      tips: [
        "Remove heavy items from the sagging door shelves",
        "Avoid forcing the door shut if it rubs the frame",
        "Keep any detached screws safely for the carpenter",
      ],
      pro: {
        name: "Rajesh Verma",
        meta: "Fixtures & Repair Lead · 4.9 ★ · 11 yrs exp",
        eta: "Same-day slot",
        img: "assets/images/pro-2.jpg",
      },
      keywords: ["cabinet", "hinge", "door", "wood", "drawer", "lock", "handle", "cupboard", "wardrobe", "shelf", "furniture", "table", "chair", "screw", "carpenter", "curtain", "rod", "aligned", "stuck door", "squeak"],
    },
    cleaning: {
      key: "cleaning",
      category: "Deep Cleaning",
      service: "Cleaning Specialist",
      roomDefault: "Kitchen",
      prompt: "My kitchen tiles, chimney hood, and marble island need deep grease removal and sanitization.",
      title: "Recommended deep kitchen degreasing & sanitization",
      heroLine: "Home care request detected – Recommended service: Cleaning Specialist.",
      heroCause: "Grease & scale buildup",
      priority: "Low Priority",
      priorityClass: "priority-low",
      confidence: 93,
      estimate: "₹799 – ₹2,800",
      breakdown: [
        { label: "Kitchen Base Pack", value: "₹799" },
        { label: "Chimney / Appliances", value: "₹450 – ₹900" },
        { label: "Full Home Add-on", value: "₹550 – ₹1,100" },
      ],
      causes: [
        "Accumulated cooking oil vapor around backsplash & hood",
        "Hard-water mineral scaling around steel sinks and taps",
        "Grout discoloration needing pH-safe steam treatment",
      ],
      tips: [
        "Clear fragile countertop jars before the team arrives",
        "Keep exhaust fans available for quick ventilation",
        "Mention natural marble surfaces so safe cleaners are used",
      ],
      pro: {
        name: "Ananya Sharma",
        meta: "Home Care Coordinator · 4.8 ★ · 8 yrs exp",
        eta: "Next morning slot",
        img: "assets/images/pro-3.jpg",
      },
      keywords: ["clean", "cleaning", "deep clean", "stain", "grease", "sanitize", "sanitization", "dust", "sofa", "carpet", "mold", "mould", "odor", "smell", "kitchen clean", "bathroom clean", "scrub", "tiles", "pest", "wash"],
    },
  };

  /* ----------------------------------------------------------
     DOM References
     ---------------------------------------------------------- */
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const heroPromptForm = document.getElementById("heroPromptForm");
  const heroProblemInput = document.getElementById("heroProblemInput");
  const heroCardUrgency = document.getElementById("heroCardUrgency");
  const heroCardQuery = document.getElementById("heroCardQuery");
  const heroCardConfidence = document.getElementById("heroCardConfidence");
  const heroCardTitle = document.getElementById("heroCardTitle");
  const heroCardEstimate = document.getElementById("heroCardEstimate");
  const heroCardCause = document.getElementById("heroCardCause");
  const heroCardOpenBtn = document.getElementById("heroCardOpenBtn");

  const aiInput = document.getElementById("ai-input");
  const roomSelect = document.getElementById("roomSelect");
  const analyzeBtn = document.getElementById("analyzeBtn");
  const scanLoader = document.getElementById("scanLoader");
  const diagnosticContent = document.getElementById("diagnosticContent");
  const analysisTimestamp = document.getElementById("analysisTimestamp");

  const diagCategoryLabel = document.getElementById("diagCategoryLabel");
  const diagTitle = document.getElementById("diagTitle");
  const diagService = document.getElementById("diagService");
  const diagPriority = document.getElementById("diagPriority");
  const diagConfidenceText = document.getElementById("diagConfidenceText");
  const diagConfidenceBar = document.getElementById("diagConfidenceBar");
  const diagCauses = document.getElementById("diagCauses");
  const diagTips = document.getElementById("diagTips");
  const diagCostTotal = document.getElementById("diagCostTotal");
  const diagCostBreakdown = document.getElementById("diagCostBreakdown");
  const diagProImg = document.getElementById("diagProImg");
  const diagProEta = document.getElementById("diagProEta");
  const diagProName = document.getElementById("diagProName");
  const diagProMeta = document.getElementById("diagProMeta");
  const diagBookBtn = document.getElementById("diagBookBtn");

  const uploadBox = document.getElementById("uploadBox");
  const issuePhotoInput = document.getElementById("issuePhotoInput");
  const uploadPlaceholder = document.getElementById("uploadPlaceholder");
  const uploadPreview = document.getElementById("uploadPreview");
  const uploadPreviewImg = document.getElementById("uploadPreviewImg");
  const uploadFileName = document.getElementById("uploadFileName");
  const removePhotoBtn = document.getElementById("removePhotoBtn");

  const bookingModal = document.getElementById("bookingModal");
  const bookingFormWrap = document.getElementById("bookingFormWrap");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const bookingForm = document.getElementById("bookingForm");
  const modalServiceName = document.getElementById("modalServiceName");
  const modalServiceCost = document.getElementById("modalServiceCost");
  const modalProName = document.getElementById("modalProName");
  const bookingDate = document.getElementById("bookingDate");
  const bookingNotes = document.getElementById("bookingNotes");
  const bookingRefCode = document.getElementById("bookingRefCode");
  const bookingSuccessDetail = document.getElementById("bookingSuccessDetail");
  const toastContainer = document.getElementById("toastContainer");

  let activeUrgency = "Soon";
  let currentScenario = SCENARIOS.plumbing;

  /* ----------------------------------------------------------
     Utilities
     ---------------------------------------------------------- */
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function classifyProblem(text) {
    const clean = (text || "").toLowerCase();
    if (!clean.trim()) return SCENARIOS.plumbing;

    let bestMatch = SCENARIOS.plumbing;
    let bestScore = 0;

    Object.values(SCENARIOS).forEach((scenario) => {
      let score = 0;
      scenario.keywords.forEach((kw) => {
        if (clean.includes(kw)) {
          score += kw.includes(" ") ? 3 : 1.5;
        }
      });
      if (score > bestScore) {
        bestScore = score;
        bestMatch = scenario;
      }
    });

    return bestMatch;
  }

  function getUrgencyBadge(baseScenario) {
    if (activeUrgency === "Urgent") {
      return { label: "High Priority", cls: "priority-high" };
    }
    if (activeUrgency === "Routine") {
      return { label: "Low Priority", cls: "priority-low" };
    }
    return { label: baseScenario.priority, cls: baseScenario.priorityClass };
  }

  function updateHeroCard(scenario, queryText) {
    const shortQuery = queryText.length > 90 ? `${queryText.slice(0, 88)}…` : queryText;
    heroCardQuery.textContent = `“${shortQuery}”`;
    heroCardTitle.textContent = scenario.heroLine;
    heroCardEstimate.textContent = scenario.estimate;
    heroCardCause.textContent = scenario.heroCause;
    heroCardConfidence.textContent = `${scenario.confidence}% match`;
    heroCardUrgency.textContent = scenario.priority;
  }

  function renderDiagnostic(scenario, roomLabel, withAnimation = true) {
    currentScenario = scenario;

    const applyContent = () => {
      const urg = getUrgencyBadge(scenario);
      diagCategoryLabel.textContent = `${scenario.category} · ${roomLabel}`;
      diagTitle.textContent = scenario.title;
      diagService.textContent = scenario.service;
      diagPriority.textContent = urg.label;
      diagPriority.className = `priority-badge ${urg.cls}`;

      diagConfidenceText.textContent = `${scenario.confidence}%`;
      diagConfidenceBar.style.width = `${scenario.confidence}%`;

      diagCauses.innerHTML = scenario.causes.map((c) => `<li>${c}</li>`).join("");
      diagTips.innerHTML = scenario.tips.map((t) => `<li>${t}</li>`).join("");

      diagCostTotal.textContent = scenario.estimate;
      diagCostBreakdown.innerHTML = scenario.breakdown
        .map((item) => `<div><span>${item.label}</span><strong>${item.value}</strong></div>`)
        .join("");

      diagProImg.src = scenario.pro.img;
      diagProImg.alt = `Portrait of ${scenario.pro.name}`;
      diagProEta.textContent = scenario.pro.eta;
      diagProName.textContent = scenario.pro.name;
      diagProMeta.textContent = scenario.pro.meta;

      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      analysisTimestamp.textContent = `Simulated at ${timeStr}`;

      document.querySelectorAll(".scenario-chip").forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.scenario === scenario.key);
      });
    };

    if (!withAnimation) {
      applyContent();
      return;
    }

    diagnosticContent.hidden = true;
    scanLoader.hidden = false;

    setTimeout(() => {
      applyContent();
      scanLoader.hidden = true;
      diagnosticContent.hidden = false;
    }, 480);
  }

  function smoothScrollToElement(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const offset = 96;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
    if (id === "ai-input") {
      setTimeout(() => target.focus({ preventScroll: true }), 550);
    }
  }

  /* ----------------------------------------------------------
     Navbar Scroll & Mobile Menu
     ---------------------------------------------------------- */
  function updateNavbarState() {
    navbar.classList.toggle("scrolled", window.scrollY > 36);
  }
  window.addEventListener("scroll", updateNavbarState, { passive: true });
  updateNavbarState();

  menuToggle.addEventListener("click", () => {
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
  });

  mobileDrawer.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1040 && !mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ----------------------------------------------------------
     Scroll-to Triggers
     ---------------------------------------------------------- */
  document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
    btn.addEventListener("click", () => {
      smoothScrollToElement(btn.dataset.scrollTo);
    });
  });

  heroCardOpenBtn.addEventListener("click", () => {
    smoothScrollToElement("ai-assistant");
  });

  /* ----------------------------------------------------------
     Hero Prompt Form & Quick Example Chips
     ---------------------------------------------------------- */
  document.querySelectorAll(".prompt-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const exampleText = chip.dataset.example;
      heroProblemInput.value = exampleText;
      const detected = classifyProblem(exampleText);
      updateHeroCard(detected, exampleText);
      aiInput.value = exampleText;
      roomSelect.value = detected.roomDefault;
      renderDiagnostic(detected, detected.roomDefault, false);
      showToast(`Preview updated: ${detected.service} recommended.`);
    });
  });

  heroPromptForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = heroProblemInput.value.trim();
    if (!query) {
      heroProblemInput.focus();
      showToast("Please describe a household problem first.");
      return;
    }
    const detected = classifyProblem(query);
    updateHeroCard(detected, query);
    aiInput.value = query;
    roomSelect.value = detected.roomDefault;
    smoothScrollToElement("ai-assistant");
    renderDiagnostic(detected, detected.roomDefault, true);
  });

  /* ----------------------------------------------------------
     Interactive AI Problem Assistant Studio
     ---------------------------------------------------------- */
  document.querySelectorAll(".urg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeUrgency = btn.dataset.urgency;
      document.querySelectorAll(".urg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      const urg = getUrgencyBadge(currentScenario);
      diagPriority.textContent = urg.label;
      diagPriority.className = `priority-badge ${urg.cls}`;
    });
  });

  document.querySelectorAll(".scenario-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const sc = SCENARIOS[chip.dataset.scenario];
      if (!sc) return;
      aiInput.value = sc.prompt;
      roomSelect.value = sc.roomDefault;
      updateHeroCard(sc, sc.prompt);
      renderDiagnostic(sc, sc.roomDefault, true);
    });
  });

  analyzeBtn.addEventListener("click", () => {
    const query = aiInput.value.trim();
    if (query.length < 5) {
      aiInput.focus();
      showToast("Enter a brief description (at least 5 characters) to analyze.");
      return;
    }
    const detected = classifyProblem(query);
    const selectedRoom = roomSelect.value || detected.roomDefault;
    updateHeroCard(detected, query);
    renderDiagnostic(detected, selectedRoom, true);
    showToast(`Sample diagnosis complete: ${detected.service} matched.`);
  });

  /* Local Image Upload Preview (No server upload) */
  uploadBox.addEventListener("click", (e) => {
    if (e.target === removePhotoBtn) return;
    issuePhotoInput.click();
  });

  issuePhotoInput.addEventListener("change", () => {
    const file = issuePhotoInput.files && issuePhotoInput.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Please select a valid image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      uploadPreviewImg.src = ev.target.result;
      uploadFileName.textContent = file.name;
      uploadPlaceholder.hidden = true;
      uploadPreview.hidden = false;
      showToast("Photo attached locally for preview only (not uploaded).");
    };
    reader.readAsDataURL(file);
  });

  removePhotoBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    issuePhotoInput.value = "";
    uploadPreview.hidden = true;
    uploadPlaceholder.hidden = false;
    uploadPreviewImg.removeAttribute("src");
  });

  /* ----------------------------------------------------------
     Service Category Filtering & Quick AI Check
     ---------------------------------------------------------- */
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.toggle("active", p === pill));
      document.querySelectorAll(".service-card").forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  document.querySelectorAll("[data-try-scenario]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sc = SCENARIOS[btn.dataset.tryScenario];
      if (!sc) return;
      aiInput.value = sc.prompt;
      roomSelect.value = sc.roomDefault;
      smoothScrollToElement("ai-assistant");
      renderDiagnostic(sc, sc.roomDefault, true);
    });
  });

  /* ----------------------------------------------------------
     Booking Modal Flow
     ---------------------------------------------------------- */
  function setDefaultDate() {
    const tomorrow = new Date(Date.now() + 86400000);
    bookingDate.value = tomorrow.toISOString().split("T")[0];
    bookingDate.min = new Date().toISOString().split("T")[0];
  }
  setDefaultDate();

  function openBookingModal({ service, cost, pro, notes }) {
    modalServiceName.textContent = service || "General Home Service";
    modalServiceCost.textContent = cost || "₹399 – ₹1,400";
    modalProName.textContent = pro || "Smart-Matched Specialist";
    bookingNotes.value = notes || "";
    bookingFormWrap.hidden = false;
    bookingSuccess.hidden = true;
    bookingModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeBookingModal() {
    bookingModal.hidden = true;
    document.body.style.overflow = "";
  }

  diagBookBtn.addEventListener("click", () => {
    openBookingModal({
      service: `${currentScenario.category} (${currentScenario.service})`,
      cost: currentScenario.estimate,
      pro: currentScenario.pro.name,
      notes: aiInput.value.trim(),
    });
  });

  document.querySelectorAll("[data-book-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openBookingModal({
        service: btn.dataset.bookService,
        cost: btn.dataset.bookCost,
        pro: btn.dataset.bookPro || "Smart-Matched Specialist",
        notes: "",
      });
    });
  });

  document.getElementById("closeModalBtn").addEventListener("click", closeBookingModal);
  document.getElementById("cancelModalBtn").addEventListener("click", closeBookingModal);
  document.getElementById("doneModalBtn").addEventListener("click", closeBookingModal);

  bookingModal.addEventListener("click", (e) => {
    if (e.target === bookingModal) closeBookingModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !bookingModal.hidden) closeBookingModal();
  });

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const name = document.getElementById("bookingName").value.trim() || "Homeowner";
    const slot = document.getElementById("bookingSlot").value;
    const dateVal = bookingDate.value;

    bookingRefCode.textContent = `QS-DEMO-${randomCode}`;
    bookingSuccessDetail.textContent = `${name}, your simulated request for ${modalServiceName.textContent} with ${modalProName.textContent} on ${dateVal} (${slot}) is previewed locally. No real dispatch or payment occurred.`;
    bookingFormWrap.hidden = true;
    bookingSuccess.hidden = false;
    bookingForm.reset();
    setDefaultDate();
    showToast(`Demo booking QS-DEMO-${randomCode} generated.`);
  });

  /* ----------------------------------------------------------
     Footer Newsletter (Demo)
     ---------------------------------------------------------- */
  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("newsletterEmail");
    if (!emailInput.value.trim()) return;
    showToast("Demo mode: Update preferences noted locally (no email sent).");
    emailInput.value = "";
  });

  /* ----------------------------------------------------------
     Scroll Reveal Animations (IntersectionObserver)
     ---------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
