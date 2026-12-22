
// ==========================================
// VELORA - COMPLETE PRODUCT & STORE SYSTEM
// ==========================================

// 1. PRODUCT COLLECTION

const products = [
    {
        name: "Daily Dew Serum",
        price: 699,
        category: "Face Care",
        image: "daily-dew-serum.jpg",
        size: "30 ml",
        suitable: "All skin types",
        description: "A refreshing daily serum designed to leave your skin feeling hydrated, soft and naturally radiant. Its lightweight texture makes it perfect for everyday skincare rituals.",
        benefits: [
            "Helps maintain skin hydration",
            "Leaves skin feeling soft and refreshed",
            "Gives a healthy-looking dewy finish",
            "Lightweight and comfortable on skin"
        ],
        usage: "Apply 2–3 drops to clean skin. Gently pat until absorbed, then follow with moisturiser."
    },
    {
        name: "Cloud Soft Cream",
        price: 849,
        category: "Face Care",
        image: "cloud-soft-cream.jpg",
        size: "50 g",
        suitable: "Normal to dry skin",
        description: "A dreamy, cushion-soft moisturising cream that wraps your skin in lasting comfort. Created for a smooth, nourished and beautifully soft finish.",
        benefits: [
            "Helps soften dry-feeling skin",
            "Supports everyday moisture care",
            "Leaves skin feeling smooth",
            "Comfortable cream texture"
        ],
        usage: "Take a small amount and gently massage over clean face and neck."
    },
    {
        name: "Pure Bloom Cleanser",
        price: 499,
        category: "Face Care",
        image: "pure-bloom-cleanser.jpg",
        size: "100 ml",
        suitable: "All skin types",
        description: "A gentle everyday cleanser that washes away daily impurities while leaving your skin feeling fresh, clean and comfortable.",
        benefits: [
            "Cleanses everyday dirt and impurities",
            "Leaves skin feeling refreshed",
            "Suitable for daily cleansing",
            "Gentle-feeling wash experience"
        ],
        usage: "Massage a small amount onto damp skin in circular motions. Rinse thoroughly with water."
    },
    {
        name: "Sun Veil SPF",
        price: 599,
        category: "Face Care",
        image: "sun-veil-spf.jpg",
        size: "50 ml",
        suitable: "All skin types",
        description: "Your everyday sunshine essential. A lightweight sunscreen designed to fit effortlessly into your morning skincare routine.",
        benefits: [
            "SPF 50 PA++++ sun protection",
            "Lightweight everyday application",
            "Designed for daily outdoor routines",
            "Comfortable under makeup"
        ],
        usage: "Apply generously as the final step of your morning skincare routine. Reapply every two hours when outdoors and after sweating or swimming."
    },
    {
        name: "Rose Petal Mask",
        price: 549,
        category: "Face Care",
        image: "rose-petal-mask.jpg",
        size: "75 g",
        suitable: "All skin types",
        description: "A self-care essential for your weekly beauty ritual. This soft-feel face mask leaves your skin feeling refreshed and pampered.",
        benefits: [
            "Makes skincare feel like a spa ritual",
            "Leaves skin feeling refreshed",
            "Helps soften the look of tired skin",
            "Perfect for weekly self-care"
        ],
        usage: "Apply an even layer to clean skin. Leave on according to the product directions, then rinse gently."
    },
    {
        name: "Velvet Polish",
        price: 649,
        category: "Body Care",
        image: "velvet-polish.jpg",
        size: "150 g",
        suitable: "Most skin types",
        description: "A luxurious body polish created to make your shower routine feel extra special. Enjoy a smoother-feeling finish with every self-care session.",
        benefits: [
            "Helps exfoliate the skin's surface",
            "Leaves skin feeling smoother",
            "Adds a little luxury to shower time",
            "Ideal for occasional body care"
        ],
        usage: "Massage gently onto damp body skin and rinse thoroughly. Avoid irritated or broken skin."
    },
    {
        name: "Silky Skin Lotion",
        price: 599,
        category: "Body Care",
        image: "silky-skin-lotion.jpg",
        size: "200 ml",
        suitable: "All skin types",
        description: "A daily body moisturiser with a smooth, lightweight feel. Made for skin that deserves a little extra softness every day.",
        benefits: [
            "Helps moisturise dry-feeling skin",
            "Leaves skin feeling silky",
            "Easy everyday application",
            "Comfortable non-heavy finish"
        ],
        usage: "Apply generously to clean, dry skin and massage until absorbed."
    },
    {
        name: "Sugar Cloud Scrub",
        price: 499,
        category: "Body Care",
        image: "sugar-cloud-scrub.jpg",
        size: "150 g",
        suitable: "Most skin types",
        description: "A sweet little addition to your body-care routine. This sugar-inspired scrub helps buff away surface buildup for a smoother-feeling finish.",
        benefits: [
            "Helps exfoliate surface buildup",
            "Leaves skin feeling soft",
            "Adds a refreshing touch to bath time",
            "Perfect for occasional pampering"
        ],
        usage: "Gently massage onto damp body skin, then rinse. Avoid using on irritated or freshly shaved skin."
    },
    {
        name: "Blush Bloom Body Wash",
        price: 449,
        category: "Body Care",
        image: "blush-bloom-body-wash.jpg",
        size: "200 ml",
        suitable: "All skin types",
        description: "Turn your everyday shower into a refreshing little escape. A gentle-feeling body wash designed to leave you feeling clean and refreshed.",
        benefits: [
            "Cleanses everyday impurities",
            "Leaves skin feeling fresh",
            "Perfect for daily shower routines",
            "A lovely addition to your bath ritual"
        ],
        usage: "Apply to wet skin using your hands or a bath sponge. Lather and rinse thoroughly."
    },
    {
        name: "Velvet Butter",
        price: 699,
        category: "Body Care",
        image: "velvet-butter.jpg",
        size: "200 g",
        suitable: "Dry to normal skin",
        description: "A rich, indulgent body butter made for moments when your skin needs extra comfort. Its creamy texture makes moisturising feel like a treat.",
        benefits: [
            "Helps nourish dry-feeling skin",
            "Leaves skin feeling soft",
            "Rich and creamy texture",
            "Ideal for an evening body-care ritual"
        ],
        usage: "Warm a small amount between your palms and massage gently onto dry areas."
    },
    {
        name: "Gloss Theory Serum",
        price: 599,
        category: "Hair Care",
        image: "gloss-theory-serum.jpg",
        size: "50 ml",
        suitable: "All hair types",
        description: "Your finishing touch for effortlessly polished-looking hair. A lightweight hair serum designed to add shine and improve the feel of dry-looking lengths.",
        benefits: [
            "Adds a glossy-looking finish",
            "Helps smooth the appearance of frizz",
            "Leaves hair feeling softer",
            "Perfect for styling finishes"
        ],
        usage: "Rub a small amount between your palms and apply to mid-lengths and ends. Avoid applying too much near the roots."
    },
    {
        name: "Silk Reset Shampoo",
        price: 499,
        category: "Hair Care",
        image: "silk-reset-shampoo.jpg",
        size: "200 ml",
        suitable: "All hair types",
        description: "A refreshing hair wash essential designed to cleanse your scalp and leave your hair feeling fresh, light and ready for the day.",
        benefits: [
            "Cleanses scalp and hair",
            "Removes everyday buildup",
            "Leaves hair feeling refreshed",
            "Easy addition to your wash routine"
        ],
        usage: "Apply to wet hair, massage gently into the scalp and rinse thoroughly."
    },
    {
        name: "Soft Wave Conditioner",
        price: 549,
        category: "Hair Care",
        image: "soft-wave-conditioner.jpg",
        size: "200 ml",
        suitable: "All hair types",
        description: "A creamy conditioner that makes your hair-care routine feel effortless. Designed to leave lengths feeling softer and easier to manage.",
        benefits: [
            "Helps soften hair lengths",
            "Improves the feel of manageability",
            "Makes detangling easier",
            "Complements your shampoo routine"
        ],
        usage: "After shampooing, apply to mid-lengths and ends. Leave for a few minutes and rinse thoroughly."
    },
    {
        name: "Deep Restore Hair Mask",
        price: 699,
        category: "Hair Care",
        image: "deep-restore-hair-mask.jpg",
        size: "200 g",
        suitable: "Dry or damaged-feeling hair",
        description: "A rich weekly hair-care treat for lengths that need extra attention. Enjoy a creamy conditioning ritual that leaves hair feeling softer and smoother.",
        benefits: [
            "Helps condition dry-feeling lengths",
            "Leaves hair feeling softer",
            "Supports easier detangling",
            "Perfect for weekly hair care"
        ],
        usage: "Apply after shampooing, focusing on lengths and ends. Leave on according to the product directions and rinse thoroughly."
    },
    {
        name: "Rosy Tint Balm",
        price: 299,
        category: "Lip & Hand Care",
        image: "rosy-tint-balm.jpg",
        size: "10 g",
        suitable: "All lip types",
        description: "A little pop of rosy charm for your everyday look. This pocket-friendly lip balm adds a soft tint while helping keep lips feeling moisturised.",
        benefits: [
            "Adds a subtle rosy tint",
            "Helps moisturise dry-feeling lips",
            "Easy everyday application",
            "Perfect for on-the-go touch-ups"
        ],
        usage: "Glide directly onto lips whenever they feel dry or need a touch of colour."
    },
    {
        name: "Overnight Lip Veil",
        price: 349,
        category: "Lip & Hand Care",
        image: "overnight-lip-veil.jpg",
        size: "15 g",
        suitable: "All lip types",
        description: "Your bedtime lip-care companion. A rich-feeling lip treatment designed to keep lips feeling soft and comfortable through your night-time routine.",
        benefits: [
            "Helps condition dry-feeling lips",
            "Rich, comfortable texture",
            "Ideal for night-time care",
            "Leaves lips feeling soft"
        ],
        usage: "Apply a generous layer to clean lips before bedtime."
    },
    {
        name: "Petal Soft Hand Cream",
        price: 299,
        category: "Lip & Hand Care",
        image: "petal-soft-hand-cream.jpg",
        size: "50 g",
        suitable: "All skin types",
        description: "A little pocket of softness for hardworking hands. This everyday hand cream makes it easy to add a moment of care wherever you go.",
        benefits: [
            "Helps moisturise dry-feeling hands",
            "Leaves hands feeling soft",
            "Convenient everyday care",
            "Perfect for your handbag"
        ],
        usage: "Apply a small amount to clean hands and massage gently, paying attention to dry areas."
    },
    {
        name: "Mini Glow Kit",
        price: 999,
        category: "Gift Sets",
        image: "mini-glow-kit.jpg",
        size: "Curated gift set",
        suitable: "A lovely gifting choice",
        description: "A thoughtfully curated collection of little beauty favourites. The Mini Glow Kit brings together everyday self-care essentials in one beautiful gift-ready set.",
        benefits: [
            "A curated beauty collection",
            "Perfect for gifting",
            "A lovely introduction to VELORA",
            "Makes everyday rituals feel special"
        ],
        usage: "Explore the products inside and use each according to its individual directions."
    }
];


// 2. FEATURED PRODUCTS

const featuredNames = [
    "Daily Dew Serum",
    "Cloud Soft Cream",
    "Sun Veil SPF",
    "Rose Petal Mask",
    "Gloss Theory Serum",
    "Rosy Tint Balm"
];


// 3. COLLECTION EDITS

const edits = {
    "Wedding Edit": [
        "Daily Dew Serum",
        "Rose Petal Mask",
        "Velvet Butter",
        "Rosy Tint Balm"
    ],
    "Vacation Edit": [
        "Mini Glow Kit",
        "Sun Veil SPF",
        "Rosy Tint Balm"
    ],
    "Birthday Edit": [
        "Mini Glow Kit",
        "Cloud Soft Cream",
        "Rose Petal Mask",
        "Petal Soft Hand Cream"
    ],
    "Date Night Edit": [
        "Rosy Tint Balm",
        "Daily Dew Serum",
        "Gloss Theory Serum"
    ],
    "Winter Glow": [
        "Cloud Soft Cream",
        "Velvet Butter",
        "Overnight Lip Veil"
    ],
    "Summer Essentials": [
        "Sun Veil SPF",
        "Pure Bloom Cleanser",
        "Daily Dew Serum"
    ],
    "Monsoon Reset": [
        "Pure Bloom Cleanser",
        "Gloss Theory Serum",
        "Silky Skin Lotion"
    ],
    "Festive Radiance": [
        "Mini Glow Kit",
        "Rose Petal Mask",
        "Rosy Tint Balm",
        "Velvet Butter"
    ]
};


// 4. IMAGE PATH

function imagePath(file) {
    return "../images/" + file;
}


// 5. PRODUCT CARDS

function productCard(product) {
    return `
        <article class="product-card">
            <a href="product.html?product=${encodeURIComponent(product.name)}">
                <div class="product-image">
                    <img src="${imagePath(product.image)}"
                         alt="${product.name}">
                </div>
            </a>

            <div class="product-info">
                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-price">₹${product.price}</p>

                <div class="product-actions">
                    <a class="view-details"
                       href="product.html?product=${encodeURIComponent(product.name)}">
                       View Details
                    </a>

                    <button onclick="addToCart('${product.name}', ${product.price})">
                        Add to Bag
                    </button>
                </div>
            </div>
        </article>
    `;
}


// 6. RENDER PRODUCTS

function renderProducts(list, targetId) {
    const container = document.getElementById(targetId);

    if (!container) return;

    container.innerHTML = list.length
        ? list.map(productCard).join("")
        : "<p>No products found.</p>";
}


// 7. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}


// 8. ANNOUNCEMENT BAR

const announcementMessages = [
    "WINTER SALE — UP TO 30% OFF",
    "LITTLE LUXURIES, BIG LOVE — SHOP VELORA",
    "FREE SHIPPING ON ORDERS ABOVE ₹999"
];

let announcementIndex = 0;

const announcementText = document.getElementById("announcementText");

if (announcementText) {
    setInterval(() => {
        announcementIndex =
            (announcementIndex + 1) % announcementMessages.length;

        announcementText.textContent =
            announcementMessages[announcementIndex];
    }, 3500);
}


// 9. CART STORAGE

let cart = JSON.parse(localStorage.getItem("veloraCart")) || [];

function saveCart() {
    localStorage.setItem("veloraCart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = cart.reduce(
            (total, item) => total + item.quantity, 0
        );
    }
}


// 10. ADD TO CART

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name,
            price,
            quantity: 1
        });
    }

    saveCart();

    alert(name + " added to your bag!");
}


// 11. CART DISPLAY


function displayCart() {
    const cartItems = document.getElementById("cartItems");

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your bag is waiting for a little love.</h3>
                <p>Discover your everyday favourites at VELORA.</p>
                <a href="index.html#shop" class="primary-btn">
                    Continue Shopping
                </a>
            </div>
        `;

        const cartTotal = document.getElementById("cartTotal");
        const summaryTotal = document.getElementById("summaryTotal");

        if (cartTotal) cartTotal.textContent = "₹0";
        if (summaryTotal) summaryTotal.textContent = "₹0";

        return;
    }

    let total = 0;

    cartItems.innerHTML = cart.map((item, index) => {
        const product = products.find(p => p.name === item.name);
        const image = product ? imagePath(product.image) : "";

        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        return `
            <div class="cart-item">

                <img src="${image}" alt="${item.name}">

                <div class="cart-item-info">

                    <h3>${item.name}</h3>

                    <p>₹${item.price}</p>

                    <div class="quantity-controls">
                        <button onclick="changeQuantity(${index}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${index}, 1)">+</button>
                    </div>

                    <button class="remove-btn"
                            onclick="removeItem(${index})">
                        Remove
                    </button>

                </div>

                <strong class="cart-item-price">
                    ₹${itemTotal}
                </strong>

            </div>
        `;
    }).join("");

    const cartTotal = document.getElementById("cartTotal");
    const summaryTotal = document.getElementById("summaryTotal");

    if (cartTotal) cartTotal.textContent = "₹" + total;
    if (summaryTotal) summaryTotal.textContent = "₹" + total;
}


// 12. QUANTITY AND REMOVE

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
}


// 13. SHOP FILTERS

const productFilters = document.getElementById("productFilters");

if (productFilters) {
    productFilters.addEventListener("click", event => {
        const button = event.target.closest("[data-filter]");

        if (!button) return;

        const filter = button.dataset.filter;

        const filtered = filter === "All"
            ? products
            : products.filter(p => p.category === filter);

        renderProducts(filtered, "allProducts");

        productFilters.querySelectorAll("[data-filter]").forEach(btn => {
            btn.classList.toggle("active", btn === button);
        });

        const label = document.getElementById("activeEditLabel");

        if (label) label.textContent = filter;
    });
}


// 14. CATEGORY LINKS

document.querySelectorAll("[data-category]").forEach(link => {
    link.addEventListener("click", () => {
        const category = link.dataset.category;

        const filtered = products.filter(
            p => p.category === category
        );

        renderProducts(filtered, "allProducts");

        const label = document.getElementById("activeEditLabel");

        if (label) label.textContent = category;

        document.getElementById("shop")?.scrollIntoView({
            behavior: "smooth"
        });
    });
});


// 15. COLLECTION EDIT BUTTONS

document.querySelectorAll("[data-edit]").forEach(button => {
    button.addEventListener("click", () => {
        const editName = button.dataset.edit;
        const selectedNames = edits[editName] || [];

        const selectedProducts = products.filter(
            p => selectedNames.includes(p.name)
        );

        renderProducts(selectedProducts, "allProducts");

        const label = document.getElementById("activeEditLabel");

        if (label) label.textContent = editName;

        document.getElementById("shop")?.scrollIntoView({
            behavior: "smooth"
        });
    });
});


// 16. CLEAR FILTER

const clearFilter = document.getElementById("clearFilter");

if (clearFilter) {
    clearFilter.addEventListener("click", () => {
        renderProducts(products, "allProducts");

        const label = document.getElementById("activeEditLabel");

        if (label) label.textContent = "All Products";
    });
}


// 17. CUSTOM BEAUTY BOX

let beautyBox = [];

function renderBeautyBox() {
    const list = document.getElementById("boxProductList");

    if (!list) return;

    const availableProducts = products.filter(
        p => p.category !== "Gift Sets"
    );

    list.innerHTML = availableProducts.map(product => `
        <label class="box-product">
            <input type="checkbox"
                   value="${product.name}"
                   ${beautyBox.includes(product.name) ? "checked" : ""}>
            <span>${product.name} — ₹${product.price}</span>
        </label>
    `).join("");

    list.querySelectorAll("input").forEach(input => {
        input.addEventListener("change", () => {
            if (input.checked) {
                beautyBox.push(input.value);
            } else {
                beautyBox = beautyBox.filter(
                    name => name !== input.value
                );
            }

            updateBeautyBox();
        });
    });

    updateBeautyBox();
}

function updateBeautyBox() {
    const selected = products.filter(
        p => beautyBox.includes(p.name)
    );

    const total = selected.reduce(
        (sum, p) => sum + p.price, 0
    );

    const boxCount = document.getElementById("boxCount");
    const boxTotal = document.getElementById("boxTotal");
    const addButton = document.getElementById("addBeautyBox");
    const feedback = document.getElementById("boxFeedback");

    if (boxCount) boxCount.textContent = beautyBox.length;
    if (boxTotal) boxTotal.textContent = "₹" + total;

    if (addButton) {
        addButton.disabled = beautyBox.length < 3;
    }

    if (feedback) {
        feedback.textContent = beautyBox.length < 3
            ? "Choose at least 3 products to create your beauty box."
            : "Your personalised beauty box is ready!";
    }
}

const addBeautyBox = document.getElementById("addBeautyBox");

if (addBeautyBox) {
    addBeautyBox.addEventListener("click", () => {
        const selected = products.filter(
            p => beautyBox.includes(p.name)
        );

        if (selected.length < 3) return;

        const total = selected.reduce(
            (sum, p) => sum + p.price, 0
        );

        const existing = cart.find(
            item => item.name === "Custom VELORA Beauty Box"
        );

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name: "Custom VELORA Beauty Box",
                price: total,
                quantity: 1
            });
        }

        saveCart();

        alert("Your custom VELORA Beauty Box has been added!");
    });
}


// 18. PRODUCT DETAIL PAGE

function renderProductDetails() {
    const container = document.getElementById("productDetails");

    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const productName = params.get("product");

    const product = products.find(
        p => p.name === productName
    );

    if (!product) {
        container.innerHTML = `
            <div class="product-not-found">
                <h2>Oops! Product not found.</h2>
                <a href="index.html">Return to VELORA</a>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="product-detail-layout">

            <div class="product-detail-image">
                <img src="${imagePath(product.image)}"
                     alt="${product.name}">
            </div>

            <div class="product-detail-content">

                <span class="detail-category">
                    ${product.category}
                </span>

                <h1>${product.name}</h1>

                <h2 class="detail-price">₹${product.price}</h2>

                <p class="detail-size">
                    ${product.size}
                </p>

                <p class="detail-description">
                    ${product.description}
                </p>

                <h3>Why you'll love it</h3>

                <ul class="detail-benefits">
                    ${product.benefits.map(benefit =>
                        `<li>${benefit}</li>`
                    ).join("")}
                </ul>

                <div class="detail-usage">
                    <h3>How to use</h3>
                    <p>${product.usage}</p>
                </div>

                <div class="detail-suitable">
                    <h3>Suitable for</h3>
                    <p>${product.suitable}</p>
                </div>

                <button class="detail-add-button"
                        id="detailAddToCart">
                    Add to Bag — ₹${product.price}
                </button>

                <a href="index.html#shop"
                   class="back-to-shop">
                    ← Continue Shopping
                </a>

            </div>

        </div>
    `;

    document.getElementById("detailAddToCart")
        ?.addEventListener("click", () => {
            addToCart(product.name, product.price);
        });
}


// 19. CHECKOUT BUTTON

const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your bag is empty!");
            return;
        }

        window.location.href = "checkout.html";
    });
}


// 20. INITIALISE WEBSITE

renderProducts(
    products.filter(p => featuredNames.includes(p.name)),
    "featuredProducts"
);

renderProducts(products, "allProducts");

renderBeautyBox();

renderProductDetails();

updateCartCount();

displayCart();

// ==========================================
// VELORA PRODUCT SEARCH
// ==========================================

const productSearch = document.getElementById("productSearch");
const clearSearch = document.getElementById("clearSearch");

if (productSearch) {

    productSearch.addEventListener("input", () => {

        const searchTerm = productSearch.value
            .trim()
            .toLowerCase();

        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );

        renderProducts(filteredProducts, "allProducts");

        const label = document.getElementById("activeEditLabel");

        if (label) {
            label.textContent = searchTerm
                ? `Search results for "${productSearch.value}"`
                : "All Products";
        }

    });

}

if (clearSearch && productSearch) {

    clearSearch.addEventListener("click", () => {

        productSearch.value = "";

        renderProducts(products, "allProducts");

        const label = document.getElementById("activeEditLabel");

        if (label) label.textContent = "All Products";

    });

}

const searchButton = document.getElementById("searchButton");

if (searchButton && productSearch) {
    searchButton.addEventListener("click", () => {
        productSearch.dispatchEvent(new Event("input"));
    });
}
