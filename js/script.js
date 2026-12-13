/* ==========================================================================
   FoodExpress — Vanilla JavaScript Application Logic
   Features: Catalog, Search & Filter, Cart + LocalStorage, Wishlist,
             Auth (Login/Sign Up), Checkout Validation, Modals & Toasts
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Application Data (Categories, Restaurants, Food Items, Promo Codes)
     ------------------------------------------------------------------------ */
  const CATEGORIES = [
    { id: 'Pizza', name: 'Pizza', image: 'assets/images/cat-pizza.jpg' },
    { id: 'Burgers', name: 'Burgers', image: 'assets/images/cat-burgers.jpg' },
    { id: 'Biryani', name: 'Biryani', image: 'assets/images/cat-biryani.jpg' },
    { id: 'Chinese', name: 'Chinese', image: 'assets/images/cat-chinese.svg' },
    { id: 'South Indian', name: 'South Indian', image: 'assets/images/cat-south-indian.svg' },
    { id: 'North Indian', name: 'North Indian', image: 'assets/images/cat-north-indian.jpg' },
    { id: 'Desserts', name: 'Desserts', image: 'assets/images/cat-desserts.jpg' },
    { id: 'Beverages', name: 'Beverages', image: 'assets/images/cat-beverages.jpg' }
  ];

  const RESTAURANTS = [
    {
      id: 'rest-1',
      name: 'OvenCraft Pizzeria',
      image: 'assets/images/cat-pizza.jpg',
      rating: 4.7,
      category: 'Pizza & Italian',
      deliveryTime: '25-30 mins',
      deliveryCharge: 30
    },
    {
      id: 'rest-2',
      name: 'Burger Garage',
      image: 'assets/images/cat-burgers.jpg',
      rating: 4.5,
      category: 'Burgers & Fries',
      deliveryTime: '20-25 mins',
      deliveryCharge: 25
    },
    {
      id: 'rest-3',
      name: 'Royal Handi Biryani',
      image: 'assets/images/cat-biryani.jpg',
      rating: 4.8,
      category: 'Biryani & Kebabs',
      deliveryTime: '30-35 mins',
      deliveryCharge: 40
    },
    {
      id: 'rest-4',
      name: 'Wok & Dragon',
      image: 'assets/images/cat-chinese.svg',
      rating: 4.4,
      category: 'Chinese & Asian',
      deliveryTime: '25-35 mins',
      deliveryCharge: 35
    },
    {
      id: 'rest-5',
      name: 'Dakshin Spice House',
      image: 'assets/images/cat-south-indian.svg',
      rating: 4.9,
      category: 'South Indian',
      deliveryTime: '20-25 mins',
      deliveryCharge: 20
    },
    {
      id: 'rest-6',
      name: 'Punjab Tandoor',
      image: 'assets/images/cat-north-indian.jpg',
      rating: 4.6,
      category: 'North Indian',
      deliveryTime: '30-40 mins',
      deliveryCharge: 40
    },
    {
      id: 'rest-7',
      name: 'Cocoa & Crumb',
      image: 'assets/images/cat-desserts.jpg',
      rating: 4.8,
      category: 'Desserts & Bakery',
      deliveryTime: '20-30 mins',
      deliveryCharge: 25
    },
    {
      id: 'rest-8',
      name: 'Mango & Brew Cafe',
      image: 'assets/images/cat-beverages.jpg',
      rating: 4.5,
      category: 'Beverages & Shakes',
      deliveryTime: '15-20 mins',
      deliveryCharge: 20
    }
  ];

  const FOOD_ITEMS = [
    {
      id: 101,
      name: 'Wood-Fired Margherita Pizza',
      category: 'Pizza',
      restaurantId: 'rest-1',
      restaurant: 'OvenCraft Pizzeria',
      description: 'Hand-stretched sourdough crust topped with San Marzano tomato sauce, fresh buffalo mozzarella, and sweet basil.',
      price: 329,
      rating: 4.8,
      isVeg: true,
      prepTime: '25 mins',
      trending: true,
      image: 'assets/images/dish-margherita.jpg'
    },
    {
      id: 102,
      name: 'Smoked Pepperoni Feast Pizza',
      category: 'Pizza',
      restaurantId: 'rest-1',
      restaurant: 'OvenCraft Pizzeria',
      description: 'Crispy stone-baked crust loaded with double mozzarella, smoky pepperoni slices, and oregano chili drizzle.',
      price: 449,
      rating: 4.6,
      isVeg: false,
      prepTime: '28 mins',
      trending: false,
      image: 'assets/images/cat-pizza.jpg'
    },
    {
      id: 103,
      name: 'Double Cheddar Smash Burger',
      category: 'Burgers',
      restaurantId: 'rest-2',
      restaurant: 'Burger Garage',
      description: 'Two juicy seared patties layered with aged cheddar, caramelized onions, house burger sauce, and crispy fries.',
      price: 269,
      rating: 4.7,
      isVeg: false,
      prepTime: '22 mins',
      trending: true,
      image: 'assets/images/cat-burgers.jpg'
    },
    {
      id: 104,
      name: 'Crispy Paneer Peri-Peri Burger',
      category: 'Burgers',
      restaurantId: 'rest-2',
      restaurant: 'Burger Garage',
      description: 'Crunchy spiced paneer fillet with smoky peri-peri mayo, crunchy iceberg lettuce, and toasted brioche bun.',
      price: 219,
      rating: 4.4,
      isVeg: true,
      prepTime: '20 mins',
      trending: false,
      image: 'assets/images/cat-burgers.jpg'
    },
    {
      id: 105,
      name: 'Hyderabadi Chicken Dum Biryani',
      category: 'Biryani',
      restaurantId: 'rest-3',
      restaurant: 'Royal Handi Biryani',
      description: 'Long-grain saffron basmati rice slow-cooked on dum with marinated chicken, fried birista, mint, and cooling raita.',
      price: 349,
      rating: 4.9,
      isVeg: false,
      prepTime: '32 mins',
      trending: true,
      image: 'assets/images/cat-biryani.jpg'
    },
    {
      id: 106,
      name: 'Awadhi Subz Zafrani Biryani',
      category: 'Biryani',
      restaurantId: 'rest-3',
      restaurant: 'Royal Handi Biryani',
      description: 'Aromatic royal vegetable biryani infused with rose water, roasted cashews, paneer cubes, and whole spices.',
      price: 279,
      rating: 4.5,
      isVeg: true,
      prepTime: '28 mins',
      trending: false,
      image: 'assets/images/cat-biryani.jpg'
    },
    {
      id: 107,
      name: 'Schezwan Hakka Noodles & Manchurian',
      category: 'Chinese',
      restaurantId: 'rest-4',
      restaurant: 'Wok & Dragon',
      description: 'Wok-tossed street-style noodles paired with crispy vegetable Manchurian balls in fiery garlic soy glaze.',
      price: 249,
      rating: 4.6,
      isVeg: true,
      prepTime: '24 mins',
      trending: true,
      image: 'assets/images/cat-chinese.svg'
    },
    {
      id: 108,
      name: 'Chili Garlic Chicken Fried Rice',
      category: 'Chinese',
      restaurantId: 'rest-4',
      restaurant: 'Wok & Dragon',
      description: 'Smoky jasmine rice stir-fried with tender chicken strips, spring onions, roasted garlic, and bell peppers.',
      price: 269,
      rating: 4.3,
      isVeg: false,
      prepTime: '25 mins',
      trending: false,
      image: 'assets/images/cat-chinese.svg'
    },
    {
      id: 109,
      name: 'Ghee Roast Masala Dosa',
      category: 'South Indian',
      restaurantId: 'rest-5',
      restaurant: 'Dakshin Spice House',
      description: 'Paper-thin golden rice crepe roasted in pure desi ghee, stuffed with spiced potato masala, sambar & 2 chutneys.',
      price: 159,
      rating: 4.9,
      isVeg: true,
      prepTime: '18 mins',
      trending: true,
      image: 'assets/images/cat-south-indian.svg'
    },
    {
      id: 110,
      name: 'Mysore Butter Idli Vada Platter',
      category: 'South Indian',
      restaurantId: 'rest-5',
      restaurant: 'Dakshin Spice House',
      description: 'Steamed fluffy mallige idlis and crispy medu vada served with piping hot drumstick sambar and coconut chutney.',
      price: 139,
      rating: 4.6,
      isVeg: true,
      prepTime: '16 mins',
      trending: false,
      image: 'assets/images/cat-south-indian.svg'
    },
    {
      id: 111,
      name: 'Paneer Butter Masala & Garlic Naan',
      category: 'North Indian',
      restaurantId: 'rest-6',
      restaurant: 'Punjab Tandoor',
      description: 'Soft cottage cheese simmered in velvety tomato-cashew makhani gravy, paired with 2 tandoori garlic butter naans.',
      price: 319,
      rating: 4.8,
      isVeg: true,
      prepTime: '30 mins',
      trending: true,
      image: 'assets/images/cat-north-indian.jpg'
    },
    {
      id: 112,
      name: 'Old Delhi Butter Chicken Combo',
      category: 'North Indian',
      restaurantId: 'rest-6',
      restaurant: 'Punjab Tandoor',
      description: 'Charcoal-grilled tandoori chicken tikka folded into creamy fenugreek butter gravy with laccha paratha.',
      price: 369,
      rating: 4.7,
      isVeg: false,
      prepTime: '32 mins',
      trending: false,
      image: 'assets/images/cat-north-indian.jpg'
    },
    {
      id: 113,
      name: 'Belgian Molten Choco Lava Cake',
      category: 'Desserts',
      restaurantId: 'rest-7',
      restaurant: 'Cocoa & Crumb',
      description: 'Warm dark chocolate cake with an oozing fudge center, served alongside a scoop of Madagascar vanilla gelato.',
      price: 179,
      rating: 4.9,
      isVeg: true,
      prepTime: '18 mins',
      trending: false,
      image: 'assets/images/cat-desserts.jpg'
    },
    {
      id: 114,
      name: 'Caramel Biscoff Cheesecake Jar',
      category: 'Desserts',
      restaurantId: 'rest-7',
      restaurant: 'Cocoa & Crumb',
      description: 'Whipped cream cheese layered over spiced lotus biscuit crumble and warm salted caramel drizzle.',
      price: 199,
      rating: 4.5,
      isVeg: true,
      prepTime: '15 mins',
      trending: false,
      image: 'assets/images/cat-desserts.jpg'
    },
    {
      id: 115,
      name: 'Alphonso Mango Cream Lassi',
      category: 'Beverages',
      restaurantId: 'rest-8',
      restaurant: 'Mango & Brew Cafe',
      description: 'Thick chilled yogurt blended with Ratnagiri Alphonso mango pulp, cardamom pinch, and crushed pistachios.',
      price: 129,
      rating: 4.7,
      isVeg: true,
      prepTime: '12 mins',
      trending: false,
      image: 'assets/images/cat-beverages.jpg'
    },
    {
      id: 116,
      name: 'Hazelnut Iced Cold Brew',
      category: 'Beverages',
      restaurantId: 'rest-8',
      restaurant: 'Mango & Brew Cafe',
      description: '18-hour slow-steeped Chikmagalur Arabica cold brew topped with roasted hazelnut cream swirl.',
      price: 149,
      rating: 4.4,
      isVeg: true,
      prepTime: '10 mins',
      trending: false,
      image: 'assets/images/cat-beverages.jpg'
    }
  ];

  const PROMO_CODES = {
    FEAST50: { type: 'percent', value: 50, maxDiscount: 150, minOrder: 299, label: '50% OFF (up to ₹150)' },
    FREEDEL: { type: 'free_delivery', value: 0, maxDiscount: 40, minOrder: 0, label: 'Free Delivery' },
    WELCOME30: { type: 'percent', value: 30, maxDiscount: 120, minOrder: 0, label: '30% OFF (up to ₹120)' }
  };

  const STORAGE_KEYS = {
    CART: 'foodexpress_cart',
    WISHLIST: 'foodexpress_wishlist',
    USERS: 'foodexpress_users',
    SESSION: 'foodexpress_session',
    PROMO: 'foodexpress_promo'
  };

  const STANDARD_DELIVERY_FEE = 40;
  const FREE_DELIVERY_THRESHOLD = 499;

  /* ------------------------------------------------------------------------
     2. State & LocalStorage Helpers
     ------------------------------------------------------------------------ */
  const loadStorage = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const saveStorage = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  const state = {
    cart: loadStorage(STORAGE_KEYS.CART, []),
    wishlist: loadStorage(STORAGE_KEYS.WISHLIST, []),
    users: loadStorage(STORAGE_KEYS.USERS, []),
    currentUser: loadStorage(STORAGE_KEYS.SESSION, null),
    activePromo: loadStorage(STORAGE_KEYS.PROMO, null),
    filters: {
      search: '',
      category: 'All',
      restaurantId: null,
      minRating: 0,
      sort: 'default'
    }
  };

  /* ------------------------------------------------------------------------
     3. DOM References
     ------------------------------------------------------------------------ */
  const dom = {
    pageLoader: document.getElementById('pageLoader'),
    header: document.getElementById('header'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileDrawer: document.getElementById('mobileDrawer'),
    globalSearchInput: document.getElementById('globalSearchInput'),
    clearGlobalSearchBtn: document.getElementById('clearGlobalSearchBtn'),
    heroSearchForm: document.getElementById('heroSearchForm'),
    categoryGrid: document.getElementById('categoryGrid'),
    categoryPills: document.getElementById('categoryPills'),
    resetCategoryBtn: document.getElementById('resetCategoryBtn'),
    restaurantGrid: document.getElementById('restaurantGrid'),
    restaurantCounter: document.getElementById('restaurantCounter'),
    noRestaurantsMsg: document.getElementById('noRestaurantsMsg'),
    clearRestSearchBtn: document.getElementById('clearRestSearchBtn'),
    activeRestaurantBanner: document.getElementById('activeRestaurantBanner'),
    activeRestaurantText: document.getElementById('activeRestaurantText'),
    clearRestaurantFilterBtn: document.getElementById('clearRestaurantFilterBtn'),
    ratingFilter: document.getElementById('ratingFilter'),
    priceSort: document.getElementById('priceSort'),
    foodGrid: document.getElementById('foodGrid'),
    foodCounter: document.getElementById('foodCounter'),
    noFoodMsg: document.getElementById('noFoodMsg'),
    resetAllFiltersBtn: document.getElementById('resetAllFiltersBtn'),
    // Cart Drawer
    cartDrawer: document.getElementById('cartDrawer'),
    cartBackdrop: document.getElementById('cartBackdrop'),
    openCartBtn: document.getElementById('openCartBtn'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartCount: document.getElementById('cartCount'),
    drawerCartCount: document.getElementById('drawerCartCount'),
    cartItemsContainer: document.getElementById('cartItemsContainer'),
    cartDrawerFooter: document.getElementById('cartDrawerFooter'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartDelivery: document.getElementById('cartDelivery'),
    cartDiscountRow: document.getElementById('cartDiscountRow'),
    cartDiscount: document.getElementById('cartDiscount'),
    cartTotal: document.getElementById('cartTotal'),
    clearCartBtn: document.getElementById('clearCartBtn'),
    proceedCheckoutBtn: document.getElementById('proceedCheckoutBtn'),
    // Wishlist
    openWishlistBtn: document.getElementById('openWishlistBtn'),
    wishlistCount: document.getElementById('wishlistCount'),
    wishlistModal: document.getElementById('wishlistModal'),
    wishlistContainer: document.getElementById('wishlistContainer'),
    // Food Details Modal
    foodModal: document.getElementById('foodModal'),
    foodModalContent: document.getElementById('foodModalContent'),
    // Auth Modal & User Display
    authModal: document.getElementById('authModal'),
    authButtons: document.getElementById('authButtons'),
    mobileAuthActions: document.getElementById('mobileAuthActions'),
    userProfile: document.getElementById('userProfile'),
    userAvatar: document.getElementById('userAvatar'),
    userNameDisplay: document.getElementById('userNameDisplay'),
    openLoginBtn: document.getElementById('openLoginBtn'),
    openSignupBtn: document.getElementById('openSignupBtn'),
    mobileLoginBtn: document.getElementById('mobileLoginBtn'),
    mobileSignupBtn: document.getElementById('mobileSignupBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    loginTabBtn: document.getElementById('loginTabBtn'),
    signupTabBtn: document.getElementById('signupTabBtn'),
    loginForm: document.getElementById('loginForm'),
    signupForm: document.getElementById('signupForm'),
    authAlert: document.getElementById('authAlert'),
    // Checkout
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutSummaryItems: document.getElementById('checkoutSummaryItems'),
    checkoutPromoInput: document.getElementById('checkoutPromoInput'),
    applyPromoBtn: document.getElementById('applyPromoBtn'),
    appliedPromoTag: document.getElementById('appliedPromoTag'),
    appliedPromoText: document.getElementById('appliedPromoText'),
    removePromoBtn: document.getElementById('removePromoBtn'),
    checkoutSubtotal: document.getElementById('checkoutSubtotal'),
    checkoutDelivery: document.getElementById('checkoutDelivery'),
    checkoutDiscountRow: document.getElementById('checkoutDiscountRow'),
    checkoutDiscount: document.getElementById('checkoutDiscount'),
    checkoutTotal: document.getElementById('checkoutTotal'),
    orderConfirmation: document.getElementById('orderConfirmation'),
    orderConfirmMessage: document.getElementById('orderConfirmMessage'),
    orderAgainBtn: document.getElementById('orderAgainBtn'),
    // Contact & Misc
    contactForm: document.getElementById('contactForm'),
    backToTop: document.getElementById('backToTop'),
    toastContainer: document.getElementById('toastContainer'),
    currentYear: document.getElementById('currentYear')
  };

  /* ------------------------------------------------------------------------
     4. Utility Helpers (Formatting, Toast, Modals, Validation)
     ------------------------------------------------------------------------ */
  const formatINR = (amount) => `₹${Math.round(amount).toLocaleString('en-IN')}`;

  /** Displays a floating toast notification */
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(20px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  function openModal(modalEl) {
    modalEl.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    modalEl.classList.add('hidden');
    if (
      dom.cartDrawer.classList.contains('open') === false &&
      document.querySelectorAll('.modal-backdrop:not(.hidden)').length === 0
    ) {
      document.body.style.overflow = '';
    }
  }

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

  /* ------------------------------------------------------------------------
     5. Render Categories & Filter Pills
     ------------------------------------------------------------------------ */
  function renderCategories() {
    dom.categoryGrid.innerHTML = CATEGORIES.map(
      (cat) => `
      <button type="button" class="category-card ${state.filters.category === cat.id ? 'active' : ''}" data-category="${cat.id}">
        <div class="category-img-wrap">
          <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
        </div>
        <span class="category-name">${cat.name}</span>
      </button>
    `
    ).join('');

    const allPills = [{ id: 'All', name: 'All' }, ...CATEGORIES];
    dom.categoryPills.innerHTML = allPills
      .map(
        (cat) => `
      <button type="button" class="filter-pill ${state.filters.category === cat.id ? 'active' : ''}" data-pill-category="${cat.id}">
        ${cat.name}
      </button>
    `
      )
      .join('');
  }

  function selectCategory(categoryId, shouldScroll = false) {
    state.filters.category = categoryId;
    renderCategories();
    renderFoodMenu();
    if (shouldScroll) {
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    }
  }

  /* ------------------------------------------------------------------------
     6. Render Restaurants
     ------------------------------------------------------------------------ */
  function renderRestaurants() {
    const query = state.filters.search.trim().toLowerCase();
    const filtered = RESTAURANTS.filter((rest) => {
      if (!query) return true;
      return (
        rest.name.toLowerCase().includes(query) ||
        rest.category.toLowerCase().includes(query)
      );
    });

    dom.restaurantCounter.textContent = `Showing ${filtered.length} restaurant${filtered.length === 1 ? '' : 's'}`;

    if (filtered.length === 0) {
      dom.restaurantGrid.innerHTML = '';
      dom.noRestaurantsMsg.classList.remove('hidden');
      return;
    }

    dom.noRestaurantsMsg.classList.add('hidden');
    dom.restaurantGrid.innerHTML = filtered
      .map(
        (rest) => `
      <article class="restaurant-card">
        <div class="card-media">
          <img src="${rest.image}" alt="${rest.name}" loading="lazy" />
          <span class="rating-pill card-rating-float">★ ${rest.rating.toFixed(1)}</span>
        </div>
        <div class="restaurant-body">
          <h3 class="restaurant-name">${rest.name}</h3>
          <p class="restaurant-category">${rest.category}</p>
          <div class="restaurant-meta">
            <span>🕒 ${rest.deliveryTime}</span>
            <span>Delivery: ${formatINR(rest.deliveryCharge)}</span>
          </div>
          <button type="button" class="btn btn-outline btn-sm btn-block view-menu-btn" data-restaurant-id="${rest.id}">
            View Menu
          </button>
        </div>
      </article>
    `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     7. Render Food Menu (with Search, Category, Restaurant, Rating & Sort)
     ------------------------------------------------------------------------ */
  function getFilteredFoodItems() {
    const query = state.filters.search.trim().toLowerCase();

    let items = FOOD_ITEMS.filter((item) => {
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.restaurant.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      const matchesCategory =
        state.filters.category === 'All' || item.category === state.filters.category;

      const matchesRestaurant =
        !state.filters.restaurantId || item.restaurantId === state.filters.restaurantId;

      const matchesRating = item.rating >= state.filters.minRating;

      return matchesSearch && matchesCategory && matchesRestaurant && matchesRating;
    });

    switch (state.filters.sort) {
      case 'price-asc':
        items = [...items].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        items = [...items].sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        items = [...items].sort((a, b) => b.rating - a.rating);
        break;
      default:
        items = [...items].sort((a, b) => Number(b.trending) - Number(a.trending));
    }

    return items;
  }

  function renderFoodMenu() {
    const items = getFilteredFoodItems();

    // Update active restaurant filter banner
    if (state.filters.restaurantId) {
      const rest = RESTAURANTS.find((r) => r.id === state.filters.restaurantId);
      dom.activeRestaurantText.textContent = `Showing menu for: ${rest ? rest.name : 'Selected Restaurant'}`;
      dom.activeRestaurantBanner.classList.remove('hidden');
    } else {
      dom.activeRestaurantBanner.classList.add('hidden');
    }

    dom.foodCounter.textContent = `Showing ${items.length} dish${items.length === 1 ? '' : 'es'}`;

    if (items.length === 0) {
      dom.foodGrid.innerHTML = '';
      dom.noFoodMsg.classList.remove('hidden');
      return;
    }

    dom.noFoodMsg.classList.add('hidden');
    dom.foodGrid.innerHTML = items
      .map((item) => {
        const isFav = state.wishlist.includes(item.id);
        return `
      <article class="food-card" data-food-id="${item.id}">
        <div class="card-media" data-open-food="${item.id}">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          ${item.trending ? '<span class="trending-badge">🔥 Trending</span>' : ''}
          <button type="button" class="wishlist-btn ${isFav ? 'active' : ''}" data-toggle-wishlist="${item.id}" aria-label="Toggle favorite for ${item.name}">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        <div class="food-body">
          <div class="food-top-row">
            <span class="food-restaurant">${item.restaurant}</span>
            <span class="rating-pill">★ ${item.rating.toFixed(1)}</span>
          </div>

          <div class="food-title-row">
            <span class="veg-badge ${item.isVeg ? '' : 'non-veg'}" title="${item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}"></span>
            <h3 class="food-name" data-open-food="${item.id}">${item.name}</h3>
          </div>

          <p class="food-desc">${item.description}</p>

          <div class="food-footer">
            <span class="food-price">${formatINR(item.price)}</span>
            <button type="button" class="btn btn-primary btn-sm" data-add-cart="${item.id}">
              + Add to Cart
            </button>
          </div>
        </div>
      </article>
    `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     8. Shopping Cart & Pricing Calculation (with LocalStorage)
     ------------------------------------------------------------------------ */
  function calculateTotals() {
    const subtotal = state.cart.reduce((sum, entry) => {
      const food = FOOD_ITEMS.find((f) => f.id === entry.id);
      return food ? sum + food.price * entry.qty : sum;
    }, 0);

    if (subtotal === 0) {
      return { subtotal: 0, delivery: 0, discount: 0, total: 0, promoError: null };
    }

    let delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
    let discount = 0;

    if (state.activePromo && PROMO_CODES[state.activePromo]) {
      const promo = PROMO_CODES[state.activePromo];
      if (subtotal >= promo.minOrder) {
        if (promo.type === 'free_delivery') {
          delivery = 0;
        } else if (promo.type === 'percent') {
          discount = Math.min(Math.round((subtotal * promo.value) / 100), promo.maxDiscount);
        }
      }
    }

    const total = Math.max(0, subtotal + delivery - discount);
    return { subtotal, delivery, discount, total };
  }

  function addToCart(foodId, quantity = 1) {
    const food = FOOD_ITEMS.find((f) => f.id === foodId);
    if (!food) return;

    const existing = state.cart.find((item) => item.id === foodId);
    if (existing) {
      existing.qty += quantity;
    } else {
      state.cart.push({ id: foodId, qty: quantity });
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCartAndCheckout();
    showToast(`${food.name} added to cart`, 'success');
  }

  function updateCartQuantity(foodId, delta) {
    const itemIndex = state.cart.findIndex((item) => item.id === foodId);
    if (itemIndex === -1) return;

    state.cart[itemIndex].qty += delta;
    if (state.cart[itemIndex].qty <= 0) {
      state.cart.splice(itemIndex, 1);
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCartAndCheckout();
  }

  function removeFromCart(foodId) {
    state.cart = state.cart.filter((item) => item.id !== foodId);
    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCartAndCheckout();
    showToast('Item removed from cart', 'info');
  }

  function clearCart() {
    state.cart = [];
    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCartAndCheckout();
    showToast('Shopping cart cleared', 'info');
  }

  function renderCartAndCheckout() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    dom.cartCount.textContent = totalCount;
    dom.drawerCartCount.textContent = `(${totalCount})`;

    const { subtotal, delivery, discount, total } = calculateTotals();

    // Render Cart Drawer Items
    if (state.cart.length === 0) {
      dom.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">🛒</div>
          <h4>Your cart is empty</h4>
          <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 6px;">
            Explore our delicious dishes and add your favorites!
          </p>
        </div>
      `;
      dom.cartDrawerFooter.classList.add('hidden');
    } else {
      dom.cartDrawerFooter.classList.remove('hidden');
      dom.cartItemsContainer.innerHTML = state.cart
        .map((entry) => {
          const food = FOOD_ITEMS.find((f) => f.id === entry.id);
          if (!food) return '';
          return `
        <div class="cart-item">
          <img src="${food.image}" alt="${food.name}" />
          <div class="cart-item-info">
            <h4>${food.name}</h4>
            <div class="cart-item-price">${formatINR(food.price * entry.qty)}</div>
            <div class="cart-item-actions">
              <div class="qty-stepper">
                <button type="button" class="qty-btn" data-cart-dec="${food.id}" aria-label="Decrease quantity">-</button>
                <span class="qty-val">${entry.qty}</span>
                <button type="button" class="qty-btn" data-cart-inc="${food.id}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-item-btn" data-cart-remove="${food.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
        })
        .join('');
    }

    dom.cartSubtotal.textContent = formatINR(subtotal);
    dom.cartDelivery.textContent = delivery === 0 && subtotal > 0 ? 'FREE' : formatINR(delivery);
    dom.cartTotal.textContent = formatINR(total);

    if (discount > 0) {
      dom.cartDiscountRow.classList.remove('hidden');
      dom.cartDiscount.textContent = `-${formatINR(discount)}`;
    } else {
      dom.cartDiscountRow.classList.add('hidden');
    }

    // Render Checkout Order Summary
    if (state.cart.length === 0) {
      dom.checkoutSummaryItems.innerHTML = `<p class="empty-summary-msg">Your cart is currently empty. Add delicious items from the menu above!</p>`;
    } else {
      dom.checkoutSummaryItems.innerHTML = state.cart
        .map((entry) => {
          const food = FOOD_ITEMS.find((f) => f.id === entry.id);
          if (!food) return '';
          return `
        <div class="checkout-item-row">
          <div>
            <strong>${food.name}</strong>
            <small>${entry.qty} &times; ${formatINR(food.price)}</small>
          </div>
          <strong>${formatINR(food.price * entry.qty)}</strong>
        </div>
      `;
        })
        .join('');
    }

    dom.checkoutSubtotal.textContent = formatINR(subtotal);
    dom.checkoutDelivery.textContent = delivery === 0 && subtotal > 0 ? 'FREE' : formatINR(delivery);
    dom.checkoutTotal.textContent = formatINR(total);

    if (discount > 0) {
      dom.checkoutDiscountRow.classList.remove('hidden');
      dom.checkoutDiscount.textContent = `-${formatINR(discount)}`;
    } else {
      dom.checkoutDiscountRow.classList.add('hidden');
    }

    // Render Promo Badge
    if (state.activePromo && PROMO_CODES[state.activePromo]) {
      dom.appliedPromoTag.classList.remove('hidden');
      dom.appliedPromoText.textContent = `${state.activePromo} applied — ${PROMO_CODES[state.activePromo].label}`;
    } else {
      dom.appliedPromoTag.classList.add('hidden');
    }
  }

  function applyPromoCode(rawCode) {
    const code = rawCode.trim().toUpperCase();
    const promo = PROMO_CODES[code];

    if (!code) {
      showToast('Please enter a promo code', 'error');
      return;
    }

    if (!promo) {
      showToast('Invalid promo code. Try FEAST50, FREEDEL, or WELCOME30.', 'error');
      return;
    }

    const { subtotal } = calculateTotals();
    if (subtotal > 0 && subtotal < promo.minOrder) {
      showToast(`Code ${code} requires a minimum order of ${formatINR(promo.minOrder)}`, 'error');
      return;
    }

    state.activePromo = code;
    saveStorage(STORAGE_KEYS.PROMO, code);
    dom.checkoutPromoInput.value = code;
    renderCartAndCheckout();
    showToast(`Offer ${code} applied!`, 'success');
  }

  function openCartDrawer() {
    dom.cartDrawer.classList.add('open');
    dom.cartDrawer.setAttribute('aria-hidden', 'false');
    dom.cartBackdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    dom.cartDrawer.classList.remove('open');
    dom.cartDrawer.setAttribute('aria-hidden', 'true');
    dom.cartBackdrop.classList.add('hidden');
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     9. Wishlist Functionality
     ------------------------------------------------------------------------ */
  function toggleWishlist(foodId) {
    const food = FOOD_ITEMS.find((f) => f.id === foodId);
    if (!food) return;

    const exists = state.wishlist.includes(foodId);
    if (exists) {
      state.wishlist = state.wishlist.filter((id) => id !== foodId);
      showToast(`${food.name} removed from wishlist`, 'info');
    } else {
      state.wishlist.push(foodId);
      showToast(`${food.name} added to wishlist`, 'success');
    }

    saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
    updateWishlistUI();
    renderFoodMenu();
  }

  function updateWishlistUI() {
    dom.wishlistCount.textContent = state.wishlist.length;

    if (state.wishlist.length === 0) {
      dom.wishlistContainer.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">❤️</div>
          <h4>No favorites saved yet</h4>
          <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 6px;">
            Tap the heart icon on any dish to save it here.
          </p>
        </div>
      `;
      return;
    }

    dom.wishlistContainer.innerHTML = state.wishlist
      .map((id) => {
        const food = FOOD_ITEMS.find((f) => f.id === id);
        if (!food) return '';
        return `
      <div class="wishlist-item-row">
        <div class="wishlist-item-left">
          <img src="${food.image}" alt="${food.name}" />
          <div>
            <strong>${food.name}</strong>
            <div style="font-size: 0.84rem; color: var(--text-secondary);">${food.restaurant} • ${formatINR(food.price)}</div>
          </div>
        </div>
        <div class="wishlist-item-actions">
          <button type="button" class="btn btn-primary btn-xs" data-wish-add="${food.id}">Add to Cart</button>
          <button type="button" class="btn btn-ghost btn-xs" data-toggle-wishlist="${food.id}" style="color: var(--danger);">Remove</button>
        </div>
      </div>
    `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     10. Food Details Modal
     ------------------------------------------------------------------------ */
  function openFoodDetailsModal(foodId) {
    const food = FOOD_ITEMS.find((f) => f.id === foodId);
    if (!food) return;

    const isFav = state.wishlist.includes(food.id);
    let modalQty = 1;

    dom.foodModalContent.innerHTML = `
      <img src="${food.image}" alt="${food.name}" class="food-modal-img" />
      <div class="food-modal-details">
        <div class="food-modal-meta">
          <span class="pill-tag">${food.category}</span>
          <span class="rating-pill">★ ${food.rating.toFixed(1)}</span>
          <span class="veg-badge ${food.isVeg ? '' : 'non-veg'}" title="${food.isVeg ? 'Veg' : 'Non-Veg'}"></span>
        </div>
        <h2 id="foodModalTitle" style="font-family: var(--font-heading); font-size: 1.45rem;">${food.name}</h2>
        <p style="color: var(--primary); font-weight: 600; font-size: 0.9rem;">From ${food.restaurant} • 🕒 ${food.prepTime}</p>
        <p style="color: var(--text-secondary); font-size: 0.94rem;">${food.description}</p>
        <div style="font-family: var(--font-heading); font-size: 1.5rem; font-weight: 700; color: var(--dark);">
          ${formatINR(food.price)}
        </div>
        <div class="food-modal-actions">
          <div class="qty-stepper">
            <button type="button" class="qty-btn" id="modalQtyDec">-</button>
            <span class="qty-val" id="modalQtyVal">1</span>
            <button type="button" class="qty-btn" id="modalQtyInc">+</button>
          </div>
          <button type="button" class="btn btn-primary" id="modalAddCartBtn" style="flex: 1;">Add to Cart</button>
          <button type="button" class="btn btn-outline btn-sm" id="modalFavBtn" title="Favorite">
            ${isFav ? '❤️ Saved' : '🤍 Save'}
          </button>
        </div>
      </div>
    `;

    const qtyValEl = document.getElementById('modalQtyVal');
    document.getElementById('modalQtyDec').addEventListener('click', () => {
      if (modalQty > 1) {
        modalQty -= 1;
        qtyValEl.textContent = modalQty;
      }
    });
    document.getElementById('modalQtyInc').addEventListener('click', () => {
      modalQty += 1;
      qtyValEl.textContent = modalQty;
    });
    document.getElementById('modalAddCartBtn').addEventListener('click', () => {
      addToCart(food.id, modalQty);
      closeModal(dom.foodModal);
    });
    document.getElementById('modalFavBtn').addEventListener('click', (e) => {
      toggleWishlist(food.id);
      e.currentTarget.textContent = state.wishlist.includes(food.id) ? '❤️ Saved' : '🤍 Save';
    });

    openModal(dom.foodModal);
  }

  /* ------------------------------------------------------------------------
     11. Authentication (Login & Registration with LocalStorage)
     ------------------------------------------------------------------------ */
  function setAuthAlert(message, type = 'error') {
    if (!message) {
      dom.authAlert.classList.add('hidden');
      dom.authAlert.textContent = '';
      return;
    }
    dom.authAlert.textContent = message;
    dom.authAlert.className = `auth-alert ${type}`;
  }

  function switchAuthTab(tab) {
    setAuthAlert('');
    const isLogin = tab === 'login';
    dom.loginTabBtn.classList.toggle('active', isLogin);
    dom.signupTabBtn.classList.toggle('active', !isLogin);
    dom.loginForm.classList.toggle('hidden', !isLogin);
    dom.signupForm.classList.toggle('hidden', isLogin);
  }

  function updateAuthUI() {
    if (state.currentUser) {
      dom.authButtons.classList.add('hidden');
      dom.mobileAuthActions.classList.add('hidden');
      dom.userProfile.classList.remove('hidden');
      dom.userAvatar.textContent = state.currentUser.name.charAt(0).toUpperCase();
      dom.userNameDisplay.textContent = state.currentUser.name;

      // Prefill checkout fields conveniently
      const nameInput = document.getElementById('checkoutName');
      const emailInput = document.getElementById('checkoutEmail');
      if (nameInput && !nameInput.value) nameInput.value = state.currentUser.name;
      if (emailInput && !emailInput.value) emailInput.value = state.currentUser.email;
    } else {
      dom.authButtons.classList.remove('hidden');
      dom.mobileAuthActions.classList.remove('hidden');
      dom.userProfile.classList.add('hidden');
    }
  }

  function handleLoginSubmit(e) {
    e.preventDefault();
    setAuthAlert('');

    const emailEl = document.getElementById('loginEmail');
    const pwEl = document.getElementById('loginPassword');
    const errEmail = document.getElementById('errLoginEmail');
    const errPw = document.getElementById('errLoginPassword');

    errEmail.textContent = '';
    errPw.textContent = '';

    let valid = true;
    if (!isValidEmail(emailEl.value)) {
      errEmail.textContent = 'Please enter a valid email address.';
      valid = false;
    }
    if (pwEl.value.length < 6) {
      errPw.textContent = 'Password must be at least 6 characters.';
      valid = false;
    }
    if (!valid) return;

    const matchedUser = state.users.find(
      (u) => u.email.toLowerCase() === emailEl.value.trim().toLowerCase() && u.password === pwEl.value
    );

    if (!matchedUser) {
      setAuthAlert('Invalid email or password. Please sign up first if you are a new user.', 'error');
      return;
    }

    state.currentUser = { name: matchedUser.name, email: matchedUser.email };
    saveStorage(STORAGE_KEYS.SESSION, state.currentUser);
    updateAuthUI();
    setAuthAlert(`Welcome back, ${matchedUser.name}!`, 'success');
    showToast(`Logged in as ${matchedUser.name}`, 'success');

    setTimeout(() => {
      closeModal(dom.authModal);
      dom.loginForm.reset();
    }, 650);
  }

  function handleSignupSubmit(e) {
    e.preventDefault();
    setAuthAlert('');

    const nameEl = document.getElementById('signupName');
    const emailEl = document.getElementById('signupEmail');
    const pwEl = document.getElementById('signupPassword');
    const confirmEl = document.getElementById('signupConfirmPassword');

    const errName = document.getElementById('errSignupName');
    const errEmail = document.getElementById('errSignupEmail');
    const errPw = document.getElementById('errSignupPassword');
    const errConfirm = document.getElementById('errSignupConfirmPassword');

    [errName, errEmail, errPw, errConfirm].forEach((el) => (el.textContent = ''));

    let valid = true;
    if (nameEl.value.trim().length < 2) {
      errName.textContent = 'Full name must be at least 2 characters.';
      valid = false;
    }
    if (!isValidEmail(emailEl.value)) {
      errEmail.textContent = 'Please enter a valid email address.';
      valid = false;
    }
    if (pwEl.value.length < 6) {
      errPw.textContent = 'Password must be at least 6 characters.';
      valid = false;
    }
    if (confirmEl.value !== pwEl.value) {
      errConfirm.textContent = 'Passwords do not match.';
      valid = false;
    }
    if (!valid) return;

    const emailNormalized = emailEl.value.trim().toLowerCase();
    if (state.users.some((u) => u.email.toLowerCase() === emailNormalized)) {
      setAuthAlert('An account with this email already exists. Please login.', 'error');
      return;
    }

    const newUser = {
      name: nameEl.value.trim(),
      email: emailNormalized,
      password: pwEl.value
    };

    state.users.push(newUser);
    state.currentUser = { name: newUser.name, email: newUser.email };
    saveStorage(STORAGE_KEYS.USERS, state.users);
    saveStorage(STORAGE_KEYS.SESSION, state.currentUser);
    updateAuthUI();

    setAuthAlert('Account created successfully! Signing you in...', 'success');
    showToast(`Welcome to FoodExpress, ${newUser.name}!`, 'success');

    setTimeout(() => {
      closeModal(dom.authModal);
      dom.signupForm.reset();
    }, 700);
  }

  /* ------------------------------------------------------------------------
     12. Checkout Form Validation & Order Placement
     ------------------------------------------------------------------------ */
  function validateCheckoutField(inputEl, errorEl, condition, errorMsg) {
    if (!condition) {
      inputEl.classList.add('invalid');
      errorEl.textContent = errorMsg;
      return false;
    }
    inputEl.classList.remove('invalid');
    errorEl.textContent = '';
    return true;
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();

    if (state.cart.length === 0) {
      showToast('Your cart is empty! Add items before placing an order.', 'error');
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const nameEl = document.getElementById('checkoutName');
    const phoneEl = document.getElementById('checkoutPhone');
    const emailEl = document.getElementById('checkoutEmail');
    const addressEl = document.getElementById('checkoutAddress');
    const cityEl = document.getElementById('checkoutCity');
    const pincodeEl = document.getElementById('checkoutPincode');

    const v1 = validateCheckoutField(
      nameEl,
      document.getElementById('errCheckoutName'),
      nameEl.value.trim().length >= 2,
      'Enter customer full name.'
    );
    const v2 = validateCheckoutField(
      phoneEl,
      document.getElementById('errCheckoutPhone'),
      /^[6-9]\d{9}$/.test(phoneEl.value.trim()),
      'Enter a valid 10-digit Indian mobile number.'
    );
    const v3 = validateCheckoutField(
      emailEl,
      document.getElementById('errCheckoutEmail'),
      isValidEmail(emailEl.value),
      'Enter a valid email address.'
    );
    const v4 = validateCheckoutField(
      addressEl,
      document.getElementById('errCheckoutAddress'),
      addressEl.value.trim().length >= 8,
      'Enter complete delivery address.'
    );
    const v5 = validateCheckoutField(
      cityEl,
      document.getElementById('errCheckoutCity'),
      cityEl.value.trim().length >= 2,
      'Enter your city.'
    );
    const v6 = validateCheckoutField(
      pincodeEl,
      document.getElementById('errCheckoutPincode'),
      /^\d{6}$/.test(pincodeEl.value.trim()),
      'Enter a valid 6-digit pincode.'
    );

    if (!(v1 && v2 && v3 && v4 && v5 && v6)) {
      showToast('Please fix the highlighted checkout fields.', 'error');
      return;
    }

    const { total } = calculateTotals();
    const orderId = `FE-${Math.floor(100000 + Math.random() * 900000)}`;

    dom.orderConfirmMessage.innerHTML = `
      Thank you, <strong>${nameEl.value.trim()}</strong>! Your order <strong>#${orderId}</strong> totaling <strong>${formatINR(total)}</strong> is confirmed and will arrive at <em>${addressEl.value.trim()}, ${cityEl.value.trim()} - ${pincodeEl.value.trim()}</em> within 30 minutes.
    `;
    dom.orderConfirmation.classList.remove('hidden');

    // Clear cart & promo after successful order
    state.cart = [];
    state.activePromo = null;
    saveStorage(STORAGE_KEYS.CART, []);
    saveStorage(STORAGE_KEYS.PROMO, null);
    dom.checkoutPromoInput.value = '';
    dom.checkoutForm.reset();
    renderCartAndCheckout();
    showToast(`Order #${orderId} placed successfully!`, 'success');
  }

  /* ------------------------------------------------------------------------
     13. Event Listeners & Initialization
     ------------------------------------------------------------------------ */
  function resetAllFilters() {
    state.filters = {
      search: '',
      category: 'All',
      restaurantId: null,
      minRating: 0,
      sort: 'default'
    };
    dom.globalSearchInput.value = '';
    dom.clearGlobalSearchBtn.classList.add('hidden');
    dom.ratingFilter.value = '0';
    dom.priceSort.value = 'default';
    renderCategories();
    renderRestaurants();
    renderFoodMenu();
  }

  function bindEvents() {
    // Scroll effects (Header shadow, Back-to-top button, Active nav link)
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      dom.header.classList.toggle('scrolled', y > 16);
      dom.backToTop.classList.toggle('hidden', y < 400);
    });

    dom.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Mobile Navigation Toggle
    dom.mobileMenuBtn.addEventListener('click', () => {
      const isOpen = dom.mobileDrawer.classList.toggle('open');
      dom.mobileMenuBtn.classList.toggle('open', isOpen);
      dom.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      dom.mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    dom.mobileDrawer.addEventListener('click', (e) => {
      if (e.target.matches('.mobile-nav-link')) {
        dom.mobileDrawer.classList.remove('open');
        dom.mobileMenuBtn.classList.remove('open');
      }
    });

    // Hero Global Search
    dom.globalSearchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      dom.clearGlobalSearchBtn.classList.toggle('hidden', !e.target.value);
      renderRestaurants();
      renderFoodMenu();
    });

    dom.clearGlobalSearchBtn.addEventListener('click', () => {
      state.filters.search = '';
      dom.globalSearchInput.value = '';
      dom.clearGlobalSearchBtn.classList.add('hidden');
      renderRestaurants();
      renderFoodMenu();
    });

    dom.heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.filters.search = dom.globalSearchInput.value;
      renderRestaurants();
      renderFoodMenu();
      const targetId = getFilteredFoodItems().length > 0 ? 'menu' : 'restaurants';
      document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
    });

    // Category Grid & Pills Clicks
    dom.categoryGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-category]');
      if (card) selectCategory(card.dataset.category, true);
    });

    dom.categoryPills.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-pill-category]');
      if (pill) selectCategory(pill.dataset.pillCategory, false);
    });

    dom.resetCategoryBtn.addEventListener('click', () => selectCategory('All', true));

    // Footer Cuisine Links
    document.querySelectorAll('[data-footer-cat]').forEach((link) => {
      link.addEventListener('click', () => selectCategory(link.dataset.footerCat, false));
    });

    // Restaurant Grid "View Menu" Button
    dom.restaurantGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.view-menu-btn');
      if (!btn) return;
      state.filters.restaurantId = btn.dataset.restaurantId;
      state.filters.category = 'All';
      renderCategories();
      renderFoodMenu();
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });

    dom.clearRestaurantFilterBtn.addEventListener('click', () => {
      state.filters.restaurantId = null;
      renderFoodMenu();
    });

    dom.clearRestSearchBtn.addEventListener('click', resetAllFilters);
    dom.resetAllFiltersBtn.addEventListener('click', resetAllFilters);

    // Rating & Price Sort Controls
    dom.ratingFilter.addEventListener('change', (e) => {
      state.filters.minRating = parseFloat(e.target.value) || 0;
      renderFoodMenu();
    });

    dom.priceSort.addEventListener('change', (e) => {
      state.filters.sort = e.target.value;
      renderFoodMenu();
    });

    // Food Grid Actions (Add to Cart, Wishlist, Open Details Modal)
    dom.foodGrid.addEventListener('click', (e) => {
      const wishBtn = e.target.closest('[data-toggle-wishlist]');
      if (wishBtn) {
        toggleWishlist(Number(wishBtn.dataset.toggleWishlist));
        return;
      }

      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        addToCart(Number(addBtn.dataset.addCart), 1);
        return;
      }

      const detailTrigger = e.target.closest('[data-open-food]');
      if (detailTrigger) {
        openFoodDetailsModal(Number(detailTrigger.dataset.openFood));
      }
    });

    // Offer Cards Apply Code
    document.querySelectorAll('.apply-offer-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyPromoCode(btn.dataset.code);
      });
    });

    // Cart Drawer Controls
    dom.openCartBtn.addEventListener('click', openCartDrawer);
    dom.closeCartBtn.addEventListener('click', closeCartDrawer);
    dom.cartBackdrop.addEventListener('click', closeCartDrawer);

    dom.cartItemsContainer.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      const dec = e.target.closest('[data-cart-dec]');
      const rem = e.target.closest('[data-cart-remove]');

      if (inc) updateCartQuantity(Number(inc.dataset.cartInc), 1);
      if (dec) updateCartQuantity(Number(dec.dataset.cartDec), -1);
      if (rem) removeFromCart(Number(rem.dataset.cartRemove));
    });

    dom.clearCartBtn.addEventListener('click', clearCart);
    dom.proceedCheckoutBtn.addEventListener('click', () => {
      closeCartDrawer();
      document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' });
    });

    // Wishlist Modal Controls
    dom.openWishlistBtn.addEventListener('click', () => {
      updateWishlistUI();
      openModal(dom.wishlistModal);
    });

    dom.wishlistContainer.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-wish-add]');
      const remBtn = e.target.closest('[data-toggle-wishlist]');
      if (addBtn) addToCart(Number(addBtn.dataset.wishAdd), 1);
      if (remBtn) toggleWishlist(Number(remBtn.dataset.toggleWishlist));
    });

    // Generic Modal Close Triggers & Backdrop Click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeModal(document.getElementById(btn.dataset.closeModal));
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCartDrawer();
        document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach(closeModal);
      }
    });

    // Auth Modal Triggers & Forms
    const openAuth = (tab) => {
      dom.mobileDrawer.classList.remove('open');
      dom.mobileMenuBtn.classList.remove('open');
      switchAuthTab(tab);
      openModal(dom.authModal);
    };

    dom.openLoginBtn.addEventListener('click', () => openAuth('login'));
    dom.mobileLoginBtn.addEventListener('click', () => openAuth('login'));
    dom.openSignupBtn.addEventListener('click', () => openAuth('signup'));
    dom.mobileSignupBtn.addEventListener('click', () => openAuth('signup'));

    dom.loginTabBtn.addEventListener('click', () => switchAuthTab('login'));
    dom.signupTabBtn.addEventListener('click', () => switchAuthTab('signup'));

    dom.logoutBtn.addEventListener('click', () => {
      state.currentUser = null;
      saveStorage(STORAGE_KEYS.SESSION, null);
      updateAuthUI();
      showToast('Logged out successfully', 'info');
    });

    // Show/Hide Password Toggles
    document.querySelectorAll('.toggle-pw-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.target);
        const isHidden = input.type === 'password';
        input.type = isHidden ? 'text' : 'password';
        btn.textContent = isHidden ? 'Hide' : 'Show';
      });
    });

    dom.loginForm.addEventListener('submit', handleLoginSubmit);
    dom.signupForm.addEventListener('submit', handleSignupSubmit);

    // Checkout Promo & Submit
    dom.applyPromoBtn.addEventListener('click', () => applyPromoCode(dom.checkoutPromoInput.value));
    dom.removePromoBtn.addEventListener('click', () => {
      state.activePromo = null;
      saveStorage(STORAGE_KEYS.PROMO, null);
      dom.checkoutPromoInput.value = '';
      renderCartAndCheckout();
      showToast('Promo code removed', 'info');
    });

    dom.checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    dom.orderAgainBtn.addEventListener('click', () => {
      dom.orderConfirmation.classList.add('hidden');
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });

    // Contact Form
    dom.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const msg = document.getElementById('contactMessage').value.trim();

      if (name.length < 2 || !isValidEmail(email) || msg.length < 5) {
        showToast('Please enter a valid name, email, and message.', 'error');
        return;
      }

      dom.contactForm.reset();
      showToast('Thank you! Our support team will reply shortly.', 'success');
    });
  }

  function init() {
    if (dom.currentYear) {
      dom.currentYear.textContent = String(new Date().getFullYear());
    }
    renderCategories();
    renderRestaurants();
    renderFoodMenu();
    renderCartAndCheckout();
    updateWishlistUI();
    updateAuthUI();
    bindEvents();

    // Smoothly dismiss page loader
    setTimeout(() => {
      dom.pageLoader.classList.add('fade-out');
    }, 350);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
