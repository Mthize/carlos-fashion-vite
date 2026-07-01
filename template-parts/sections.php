<?php
/**
 * Front page sections below hero.
 *
 * @package CarlosFashionPortfolio
 */
?>
<section class="about section-light reveal-section" id="about">
    <div class="section-intro">
        <div>
            <p class="section-label"><?php esc_html_e('ABOUT ME', 'carlos-fashion-portfolio'); ?></p>
        </div>
        <p class="section-copy">
            <?php esc_html_e('Drawing on more than 12 years of editorial styling and craftsmanship, I create silhouettes defined by bold beauty, sculptural layering, and precise emotional detail.', 'carlos-fashion-portfolio'); ?>
        </p>
    </div>

    <div class="about-layout">
        <h2 class="section-title oversized"><?php esc_html_e('THE GIFTED HANDS THAT SHAPE FASHION', 'carlos-fashion-portfolio'); ?></h2>

        <div class="about-gallery">
            <figure class="portrait-card tall">
                <img src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="<?php esc_attr_e('Model in a warm-toned editorial outfit', 'carlos-fashion-portfolio'); ?>" />
            </figure>
            <figure class="portrait-card">
                <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="<?php esc_attr_e('Model in soft beige tailoring', 'carlos-fashion-portfolio'); ?>" />
            </figure>
            <figure class="portrait-card">
                <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="<?php esc_attr_e('Model in runway-inspired dark look', 'carlos-fashion-portfolio'); ?>" />
            </figure>
            <figure class="portrait-card tall">
                <img src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="<?php esc_attr_e('Model posing in sculptural fashion styling', 'carlos-fashion-portfolio'); ?>" />
            </figure>
        </div>
    </div>
</section>

<section class="skills section-dark reveal-section" id="skills">
    <div class="skills-header">
        <p class="section-label light"><?php esc_html_e('FASHION SKILLS & EXPERTISE', 'carlos-fashion-portfolio'); ?></p>
        <div class="progress-ornament" aria-hidden="true">
            <span class="flower flower-large"></span>
            <span class="flower flower-small"></span>
            <span class="flower flower-small"></span>
            <span class="flower flower-small dim"></span>
            <span class="flower flower-small dim"></span>
            <span class="flower flower-small dim"></span>
        </div>
    </div>

    <div class="skills-stats">
        <div class="stat-number">60%</div>
        <div class="stat-copy">
            <h2><?php esc_html_e('STYLING & LOOKBUILDING', 'carlos-fashion-portfolio'); ?></h2>
            <p><?php esc_html_e('RUNWAY LOOKS', 'carlos-fashion-portfolio'); ?></p>
        </div>
    </div>
</section>

<section class="portfolio section-light reveal-section" id="portfolio">
    <div class="section-intro portfolio-intro">
        <div>
            <p class="section-label"><?php esc_html_e('VIEW OUR LATEST CREATIONS', 'carlos-fashion-portfolio'); ?></p>
        </div>
        <p class="section-copy">
            <?php esc_html_e('A selection of recent works showcasing my approach to tailoring, sculpted elegance, and statement wardrobe direction.', 'carlos-fashion-portfolio'); ?>
        </p>
    </div>

    <h2 class="section-title"><?php esc_html_e('OUR CREATIONS', 'carlos-fashion-portfolio'); ?></h2>

    <div class="carousel">
        <button class="carousel-button prev" type="button" aria-label="<?php esc_attr_e('Previous creations', 'carlos-fashion-portfolio'); ?>">
            &#8592;
        </button>

        <div class="carousel-track" id="carouselTrack">
            <article class="carousel-card rotate-left">
                <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="<?php esc_attr_e('Editorial fashion look with neutral tones', 'carlos-fashion-portfolio'); ?>" />
            </article>
            <article class="carousel-card rotate-right">
                <img src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="<?php esc_attr_e('Model bending in editorial pose', 'carlos-fashion-portfolio'); ?>" />
            </article>
            <article class="carousel-card">
                <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="<?php esc_attr_e('Fashion portrait in warm set design', 'carlos-fashion-portfolio'); ?>" />
            </article>
            <article class="carousel-card rotate-left">
                <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="<?php esc_attr_e('Model in dark sculpted dress', 'carlos-fashion-portfolio'); ?>" />
            </article>
            <article class="carousel-card rotate-right">
                <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="<?php esc_attr_e('Model seated in high fashion portrait', 'carlos-fashion-portfolio'); ?>" />
            </article>
        </div>

        <button class="carousel-button next" type="button" aria-label="<?php esc_attr_e('Next creations', 'carlos-fashion-portfolio'); ?>">
            &#8594;
        </button>
    </div>
</section>

<section class="quote-section section-dark reveal-section" id="quote">
    <div class="quote-orbit">
        <svg viewBox="0 0 300 300" class="circular-text" aria-hidden="true">
            <defs>
                <path id="circlePath" d="M150,150 m-110,0 a110,110 0 1,1 220,0 a110,110 0 1,1 -220,0"></path>
            </defs>
            <text>
                <textPath href="#circlePath"><?php esc_html_e('WHERE ELEGANCE AND FASHION BECOMES ART', 'carlos-fashion-portfolio'); ?></textPath>
            </text>
        </svg>
        <div class="quote-image-wrap">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="<?php esc_attr_e('Portrait of model styled in artistic headpiece', 'carlos-fashion-portfolio'); ?>" />
        </div>
    </div>
</section>

<section class="testimonials section-light reveal-section" id="testimonials">
    <div class="testimonial-layout">
        <article class="testimonial flower-card white testimonial-top">
            <div class="testimonial-content">
                <span class="stars">★★★★★</span>
                <p><?php esc_html_e('“A brilliant fusion of elegance and visual storytelling. Every silhouette felt unforgettable.”', 'carlos-fashion-portfolio'); ?></p>
                <h3><?php esc_html_e('Emily Thompson', 'carlos-fashion-portfolio'); ?></h3>
            </div>
        </article>

        <h2 class="section-title huge"><?php esc_html_e('TESTIMONIALS', 'carlos-fashion-portfolio'); ?></h2>

        <div class="testimonial-grid">
            <article class="testimonial flower-card white">
                <div class="testimonial-content">
                    <span class="stars">★★★★★</span>
                    <p><?php esc_html_e('“Carlos brought a couture eye and rare precision to every campaign frame we produced.”', 'carlos-fashion-portfolio'); ?></p>
                    <h3><?php esc_html_e('Michael Rodriguez', 'carlos-fashion-portfolio'); ?></h3>
                </div>
            </article>

            <article class="testimonial flower-card pink">
                <div class="testimonial-content">
                    <span class="stars">★★★★★</span>
                    <p><?php esc_html_e('“Editorial, refined, and wildly distinctive. Our brand launch felt instantly elevated.”', 'carlos-fashion-portfolio'); ?></p>
                    <h3><?php esc_html_e('James Carter', 'carlos-fashion-portfolio'); ?></h3>
                </div>
            </article>
        </div>
    </div>
</section>
