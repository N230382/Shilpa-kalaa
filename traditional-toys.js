
/* ==========================================
   SHILPA KALAA - TRADITIONAL TOYS SHOP
   Product catalogue, search, filters, sorting,
   load more, product modal and shopping cart.
========================================== */

// PRODUCT CATALOGUE
// Original eight products + eight additional products.
const products = {
    kondapalli: {
        name: "Kondapalli Bommalu", price: 850,
        image: "https://m.media-amazon.com/images/I/61Ona-k1mbL._AC_UF1000,1000_QL80_.jpg",
        origin: "Kondapalli, Andhra Pradesh", region: "andhra", category: "wooden",
        material: "Tella Poniki wood", colours: "Traditional colours",
        description: "Traditional wooden figures made by skilled artisans using lightweight Tella Poniki wood.",
        keywords: "kondapalli bommalu wooden figures handicraft andhra"
    },

    channapatna: {
        name: "Channapatna Toys", price: 650,
        image: "https://imp-art.org/wp-content/uploads/2023/11/channapatna-toys-1l.jpg",
        origin: "Channapatna, Karnataka", region: "karnataka", category: "wooden",
        material: "Wood and natural lacquer", colours: "Bright traditional colours",
        description: "Colourful wooden toys decorated with the region's distinctive smooth lacquer finish.",
        keywords: "channapatna lacquer wooden toys karnataka"
    },

    etikoppaka: {
        name: "Etikoppaka Toys", price: 550,
        image: "https://www.wedtree.com/cdn/shop/files/etikoppaka-toy-krishna-wl3811-wooden-decor-299.jpg?v=1787451455",
        origin: "Etikoppaka, Andhra Pradesh", region: "andhra", category: "wooden",
        material: "Wood and natural lacquer", colours: "Natural lacquer colours",
        description: "Traditional wooden toys known for their rounded shapes and colourful lacquer finish.",
        keywords: "etikoppaka lacquer toys wooden andhra"
    },

    thanjavur: {
        name: "Thanjavur Bommai", price: 1200,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaiuASkpD1eI8x6UDgHc-som8IcV9PxJIzSSL7PDAUntvsjrOM-KrxNoo&s=10",
        origin: "Thanjavur, Tamil Nadu", region: "tamil-nadu", category: "dolls",
        material: "Traditional doll-making materials", colours: "Traditional decorative colours",
        description: "A traditional bobblehead doll recognised for its balanced design and gentle movement.",
        keywords: "thanjavur bommai dancing doll bobblehead tamil nadu"
    },

    dasavataram: {
        name: "Dasavataram Set", price: 2400,
        image: "https://www.zishta.com/cdn/shop/files/Dasavataram-set-Zishta-8995-896765.jpg?v=1751696330&width=1200",
        origin: "Kondapalli, Andhra Pradesh", region: "andhra", category: "sets",
        material: "Wood", colours: "Traditional colours",
        description: "A traditional set of figures representing the ten avatars of Lord Vishnu.",
        keywords: "dasavataram set ten avatars vishnu kondapalli figures"
    },

    rattle: {
        name: "Wooden Rattle", price: 350,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-xsgA9tH05DIeG8e0WzbIAJdf2klswMv09xYkEgh5Sw&s=10g",
        origin: "Channapatna, Karnataka", region: "karnataka", category: "play",
        material: "Wood and natural lacquer", colours: "Bright colours",
        description: "A colourful traditional wooden plaything with a smooth finish and simple design.",
        keywords: "wooden rattle baby toy channapatna plaything"
    },

    animals: {
        name: "Animal Figures", price: 450,
        image: "https://www.gitagged.com/media/products/2026-10-11T09-42-52-952Z-m1oyx4-etk-bird-purple-pink-1-.jpg?w=1200&q=78&v=2",
        origin: "Etikoppaka, Andhra Pradesh", region: "andhra", category: "animals",
        material: "Wood and natural lacquer", colours: "Traditional colours",
        description: "Small decorative animal figures shaped from wood and finished with traditional colours.",
        keywords: "animal bird figures etikoppaka wooden animals"
    },

    "dancing-doll": {
        name: "Dancing Doll", price: 900,
        image: "https://www.ikyem.com/cdn/shop/files/KD04114-03.jpg?v=1744972386&width=1200",
        origin: "Thanjavur, Tamil Nadu", region: "tamil-nadu", category: "dolls",
        material: "Traditional doll-making materials", colours: "Traditional decorative colours",
        description: "A decorative doll designed to sway gently when moved.",
        keywords: "thanjavur dancing doll bobblehead tamil nadu"
    },

    // ADDITIONAL COLLECTIONS (products 9-16)

    "kondapalli-bullock-cart": {
        name: "Kondapalli Bullock Cart", price: 1100,
        image: "https://m.media-amazon.com/images/I/61Ona-k1mbL._AC_UF1000,1000_QL80_.jpg",
        origin: "Kondapalli, Andhra Pradesh", region: "andhra", category: "wooden",
        material: "Tella Poniki wood", colours: "Hand-painted traditional colours",
        description: "A miniature village-life inspired wooden cart display, representing traditional rural craftsmanship.",
        keywords: "bullock cart village wooden cart kondapalli rural"
    },

    "kondapalli-village-set": {
        name: "Kondapalli Village Scene", price: 1850,
        image: "https://www.zishta.com/cdn/shop/files/Dasavataram-set-Zishta-8995-896765.jpg?v=1751696330&width=1200",
        origin: "Kondapalli, Andhra Pradesh", region: "andhra", category: "sets",
        material: "Tella Poniki wood", colours: "Traditional hand-painted colours",
        description: "A decorative arrangement inspired by everyday village scenes and traditional storytelling.",
        keywords: "village scene set kondapalli wooden figures storytelling"
    },

    "etikoppaka-spinning-top": {
        name: "Etikoppaka Spinning Top", price: 300,
        image: "https://www.wedtree.com/cdn/shop/files/etikoppaka-toy-krishna-wl3811-wooden-decor-299.jpg?v=1787451455",
        origin: "Etikoppaka, Andhra Pradesh", region: "andhra", category: "play",
        material: "Wood and natural lacquer", colours: "Natural lacquer colours",
        description: "A simple traditional spinning-top style plaything inspired by the lacquer toy craft of Etikoppaka.",
        keywords: "spinning top lattu lacquer wooden play toy etikoppaka"
    },

    "etikoppaka-bird": {
        name: "Etikoppaka Bird Toy", price: 500,
        image: "https://www.gitagged.com/media/products/2026-10-11T09-42-52-952Z-m1oyx4-etk-bird-purple-pink-1-.jpg?w=1200&q=78&v=2",
        origin: "Etikoppaka, Andhra Pradesh", region: "andhra", category: "animals",
        material: "Wood and natural lacquer", colours: "Traditional lacquer colours",
        description: "A colourful bird-shaped decorative toy inspired by Etikoppaka's rounded wooden forms.",
        keywords: "bird toy etikoppaka animal wooden lacquer"
    },

    "channapatna-stacking-rings": {
        name: "Channapatna Stacking Rings", price: 750,
        image: "https://imp-art.org/wp-content/uploads/2023/11/channapatna-toys-1l.jpg",
        origin: "Channapatna, Karnataka", region: "karnataka", category: "play",
        material: "Wood and lacquer finish", colours: "Bright assorted colours",
        description: "A colourful stacking-toy concept designed for playful sorting and arranging.",
        keywords: "stacking rings learning toy channapatna wooden play"
    },

    "channapatna-pull-along": {
        name: "Channapatna Pull-Along Toy", price: 950,
        image: "https://imp-art.org/wp-content/uploads/2023/11/channapatna-toys-1l.jpg",
        origin: "Channapatna, Karnataka", region: "karnataka", category: "play",
        material: "Wood and natural lacquer", colours: "Bright traditional colours",
        description: "A pull-along toy concept with a smooth wooden finish, inspired by Channapatna's colourful toy tradition.",
        keywords: "pull along toy wooden channapatna child play"
    },

    "thanjavur-doll-pair": {
        name: "Thanjavur Dancing Doll Pair", price: 1750,
        image: "https://www.ikyem.com/cdn/shop/files/KD04114-03.jpg?v=1744972386&width=1200",
        origin: "Thanjavur, Tamil Nadu", region: "tamil-nadu", category: "dolls",
        material: "Traditional doll-making materials", colours: "Traditional decorative colours",
        description: "A pair of traditional bobblehead-style dolls designed to sway gently with movement.",
        keywords: "thanjavur doll pair dancing bobblehead bommai"
    },

    "marapachi-dolls": {
        name: "Marapachi Wooden Dolls", price: 1400,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaiuASkpD1eI8x6UDgHc-som8IcV9PxJIzSSL7PDAUntvsjrOM-KrxNoo&s=10",
        origin: "Tamil Nadu", region: "tamil-nadu", category: "dolls",
        material: "Wood", colours: "Natural wood finish or painted finish",
        description: "Traditional wooden dolls associated with South Indian festive and display traditions.",
        keywords: "marapachi marapachi bommai wooden dolls tamil nadu"
    }
};


// PRODUCT DISPLAY SETTINGS

const INITIAL_PRODUCT_COUNT = 8;
const PRODUCTS_PER_LOAD = 4;

let visibleProductCount = INITIAL_PRODUCT_COUNT;
let selectedProduct = null;

let cart = JSON.parse(localStorage.getItem("shilpaCart") || "[]");


// HTML ELEMENTS

const cartOpen = document.getElementById("cart-open");
const cartClose = document.getElementById("cart-close");
const cartPanel = document.getElementById("cart-panel");
const cartOverlay = document.getElementById("cart-overlay");

const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTotal = document.getElementById("cart-total");

const productModal = document.getElementById("product-modal");
const modalClose = document.getElementById("modal-close");

const toySearch = document.getElementById("toy-search");
const categoryFilter = document.getElementById("category-filter");
const regionFilter = document.getElementById("region-filter");
const toySort = document.getElementById("toy-sort");

const toyGrid = document.getElementById("toy-grid");
const noProducts = document.getElementById("no-products");

const loadMoreButton = document.getElementById("load-more-toys");
const resultsCount = document.getElementById("toy-results-count");
const clearFiltersButton = document.getElementById("clear-toy-filters");

const relatedGrid = document.getElementById("related-toys-grid");


// PRICE FORMAT

function formatPrice(price) {
    return "₹" + Number(price).toLocaleString("en-IN");
}


// SAVE CART

function saveCart() {
    localStorage.setItem("shilpaCart", JSON.stringify(cart));
}


// CREATE PRODUCT CARD

function createProductCard(productId, product) {

    const card = document.createElement("article");

    card.className = "toy-card";
    card.dataset.product = productId;
    card.dataset.name = product.name;
    card.dataset.price = product.price;
    card.dataset.region = product.region;
    card.dataset.category = product.category;

    card.innerHTML = `
        <div class="toy-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">

            <span class="toy-label">Handcrafted</span>

            <button class="view-product" type="button" data-product="${productId}">
                View Details
            </button>
        </div>

        <div class="toy-info">

            <span class="toy-origin">${product.origin}</span>

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <div class="toy-card-bottom">
                <strong>${formatPrice(product.price)}</strong>

                <button class="add-cart" type="button" data-product="${productId}">
                    Add to Cart
                </button>
            </div>

        </div>
    `;

    return card;
}


// SEARCH, CATEGORY FILTER, REGION FILTER AND SORT

function getFilteredProducts() {

    const searchText = toySearch.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;
    const selectedRegion = regionFilter.value;

    let entries = Object.entries(products).filter(([id, product]) => {

        const searchableText = [
            id,
            product.name,
            product.origin,
            product.material,
            product.colours,
            product.description,
            product.keywords,
            product.category,
            product.region
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const matchesRegion =
            selectedRegion === "all" ||
            product.region === selectedRegion;

        return matchesSearch && matchesCategory && matchesRegion;
    });


    const sortValue = toySort.value;

    if (sortValue === "low-high") {
        entries.sort((a, b) => a[1].price - b[1].price);
    }

    if (sortValue === "high-low") {
        entries.sort((a, b) => b[1].price - a[1].price);
    }

    if (sortValue === "name") {
        entries.sort((a, b) => a[1].name.localeCompare(b[1].name));
    }

    return entries;
}


// DISPLAY PRODUCTS

function renderProducts(resetCount = false) {

    if (resetCount) {
        visibleProductCount = INITIAL_PRODUCT_COUNT;
    }

    const filteredProducts = getFilteredProducts();

    const productsToShow = filteredProducts.slice(0, visibleProductCount);

    toyGrid.innerHTML = "";

    productsToShow.forEach(([id, product]) => {
        toyGrid.appendChild(createProductCard(id, product));
    });

    noProducts.style.display =
        filteredProducts.length === 0 ? "block" : "none";

    resultsCount.textContent =
        `Showing ${productsToShow.length} of ${filteredProducts.length} matching toys`;

    loadMoreButton.style.display =
        productsToShow.length < filteredProducts.length
            ? "inline-flex"
            : "none";
}


// CART FUNCTIONS

function addToCart(productId, quantity = 1) {

    const product = products[productId];

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {

        existingItem.quantity += quantity;

    } else {

        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });

    }

    saveCart();
    updateCart();

    alert(product.name + " added to your cart!");
}


// UPDATE CART DISPLAY

function updateCart() {

    let totalQuantity = 0;
    let totalPrice = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';
    }

    cart.forEach(item => {

        totalQuantity += item.quantity;
        totalPrice += item.price * item.quantity;

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h3>${item.name}</h3>

                <p>${formatPrice(item.price)}</p>

                <div class="cart-quantity">

                    <button class="quantity-minus" data-id="${item.id}" type="button">
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button class="quantity-plus" data-id="${item.id}" type="button">
                        +
                    </button>

                </div>

            </div>

            <button class="remove-item" data-id="${item.id}" type="button"
                aria-label="Remove ${item.name}">
                ×
            </button>
        `;

        cartItems.appendChild(itemElement);

    });

    cartCount.textContent = totalQuantity;

    cartSubtotal.textContent = formatPrice(totalPrice);
    cartTotal.textContent = formatPrice(totalPrice);
}


// CART QUANTITY AND REMOVE BUTTONS

cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-id]");

    if (!button) return;

    const productId = button.dataset.id;

    const item = cart.find(cartItem => cartItem.id === productId);

    if (!item) return;

    if (button.classList.contains("quantity-plus")) {

        item.quantity++;

    } else if (button.classList.contains("quantity-minus")) {

        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(cartItem => cartItem.id !== productId);
        }

    } else if (button.classList.contains("remove-item")) {

        cart = cart.filter(cartItem => cartItem.id !== productId);

    }

    saveCart();
    updateCart();

});


// OPEN AND CLOSE CART

function openCart() {

    cartPanel.classList.add("active");
    cartOverlay.classList.add("active");

    cartPanel.setAttribute("aria-hidden", "false");
}

function closeCart() {

    cartPanel.classList.remove("active");
    cartOverlay.classList.remove("active");

    cartPanel.setAttribute("aria-hidden", "true");
}

cartOpen.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);


// PRODUCT CARD BUTTONS

// Event delegation allows newly loaded product cards to work too.

toyGrid.addEventListener("click", function(event) {

    const addButton = event.target.closest(".add-cart[data-product]");

    const viewButton = event.target.closest(".view-product[data-product]");


    // ADD TO CART

    if (addButton) {

        addToCart(addButton.dataset.product);

        return;
    }


    // VIEW PRODUCT DETAILS

    if (viewButton) {

        const productId = viewButton.dataset.product;

        const product = products[productId];

        if (!product) return;

        selectedProduct = productId;

        document.getElementById("modal-image").src = product.image;

        document.getElementById("modal-name").textContent = product.name;

        document.getElementById("modal-price").textContent =
            formatPrice(product.price);

        document.getElementById("modal-description").textContent =
            product.description;

        document.getElementById("modal-origin").textContent =
            product.origin;

        document.getElementById("modal-material").textContent =
            product.material;

        document.getElementById("modal-colours").textContent =
            product.colours;

        document.getElementById("product-quantity").value = 1;

        productModal.classList.add("active");

        productModal.setAttribute("aria-hidden", "false");

    }

});


// CLOSE PRODUCT MODAL

function closeProductModal() {

    productModal.classList.remove("active");

    productModal.setAttribute("aria-hidden", "true");

    const video = document.getElementById("toy-making-video");

    if (video) video.pause();
}

modalClose.addEventListener("click", closeProductModal);

productModal.addEventListener("click", event => {

    if (event.target === productModal) {
        closeProductModal();
    }

});


// ADD TO CART FROM PRODUCT MODAL

document.getElementById("modal-add-cart").addEventListener("click", function() {

    if (!selectedProduct) return;

    const quantity = Math.max(
        1,
        parseInt(document.getElementById("product-quantity").value, 10) || 1
    );

    addToCart(selectedProduct, quantity);

    closeProductModal();

});


// BUY NOW BUTTON

document.getElementById("buy-now").addEventListener("click", function() {

    if (!selectedProduct) return;

    const quantity = Math.max(
        1,
        parseInt(document.getElementById("product-quantity").value, 10) || 1
    );

    addToCart(selectedProduct, quantity);

    closeProductModal();

    openCart();

});


// SEARCH EVENT

toySearch.addEventListener("input", function() {
    renderProducts(true);
});


// CATEGORY, REGION AND SORT EVENTS

categoryFilter.addEventListener("change", function() {
    renderProducts(true);
});

regionFilter.addEventListener("change", function() {
    renderProducts(true);
});

toySort.addEventListener("change", function() {
    renderProducts(true);
});


// LOAD MORE PRODUCTS

loadMoreButton.addEventListener("click", function() {

    visibleProductCount += PRODUCTS_PER_LOAD;

    renderProducts(false);

});


// CLEAR ALL FILTERS

clearFiltersButton.addEventListener("click", function() {

    toySearch.value = "";

    categoryFilter.value = "all";

    regionFilter.value = "all";

    toySort.value = "default";

    renderProducts(true);

});


// EXPLORE MORE COLLECTIONS

document.querySelectorAll(".explore-collection-card").forEach(button => {

    button.addEventListener("click", function() {

        categoryFilter.value = this.dataset.category;

        toySearch.value = "";

        renderProducts(true);

        document.getElementById("toy-collection").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// YOU MAY ALSO LIKE

function renderRelatedProducts() {

    const relatedIds = [
        "kondapalli-bullock-cart",
        "etikoppaka-bird",
        "channapatna-stacking-rings"
    ];

    relatedGrid.innerHTML = "";

    relatedIds.forEach(id => {

        const product = products[id];

        const card = document.createElement("article");

        card.className = "related-toy-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" loading="lazy">

            <div>
                <h3>${product.name}</h3>

                <p>${formatPrice(product.price)}</p>

                <button type="button" class="related-view-btn" data-product="${id}">
                    View Toy
                </button>
            </div>
        `;

        relatedGrid.appendChild(card);

    });

}


// RELATED PRODUCT VIEW BUTTON

relatedGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".related-view-btn");

    if (!button) return;

    const product = products[button.dataset.product];

    if (!product) return;

    selectedProduct = button.dataset.product;

    document.getElementById("modal-image").src = product.image;

    document.getElementById("modal-name").textContent = product.name;

    document.getElementById("modal-price").textContent =
        formatPrice(product.price);

    document.getElementById("modal-description").textContent =
        product.description;

    document.getElementById("modal-origin").textContent =
        product.origin;

    document.getElementById("modal-material").textContent =
        product.material;

    document.getElementById("modal-colours").textContent =
        product.colours;

    document.getElementById("product-quantity").value = 1;

    productModal.classList.add("active");

    productModal.setAttribute("aria-hidden", "false");

});


// CHECKOUT PLACEHOLDER
// This is not a live payment integration.

document.getElementById("checkout-button").addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;
    }

    alert("Your cart is ready! Payment and checkout functionality will be added next.");

});


// INITIAL PAGE LOAD

renderProducts();

renderRelatedProducts();

updateCart();
