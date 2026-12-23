/**
 * Maison Rosé — Interactive Salon & Spa Application Logic
 */
(function () {
  "use strict";

  const DATA = window.SALON_DATA;
  const STORAGE_BOOKINGS = "maison_rose_bookings_v1";
  const STORAGE_REVIEWS = "maison_rose_reviews_v1";

  const state = {
    activeServiceCategory: "all",
    activeReviewCategory: "all",
    selectedItemId: "skin-rose-quartz",
    selectedSpecialistId: "elena",
    selectedDate: "",
    selectedTime: "02:00 PM",
    reviewRating: 5,
    latestBooking: null
  };

  /* -------------------- Utilities -------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function formatDateISO(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }

  function formatReadableDate(isoStr) {
    if (!isoStr) return "Select date";
    const [y, m, d] = isoStr.split("-").map(Number);
    const dateObj = new Date(y, m - 1, d);
    return dateObj.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function getInitials(name) {
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("visible");
    }, 3400);
  }

  function getCatalogItem(id) {
    return (
      DATA.services.find((s) => s.id === id) ||
      DATA.packages.find((p) => p.id === id) ||
      DATA.services[0]
    );
  }

  function getSpecialist(id) {
    if (id === "any") {
      return { id: "any", name: "Any Available Artisan" };
    }
    return DATA.team.find((t) => t.id === id) || { id: "any", name: "Any Available Artisan" };
  }

  function loadBookings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_BOOKINGS) || "[]");
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(list));
    updateBookingsBadge();
  }

  function loadCustomReviews() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_REVIEWS) || "[]");
    } catch {
      return [];
    }
  }

  function saveCustomReviews(list) {
    localStorage.setItem(STORAGE_REVIEWS, JSON.stringify(list));
  }

  /* -------------------- Render Services -------------------- */
  function renderServices() {
    const grid = $("#servicesGrid");
    const filtered =
      state.activeServiceCategory === "all"
        ? DATA.services
        : DATA.services.filter((s) => s.category === state.activeServiceCategory);

    grid.innerHTML = filtered
      .map(
        (srv) => `
      <article class="service-card reveal is-visible">
        <div>
          <div class="service-card-top">
            <span class="service-cat">${escapeHTML(srv.categoryLabel)}</span>
            ${srv.badge ? `<span class="service-badge">${escapeHTML(srv.badge)}</span>` : ""}
          </div>
          <h3 class="service-name">${escapeHTML(srv.name)}</h3>
          <p class="service-desc">${escapeHTML(srv.description)}</p>
        </div>
        <div class="service-footer">
          <div class="service-meta">
            <span class="service-price">$${srv.price}</span>
            <span class="service-duration">${srv.duration} mins</span>
          </div>
          <button type="button" class="btn btn--ghost select-booking-btn" data-item-id="${srv.id}" data-spec-id="${srv.recommendedSpecialist}">
            Book This →
          </button>
        </div>
      </article>
    `
      )
      .join("");
  }

  /* -------------------- Render Packages -------------------- */
  function renderPackages() {
    const grid = $("#packagesGrid");
    grid.innerHTML = DATA.packages
      .map(
        (pkg) => `
      <article class="package-card ${pkg.featured ? "package-card--featured" : ""} reveal is-visible">
        ${pkg.featured ? `<span class="package-pill">Most Popular Choice</span>` : ""}
        <div>
          <span class="package-tier">${escapeHTML(pkg.tier)} • ${escapeHTML(pkg.durationLabel)}</span>
          <h3 class="package-name">${escapeHTML(pkg.name)}</h3>
          <div class="package-pricing">
            <span class="package-price">$${pkg.price}</span>
            <span class="package-original">$${pkg.originalPrice}</span>
            <span class="package-save">Save $${pkg.savings}</span>
          </div>
          <p class="package-tagline">${escapeHTML(pkg.tagline)}</p>
          <ul class="package-list">
            ${pkg.includes
              .map(
                (item) => `
              <li>
                <span class="package-check" aria-hidden="true">✦</span>
                <span>${escapeHTML(item)}</span>
              </li>`
              )
              .join("")}
          </ul>
        </div>
        <button type="button" class="btn ${pkg.featured ? "btn--primary" : "btn--secondary"} btn--full select-booking-btn" data-item-id="${pkg.id}" data-spec-id="${pkg.recommendedSpecialist}">
          Reserve ${escapeHTML(pkg.name)}
        </button>
      </article>
    `
      )
      .join("");
  }

  /* -------------------- Render Team -------------------- */
  function renderTeam() {
    const grid = $("#teamGrid");
    grid.innerHTML = DATA.team
      .map((member) => {
        const firstName = member.name.split(" ")[0];
        return `
      <article class="team-card reveal is-visible">
        <div class="team-emblem-header">
          <div class="team-monogram" aria-hidden="true">${escapeHTML(member.initials)}</div>
          <span class="team-craft-pill">${escapeHTML(member.experience)}</span>
        </div>
        <div class="team-body">
          <h3 class="team-name">${escapeHTML(member.name)}</h3>
          <div class="team-role">${escapeHTML(member.role)}</div>
          <p class="team-bio">${escapeHTML(member.bio)}</p>
          <div class="team-tags">
            ${member.certifications.map((c) => `<span class="team-tag">${escapeHTML(c)}</span>`).join("")}
          </div>
          <button type="button" class="btn btn--ghost btn--full select-specialist-btn" data-spec-id="${member.id}">
            Book with ${escapeHTML(firstName)}
          </button>
        </div>
      </article>
    `;
      })
      .join("");
  }

  /* -------------------- Booking Form & Summary -------------------- */
  function populateBookingDropdowns() {
    const itemSelect = $("#bookingItemSelect");
    const pkgOptions = DATA.packages
      .map((p) => `<option value="${p.id}">Package: ${escapeHTML(p.name)} ($${p.price} • ${p.durationLabel})</option>`)
      .join("");
    const srvOptions = DATA.services
      .map((s) => `<option value="${s.id}">${escapeHTML(s.name)} ($${s.price} • ${s.duration}m)</option>`)
      .join("");

    itemSelect.innerHTML = `
      <optgroup label="Signature Services">${srvOptions}</optgroup>
      <optgroup label="Curated Spa Packages">${pkgOptions}</optgroup>
    `;
    itemSelect.value = state.selectedItemId;

    const specSelect = $("#specialistSelect");
    specSelect.innerHTML =
      `<option value="any">Any Available Artisan</option>` +
      DATA.team
        .map((m) => `<option value="${m.id}">${escapeHTML(m.name)} — ${escapeHTML(m.role)}</option>`)
        .join("");
    specSelect.value = state.selectedSpecialistId;
  }

  function renderTimeSlots() {
    const container = $("#timeSlotsGrid");
    container.innerHTML = DATA.timeSlots
      .map(
        (slot) => `
      <button
        type="button"
        class="time-slot-btn ${state.selectedTime === slot.time ? "selected" : ""}"
        data-time="${slot.time}"
        ${!slot.available ? "disabled title='Already reserved'" : ""}
      >
        ${slot.time}
      </button>
    `
      )
      .join("");
  }

  function updateBookingSummary() {
    const item = getCatalogItem(state.selectedItemId);
    const spec = getSpecialist(state.selectedSpecialistId);
    const durationText = item.durationLabel ? item.durationLabel : `${item.duration} mins`;

    $("#summaryTreatment").textContent = item.name;
    $("#summarySpecialist").textContent = spec.name;
    $("#summaryDuration").textContent = durationText;
    $("#summaryDateTime").textContent = `${formatReadableDate(state.selectedDate)} • ${state.selectedTime || "Choose time"}`;
    $("#summaryPrice").textContent = `$${item.price}`;
  }

  function jumpToBooking({ itemId, specId }) {
    if (itemId) {
      state.selectedItemId = itemId;
      $("#bookingItemSelect").value = itemId;
    }
    if (specId) {
      state.selectedSpecialistId = specId;
      $("#specialistSelect").value = specId;
    }
    updateBookingSummary();
    $("#booking").scrollIntoView({ behavior: "smooth", block: "start" });
    showToast("Selection added to your reservation form.");
  }

  /* -------------------- Reviews -------------------- */
  function getAllReviews() {
    return [...loadCustomReviews(), ...DATA.reviews];
  }

  function renderReviews() {
    const allReviews = getAllReviews();
    const avg = (allReviews.reduce((acc, r) => acc + Number(r.rating), 0) / allReviews.length).toFixed(1);
    $("#avgRatingScore").textContent = avg;
    $("#totalReviewsCount").textContent = allReviews.length;

    const filtered =
      state.activeReviewCategory === "all"
        ? allReviews
        : allReviews.filter((r) => r.category === state.activeReviewCategory);

    const grid = $("#reviewsGrid");
    if (!filtered.length) {
      grid.innerHTML = `<p style="color:var(--ink-muted); grid-column:1/-1; text-align:center;">No reviews in this category yet—be the first to share yours!</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((rev) => {
        const stars = "★".repeat(rev.rating) + "☆".repeat(5 - rev.rating);
        return `
      <article class="review-card reveal is-visible">
        <div>
          <div class="review-stars" aria-label="${rev.rating} out of 5 stars">${stars}</div>
          <p class="review-quote" style="margin-top:0.75rem;">“${escapeHTML(rev.quote)}”</p>
        </div>
        <div class="review-author">
          <span class="review-avatar" aria-hidden="true">${escapeHTML(getInitials(rev.name))}</span>
          <div>
            <div class="review-author-name">${escapeHTML(rev.name)}</div>
            <div class="review-treatment">${escapeHTML(rev.treatment)} • ${escapeHTML(rev.date)}</div>
          </div>
        </div>
      </article>
    `;
      })
      .join("");
  }

  /* -------------------- Modals & Bookings Drawer -------------------- */
  function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add("open");
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove("open");
  }

  function updateBookingsBadge() {
    const list = loadBookings();
    $("#bookingsCount").textContent = list.length;
  }

  function renderSavedBookingsModal() {
    const list = loadBookings();
    const container = $("#savedBookingsContainer");
    if (!list.length) {
      container.innerHTML = `
        <div style="padding:1.5rem; text-align:center; background:var(--bg-blush); border-radius:var(--radius-md); color:var(--ink-secondary);">
          You have no saved reservations yet. Select any service or package below to schedule your visit.
        </div>`;
      return;
    }

    container.innerHTML = list
      .map(
        (b) => `
      <div class="saved-booking-item">
        <div>
          <strong style="display:block; font-family:var(--font-serif); font-size:1.25rem;">${escapeHTML(b.itemName)}</strong>
          <div style="font-size:0.84rem; color:var(--ink-secondary); margin-top:0.2rem;">
            Ref: <strong>${escapeHTML(b.ref)}</strong> • $${b.price}<br/>
            ${escapeHTML(formatReadableDate(b.date))} at ${escapeHTML(b.time)}<br/>
            With ${escapeHTML(b.specialistName)}
          </div>
        </div>
        <button type="button" class="btn btn--ghost btn--sm cancel-booking-btn" data-ref="${escapeHTML(b.ref)}">Cancel</button>
      </div>
    `
      )
      .join("");
  }

  function downloadICS(booking) {
    const [year, month, day] = booking.date.split("-").map(Number);
    const match = booking.time.match(/(\d+):(\d+)\s*(AM|PM)/i);
    let hour = match ? parseInt(match[1], 10) : 14;
    const min = match ? parseInt(match[2], 10) : 0;
    const ampm = match ? match[3].toUpperCase() : "PM";
    if (ampm === "PM" && hour !== 12) hour += 12;
    if (ampm === "AM" && hour === 12) hour = 0;

    const pad = (n) => String(n).padStart(2, "0");
    const startDate = `${year}${pad(month)}${pad(day)}T${pad(hour)}${pad(min)}00`;
    const endHour = hour + 1;
    const endDate = `${year}${pad(month)}${pad(day)}T${pad(endHour)}${pad(min)}00`;

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Maison Rose//Salon & Spa//EN",
      "BEGIN:VEVENT",
      `UID:${booking.ref}@maisonrose.studio`,
      `DTSTART:${startDate}`,
      `DTEND:${endDate}`,
      `SUMMARY:Maison Rosé — ${booking.itemName}`,
      `DESCRIPTION:Ref ${booking.ref} with ${booking.specialistName}. Location: ${DATA.brand.address}`,
      `LOCATION:${DATA.brand.address}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `MaisonRose-${booking.ref}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /* -------------------- Event Wiring -------------------- */
  function bindEvents() {
    // Sticky header shadow
    window.addEventListener("scroll", () => {
      $("#siteHeader").classList.toggle("scrolled", window.scrollY > 20);
    });

    // Mobile drawer
    $("#mobileMenuOpen").addEventListener("click", () => {
      $("#mobileNav").classList.add("open");
      $("#mobileNav").setAttribute("aria-hidden", "false");
      $("#mobileMenuOpen").setAttribute("aria-expanded", "true");
    });

    const closeMobileNav = () => {
      $("#mobileNav").classList.remove("open");
      $("#mobileNav").setAttribute("aria-hidden", "true");
      $("#mobileMenuOpen").setAttribute("aria-expanded", "false");
    };

    $("#mobileMenuClose").addEventListener("click", closeMobileNav);
    $("#mobileNav").addEventListener("click", (e) => {
      if (e.target === $("#mobileNav")) closeMobileNav();
    });
    $$(".mobile-link").forEach((link) => link.addEventListener("click", closeMobileNav));

    // Close modals and drawer with Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      closeMobileNav();
      ["confirmModal", "bookingsListModal", "reviewModal"].forEach(closeModal);
    });

    // Service category filter
    $("#serviceFilterTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-tab");
      if (!btn) return;
      $$("#serviceFilterTabs .filter-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      state.activeServiceCategory = btn.dataset.category;
      renderServices();
    });

    // Footer quick service filter jump
    $$("[data-quick-cat]").forEach((link) => {
      link.addEventListener("click", () => {
        const cat = link.dataset.quickCat;
        const tab = $(`#serviceFilterTabs .filter-tab[data-category="${cat}"]`);
        if (tab) tab.click();
      });
    });

    // Delegate "Book This" & "Book with Specialist" clicks
    document.addEventListener("click", (e) => {
      const srvBtn = e.target.closest(".select-booking-btn");
      if (srvBtn) {
        jumpToBooking({
          itemId: srvBtn.dataset.itemId,
          specId: srvBtn.dataset.specId
        });
        return;
      }

      const specBtn = e.target.closest(".select-specialist-btn");
      if (specBtn) {
        jumpToBooking({ specId: specBtn.dataset.specId });
        return;
      }

      const closeModalBtn = e.target.closest("[data-close-modal]");
      if (closeModalBtn) {
        closeModal(closeModalBtn.dataset.closeModal);
        return;
      }

      if (e.target.classList.contains("modal-backdrop")) {
        e.target.classList.remove("open");
      }
    });

    // Booking selectors sync
    $("#bookingItemSelect").addEventListener("change", (e) => {
      state.selectedItemId = e.target.value;
      updateBookingSummary();
    });

    $("#specialistSelect").addEventListener("change", (e) => {
      state.selectedSpecialistId = e.target.value;
      updateBookingSummary();
    });

    $("#dateQuickPicks").addEventListener("click", (e) => {
      const chip = e.target.closest(".quick-chip");
      if (!chip) return;
      $$("#dateQuickPicks .quick-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const iso = formatDateISO(Number(chip.dataset.offset));
      state.selectedDate = iso;
      $("#bookingDate").value = iso;
      $("#dateError").classList.remove("visible");
      updateBookingSummary();
    });

    $("#bookingDate").addEventListener("change", (e) => {
      state.selectedDate = e.target.value;
      $$("#dateQuickPicks .quick-chip").forEach((c) => c.classList.remove("active"));
      $("#dateError").classList.remove("visible");
      updateBookingSummary();
    });

    $("#timeSlotsGrid").addEventListener("click", (e) => {
      const btn = e.target.closest(".time-slot-btn");
      if (!btn || btn.disabled) return;
      state.selectedTime = btn.dataset.time;
      $("#timeError").classList.remove("visible");
      renderTimeSlots();
      updateBookingSummary();
    });

    // Booking Submission
    $("#bookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#clientName").value.trim();
      const phone = $("#clientPhone").value.trim();
      const email = $("#clientEmail").value.trim();
      const notes = $("#clientNotes").value.trim();

      let valid = true;
      const toggleErr = (id, cond) => {
        $(`#${id}`).classList.toggle("visible", !cond);
        if (!cond) valid = false;
      };

      toggleErr("dateError", Boolean(state.selectedDate && state.selectedDate >= formatDateISO(0)));
      toggleErr("timeError", Boolean(state.selectedTime));
      toggleErr("nameError", name.length >= 2);
      toggleErr("phoneError", phone.replace(/\D/g, "").length >= 7);
      toggleErr("emailError", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));

      if (!valid) {
        showToast("Please complete the highlighted fields to reserve.");
        return;
      }

      const item = getCatalogItem(state.selectedItemId);
      const spec = getSpecialist(state.selectedSpecialistId);
      const ref = `MR-${Math.floor(1000 + Math.random() * 9000)}`;

      const booking = {
        ref,
        itemId: item.id,
        itemName: item.name,
        price: item.price,
        specialistName: spec.name,
        date: state.selectedDate,
        time: state.selectedTime,
        clientName: name,
        clientPhone: phone,
        clientEmail: email,
        notes
      };

      state.latestBooking = booking;
      const existing = loadBookings();
      existing.unshift(booking);
      saveBookings(existing);

      $("#confirmRefCode").textContent = ref;
      $("#confirmDetailsBox").innerHTML = `
        <div><strong>Guest:</strong> ${escapeHTML(booking.clientName)}</div>
        <div><strong>Treatment:</strong> ${escapeHTML(booking.itemName)} ($${booking.price})</div>
        <div><strong>Artisan:</strong> ${escapeHTML(booking.specialistName)}</div>
        <div><strong>When:</strong> ${escapeHTML(formatReadableDate(booking.date))} at ${escapeHTML(booking.time)}</div>
      `;
      openModal("confirmModal");
      $("#bookingForm").reset();
      $("#bookingDate").value = state.selectedDate;
      $("#bookingItemSelect").value = state.selectedItemId;
      $("#specialistSelect").value = state.selectedSpecialistId;
      showToast(`Confirmed! Reference ${ref}`);
    });

    $("#downloadIcsBtn").addEventListener("click", () => {
      if (state.latestBooking) {
        downloadICS(state.latestBooking);
        showToast("Calendar invite downloaded.");
      }
    });

    // My Bookings Drawer
    $("#openBookingsBtn").addEventListener("click", () => {
      renderSavedBookingsModal();
      openModal("bookingsListModal");
    });

    $("#savedBookingsContainer").addEventListener("click", (e) => {
      const cancelBtn = e.target.closest(".cancel-booking-btn");
      if (!cancelBtn) return;
      const ref = cancelBtn.dataset.ref;
      const updated = loadBookings().filter((b) => b.ref !== ref);
      saveBookings(updated);
      renderSavedBookingsModal();
      showToast(`Reservation ${ref} cancelled.`);
    });

    // Reviews filter & modal
    $("#reviewFilterTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-tab");
      if (!btn) return;
      $$("#reviewFilterTabs .filter-tab").forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      state.activeReviewCategory = btn.dataset.category;
      renderReviews();
    });

    $("#openReviewModalBtn").addEventListener("click", () => {
      openModal("reviewModal");
    });

    $("#starPicker").addEventListener("click", (e) => {
      const btn = e.target.closest(".star-picker-btn");
      if (!btn) return;
      state.reviewRating = Number(btn.dataset.rating);
      $$("#starPicker .star-picker-btn").forEach((s) => {
        s.classList.toggle("active", Number(s.dataset.rating) <= state.reviewRating);
      });
    });

    $("#reviewForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#reviewerName").value.trim();
      const category = $("#reviewCategory").value;
      const treatment = $("#reviewTreatment").value.trim();
      const quote = $("#reviewQuote").value.trim();
      if (!name || !treatment || !quote) return;

      const newRev = {
        id: `custom-${Date.now()}`,
        name,
        category,
        treatment,
        rating: state.reviewRating,
        date: "Just now",
        quote
      };

      const custom = loadCustomReviews();
      custom.unshift(newRev);
      saveCustomReviews(custom);

      $("#reviewForm").reset();
      state.reviewRating = 5;
      $$("#starPicker .star-picker-btn").forEach((s) => s.classList.add("active"));
      closeModal("reviewModal");
      renderReviews();
      showToast("Thank you! Your review has been published.");
    });

    // VIP Club Form
    $("#vipForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("#vipEmail").value.trim();
      if (!email) return;
      $("#vipForm").reset();
      showToast("Welcome to the Maison Rosé Club! Your 15% privilege code: ROSE15");
    });
  }

  /* -------------------- Scroll Reveal Observer -------------------- */
  function revealVisibleSections() {
    const thresholdY = window.innerHeight + 160;
    $$(".reveal:not(.is-visible)").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        el.classList.add("is-visible");
      }
    });
  }

  function initScrollReveal() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 140px 0px" }
    );
    $$(".reveal").forEach((el) => observer.observe(el));
    revealVisibleSections();
    window.addEventListener("scroll", revealVisibleSections, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(revealVisibleSections, 80));
  }

  /* -------------------- Init -------------------- */
  function init() {
    const todayISO = formatDateISO(0);
    state.selectedDate = todayISO;
    const dateInput = $("#bookingDate");
    dateInput.min = todayISO;
    dateInput.value = todayISO;

    $("#currentYear").textContent = new Date().getFullYear();

    renderServices();
    renderPackages();
    renderTeam();
    populateBookingDropdowns();
    renderTimeSlots();
    updateBookingSummary();
    renderReviews();
    updateBookingsBadge();
    bindEvents();
    initScrollReveal();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
