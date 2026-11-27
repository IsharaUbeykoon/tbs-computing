(() => {
  "use strict";
  const CONFIG = {
    // Paste the deployed Google Apps Script Web App URL here.
    // Example: https://script.google.com/macros/s/DEPLOYMENT_ID/exec
    endpoint: "PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE"
  };

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("page-url").value = window.location.href;

  // Accessible hero photo slider: autoplay, arrows, dots, hover/focus pause.
  const slider = document.querySelector(".hero-photo-slider");
  if (slider) {
    const slides = [...slider.querySelectorAll(".hero-slide")];
    const dots = [...slider.querySelectorAll(".slider-dot")];
    const prev = slider.querySelector(".slider-prev");
    const next = slider.querySelector(".slider-next");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let active = 0;
    let timer = null;
    function showSlide(index) {
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const selected = i === active;
        slide.classList.toggle("is-active", selected);
        slide.setAttribute("aria-hidden", String(!selected));
      });
      dots.forEach((dot, i) => {
        const selected = i === active;
        dot.classList.toggle("is-active", selected);
        dot.setAttribute("aria-pressed", String(selected));
      });
      const progress = slider.querySelector(".slider-progress span");
      if (progress) { progress.style.animation = "none"; void progress.offsetWidth; progress.style.animation = ""; }
    }
    function stop() { if (timer) window.clearInterval(timer); timer = null; slider.classList.remove("is-playing"); }
    function start() {
      if (reduceMotion || timer) return;
      slider.classList.add("is-playing");
      timer = window.setInterval(() => showSlide(active + 1), 6000);
    }
    prev.addEventListener("click", () => { showSlide(active - 1); stop(); start(); });
    next.addEventListener("click", () => { showSlide(active + 1); stop(); start(); });
    dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); stop(); start(); }));
    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    slider.addEventListener("focusin", stop);
    slider.addEventListener("focusout", event => { if (!slider.contains(event.relatedTarget)) start(); });
    document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
    showSlide(0);
    start();
  }


  // Interactive TBS event gallery: category filters, thumbnails, autoplay and accessible lightbox.
  const galleryRoot = document.getElementById("gallery");
  if (galleryRoot) {
    const galleryItems = [
      {src:"assets/images/gallery/open-day-robot-interaction.webp", alt:"A student and visitor interacting with a humanoid robot at the TBS Faculty of Computing Open Day", title:"Technology is better when it is experienced.", desc:"Visitors explore robotics and emerging technologies at the Faculty of Computing Open Day.", label:"FUTURE PATHWAYS OPEN DAY · KCC", categories:["open-day","robotics"]},
      {src:"assets/images/gallery/open-day-computing-stall.webp", alt:"Visitors and the TBS team at the Faculty of Computing exhibition stall with a humanoid robot", title:"Creating conversations about the future.", desc:"The Faculty of Computing team introduces visitors to technology pathways and interactive demonstrations.", label:"FUTURE PATHWAYS OPEN DAY · KCC", categories:["open-day","robotics"]},
      {src:"assets/images/gallery/future-tech-robotics-demo.webp", alt:"TBS team members presenting a student-built robotics prototype at Future Tech Open Day 2026", title:"Show the idea. Explain the engineering.", desc:"A robotics prototype is presented during Future Tech Open Day 2026.", label:"FUTURE TECH OPEN DAY 2026", categories:["open-day","robotics"]},
      {src:"assets/images/gallery/nugawela-school-workshop.webp", alt:"School students taking part in a robotics and technology workshop at Nugawela Central College", title:"Making technology accessible to school students.", desc:"A school workshop introduces learners to robotics, artificial intelligence and software engineering.", label:"NUGAWELA CENTRAL COLLEGE · SCHOOL WORKSHOP", categories:["school"]},
      {src:"assets/images/gallery/nugawela-robotics-mentoring.webp", alt:"TBS instructor guiding school students as they work on a small robotics project", title:"Learning through guidance and experimentation.", desc:"Students receive practical guidance while assembling and testing a robotics project.", label:"NUGAWELA CENTRAL COLLEGE · ROBOTICS", categories:["school","robotics"]},
      {src:"assets/images/gallery/nugawela-student-robotics.webp", alt:"A school student carefully assembling a small robot during a hands-on workshop", title:"Every builder starts with a first project.", desc:"A student works hands-on with a small robotics mechanism during the school outreach programme.", label:"NUGAWELA CENTRAL COLLEGE · STUDENT PROJECTS", categories:["school","robotics"]}
    ];
    const mainImg = document.getElementById("gallery-main-img");
    const mainTitle = document.getElementById("gallery-main-title");
    const mainDesc = document.getElementById("gallery-main-desc");
    const mainLabel = document.getElementById("gallery-main-label");
    const currentCount = document.getElementById("gallery-current");
    const totalCount = document.getElementById("gallery-total");
    const thumbs = [...galleryRoot.querySelectorAll(".gallery-thumb")];
    const filters = [...galleryRoot.querySelectorAll(".gallery-filter")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lightbox = document.getElementById("gallery-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    let visible = galleryItems.map((_,i)=>i);
    let active = 0;
    let galleryTimer = null;
    let touchStartX = 0;

    function renderGallery(index) {
      active = (index + visible.length) % visible.length;
      const item = galleryItems[visible[active]];
      mainImg.src = item.src;
      mainImg.alt = item.alt;
      mainTitle.textContent = item.title;
      mainDesc.textContent = item.desc;
      mainLabel.textContent = item.label;
      currentCount.textContent = String(active+1).padStart(2,"0");
      totalCount.textContent = String(visible.length).padStart(2,"0");
      thumbs.forEach((thumb,i)=>{
        const selected = Number(thumb.dataset.index) === visible[active];
        thumb.classList.toggle("is-active",selected);
        thumb.setAttribute("aria-current",selected ? "true" : "false");
      });
    }
    function stopGallery(){ if(galleryTimer){clearInterval(galleryTimer);galleryTimer=null;} }
    function startGallery(){ if(reduced || galleryTimer || visible.length<2 || lightbox.open)return; galleryTimer=setInterval(()=>renderGallery(active+1),7000); }
    function setFilter(filter) {
      stopGallery();
      filters.forEach(btn=>{
        const selected=btn.dataset.filter===filter;
        btn.classList.toggle("is-active",selected);
        btn.setAttribute("aria-pressed",String(selected));
      });
      visible=galleryItems.map((item,i)=>({item,i})).filter(x=>filter==="all"||x.item.categories.includes(filter)).map(x=>x.i);
      thumbs.forEach(thumb=>{thumb.hidden=!visible.includes(Number(thumb.dataset.index));});
      renderGallery(0);
      startGallery();
    }
    filters.forEach(btn=>btn.addEventListener("click",()=>setFilter(btn.dataset.filter)));
    thumbs.forEach(thumb=>thumb.addEventListener("click",()=>{stopGallery();renderGallery(visible.indexOf(Number(thumb.dataset.index)));startGallery();}));
    galleryRoot.querySelector(".gallery-prev").addEventListener("click",()=>{stopGallery();renderGallery(active-1);startGallery();});
    galleryRoot.querySelector(".gallery-next").addEventListener("click",()=>{stopGallery();renderGallery(active+1);startGallery();});
    galleryRoot.querySelector(".gallery-main-image").addEventListener("click",()=>{
      const item=galleryItems[visible[active]];
      lightboxImg.src=item.src;lightboxImg.alt=item.alt;lightboxCaption.textContent=item.label;
      stopGallery();if(typeof lightbox.showModal==="function")lightbox.showModal();
    });
    function moveLightbox(direction) {
      const item=galleryItems[visible[(active+direction+visible.length)%visible.length]];
      renderGallery(active+direction);
      lightboxImg.src=item.src;lightboxImg.alt=item.alt;lightboxCaption.textContent=item.label;
    }
    document.getElementById("lightbox-close").addEventListener("click",()=>lightbox.close());
    lightbox.querySelector(".lightbox-prev").addEventListener("click",()=>moveLightbox(-1));
    lightbox.querySelector(".lightbox-next").addEventListener("click",()=>moveLightbox(1));
    lightbox.addEventListener("click",e=>{if(e.target===lightbox)lightbox.close();});
    lightbox.addEventListener("close",startGallery);
    lightbox.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"){e.preventDefault();moveLightbox(-1);}if(e.key==="ArrowRight"){e.preventDefault();moveLightbox(1);}});
    lightbox.addEventListener("touchstart",e=>{touchStartX=e.changedTouches[0].clientX;},{passive:true});
    lightbox.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-touchStartX;if(Math.abs(dx)>45)moveLightbox(dx<0?1:-1);},{passive:true});
    galleryRoot.addEventListener("mouseenter",stopGallery);
    galleryRoot.addEventListener("mouseleave",startGallery);
    galleryRoot.addEventListener("focusin",stopGallery);
    galleryRoot.addEventListener("focusout",e=>{if(!galleryRoot.contains(e.relatedTarget))startGallery();});
    document.addEventListener("visibilitychange",()=>document.hidden?stopGallery():startGallery());
    setFilter("all");
  }

  document.querySelectorAll("[data-program]").forEach(link => {
    link.addEventListener("click", () => {
      const select = document.getElementById("programme-select");
      const value = link.dataset.program;
      if ([...select.options].some(option => option.value === value || option.text === value)) {
        select.value = value;
      }
    });
  });


  // Shared photo viewer for learning and research reference photographs.
  const photoDialog = document.getElementById("gallery-lightbox");
  if (photoDialog) {
    const photoDialogImage = document.getElementById("lightbox-img");
    const photoDialogCaption = document.getElementById("lightbox-caption");
    document.querySelectorAll("[data-open-lightbox]").forEach(trigger => {
      trigger.addEventListener("click", () => {
        const src = trigger.dataset.lightboxSrc;
        if (!src) return;
        photoDialogImage.src = src;
        photoDialogImage.alt = trigger.dataset.lightboxAlt || "TBS Faculty of Computing photograph";
        photoDialogCaption.textContent = trigger.dataset.lightboxCaption || "TBS Faculty of Computing";
        if (typeof photoDialog.showModal === "function") photoDialog.showModal();
      });
    });
  }

  // Research portfolio interactions: stream filters and accessible project disclosures.
  const researchRoot = document.getElementById("research");
  if (researchRoot) {
    const filters = [...researchRoot.querySelectorAll(".research-filter")];
    const projects = [...researchRoot.querySelectorAll(".research-project")];
    const count = document.getElementById("research-visible-count");
    filters.forEach(filter => filter.addEventListener("click", () => {
      const stream = filter.dataset.researchFilter;
      filters.forEach(item => {
        const active = item === filter;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      let shown = 0;
      projects.forEach(project => {
        const visible = stream === "all" || project.dataset.stream === stream;
        project.hidden = !visible;
        if (visible) shown++;
      });
      count.textContent = String(shown).padStart(2, "0");
    }));
    researchRoot.querySelectorAll(".project-expand").forEach(button => button.addEventListener("click", () => {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
      button.querySelector("span").textContent = open ? "−" : "＋";
      button.closest(".research-project").classList.toggle("is-expanded", open);
    }));
  }

  const form = document.getElementById("lead-form");
  const button = document.getElementById("submit-btn");
  const message = document.getElementById("form-message");
  const frame = document.getElementById("lead-response-frame");
  let pendingToken = null;

  function setMessage(text, type) {
    message.textContent = text;
    message.className = "form-message " + (type || "");
  }
  function newToken() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "tbs-" + Date.now() + "-" + Math.random().toString(36).slice(2);
  }

  window.addEventListener("message", event => {
    // Only accept a response from the hidden iframe used for the Apps Script form post.
    if (!frame || event.source !== frame.contentWindow || !event.data || event.data.type !== "TBS_LEAD_RESULT") return;
    if (!pendingToken || event.data.token !== pendingToken) return;
    pendingToken = null;
    button.disabled = false;
    button.innerHTML = 'Submit enquiry <span>→</span>';
    if (event.data.ok) {
      setMessage("Thank you. Your enquiry has been received. The TBS team will contact you.", "success");
      form.reset();
      document.getElementById("page-url").value = window.location.href;
    } else {
      setMessage(event.data.message || "We could not submit your enquiry. Please try again or contact TBS directly.", "error");
    }
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    setMessage("", "");
    if (!form.reportValidity()) return;

    if (!CONFIG.endpoint.startsWith("https://script.google.com/macros/s/") || CONFIG.endpoint.includes("PASTE_")) {
      setMessage("The enquiry form is not connected yet. Please call +94 71 644 4777 or email info@tbs.lk.", "error");
      return;
    }

    const data = new FormData(form);
    const phone = String(data.get("phone") || "").trim();
    if (!/^[+0-9()\-\s]{7,20}$/.test(phone)) {
      setMessage("Please enter a valid mobile or WhatsApp number.", "error");
      return;
    }
    pendingToken = newToken();
    document.getElementById("submission-token").value = pendingToken;
    button.disabled = true;
    button.textContent = "Submitting…";
    setMessage("Submitting your enquiry securely…", "");

    // Native form POST to a hidden iframe avoids cross-origin preflight issues with Apps Script.
    form.action = CONFIG.endpoint;
    form.method = "POST";
    form.target = "tbs-lead-response";
    form.enctype = "application/x-www-form-urlencoded";
    HTMLFormElement.prototype.submit.call(form);
  });
})();