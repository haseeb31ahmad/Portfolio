// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
  navbar.classList.toggle("active");
});

document.querySelectorAll(".navbar a").forEach(function (link) {
  link.addEventListener("click", function () {
    navbar.classList.remove("active");
  });
});

// Light and dark theme
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light-theme");
  themeBtn.textContent = document.body.classList.contains("light-theme") ? "☾" : "☀";
});

// Project category filters
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (item) {
      item.classList.remove("active");
    });
    button.classList.add("active");

    const selected = button.getAttribute("data-filter");
    projectCards.forEach(function (card) {
      const category = card.getAttribute("data-category");
      card.style.display = selected === "all" || selected === category ? "block" : "none";
    });
  });
});

// Scroll progress indicator
window.addEventListener("scroll", function () {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  document.getElementById("progressBar").style.width = progress + "%";
});

// Reveal sections smoothly as they enter the screen
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries, currentObserver) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(function (item) {
    observer.observe(item);
  });
} else {
  revealItems.forEach(function (item) {
    item.classList.add("visible");
  });
}


// Contact form (sends through Web3Forms; falls back to the visitor's email app)
const FORM_ACCESS_KEY = "9b9f9539-aa88-478b-8d59-24e25e36f9d3"; // public key, safe to keep in the page
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  const status = document.getElementById("formStatus");
  const button = contactForm.querySelector("button");
  const data = Object.fromEntries(new FormData(contactForm));
  button.disabled = true;
  status.textContent = "Sending...";
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: FORM_ACCESS_KEY,
        subject: "Portfolio: " + data.subject,
        name: data.name,
        email: data.email,
        message: data.message
      })
    });
    const result = await response.json();
    if (!response.ok || result.success !== true) throw new Error("not sent");
    status.textContent = "Message sent. Thank you!";
    contactForm.reset();
  } catch (error) {
    const link = document.createElement("a");
    link.href = "mailto:haseeb31ahmad@gmail.com?subject=" + encodeURIComponent(data.subject) +
      "&body=" + encodeURIComponent(data.message + "\n\n" + data.name + " (" + data.email + ")");
    link.textContent = "Send it from your email app instead";
    status.textContent = "Could not send right now. ";
    status.appendChild(link);
  }
  button.disabled = false;
});

// Project case studies: open the one chosen from a project card
document.querySelectorAll(".case-link").forEach(function (link) {
  link.addEventListener("click", function () {
    document.querySelector(link.getAttribute("href")).open = true;
  });
});

// Back to top button: appears after scrolling down
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", function () {
  topBtn.classList.toggle("show", window.scrollY > 500);
});
