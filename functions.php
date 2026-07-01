<?php
/**
 * Theme setup and asset loading.
 *
 * @package CarlosFashionPortfolio
 */

if (! function_exists('carlos_fashion_portfolio_setup')) {
    function carlos_fashion_portfolio_setup()
    {
        add_theme_support('title-tag');
        add_theme_support('post-thumbnails');
        add_theme_support('automatic-feed-links');
        add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script']);
        add_theme_support('custom-logo', [
            'height'      => 120,
            'width'       => 320,
            'flex-height' => true,
            'flex-width'  => true,
        ]);
        add_theme_support('wp-block-styles');
        add_theme_support('align-wide');
        add_theme_support('responsive-embeds');
        add_theme_support('widgets');
        add_theme_support('editor-styles');

        register_nav_menus([
            'primary' => __('Primary Menu', 'carlos-fashion-portfolio'),
            'footer'  => __('Footer Menu', 'carlos-fashion-portfolio'),
        ]);
    }
}
add_action('after_setup_theme', 'carlos_fashion_portfolio_setup');

function carlos_fashion_portfolio_widgets_init()
{
    register_sidebar([
        'name'          => __('Sidebar', 'carlos-fashion-portfolio'),
        'id'            => 'sidebar-1',
        'description'   => __('Main sidebar widget area.', 'carlos-fashion-portfolio'),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget'  => '</section>',
        'before_title'  => '<h2 class="widget-title">',
        'after_title'   => '</h2>',
    ]);
}
add_action('widgets_init', 'carlos_fashion_portfolio_widgets_init');

function carlos_fashion_portfolio_enqueue_assets()
{
    $theme = wp_get_theme();

    wp_enqueue_style(
        'carlos-fashion-portfolio-fonts',
        'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700;800&display=swap',
        [],
        null
    );

    wp_enqueue_style(
        'carlos-fashion-portfolio-style',
        get_template_directory_uri() . '/assets/css/styles.css',
        ['carlos-fashion-portfolio-fonts'],
        $theme->get('Version')
    );

    wp_enqueue_script(
        'carlos-fashion-portfolio-script',
        get_template_directory_uri() . '/assets/js/theme.js',
        [],
        $theme->get('Version'),
        true
    );
}
add_action('wp_enqueue_scripts', 'carlos_fashion_portfolio_enqueue_assets');

function carlos_fashion_portfolio_menu_fallback($args)
{
    $items = [
        ['label' => __('Home', 'carlos-fashion-portfolio'), 'url' => home_url('/#top')],
        ['label' => __('Who Dis?', 'carlos-fashion-portfolio'), 'url' => home_url('/#about')],
        ['label' => __('My Vibes', 'carlos-fashion-portfolio'), 'url' => home_url('/#portfolio')],
        ['label' => __('Hit Me Up', 'carlos-fashion-portfolio'), 'url' => home_url('/#footer')],
    ];

    $menu_class = ! empty($args['menu_class']) ? $args['menu_class'] : '';
    $container_id = ! empty($args['container_id']) ? ' id="' . esc_attr($args['container_id']) . '"' : '';
    $container_class = ! empty($args['container_class']) ? ' class="' . esc_attr($args['container_class']) . '"' : '';

    echo '<nav' . $container_id . $container_class . ' aria-label="' . esc_attr__('Primary', 'carlos-fashion-portfolio') . '">';
    echo '<ul class="' . esc_attr($menu_class) . '">';

    foreach ($items as $item) {
        echo '<li><a href="' . esc_url($item['url']) . '">' . esc_html($item['label']) . '</a></li>';
    }

    echo '</ul>';
    echo '</nav>';
}

function carlos_fashion_portfolio_logo_markup()
{
    if (has_custom_logo()) {
        return get_custom_logo();
    }

    return '<a class="brand-text" href="' . esc_url(home_url('/')) . '">' . esc_html(get_bloginfo('name')) . '</a>';
}
