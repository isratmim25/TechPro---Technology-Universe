// ================= PRODUCT & SLIDE DATA =================
const heroSlides = [
  {
    badge: "✦ New Arrival",
    title: "Technology at your fingertips",
    desc: "Discover the latest smartphones, laptops, and accessories with exceptional quality and unbeatable prices.",
    cta: "Explore the collection",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=85"
  },
  {
    badge: "✦ Pro Performance",
    title: "Power and elegance every day",
    desc: "Work, create, and play without limits thanks to our selection of next-generation laptops.",
    cta: "View laptops",
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85"
  },
  {
    badge: "✦ Immersive Sound",
    title: "High-definition wireless audio",
    desc: "Enjoy active noise cancellation and total comfort with our premium earbuds and headphones.",
    cta: "Explore audio",
    img: "https://images.unsplash.com/photo-1710023038502-ba80a70a9f53?q=80&w=764&auto=format&fit=crop"
  }
];

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "Smartphones",
    discount: "-15%",
    rating: 5,
    reviews: 124,
    price: 999,
    oldPrice: 1180,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 2,
    name: "MacBook Air M2",
    category: "Laptops",
    discount: "-10%",
    rating: 5,
    reviews: 98,
    price: 1299,
    oldPrice: 1449,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 3,
    name: "AirPods Pro",
    category: "Audio",
    discount: "-20%",
    rating: 5,
    reviews: 76,
    price: 649,
    oldPrice: 810,
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 4,
    name: "Samsung Galaxy Watch 6",
    category: "Smartwatches",
    discount: "-12%",
    rating: 5,
    reviews: 63,
    price: 699,
    oldPrice: 790,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 5,
    name: "DualSense Pro Controller",
    category: "Gaming",
    discount: "-15%",
    rating: 5,
    reviews: 54,
    price: 499,
    oldPrice: 590,
    image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 6,
    name: "65W GaN Fast Charger",
    category: "Accessories",
    discount: "-18%",
    rating: 5,
    reviews: 41,
    price: 249,
    oldPrice: 299,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=700&q=85"
  }
];

// ================= STATE =================
let currentSlide = 0;
let activeCategory = "all";
let searchQuery = "";
let likedIds = new Set();
let cart = [
  { ...products[0], qty: 1 },
  { ...products[2], qty: 1 }
];

// ================= HELPERS =================
function formatDA(amount) {
  return amount.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + " BDT";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// ================= HERO SLIDER =================
function renderHeroSlide(index) {
  currentSlide = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[currentSlide];

  document.getElementById("heroBadge").textContent = slide.badge;
  document.getElementById("heroTitle").textContent = slide.title;
  document.getElementById("heroDesc").textContent = slide.desc;
  document.getElementById("heroMainImg").src = slide.img;

  const cta = document.getElementById("heroCta");
  cta.childNodes[0].nodeValue = slide.cta + " ";

  document.querySelectorAll("#heroDots .dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentSlide);
  });
}

document.getElementById("heroPrev").addEventListener("click", () => renderHeroSlide(currentSlide - 1));
document.getElementById("heroNext").addEventListener("click", () => renderHeroSlide(currentSlide + 1));
document.querySelectorAll("#heroDots .dot").forEach((dot) => {
  dot.addEventListener("click", () => renderHeroSlide(Number(dot.dataset.slide)));
});

// ================= PRODUCTS RENDER & FILTER =================
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const filtered = products.filter((p) => {
    const matchesCat = activeCategory === "all" || p.category === activeCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Show first 4 by default when "all" is selected, matching the 4-column showcase
  const visible = activeCategory === "all" && !searchQuery ? filtered.slice(0, 4) : filtered;

  if (visible.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; color: #4b5563;">No products found matching your search.</p>`;
    return;
  }

  grid.innerHTML = visible
    .map(
      (product) => `
      <article class="product-card">
        <div class="product-media">
          <span class="discount-badge">${product.discount}</span>
          <button
            type="button"
            class="wishlist-btn ${likedIds.has(product.id) ? "liked" : ""}"
            data-like="${product.id}"
            aria-label="Add to wishlist"
          >
            ${likedIds.has(product.id) ? "♥" : "♡"}
          </button>
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </div>
        <div class="product-body">
          <h3 class="product-title">${product.name}</h3>
          <div class="product-rating">
            <span class="stars">★★★★★</span>
            <span>(${product.reviews})</span>
          </div>
          <div class="product-prices">
            <span class="current-price">${formatDA(product.price)}</span>
            <span class="old-price">${formatDA(product.oldPrice)}</span>
          </div>
          <button type="button" class="add-cart-btn" data-add="${product.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            Add to cart
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

// Product grid event delegation (Add to Cart & Wishlist)
document.getElementById("productsGrid").addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  const likeBtn = e.target.closest("[data-like]");

  if (addBtn) {
    const id = Number(addBtn.dataset.add);
    addToCart(id);
  }

  if (likeBtn) {
    const id = Number(likeBtn.dataset.like);
    if (likedIds.has(id)) {
      likedIds.delete(id);
      showToast("Removed from wishlist");
    } else {
      likedIds.add(id);
      showToast("Added to wishlist ♥");
    }
    renderProducts();
  }
});

// Category filtering
document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    const cat = card.dataset.category;
    activeCategory = activeCategory === cat ? "all" : cat;

    document.querySelectorAll(".category-card").forEach((c) => {
      c.classList.toggle("active", c.dataset.category === activeCategory);
    });

    renderProducts();
    document.getElementById("best-sellers").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("resetCategoryBtn").addEventListener("click", () => {
  activeCategory = "all";
  document.querySelectorAll(".category-card").forEach((c) => c.classList.remove("active"));
  renderProducts();
});

// Best Sellers carousel arrows (cycles order)
document.getElementById("prodNextBtn").addEventListener("click", () => {
  products.push(products.shift());
  renderProducts();
});

document.getElementById("prodPrevBtn").addEventListener("click", () => {
  products.unshift(products.pop());
  renderProducts();
});

// Live search input
document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderProducts();
});

// ================= NAVBAR DROPDOWN & MOBILE MENU =================
const dropdownBtn = document.getElementById("catDropdownBtn");
const dropdownMenu = document.getElementById("catDropdownMenu");

dropdownBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  dropdownMenu.classList.toggle("open");
});

dropdownMenu.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.filter;
    dropdownMenu.classList.remove("open");
    renderProducts();
    document.getElementById("best-sellers").scrollIntoView({ behavior: "smooth" });
  });
});

document.addEventListener("click", () => dropdownMenu.classList.remove("open"));

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("mobile-open");
});

// ================= CART DRAWER =================
function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = formatDA(total);

  const container = document.getElementById("cartItemsContainer");
  if (cart.length === 0) {
    container.innerHTML = `<p style="color:#6b7280;">Your cart is empty.</p>`;
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h5>${item.name}</h5>
          <span>${formatDA(item.price)}</span>
        </div>
        <div class="qty-controls">
          <button type="button" data-qty-dec="${item.id}">−</button>
          <span>${item.qty}</span>
          <button type="button" data-qty-inc="${item.id}">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`"${product.name}" added to cart`);
}

document.getElementById("cartItemsContainer").addEventListener("click", (e) => {
  const inc = e.target.closest("[data-qty-inc]");
  const dec = e.target.closest("[data-qty-dec]");

  if (inc) {
    const item = cart.find((i) => i.id === Number(inc.dataset.qtyInc));
    if (item) item.qty += 1;
    updateCartUI();
  }

  if (dec) {
    const id = Number(dec.dataset.qtyDec);
    const item = cart.find((i) => i.id === id);
    if (item) {
      item.qty -= 1;
      if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
    }
    updateCartUI();
  }
});

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

function toggleCart(open) {
  cartDrawer.classList.toggle("open", open);
  cartOverlay.classList.toggle("open", open);
}

document.getElementById("openCartBtn").addEventListener("click", () => toggleCart(true));
document.getElementById("closeCartBtn").addEventListener("click", () => toggleCart(false));
cartOverlay.addEventListener("click", () => toggleCart(false));

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return;
  cart = [];
  updateCartUI();
  toggleCart(false);
  showToast("Thank you! Your order has been confirmed.");
});

// ================= NEWSLETTER =================
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("newsletterEmail").value = "";
  showToast("Newsletter subscription confirmed!");
});

// ================= INIT =================
renderProducts();
updateCartUI();