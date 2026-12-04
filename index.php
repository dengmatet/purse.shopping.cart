<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f8f6f1">
    <meta name="description" content="Thoughtfully chosen bags for wherever the day takes you. Discover your next everyday favorite at Pursey.">
    <title>Pursey — carry your kind of beautiful</title>
    <link rel="stylesheet" href="static/css/storefront.css">
    <script src="static/js/storefront.js" defer></script>
</head>
<body>
    <div class="announcement">
        <span>Complimentary shipping on orders over $75</span>
        <span class="announcement-note">A little something lovely, delivered.</span>
    </div>

    <header class="site-header">
        <a class="wordmark" href="#home" aria-label="Pursey home">pursey<span>.</span></a>
        <nav class="main-nav" aria-label="Main navigation">
            <a href="#collection">Shop all</a>
            <a href="#collection" data-nav-category="Tote">Totes</a>
            <a href="#collection" data-nav-category="Crossbody">Crossbody</a>
            <a href="#story">Our story</a>
        </nav>
        <div class="header-actions">
            <label class="search-box">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 4.5 4.5"></path></svg>
                <input id="search-input" type="search" placeholder="Find your favorite" aria-label="Search bags">
            </label>
            <button class="icon-button cart-trigger" id="cart-open" type="button" aria-label="Open shopping bag">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z"></path><path d="M9 9V6a3 3 0 0 1 6 0v3"></path></svg>
                <span class="cart-count" id="cart-count" aria-live="polite">0</span>
            </button>
        </div>
    </header>

    <main id="home">
        <section class="hero page-width" aria-labelledby="hero-title">
            <div class="hero-copy">
                <p class="eyebrow"><span class="eyebrow-line"></span> The everyday edit</p>
                <h1 id="hero-title">A good bag<br>goes <em>everywhere.</em></h1>
                <p class="hero-description">The one you reach for without thinking. Meet thoughtfully chosen bags made to make every day feel a little more like you.</p>
                <a class="button button-dark" href="#collection">Find your everyday bag <span aria-hidden="true">↗</span></a>
                <div class="hero-footnote"><span class="hero-star">✳</span> Considered style. Everyday ease.</div>
            </div>
            <div class="hero-image">
                <img src="static/images/products/fashion/pexels-godisable-jacob-226636-932401.jpg" alt="A colorful handbag styled for a day out">
                <div class="image-note"><span>THE LITTLE THINGS</span><strong>Carry them beautifully.</strong></div>
                <span class="hero-index">01 / 04</span>
            </div>
            <span class="hero-side-note">MADE FOR YOUR EVERY DAY&nbsp; — &nbsp;MADE FOR YOUR EVERY DAY&nbsp; —</span>
        </section>

        <section class="category-section page-width" aria-label="Shop by style">
            <div class="section-heading category-heading">
                <div><p class="eyebrow">A place for everything</p><h2>Find your kind of bag</h2></div>
                <a class="text-link" href="#collection">Explore the collection <span aria-hidden="true">↗</span></a>
            </div>
            <div class="category-grid">
                <button class="category-tile" type="button" data-category="Tote">
                    <span class="category-image"><img src="static/images/products/categories/download.jpeg" alt="" loading="lazy"></span>
                    <span class="category-label"><span>Totes</span><span aria-hidden="true">↗</span></span>
                </button>
                <button class="category-tile" type="button" data-category="Shoulder">
                    <span class="category-image"><img src="static/images/products/dark-collection/download (10).jpeg" alt="" loading="lazy"></span>
                    <span class="category-label"><span>Shoulder bags</span><span aria-hidden="true">↗</span></span>
                </button>
                <button class="category-tile" type="button" data-category="Crossbody">
                    <span class="category-image"><img src="static/images/products/categories/download (2).jpeg" alt="" loading="lazy"></span>
                    <span class="category-label"><span>Crossbody</span><span aria-hidden="true">↗</span></span>
                </button>
                <button class="category-tile" type="button" data-category="Mini">
                    <span class="category-image"><img src="static/images/products/categories/images (14).jpeg" alt="" loading="lazy"></span>
                    <span class="category-label"><span>Little things</span><span aria-hidden="true">↗</span></span>
                </button>
            </div>
        </section>

        <section class="collection-section" id="collection" aria-labelledby="collection-title">
            <div class="page-width">
                <div class="section-heading collection-heading">
                    <div><p class="eyebrow">Good things, gathered</p><h2 id="collection-title">The bag edit<span class="heading-period">.</span></h2></div>
                    <p class="collection-intro">Everyday favorites, weekend companions, and the little bags that make an outfit.</p>
                </div>
                <div class="collection-toolbar">
                    <div class="filter-list" role="group" aria-label="Filter bags by style">
                        <button class="filter-button is-active" type="button" data-filter="All">All bags <span id="product-count"></span></button>
                        <button class="filter-button" type="button" data-filter="Tote">Totes</button>
                        <button class="filter-button" type="button" data-filter="Shoulder">Shoulder</button>
                        <button class="filter-button" type="button" data-filter="Crossbody">Crossbody</button>
                        <button class="filter-button" type="button" data-filter="Mini">Mini</button>
                    </div>
                    <label class="sort-control">Sort by
                        <select id="sort-select" aria-label="Sort products">
                            <option value="featured">Featured</option>
                            <option value="price-low">Price: low to high</option>
                            <option value="price-high">Price: high to low</option>
                            <option value="name">Name: A to Z</option>
                        </select>
                    </label>
                </div>
                <div class="product-grid" id="product-grid" aria-live="polite">
                    <p class="loading-message">Gathering your favorites…</p>
                </div>
                <p class="empty-message" id="empty-message" hidden>No bags found. Try another search or filter.</p>
            </div>
        </section>

        <section class="story-section page-width" id="story">
            <div class="story-mark" aria-hidden="true">p.</div>
            <div class="story-copy">
                <p class="eyebrow">A little less, a little lovelier</p>
                <h2>Not just what you carry.<br><em>How you carry it.</em></h2>
                <p>We believe your favorite things should feel like yours from the very first day. That's why we look for pieces with a point of view, room for real life, and a place in your wardrobe for years to come.</p>
                <a class="text-link" href="#collection">Get to know the collection <span aria-hidden="true">↗</span></a>
            </div>
            <div class="story-image"><img src="static/images/products/white-product/pngtree-exquisite-handbags-promotion-season-simple-yellow-banner-image.jpg" alt="A timeless tan handbag" loading="lazy"></div>
        </section>

        <section class="newsletter-section">
            <div class="page-width newsletter-inner">
                <div><p class="eyebrow">Notes from Pursey</p><h2>A little lovely in your inbox.</h2><p>New finds, thoughtful details, and 10% off your first order.</p></div>
                <form id="newsletter-form" class="newsletter-form">
                    <label class="visually-hidden" for="newsletter-email">Your email address</label>
                    <input id="newsletter-email" name="email" type="email" placeholder="Your email address" required>
                    <button class="button button-dark" type="submit">Count me in <span aria-hidden="true">↗</span></button>
                    <span id="newsletter-message" class="newsletter-message" role="status"></span>
                </form>
            </div>
        </section>
    </main>

    <footer class="site-footer">
        <a class="wordmark footer-wordmark" href="#home">pursey<span>.</span></a>
        <p>Carry your kind of beautiful.</p>
        <span>© <span id="year"></span> Pursey Studio</span>
    </footer>

    <div class="drawer-backdrop" id="drawer-backdrop" hidden></div>
    <aside class="cart-drawer" id="cart-drawer" aria-labelledby="cart-title" aria-hidden="true">
        <div class="drawer-header">
            <div><p class="eyebrow">Your lovely finds</p><h2 id="cart-title">Your bag <span id="drawer-count">(0)</span></h2></div>
            <button class="icon-button drawer-close" id="cart-close" type="button" aria-label="Close shopping bag"><span aria-hidden="true">×</span></button>
        </div>
        <div class="cart-content" id="cart-content"></div>
        <div class="cart-footer" id="cart-footer">
            <div class="shipping-progress" id="shipping-progress"></div>
            <div class="subtotal-row"><span>Subtotal</span><strong id="cart-subtotal">$0.00</strong></div>
            <p class="shipping-note">Shipping is calculated at checkout.</p>
            <button class="button button-dark checkout-trigger" type="button" id="checkout-open" disabled>Continue to checkout <span aria-hidden="true">↗</span></button>
            <p class="secure-note">Thoughtful finds, safe checkout.</p>
        </div>
        <section class="checkout-panel" id="checkout-panel" hidden aria-labelledby="checkout-title">
            <button type="button" class="back-to-cart" id="back-to-cart">← Back to your bag</button>
            <h3 id="checkout-title">A few details, then it's yours.</h3>
            <form id="checkout-form">
                <label for="checkout-name">Full name</label>
                <input id="checkout-name" name="name" autocomplete="name" required maxlength="100">
                <label for="checkout-email">Email address</label>
                <input id="checkout-email" name="email" type="email" autocomplete="email" required maxlength="254">
                <label for="checkout-address">Street address</label>
                <input id="checkout-address" name="address" autocomplete="street-address" required maxlength="200">
                <div class="form-row">
                    <div><label for="checkout-city">City</label><input id="checkout-city" name="city" autocomplete="address-level2" required maxlength="100"></div>
                    <div><label for="checkout-postal">ZIP / postal code</label><input id="checkout-postal" name="postalCode" autocomplete="postal-code" required maxlength="20"></div>
                </div>
                <label for="checkout-country">Country</label>
                <input id="checkout-country" name="country" autocomplete="country-name" value="United States" required maxlength="80">
                <div class="checkout-total"><span>Order total</span><strong id="checkout-total">$0.00</strong></div>
                <p class="checkout-disclaimer">Demo checkout — no payment is collected. Your order details will be saved so the shop can follow up.</p>
                <p class="form-error" id="checkout-error" role="alert"></p>
                <button class="button button-dark checkout-submit" id="checkout-submit" type="submit">Place my order <span aria-hidden="true">↗</span></button>
            </form>
        </section>
    </aside>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
</body>
</html>
