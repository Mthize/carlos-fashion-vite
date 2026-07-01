<?php
/**
 * Front page template.
 *
 * @package CarlosFashionPortfolio
 */

get_header();
?>
<main>
    <?php get_template_part('template-parts/hero'); ?>
    <?php get_template_part('template-parts/sections'); ?>
</main>
<?php
get_footer();
