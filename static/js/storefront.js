(() => {
    'use strict';

    const API_URL = 'api.php';
    const STORAGE_KEY = 'pursey-cart-v1';
    const SHIPPING_THRESHOLD = 75;
    const SHIPPING_FEE = 6.95;
    const elements = {
        grid: document.querySelector('#product-grid'),
        productCount: document.querySelector('#product-count'),
        emptyMessage: document.querySelector('#empty-message'),
        search: document.querySelector('#search-input'),
        sort: document.querySelector('#sort-select'),
        cartOpen: document.querySelector('#cart-open'),
        cartClose: document.querySelector('#cart-close'),
        backdrop: document.querySelector('#drawer-backdrop'),
        drawer: document.querySelector('#cart-drawer'),
        cartCount: document.querySelector('#cart-count'),
        drawerCount: document.querySelector('#drawer-count'),
        cartContent: document.querySelector('#cart-content'),
        cartSubtotal: document.querySelector('#cart-subtotal'),
        shippingProgress: document.querySelector('#shipping-progress'),
        checkoutOpen: document.querySelector('#checkout-open'),
        checkoutPanel: document.querySelector('#checkout-panel'),
        checkoutForm: document.querySelector('#checkout-form'),
        checkoutTotal: document.querySelector('#checkout-total'),
        checkoutError: document.querySelector('#checkout-error'),
        checkoutSubmit: document.querySelector('#checkout-submit'),
        toast: document.querySelector('#toast'),
    };

    let products = [];
    let activeCategory = 'All';
    let toastTimer;
    let cart = readCart();

    function readCart() {
        try {
            const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            if (!Array.isArray(stored)) {
                return [];
            }
            return stored.filter((entry) => entry && typeof entry.id === 'string'
                && Number.isInteger(entry.quantity) && entry.quantity > 0 && entry.quantity <= 99);
        } catch (error) {
            console.error('Could not read the saved shopping bag.', error);
            return [];
        }
    }

    function saveCart() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        } catch (error) {
            console.error('Could not save the shopping bag in this browser.', error);
            showToast('Your bag could not be saved in this browser.');
        }
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, (character) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
        })[character]);
    }

    function money(value) {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
    }

    function getProduct(productId) {
        return products.find((product) => product.id === productId);
    }

    function cartTotal() {
        return cart.reduce((total, entry) => {
            const product = getProduct(entry.id);
            return total + (product ? product.price * entry.quantity : 0);
        }, 0);
    }

    function cartQuantity() {
        return cart.reduce((total, entry) => total + entry.quantity, 0);
    }

    function showToast(message) {
        window.clearTimeout(toastTimer);
        elements.toast.textContent = message;
        elements.toast.classList.add('is-visible');
        toastTimer = window.setTimeout(() => elements.toast.classList.remove('is-visible'), 2600);
    }

    function renderProducts() {
        const searchTerm = elements.search.value.trim().toLocaleLowerCase();
        const matchingProducts = products.filter((product) => {
            const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
            const searchable = `${product.name} ${product.category} ${product.color} ${product.description}`.toLocaleLowerCase();
            return matchesCategory && searchable.includes(searchTerm);
        });

        if (elements.sort.value === 'price-low') {
            matchingProducts.sort((a, b) => a.price - b.price);
        } else if (elements.sort.value === 'price-high') {
            matchingProducts.sort((a, b) => b.price - a.price);
        } else if (elements.sort.value === 'name') {
            matchingProducts.sort((a, b) => a.name.localeCompare(b.name));
        }

        elements.productCount.textContent = `(${matchingProducts.length})`;
        elements.emptyMessage.hidden = matchingProducts.length > 0;
        elements.grid.innerHTML = matchingProducts.map((product, index) => `
            <article class="product-card" style="--card-index:${index}">
                <div class="product-image-wrap">
                    <img class="product-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)} in ${escapeHTML(product.color)}" loading="lazy">
                    ${product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : ''}
                    <button class="quick-add" type="button" data-add="${escapeHTML(product.id)}">Add to bag <span aria-hidden="true">+</span></button>
                </div>
                <div class="product-details">
                    <div><p class="product-category">${escapeHTML(product.category)} · ${escapeHTML(product.color)}</p><h3>${escapeHTML(product.name)}</h3></div>
                    <div class="product-price">${product.compareAt ? `<span class="old-price">${money(product.compareAt)}</span>` : ''}<span>${money(product.price)}</span></div>
                </div>
                <p class="product-description">${escapeHTML(product.description)}</p>
            </article>
        `).join('');
    }

    function renderCart() {
        const count = cartQuantity();
        const subtotal = cartTotal();
        elements.cartCount.textContent = String(count);
        elements.drawerCount.textContent = `(${count})`;
        elements.cartSubtotal.textContent = money(subtotal);
        elements.checkoutTotal.textContent = money(subtotal + (subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE));
        elements.checkoutOpen.disabled = count === 0;

        if (count === 0) {
            elements.cartContent.innerHTML = `
                <div class="empty-cart">
                    <span class="empty-cart-icon" aria-hidden="true">✳</span>
                    <h3>Your bag is taking a little breather.</h3>
                    <p>When something lovely catches your eye, it will be right here.</p>
                    <button class="button button-outline" id="empty-cart-shop" type="button">Find your favorite <span aria-hidden="true">↗</span></button>
                </div>
            `;
        } else {
            elements.cartContent.innerHTML = cart.map((entry) => {
                const product = getProduct(entry.id);
                if (!product) {
                    return '';
                }
                return `
                    <article class="cart-item">
                        <img src="${escapeHTML(product.image)}" alt="" loading="lazy">
                        <div class="cart-item-info">
                            <p class="product-category">${escapeHTML(product.category)}</p>
                            <h3>${escapeHTML(product.name)}</h3>
                            <p class="cart-item-price">${money(product.price)}</p>
                            <div class="quantity-control" aria-label="Quantity for ${escapeHTML(product.name)}">
                                <button type="button" data-quantity="${escapeHTML(product.id)}" data-change="-1" aria-label="Remove one ${escapeHTML(product.name)}">−</button>
                                <span>${entry.quantity}</span>
                                <button type="button" data-quantity="${escapeHTML(product.id)}" data-change="1" aria-label="Add one ${escapeHTML(product.name)}">+</button>
                            </div>
                        </div>
                        <button class="remove-item" type="button" data-remove="${escapeHTML(product.id)}" aria-label="Remove ${escapeHTML(product.name)}">×</button>
                    </article>
                `;
            }).join('');
        }

        const remaining = Math.max(0, SHIPPING_THRESHOLD - subtotal);
        elements.shippingProgress.innerHTML = subtotal >= SHIPPING_THRESHOLD
            ? '<p class="shipping-unlocked">A lovely little bonus: shipping is on us.</p>'
            : `<p>Add <strong>${money(remaining)}</strong> for complimentary shipping.</p><div class="progress-track"><span style="width:${Math.min(100, (subtotal / SHIPPING_THRESHOLD) * 100)}%"></span></div>`;
        saveCart();
    }

    function setCategory(category) {
        activeCategory = category;
        document.querySelectorAll('.filter-button').forEach((button) => {
            const isActive = button.dataset.filter === category;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });
        renderProducts();
    }

    function openCart() {
        elements.backdrop.hidden = false;
        elements.drawer.classList.add('is-open');
        elements.drawer.setAttribute('aria-hidden', 'false');
        document.body.classList.add('drawer-open');
        window.setTimeout(() => elements.cartClose.focus(), 50);
    }

    function closeCart() {
        elements.drawer.classList.remove('is-open');
        elements.drawer.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('drawer-open');
        window.setTimeout(() => { elements.backdrop.hidden = true; }, 250);
        elements.checkoutPanel.hidden = true;
        elements.cartContent.hidden = false;
        document.querySelector('#cart-footer').hidden = false;
        elements.cartOpen.focus();
    }

    function addToCart(productId) {
        const entry = cart.find((item) => item.id === productId);
        if (entry) {
            if (entry.quantity >= 99) {
                showToast('You have reached the maximum quantity for this item.');
                return;
            }
            entry.quantity += 1;
        } else {
            cart.push({ id: productId, quantity: 1 });
        }
        renderCart();
        showToast(`${getProduct(productId).name} added to your bag.`);
    }

    document.addEventListener('click', (event) => {
        const target = event.target instanceof Element ? event.target : null;
        if (!target) {
            return;
        }

        const addButton = target.closest('[data-add]');
        if (addButton) {
            addToCart(addButton.dataset.add);
        }

        const quantityButton = target.closest('[data-quantity]');
        if (quantityButton) {
            const entry = cart.find((item) => item.id === quantityButton.dataset.quantity);
            if (entry) {
                const nextQuantity = entry.quantity + Number(quantityButton.dataset.change);
                cart = nextQuantity > 0
                    ? cart.map((item) => item.id === entry.id ? { ...item, quantity: Math.min(nextQuantity, 99) } : item)
                    : cart.filter((item) => item.id !== entry.id);
                renderCart();
            }
        }

        const removeButton = target.closest('[data-remove]');
        if (removeButton) {
            cart = cart.filter((item) => item.id !== removeButton.dataset.remove);
            renderCart();
        }

        const categoryButton = target.closest('[data-category], [data-nav-category]');
        if (categoryButton) {
            setCategory(categoryButton.dataset.category || categoryButton.dataset.navCategory);
        }

        if (target.closest('#empty-cart-shop')) {
            closeCart();
        }
    });

    document.querySelectorAll('.filter-button').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.classList.contains('is-active')));
        button.addEventListener('click', () => setCategory(button.dataset.filter));
    });
    elements.search.addEventListener('input', renderProducts);
    elements.sort.addEventListener('change', renderProducts);
    elements.cartOpen.addEventListener('click', openCart);
    elements.cartClose.addEventListener('click', closeCart);
    elements.backdrop.addEventListener('click', closeCart);
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && elements.drawer.classList.contains('is-open')) {
            closeCart();
        }
    });

    elements.checkoutOpen.addEventListener('click', () => {
        if (cart.length === 0) {
            return;
        }
        elements.cartContent.hidden = true;
        document.querySelector('#cart-footer').hidden = true;
        elements.checkoutPanel.hidden = false;
        elements.checkoutError.textContent = '';
        elements.checkoutPanel.querySelector('input').focus();
    });

    document.querySelector('#back-to-cart').addEventListener('click', () => {
        elements.checkoutPanel.hidden = true;
        elements.cartContent.hidden = false;
        document.querySelector('#cart-footer').hidden = false;
        elements.checkoutOpen.focus();
    });

    elements.checkoutForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        elements.checkoutError.textContent = '';
        elements.checkoutSubmit.disabled = true;
        elements.checkoutSubmit.textContent = 'Placing your order…';
        const formData = new FormData(elements.checkoutForm);
        const customer = Object.fromEntries(formData.entries());

        try {
            const response = await fetch(`${API_URL}?action=checkout`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify({ customer, items: cart }),
            });
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.error || 'We could not place your order. Please try again.');
            }

            cart = [];
            renderCart();
            elements.checkoutPanel.hidden = true;
            elements.cartContent.hidden = false;
            document.querySelector('#cart-footer').hidden = false;
            elements.cartContent.innerHTML = `
                <div class="order-success">
                    <span class="empty-cart-icon" aria-hidden="true">✳</span>
                    <p class="eyebrow">Made it yours</p>
                    <h3>Thank you for your order.</h3>
                    <p>Your order number is <strong>${escapeHTML(result.orderId)}</strong>.</p>
                    <p>We have saved your order details. This demo store does not collect payment.</p>
                    <button class="button button-outline" id="order-done" type="button">Keep browsing <span aria-hidden="true">↗</span></button>
                </div>
            `;
            showToast('Your order has been placed.');
        } catch (error) {
            elements.checkoutError.textContent = error.message || 'We could not place your order. Please try again.';
        } finally {
            elements.checkoutSubmit.disabled = false;
            elements.checkoutSubmit.innerHTML = 'Place my order <span aria-hidden="true">↗</span>';
        }
    });

    document.addEventListener('click', (event) => {
        if (event.target instanceof Element && event.target.closest('#order-done')) {
            closeCart();
        }
    });

    document.querySelector('#newsletter-form').addEventListener('submit', (event) => {
        event.preventDefault();
        const email = document.querySelector('#newsletter-email');
        document.querySelector('#newsletter-message').textContent = `You're on the list, ${email.value.trim()}!`;
        email.value = '';
    });

    document.querySelector('#year').textContent = String(new Date().getFullYear());
    renderCart();

    fetch(`${API_URL}?action=products`, { headers: { 'Accept': 'application/json' } })
        .then(async (response) => {
            if (!response.ok) {
                throw new Error('The collection could not be loaded. Please refresh to try again.');
            }
            return response.json();
        })
        .then((result) => {
            if (!Array.isArray(result.products)) {
                throw new Error('The collection response was incomplete.');
            }
            products = result.products;
            cart = cart.filter((entry) => getProduct(entry.id));
            renderCart();
            renderProducts();
        })
        .catch((error) => {
            elements.grid.innerHTML = `<p class="loading-message error-message">${escapeHTML(error.message)}</p>`;
        });
})();
