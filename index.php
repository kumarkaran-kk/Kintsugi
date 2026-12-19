<?php

declare(strict_types=1);
require_once __DIR__ . '/config.php';

$products = kintsugi_products();

$lookProduct = $products['royal-opulence'];
$pressFeatures = [
    ['Hindustan Times', 'assets/images/press/hindustan-times.png', 'https://www.hindustantimes.com/genesis/the-story-of-dinnerware-kintsugi-where-japanese-inspiration-meets-the-warmth-of-indian-dining-101796021619969.html'],
    ['The Wire', 'assets/images/press/the-wire.png', 'https://thewire.in/ptiprnews/the-story-of-dinnerware-kintsugi-where-japanese-inspiration-meets-the-warmth-of-indian-dining'],
    ['The Tribune', 'assets/images/press/tribune-india.png', 'https://www.tribuneindia.com/news/business/the-story-of-dinnerware-kintsugi-where-japanese-inspiration-meets-the-warmth-of-indian-dining/'],
    ['ANI', 'assets/images/press/ani.png', 'https://www.aninews.in/news/business/the-story-of-dinnerware-kintsugi-where-japanese-inspiration-meets-the-warmth-of-indian-dining20261128105105/'],
    ['Press Trust of India', 'assets/images/press/pti.png', 'https://www.ptinews.com/press-release/the-story-of-dinnerware-kintsugi-where-japanese-inspiration-meets-the-warmth-of-indian-dining/4300922'],
    ['Lokmat Times', 'assets/images/press/lokmat-times.png', 'https://www.lokmattimes.com/business/dinnerware-kintsugi-introduces-contemporary-tableware-inspired-by-japanese-art-and-indian-dining-culture-a001-w01/'],
    ['UAE Times', 'assets/images/press/uae-times.png', 'https://www.uaetimes.news/news/the-story-of-dinnerware-kintsugi-where-japanese-inspiration-meets-the-warmth-of-indian-dining20261128105100/'],
    ['Birmingham All News Network', 'assets/images/press/birmingham-all-news-network.png', 'https://www.birminghamallnewsnetwork.com/news/the-story-of-dinnerware-kintsugi-where-japanese-inspiration-meets-the-warmth-of-indian-dining20261128105100/'],
    ['White House News Time', 'assets/images/press/white-house-news-time.png', 'https://www.whitehousenewstime.com/news/the-story-of-dinnerware-kintsugi-where-japanese-inspiration-meets-the-warmth-of-indian-dining20261128105100/'],
    ['Middle East Times', 'assets/images/press/middle-east-times.png', 'https://www.middleeasttimes.news/news/the-story-of-dinnerware-kintsugi-where-japanese-inspiration-meets-the-warmth-of-indian-dining20261128105100/'],
    ['New York Despatch', 'assets/images/press/new-york-despatch.png', 'https://www.newyorkdespatch.com/news/the-story-of-dinnerware-kintsugi-where-japanese-inspiration-meets-the-warmth-of-indian-dining20261128105100/'],
];
$pageTitle = 'Luxury Tableware';
$pageDescription = 'Beauty lives in the everyday. Discover Kintsugi tableware for moments worth gathering around.';
$pageKey = 'home';
$christmasNow = new DateTimeImmutable('now', new DateTimeZone('Asia/Kolkata'));
$christmasActive = $christmasNow >= new DateTimeImmutable('2026-12-19 00:00:00', new DateTimeZone('Asia/Kolkata'))
    && $christmasNow < new DateTimeImmutable('2027-01-02 00:00:00', new DateTimeZone('Asia/Kolkata'));
$bodyClass = $christmasActive ? 'home-page christmas-home' : 'home-page';
require __DIR__ . '/includes/header.php';
?>
    <main>
        <section class="hero hero-carousel" data-home-hero aria-labelledby="hero-title" aria-roledescription="carousel">
            <div class="hero-slides" aria-live="off">
                <article class="hero-slide is-active" data-hero-slide aria-hidden="false">
                    <img class="hero-bg" src="assets/images/home/real-hero-spectrum-clean.jpg" alt="Spectrum Luxe tableware arranged for a contemporary gathering" width="1842" height="854" fetchpriority="high">
                    <div class="hero-shade"></div>
                    <div class="hero-copy">
                        <p class="hero-tagline">Beauty lives in the everyday</p>
                        <h1 id="hero-title"><span>Spectrum</span> <span>Luxe</span></h1>
                        <a class="button button-light" href="product.php?product=spectrum-luxe">Explore</a>
                    </div>
                </article>
                <article class="hero-slide" data-hero-slide aria-hidden="true">
                    <img class="hero-bg" src="assets/images/home/campaign-banners/aureate-gold.jpg" alt="Aureate Gold tableware styled on a banana-leaf setting" width="1842" height="854" loading="eager">
                    <div class="hero-shade"></div>
                    <div class="hero-copy">
                        <p class="hero-tagline">The art of radiant hospitality</p>
                        <h2><span>Aureate</span> <span>Gold</span></h2>
                        <a class="button button-light" href="product.php?product=aureate-gold">Explore</a>
                    </div>
                </article>
                <article class="hero-slide" data-hero-slide aria-hidden="true">
                    <img class="hero-bg" src="assets/images/home/campaign-banners/royal-opulence.jpg" alt="Royal Opulence tableware arranged for an elegant celebration" width="1842" height="854" loading="eager">
                    <div class="hero-shade"></div>
                    <div class="hero-copy">
                        <p class="hero-tagline">The ultimate expression of dining luxury</p>
                        <h2><span>Royal</span> <span>Opulence</span></h2>
                        <a class="button button-light" href="product.php?product=royal-opulence">Explore</a>
                    </div>
                </article>
            </div>
            <?php if ($christmasActive): ?>
                <div class="christmas-hero-decor" aria-hidden="true">
                    <span class="christmas-hero-corner christmas-hero-corner--left"></span>
                    <span class="christmas-hero-corner christmas-hero-corner--right"></span>
                    <span class="christmas-hero-spark christmas-hero-spark--one">✦</span>
                    <span class="christmas-hero-spark christmas-hero-spark--two">✧</span>
                    <span class="christmas-hero-spark christmas-hero-spark--three">✦</span>
                </div>
                <div class="christmas-hero-greeting" aria-label="Merry Christmas from Kintsugi">
                    <span aria-hidden="true">✦</span>
                    <strong>Merry Christmas</strong>
                    <small>from Kintsugi</small>
                    <span aria-hidden="true">✦</span>
                </div>
            <?php endif; ?>
            <button class="hero-arrow hero-arrow--prev" type="button" data-hero-prev aria-label="Show previous banner"><span aria-hidden="true">&#8592;</span></button>
            <button class="hero-arrow hero-arrow--next" type="button" data-hero-next aria-label="Show next banner"><span aria-hidden="true">&#8594;</span></button>
            <div class="hero-pagination" aria-label="Choose a banner">
                <button class="is-active" type="button" data-hero-dot="0" aria-label="Show Spectrum Luxe banner" aria-current="true"></button>
                <button type="button" data-hero-dot="1" aria-label="Show Aureate Gold banner" aria-current="false"></button>
                <button type="button" data-hero-dot="2" aria-label="Show Royal Opulence banner" aria-current="false"></button>
            </div>
        </section>

        <?php if ($christmasActive): ?>
            <div class="christmas-invitation" data-christmas-invitation hidden>
                <button class="christmas-invitation-toggle" type="button" data-christmas-toggle aria-label="Open the Golden Moment Christmas experience" aria-haspopup="dialog" aria-controls="christmas-experience">
                    <span class="christmas-invitation-seal" aria-hidden="true"><span>✦</span></span>
                    <span class="christmas-invitation-label">Merry Christmas<small>Light the golden moment <span aria-hidden="true">↗</span></small></span>
                </button>
            </div>
            <dialog class="christmas-experience" id="christmas-experience" data-christmas-dialog aria-labelledby="christmas-experience-title" aria-describedby="christmas-experience-instructions">
                <button class="christmas-experience-close" type="button" data-christmas-close aria-label="Close the Christmas experience">&times;</button>
                <div class="christmas-experience-copy">
                    <p class="christmas-experience-eyebrow">Merry Christmas from Kintsugi <span aria-hidden="true">✦</span> 2026</p>
                    <h2 id="christmas-experience-title">Merry<br>Christmas.</h2>
                    <p class="christmas-experience-instructions" id="christmas-experience-instructions" data-christmas-instructions>Light the moments that matter. Touch the three golden details on the table to reveal a wish for the season.</p>
                    <div class="christmas-experience-progress" aria-hidden="true"><i></i><i></i><i></i></div>
                    <p class="christmas-experience-count" data-christmas-progress role="status" aria-live="polite">0 of 3 lights kindled</p>
                    <div class="christmas-experience-finale" data-christmas-finale aria-live="polite" hidden>
                        <p class="christmas-experience-wish">Merry Christmas from Kintsugi.<br>May every gathering become a beautiful memory.</p>
                        <a href="collections.php">Explore the collections <span aria-hidden="true">↗</span></a>
                        <button type="button" data-christmas-reset>Experience it again</button>
                    </div>
                </div>
                <div class="christmas-experience-scene" data-christmas-scene>
                    <img src="assets/images/home/real-royal-detail.webp" alt="Royal Opulence porcelain and golden table setting" width="1080" height="1080" loading="eager">
                    <svg class="christmas-experience-trails" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                        <path class="christmas-trail christmas-trail--one" pathLength="100" d="M26 28 Q40 29 51 50" />
                        <path class="christmas-trail christmas-trail--two" pathLength="100" d="M74 31 Q62 34 51 50" />
                        <path class="christmas-trail christmas-trail--three" pathLength="100" d="M51 50 Q61 67 38 76" />
                    </svg>
                    <span class="christmas-experience-heart" aria-hidden="true">✦</span>
                    <button class="christmas-light christmas-light--one" type="button" data-christmas-light="1" aria-label="Light the wish for warmth" aria-pressed="false"><span aria-hidden="true">✦</span><small>Warmth</small></button>
                    <button class="christmas-light christmas-light--two" type="button" data-christmas-light="2" aria-label="Light the wish for wonder" aria-pressed="false"><span aria-hidden="true">✦</span><small>Wonder</small></button>
                    <button class="christmas-light christmas-light--three" type="button" data-christmas-light="3" aria-label="Light the wish for togetherness" aria-pressed="false"><span aria-hidden="true">✦</span><small>Togetherness</small></button>
                    <span class="christmas-experience-scene-caption" aria-hidden="true">A season to gather, a table to remember</span>
                </div>
            </dialog>
        <?php endif; ?>

        <section class="intro section-pad">
            <p class="eyebrow">Fine Porcelain</p>
            <h2>Handcrafted tableware for Indian homes</h2>
            <div class="intro-grid">
                <a class="intro-card" href="product.php?product=aureate-gold">
                    <span class="intro-image"><img src="assets/images/home/real-intro-aureate.webp" alt="Aureate Gold dinner setting" width="1080" height="1080" loading="lazy"></span>
                    <span class="intro-title"><i aria-hidden="true"></i><b>Tableware</b><i aria-hidden="true"></i></span>
                </a>
                <a class="intro-card" href="product.php?product=spectrum-luxe">
                    <span class="intro-image"><img src="assets/images/home/real-intro-teaware.webp" alt="Spectrum Luxe teaware" width="1080" height="1080" loading="lazy"></span>
                    <span class="intro-title"><i aria-hidden="true"></i><b>Tableware</b><i aria-hidden="true"></i></span>
                </a>
                <a class="intro-card" href="product.php?product=royal-opulence">
                    <span class="intro-image"><img src="assets/images/home/real-intro-royal.webp" alt="Royal Opulence serveware setting" width="1080" height="1080" loading="lazy"></span>
                    <span class="intro-title"><i aria-hidden="true"></i><b>Tableware</b><i aria-hidden="true"></i></span>
                </a>
            </div>
        </section>

        <section class="feature-showcase" id="collections">
            <div class="feature-showcase-image">
                <img src="assets/images/home/real-hero-spectrum-clean.jpg" alt="Spectrum Luxe tableware styled for a contemporary gathering" width="1842" height="854" loading="lazy">
            </div>
            <div class="feature-showcase-copy">
                <p class="eyebrow">Spectrum Luxe</p>
                <h2>Where Art Meets<br>Everyday Elegance.</h2>
                <p>A celebration of artistic expression and refined dining, Spectrum Luxe brings together fine porcelain and exquisite 24K gold detailing. Inspired by contemporary aesthetics and crafted with precision, this collection transforms everyday table settings into moments of understated luxury, perfect for those who appreciate the beauty of fine design and timeless craftsmanship.</p>
                <p class="price"><?= htmlspecialchars($products['spectrum-luxe']['price']) ?></p>
                <a class="button" href="product.php?product=spectrum-luxe">View collection</a>
            </div>
        </section>

        <section class="story-grid">
            <article class="story-image"><img src="assets/images/home/real-royal-place-setting.webp" alt="Royal Opulence dinner setting" width="1080" height="1080" loading="lazy"></article>
            <article class="story-copy"><span class="eyebrow">Fine Tableware for Indian Homes</span>
                <h2>Premium<br>Tableware</h2>
                <p>Explore thoughtfully designed fine porcelain tableware with exquisite 24K gold detailing, perfect for everyday elegance, festive occasions, hosting and gifting.</p><a class="button" href="collections.php">View</a>
            </article>
            <article class="story-copy"><span class="eyebrow">Designed for Every Everyday Moment</span>
                <h2>Fine Porcelain<br>Tableware</h2>
                <p>Discover thoughtfully crafted tableware featuring elegant designs and 24K gold detailing, perfect for everyday moments, special occasions and gracious hosting.</p><a class="button" href="collections.php">View</a>
            </article>
            <article class="story-image"><img src="assets/images/home/real-craftsmanship.webp" alt="Spectrum Luxe teaware in use" width="1080" height="1080" loading="lazy"></article>
        </section>

        <section class="category-section collection-home-section section-pad" id="categories">
            <div class="ornate-panel">
                <p class="eyebrow">The Kintsugi Collections</p>
                <h2>Explore Our Tableware</h2>
                <div class="home-collection-grid">
                    <?php foreach ($products as $slug => $product): ?>
                        <a class="home-collection-card" href="product.php?product=<?= rawurlencode($slug) ?>">
                            <span class="home-collection-image"><img src="<?= htmlspecialchars($product['image']) ?>" alt="<?= htmlspecialchars($product['name']) ?>" loading="lazy"></span>
                            <span class="home-collection-name"><?= htmlspecialchars($product['short_name']) ?></span>
                            <small>Explore collection <span aria-hidden="true">↗</span></small>
                        </a>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>

        <section class="press-feature section-pad" id="press-coverage" aria-labelledby="press-feature-title">
            <header class="press-feature-heading">
                <p class="eyebrow">Featured On</p>
                <h2 id="press-feature-title">Kintsugi in the Spotlight</h2>
                <p class="press-feature-subheading">Bringing Beauty to Everyday Conversations.</p>
                <p class="press-feature-description">From thoughtful design and contemporary tableware to the art of everyday living, Kintsugi's philosophy is finding its way into conversations across lifestyle, home and design publications. Explore the platforms that have featured our journey of bringing beauty and meaning to everyday moments.</p>
            </header>
            <div class="press-carousel" data-press-carousel role="region" aria-roledescription="carousel" aria-label="Kintsugi press coverage">
                <button class="press-carousel-arrow press-carousel-arrow--previous" type="button" data-press-previous aria-label="Show previous publication">
                    <span aria-hidden="true">&#8592;</span>
                </button>
                <div class="press-carousel-viewport" data-press-viewport>
                    <div class="press-carousel-track" data-press-track>
                        <?php foreach ($pressFeatures as [$publication, $logo, $articleUrl]): ?>
                            <a class="press-card" data-press-card href="<?= htmlspecialchars($articleUrl) ?>" target="_blank" rel="noopener noreferrer" aria-label="Read Kintsugi coverage on <?= htmlspecialchars($publication) ?> (opens in a new tab)">
                                <img src="<?= htmlspecialchars($logo) ?>" alt="<?= htmlspecialchars($publication) ?>" loading="eager" decoding="async" draggable="false">
                            </a>
                        <?php endforeach; ?>
                    </div>
                </div>
                <button class="press-carousel-arrow press-carousel-arrow--next" type="button" data-press-next aria-label="Show next publication">
                    <span aria-hidden="true">&#8594;</span>
                </button>
                <p class="visually-hidden" data-press-status aria-live="polite"></p>
            </div>
        </section>

        <section class="look section-pad">
            <h2>Shop the Look</h2>
            <div class="look-grid" data-shop-look>
                <div class="look-scene">
                    <img src="assets/images/home/real-royal-table.webp" alt="A styled Royal Opulence dining table" loading="lazy">
                    <button class="look-hotspot active" type="button"
                        style="--hotspot-x:27%;--hotspot-y:72%"
                        data-look-index="0"
                        data-name="<?= htmlspecialchars($lookProduct['name']) ?>"
                        data-price="<?= htmlspecialchars($lookProduct['price']) ?>"
                        data-image="assets/images/home/real-royal-detail.webp"
                        data-url="product.php?product=royal-opulence"
                        aria-label="View <?= htmlspecialchars($lookProduct['name']) ?>"
                        aria-pressed="true"><span></span></button>
                </div>
                <div class="look-product" aria-live="polite">
                    <div class="look-product-image"><img data-look-image src="assets/images/home/real-royal-detail.webp" alt="<?= htmlspecialchars($lookProduct['name']) ?>" loading="lazy"></div>
                    <p data-look-price><?= htmlspecialchars($lookProduct['price']) ?></p>
                    <h3 data-look-name><?= htmlspecialchars($lookProduct['name']) ?></h3>
                    <a class="button" data-look-link href="product.php?product=royal-opulence">View this product</a>
                </div>
            </div>
        </section>

    </main>

<?php require __DIR__ . '/includes/footer.php'; ?>
