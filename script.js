document.addEventListener("DOMContentLoaded", () => {
  // mapping of data-plan -> array of booking links
  const linksByPlan = {
    economy: [
      "https://www.makemytrip.com",
      "https://www.enjoyescapes.com",
      "https://www.expedia.com",
      "https://www.yatra.com",
      "https://www.cleartrip.com"
    ],
    premium: [
      // user-provided (some were long redirects); I include a few real providers + the ones you listed
      "https://www.getyourguide.com",
      "https://www.mooncitytravels.com",
      "https://travelsaga.com",
      "https://www.taketours.com",
      // long redirect link from your message (kept as-is)
      "https://r.search.yahoo.com/rdclks/dWU9MjZiNGFubGtoMTg1dCZ1dD0xNzYyNjk3NDA1MjQ5JnVvPTgyNjY5OTAxMzg3NTg0Jmx0PTImcz0xJmVzPXA2eTBaYllMTUJqc2ZaQlpOczljSEQuTTdpdGdMM3c4cENjNEVMWVBiUy5VRlJJbFJyR0RDdm5uRTh1SGlyb0lJOVdRVkcyRlR6bE9OR2Mt"
    ],
    luxury: [
      "https://www.luxuryretreats.com",
      "https://www.abercrombiekent.com",
      "https://www.virtuoso.com"
    ],
    corporate: [
      "https://corporatetraveller.com",
      "https://www.travelperk.com",
      "https://www.bcdtravel.com"
    ]
  };

  const planButtons = document.querySelectorAll(".plan .book-btn, .plan button.book-btn, .plan .book-btn");
  // fallback selector: select buttons inside .plan
  const planBtnsFallback = document.querySelectorAll(".plan button, .plan .book-btn");

  const buttons = planButtons.length ? planButtons : planBtnsFallback;

  const modal = document.getElementById("bookingModal");
  const modalLinksList = document.getElementById("modalLinks");
  const modalTitle = document.getElementById("modalTitle");
  const startBookingBtn = document.getElementById("startBookingBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");

  let currentLinks = [];

  // open modal for each plan button
  buttons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      // find parent .plan element
      const planEl = e.target.closest(".plan");
      if (!planEl) return;
      const planKey = planEl.dataset.plan; // economy, premium, luxury, corporate
      // set title
      const prettyName = planEl.querySelector("h3") ? planEl.querySelector("h3").textContent : planKey;
      modalTitle.textContent = `${prettyName} - Booking Partners`;

      // clear old links
      modalLinksList.innerHTML = "";
      currentLinks = linksByPlan[planKey] || [];

      if (currentLinks.length === 0) {
        const li = document.createElement("li");
        li.textContent = "No booking partners available for this plan.";
        modalLinksList.appendChild(li);
      } else {
        currentLinks.forEach(url => {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = url;
          a.target = "_blank";
          // friendly label
          let label = url.replace(/^https?:\/\//, "").replace(/^www\./, "").split(/[\/?]/)[0];
          a.textContent = label;
          li.appendChild(a);
          modalLinksList.appendChild(li);
        });
      }

      // show modal
      modal.setAttribute("aria-hidden", "false");
    });
  });

  // Close modal
  closeModalBtn.addEventListener("click", () => {
    modal.setAttribute("aria-hidden", "true");
  });

  // Start booking: open each link in new tab
  startBookingBtn.addEventListener("click", () => {
    if (!currentLinks || currentLinks.length === 0) return;
    currentLinks.forEach(url => window.open(url, "_blank"));
  });

  // click outside modal to close
  window.addEventListener("click", (ev) => {
    if (ev.target === modal) modal.setAttribute("aria-hidden", "true");
  });

  // contact form small handler to show a message (keeps page local)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (ev) => {
      ev.preventDefault();
      alert("Thanks — we received your message. We'll contact you soon!");
      contactForm.reset();
    });
  }
});
