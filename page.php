<?php
/**
 * Page template.
 *
 * @package CarlosFashionPortfolio
 */

get_header();
?>
<main class="content-shell section-light">
    <div class="wp-content-wrap">
        <?php while (have_posts()) : the_post(); ?>
            <article id="post-<?php the_ID(); ?>" <?php post_class('wp-entry'); ?>>
                <h1 class="section-title"><?php the_title(); ?></h1>
                <div class="entry-content">
                    <?php the_content(); ?>
                </div>
            </article>
        <?php endwhile; ?>
    </div>
</main>
<?php
get_footer();
