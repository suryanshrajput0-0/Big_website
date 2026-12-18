/*
  BIG site scripts.

  To connect the contact form, create a free form at https://formspree.io
  (or any service that accepts a POST with form data), then paste its
  endpoint URL below, for example "https://formspree.io/f/abcdwxyz".
*/
const FORM_ENDPOINT = "https://formspree.io/f/xnpvbvqw";

/* Header: mobile menu and scroll border */
const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");

if (header && toggle) {
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
    header.toggleAttribute("data-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.hasAttribute("data-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  matchMedia("(min-width: 881px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
}

if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

/* Spotlight: a soft glow follows the pointer across cards */
if (finePointer) {
  document.querySelectorAll(".split > article, .panel, .principles > div, .pipeline").forEach((el) => {
    el.classList.add("spot");
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  /* Header: a light follows the cursor through the glass, and a highlight glides between links */
  const bar = document.querySelector(".header-inner");
  if (bar) {
    bar.addEventListener("pointermove", (e) => {
      const r = bar.getBoundingClientRect();
      bar.style.setProperty("--hx", `${e.clientX - r.left}px`);
      bar.classList.add("is-live");
    });
    bar.addEventListener("pointerleave", () => bar.classList.remove("is-live"));
  }
  const navList = document.querySelector(".site-nav ul");
  if (navList) {
    const glide = document.createElement("li");
    glide.className = "nav-glide";
    glide.setAttribute("aria-hidden", "true");
    navList.append(glide);
    navList.querySelectorAll("a").forEach((a) => {
      a.addEventListener("pointerenter", () => {
        const first = !glide.classList.contains("is-on");
        glide.classList.toggle("no-slide", first); // appear in place, then slide between links
        glide.style.setProperty("--gx", `${a.offsetLeft - 16}px`);
        glide.style.setProperty("--gw", `${a.offsetWidth + 32}px`);
        glide.classList.add("is-on");
      });
    });
    navList.addEventListener("pointerleave", () => glide.classList.remove("is-on"));
  }

  /* Closing call to action: light follows the cursor, slight tilt, button leans toward it */
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".cta-band").forEach((band) => {
    const dots = document.createElement("span");
    dots.className = "cta-dots";
    dots.setAttribute("aria-hidden", "true");
    band.prepend(dots);
    const btn = band.querySelector(".btn");
    let frame = 0;
    let last = null;
    const paint = () => {
      frame = 0;
      const r = band.getBoundingClientRect();
      const x = last.clientX - r.left;
      const y = last.clientY - r.top;
      band.style.setProperty("--mx", `${x}px`);
      band.style.setProperty("--my", `${y}px`);
      if (still) return;
      band.style.setProperty("--ry", `${((x / r.width) - 0.5) * 4}deg`);
      band.style.setProperty("--rx", `${(0.5 - (y / r.height)) * 4}deg`);
      if (btn) {
        const b = btn.getBoundingClientRect();
        const dx = last.clientX - (b.left + b.width / 2);
        const dy = last.clientY - (b.top + b.height / 2);
        const pull = Math.max(0, 1 - Math.hypot(dx, dy) / 260);
        btn.style.setProperty("--bx", `${dx * 0.18 * pull}px`);
        btn.style.setProperty("--by", `${dy * 0.18 * pull}px`);
      }
    };
    band.addEventListener("pointermove", (e) => {
      last = e;
      band.classList.add("is-live");
      if (!frame) frame = requestAnimationFrame(paint);
    });
    band.addEventListener("pointerleave", () => {
      band.classList.remove("is-live");
      band.style.setProperty("--rx", "0deg");
      band.style.setProperty("--ry", "0deg");
      if (btn) { btn.style.setProperty("--bx", "0px"); btn.style.setProperty("--by", "0px"); }
    });
  });
}

/* Pipeline: pause the loop while it is off screen */
const pipeline = document.querySelector(".pipeline");
if (pipeline && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    pipeline.classList.toggle("is-paused", !entry.isIntersecting);
  }).observe(pipeline);
}

/* Contact form */
const form = document.querySelector("#enquiry-form");

if (form) {
  const summary = document.querySelector("#error-summary");
  const summaryList = summary.querySelector("ul");
  const status = document.querySelector("#form-status");
  const submit = form.querySelector("button[type='submit']");
  const required = [...form.querySelectorAll("[required]")];

  const messages = {
    name: "Enter your name.",
    email: "Enter an email address, like name@company.com.",
    service: "Choose the service you're interested in.",
    message: "Tell us a little about your business and what you want to achieve.",
  };

  const check = (field) => {
    let msg = "";
    if (field.validity.valueMissing) msg = messages[field.name];
    else if (field.validity.typeMismatch) msg = messages.email;
    else if (field.name === "message" && field.value.trim().length < 10) {
      msg = "Add a few more details so we know where to start.";
    }
    field.setAttribute("aria-invalid", msg ? "true" : "false");
    const err = document.getElementById(`${field.id}-error`);
    if (err) err.textContent = msg;
    return msg;
  };

  required.forEach((field) => {
    field.addEventListener("blur", () => { if (field.value.trim()) check(field); });
    field.addEventListener("input", () => { if (field.getAttribute("aria-invalid") === "true") check(field); });
    field.addEventListener("change", () => { if (field.tagName === "SELECT") check(field); });
  });

  const showSummary = (errors) => {
    summaryList.replaceChildren();
    errors.forEach(({ field, msg }) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#${field.id}`;
      a.textContent = msg;
      a.addEventListener("click", (e) => { e.preventDefault(); field.focus(); });
      li.append(a);
      summaryList.append(li);
    });
    summary.hidden = false;
    summary.focus();
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "";
    delete status.dataset.state;

    const errors = required.map((field) => ({ field, msg: check(field) })).filter((x) => x.msg);
    if (errors.length) {
      showSummary(errors);
      return;
    }
    summary.hidden = true;

    if (!FORM_ENDPOINT) {
      status.dataset.state = "error";
      status.textContent = "This form isn't connected to an inbox yet. Add your form endpoint in main.js.";
      return;
    }

    const label = submit.textContent;
    submit.setAttribute("aria-busy", "true");
    submit.disabled = true;
    submit.textContent = "Sending…";

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      const done = document.querySelector("#form-success");
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch {
      status.dataset.state = "error";
      status.textContent = "Your enquiry didn't send. Check your connection and try again.";
    } finally {
      submit.removeAttribute("aria-busy");
      submit.disabled = false;
      submit.textContent = label;
    }
  });
}
