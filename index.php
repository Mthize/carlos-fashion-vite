<?php
/**
 * Main index template.
 *
 * @package CarlosFashionPortfolio
 */

get_header();
?>
<main class="content-shell section-light">
    <div class="wp-content-wrap">
        <?php if (have_posts()) : ?>
            <?php while (have_posts()) : the_post(); ?>
                <article id="post-<?php the_ID(); ?>" <?php post_class('wp-entry'); ?>>
                    <h1 class="section-title"><?php the_title(); ?></h1>
                    <div class="entry-content">
                        <?php the_content(); ?>
                    </div>
                </article>
            <?php endwhile; ?>
        <?php else : ?>
            <article class="wp-entry">
                <h1 class="section-title"><?php esc_html_e('Nothing Found', 'carlos-fashion-portfolio'); ?></h1>
                <div class="entry-content">
                    <p><?php esc_html_e('No content is available yet.', 'carlos-fashion-portfolio'); ?></p>
                </div>
            </article>
        <?php endif; ?>
    </div>
</main>
<?php
get_footer();
