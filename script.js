/*
  EDITABLE CONTENT:
  1) Change artistEmail and instagramUrl below.
  2) Replace sample artwork entries with real artwork details and image paths.
  3) Set status to "available" or "sold".
*/
const artistEmail = "hello@example.com";
const instagramUrl = "https://www.instagram.com/yourusername/";

const artworks = [
  {
    id: "work-01",
    title: "Quiet Composition",
    category: "Original painting",
    medium: "Acrylic on canvas",
    dimensions: "40 × 50 cm",
    price: "₱8,500",
    status: "available",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1000&q=85",
    description: "A study in color, balance, and quiet movement. Replace this sample description with the story and details of the actual artwork."
  },
  {
    id: "work-02",
    title: "Forms in Stillness",
    category: "Original painting",
    medium: "Mixed media on paper",
    dimensions: "30 × 40 cm",
    price: "₱5,200",
    status: "available",
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1000&q=85",
    description: "An original work exploring shape, texture, and the relationship between organic forms."
  },
  {
    id: "work-03",
    title: "A Place to Return",
    category: "Original artwork",
    medium: "Oil on canvas",
    dimensions: "50 × 60 cm",
    price: "₱12,000",
    status: "sold",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1000&q=85",
    description: "A finished piece from the artist's collection. This work has already found a home."
  },
  {
    id: "work-04",
    title: "Soft Geometry",
    category: "Original painting",
    medium: "Acrylic on canvas",
    dimensions: "35 × 45 cm",
    price: "₱6,800",
    status: "available",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1000&q=85",
    description: "A contemporary abstract composition with layered tones and gentle contrast."
  },
  {
    id: "work-05",
    title: "Fragments of Light",
    category: "Original artwork",
    medium: "Mixed media",
    dimensions: "40 × 40 cm",
    price: "₱7,500",
    status: "available",
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1000&q=85",
    description: "An exploration of texture and light. Update this text with the actual details of the piece."
  },
  {
    id: "work-06",
    title: "The Blue Hour",
    category: "Original painting",
    medium: "Acrylic on canvas",
    dimensions: "30 × 30 cm",
    price: "₱4,500",
    status: "sold",
    image: "https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?auto=format&fit=crop&w=1000&q=85",
    description: "A sold artwork retained in the gallery as part of the artist's portfolio."
  }
];

const artGrid = document.getElementById("artGrid");
const dialog = document.getElementById("artDialog");
let activeFilter = "all";

function renderArtworks() {
  const visible = artworks.filter(work => activeFilter === "all" || work.status === activeFilter);
  artGrid.innerHTML = visible.map(work => `
    <article class="art-card" tabindex="0" role="button" aria-label="View ${escapeHTML(work.title)}" data-id="${escapeHTML(work.id)}">
      <div class="art-image-wrap">
        <img src="${escapeHTML(work.image)}" alt="${escapeHTML(work.title)}" loading="lazy">
        <span class="art-status">${work.status === "available" ? "Available" : "Sold"}</span>
      </div>
      <div class="art-info">
        <div><h3>${escapeHTML(work.title)}</h3><p>${escapeHTML(work.medium)} · ${escapeHTML(work.dimensions)}</p></div>
        <p class="art-price">${escapeHTML(work.price)}</p>
      </div>
    </article>
  `).join("");

  artGrid.querySelectorAll(".art-card").forEach(card => {
    card.addEventListener("click", () => openArtwork(card.dataset.id));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openArtwork(card.dataset.id);
      }
    });
  });
}

function openArtwork(id) {
  const work = artworks.find(item => item.id === id);
  if (!work) return;
  document.getElementById("dialogImage").src = work.image;
  document.getElementById("dialogImage").alt = work.title;
  document.getElementById("dialogCategory").textContent = work.category;
  document.getElementById("dialogTitle").textContent = work.title;
  document.getElementById("dialogMeta").textContent = `${work.medium} · ${work.dimensions}`;
  document.getElementById("dialogDescription").textContent = work.description;
  document.getElementById("dialogPrice").textContent = work.price;

  const action = document.getElementById("dialogAction");
  if (work.status === "available") {
    const subject = encodeURIComponent(`Purchase inquiry: ${work.title}`);
    const body = encodeURIComponent(
      `Hello,\n\nI'm interested in purchasing "${work.title}".\n\nCould you please let me know if it is still available and discuss the payment and delivery arrangements?\n\nThank you.`
    );
    action.innerHTML = `<a class="button button-dark" href="mailto:${encodeURIComponent(artistEmail)}?subject=${subject}&body=${body}">Inquire to purchase ↗</a>`;
  } else {
    action.innerHTML = `<p class="sold-note">This artwork is sold and is no longer available for purchase.</p><a class="text-link" href="#commissions" onclick="document.getElementById('artDialog').close()">Request a similar commission ↗</a>`;
  }
  dialog.showModal();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-button.active")?.classList.remove("active");
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderArtworks();
  });
});

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

document.getElementById("commissionForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Commission inquiry");
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\nProject details:\n${data.get("details")}\n\nBudget: ${data.get("budget") || "Not specified"}\nTimeline: ${data.get("timeline") || "Not specified"}`
  );
  window.location.href = `mailto:${artistEmail}?subject=${subject}&body=${body}`;
});

document.getElementById("emailLink").href = `mailto:${artistEmail}`;
document.getElementById("emailLink").textContent = `${artistEmail} ↗`;
document.getElementById("instagramLink").href = instagramUrl;
document.getElementById("instagramLink").textContent = `${instagramUrl.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@").replace(/\/$/, "")} on Instagram ↗`;
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

renderArtworks();
