<?php
/**
 * Header template.
 *
 * @package CarlosFashionPortfolio
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<div class="page-shell">
    <header class="site-header" id="top">
        <div class="brand">
            <span class="brand-flower" aria-hidden="true"></span>
            <?php echo wp_kses_post(carlos_fashion_portfolio_logo_markup()); ?>
        </div>

        <button
            class="menu-toggle"
            type="button"
            aria-expanded="false"
            aria-controls="site-nav"
            aria-label="<?php esc_attr_e('Open navigation', 'carlos-fashion-portfolio'); ?>"
        >
            <span></span>
            <span></span>
        </button>

        <?php
        wp_nav_menu([
            'theme_location' => 'primary',
            'container'      => 'nav',
            'container_id'   => 'site-nav',
            'container_class'=> 'site-nav',
            'menu_class'     => 'menu',
            'fallback_cb'    => 'carlos_fashion_portfolio_menu_fallback',
            'depth'          => 1,
        ]);
        ?>

        <a class="header-cta" href="<?php echo esc_url(home_url('/#footer')); ?>">
            <?php esc_html_e("Let's Talk", 'carlos-fashion-portfolio'); ?>
        </a>
    </header>
