<?php
/**
 * Homepage hero section.
 *
 * @package CarlosFashionPortfolio
 */
?>
<section class="hero section-dark reveal-section" id="hero">
    <div class="stamp-badge">
        <span><?php esc_html_e('Luxury', 'carlos-fashion-portfolio'); ?></span>
        <span><?php esc_html_e('Edit', 'carlos-fashion-portfolio'); ?></span>
        <span><?php esc_html_e('Portfolio', 'carlos-fashion-portfolio'); ?></span>
    </div>
    <div class="hero-grid">
        <div class="hero-copy">
            <div class="hero-copy-block">
                <p class="eyebrow"><?php esc_html_e('Paris. Milan. New York.', 'carlos-fashion-portfolio'); ?></p>
                <p class="hero-tagline">
                    <?php esc_html_e('Where bold ideas meet creativity and beauty.', 'carlos-fashion-portfolio'); ?>
                </p>
            </div>
            <h1 class="hero-title">
                <span class="hero-title-kicker"><?php esc_html_e('FASHION', 'carlos-fashion-portfolio'); ?></span>
                <span class="glitch" data-text="<?php esc_attr_e('DESIGNER', 'carlos-fashion-portfolio'); ?>">
                    <?php esc_html_e('DESIGNER', 'carlos-fashion-portfolio'); ?>
                </span>
            </h1>
            <div class="hero-note">
                <span class="crosshair" aria-hidden="true"></span>
                <div>
                    <p><?php esc_html_e('Styled', 'carlos-fashion-portfolio'); ?></p>
                    <p><?php esc_html_e('to perfection', 'carlos-fashion-portfolio'); ?></p>
                </div>
            </div>
        </div>

        <div class="hero-visual">
            <div class="hero-lines" aria-hidden="true"></div>
            <img
                src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/lady-1.png'); ?>"
                alt="<?php esc_attr_e('Fashion model portrait with head wrap styling', 'carlos-fashion-portfolio'); ?>"
            />
            <p class="hero-aside">
                <?php esc_html_e('Mindfully tailored looks and identity-led stories.', 'carlos-fashion-portfolio'); ?>
            </p>
        </div>
    </div>
</section>
