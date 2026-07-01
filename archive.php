<?php
/**
 * Archive template.
 *
 * @package CarlosFashionPortfolio
 */

get_header();
?>
<main class="content-shell section-light">
    <div class="wp-content-wrap">
        <header class="archive-header wp-entry">
            <h1 class="section-title"><?php the_archive_title(); ?></h1>
            <?php the_archive_description('<div class="entry-content">', '</div>'); ?>
        </header>

        <?php if (have_posts()) : ?>
            <div class="archive-list">
                <?php while (have_posts()) : the_post(); ?>
                    <article id="post-<?php the_ID(); ?>" <?php post_class('wp-entry'); ?>>
                        <h2 class="section-label"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
                        <div class="entry-content">
                            <?php the_excerpt(); ?>
                        </div>
                    </article>
                <?php endwhile; ?>
            </div>
        <?php endif; ?>
    </div>
</main>
<?php
get_footer();
