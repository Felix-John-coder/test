document.addEventListener("DOMContentLoaded", () => {

    /* ================= HERO SLIDER ================= */
    const slides = [
        { image: "image/bg.jpg", title: "Your Health, Our Priority", text: "Get trusted medicines delivered." },
        { image: "image/bg2.jpg", title: "24/7 Pharmacy Support", text: "We are always available." },
        { image: "image/bg1.jpg", title: "Fast Delivery", text: "Quick emergency response." }
    ];

    let index = 0;

    function changeHero() {
        const hero = document.querySelector(".hero-section");
        const title = document.getElementById("hero-title");
        const text = document.getElementById("hero-text");

        if (!hero || !title || !text) return;

        hero.style.backgroundImage = `url(${slides[index].image})`;
        title.innerText = slides[index].title;
        text.innerText = slides[index].text;

        index = (index + 1) % slides.length;
    }

    changeHero();
    setInterval(changeHero, 5000);


    /* ================= PRODUCTS ================= */
    const products = [
        { id: 1, name: "Paracetamol", category: "pain", price: 1500, image: "https://images.unsplash.com/photo-1580281658629-0cbd1a63a17d" },
        { id: 2, name: "Vitamin C", category: "supplement", price: 2000, image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88" },
        { id: 3, name: "Sanitizer", category: "care", price: 1200, image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde" },
        { id: 4, name: "First Aid Kit", category: "care", price: 5500, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae" },
        { id: 5, name: "Ibuprofen", category: "pain", price: 1800, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" },
        { id: 6, name: "Multivitamin", category: "supplement", price: 3000, image: "https://images.unsplash.com/photo-1588776814546-ec7e36b9c84d" },
        { id: 7, name: "Face Mask", category: "care", price: 800, image: "https://images.unsplash.com/photo-1588776814546-ec7e36b9c84d" }
    ];

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const container = document.getElementById("productContainer");
    const filter = document.getElementById("categoryFilter");
    const searchInput = document.querySelector(".search-wrapper input");

    function displayProducts(list) {
        if (!container) return;

        container.innerHTML = list.map(p => `
            <div class="col-md-3">
                <div class="card p-2">
                    <img src="${p.image}" style="height:150px; object-fit:cover;">
                    <div class="card-body">
                        <h6>${p.name}</h6>
                        <p>${p.category}</p>
                        <h5>₦${p.price}</h5>
                        <button class="btn btn-primary w-100 add-btn" data-id="${p.id}">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join("");
    }

    displayProducts(products);

    /* FILTER */
    filter?.addEventListener("change", (e) => {
        const value = e.target.value;

        const filtered = value === "all"
            ? products
            : products.filter(p => p.category === value);

        displayProducts(filtered);
    });

    /* SEARCH */
    searchInput?.addEventListener("keyup", (e) => {
        const val = e.target.value.toLowerCase();
        displayProducts(products.filter(p =>
            p.name.toLowerCase().includes(val)
        ));
    });

    /* ADD TO CART */
    document.addEventListener("click", (e) => {
        if (e.target.classList.contains("add-btn")) {
            const id = Number(e.target.dataset.id);
            const product = products.find(p => p.id === id);

            cart.push(product);
            localStorage.setItem("cart", JSON.stringify(cart));

            updateCartUI();
            toast(product.name + " added to cart");
        }
    });

    function updateCartUI() {
        const cartCount = document.getElementById("cart-count");
        if (cartCount) cartCount.innerText = cart.length;
    }

    updateCartUI();

    function toast(msg) {
        const el = document.createElement("div");
        el.className = "toast-msg";
        el.innerText = msg;

        document.body.appendChild(el);

        setTimeout(() => el.classList.add("show"), 100);
        setTimeout(() => el.remove(), 2000);
    }


    /* ================= DARK MODE ================= */
    const toggle = document.createElement("i");
    toggle.className = "bi bi-moon-fill dark-toggle";
    document.querySelector(".icon-group")?.appendChild(toggle);

    if (localStorage.getItem("darkMode") === "on") {
        document.body.classList.add("dark-mode");
        toggle.classList.replace("bi-moon-fill", "bi-sun-fill");
    }

    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");
        localStorage.setItem("darkMode", isDark ? "on" : "off");

        toggle.classList.toggle("bi-sun-fill");
        toggle.classList.toggle("bi-moon-fill");
    });


    /* ================= NAVBAR SCROLL ================= */
    window.addEventListener("scroll", () => {
        document.querySelector(".navbar")
            ?.classList.toggle("scrolled", window.scrollY > 50);
    });


    /* ================= NEWS & TESTIMONIAL AUTO SLIDE FIXED ================= */

    const newsCarousel = document.querySelector("#newsCarousel");
    if (newsCarousel) {
        new bootstrap.Carousel(newsCarousel, {
            interval: 4000,
            ride: "carousel",
            pause: "hover",
            wrap: true
        });
    }

    const testimonialCarousel = document.querySelector("#testimonialCarousel");
    if (testimonialCarousel) {
        new bootstrap.Carousel(testimonialCarousel, {
            interval: 5000,
            ride: "carousel",
            pause: "hover",
            wrap: true
        });
    }

});
/* ================= DARK MODE FLOATING TOGGLE ================= */
/* ================= DARK MODE (SINGLE FLOATING TOGGLE ONLY) ================= */
const themeToggle = document.getElementById("theme-toggle");

function setTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);

    themeToggle.classList.toggle("bi-moon-fill", !isDark);
    themeToggle.classList.toggle("bi-sun-fill", isDark);

    localStorage.setItem("darkMode", isDark ? "on" : "off");
}

// Load saved theme
const savedTheme = localStorage.getItem("darkMode") === "on";
setTheme(savedTheme);

// Toggle click
themeToggle?.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");
    setTheme(isDark);
});