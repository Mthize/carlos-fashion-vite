<?php
/**
 * Footer template.
 *
 * @package CarlosFashionPortfolio
 */
?>
    <footer class="site-footer section-dark reveal-section" id="footer">
        <div class="footer-topline">
            <span><?php esc_html_e('THANK YOU', 'carlos-fashion-portfolio'); ?></span>
            <div class="brand footer-brand">
                <span class="brand-flower" aria-hidden="true"></span>
                <?php echo wp_kses_post(carlos_fashion_portfolio_logo_markup()); ?>
            </div>
            <span><?php esc_html_e('FOR VIEWING', 'carlos-fashion-portfolio'); ?></span>
        </div>

        <div class="footer-main">
            <div class="footer-left">
                <div class="stamp-badge footer-stamp">
                    <span><?php esc_html_e('Luxury', 'carlos-fashion-portfolio'); ?></span>
                    <span><?php esc_html_e('Edit', 'carlos-fashion-portfolio'); ?></span>
                    <span><?php esc_html_e('Portfolio', 'carlos-fashion-portfolio'); ?></span>
                </div>
                <img
                    class="footer-portrait"
                    src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/lady-3.png'); ?>"
                    alt="<?php esc_attr_e('Editorial fashion portrait', 'carlos-fashion-portfolio'); ?>"
                />
            </div>

            <div class="footer-links">
                <?php
                wp_nav_menu([
                    'theme_location' => 'footer',
                    'container'      => 'nav',
                    'container_aria_label' => __('Footer', 'carlos-fashion-portfolio'),
                    'menu_class'     => 'menu',
                    'fallback_cb'    => 'carlos_fashion_portfolio_menu_fallback',
                    'depth'          => 1,
                ]);
                ?>

                <div class="social-links" aria-label="<?php esc_attr_e('Social media', 'carlos-fashion-portfolio'); ?>">
                    <a href="#" aria-label="<?php esc_attr_e('Facebook', 'carlos-fashion-portfolio'); ?>">f</a>
                    <a href="#" aria-label="<?php esc_attr_e('Instagram', 'carlos-fashion-portfolio'); ?>">i</a>
                    <a href="#" aria-label="<?php esc_attr_e('Twitter', 'carlos-fashion-portfolio'); ?>">x</a>
                    <a href="#" aria-label="<?php esc_attr_e('Pinterest', 'carlos-fashion-portfolio'); ?>">p</a>
                </div>
            </div>
        </div>

        <p class="copyright">
            <?php echo esc_html(date_i18n('Y')); ?> <?php esc_html_e('Copyright', 'carlos-fashion-portfolio'); ?>
            <?php bloginfo('name'); ?>. <?php esc_html_e('All rights reserved.', 'carlos-fashion-portfolio'); ?>
        </p>
    </footer>
</div>
<?php wp_footer(); ?>
</body>
</html>
