<?php
/**
 * Case Studies Module: Source Mode Switch, Homepage/Our-Work Placement Controls,
 * Full Native Tabbed Editor (Zero ACF Pro Dependency, Add/Remove Repeaters & Media Pickers),
 * REST Serialization, Image URL Resolution & Service Line Term Attachment.
 */

if (!defined('ABSPATH')) {
    exit;
}

class Growthic_Case_Studies {

    const META_SHOW_ON_HOMEPAGE   = '_growthic_show_on_homepage';
    const META_HOMEPAGE_ORDER     = '_growthic_homepage_order';
    const META_HOMEPAGE_IMAGE     = '_growthic_homepage_image';
    const META_OUR_WORK_IMAGE     = '_growthic_our_work_image';
    const META_USE_WP_FULL_SOURCE = '_growthic_use_wp_full_source';
    const META_CASE_STUDY_DATA    = '_growthic_cs_data';

    public function __construct() {
        add_filter('acf/rest_api/field_settings/show_in_rest', '__return_true');
        add_filter('rest_prepare_case-studies', [$this, 'resolve_media_and_terms'], 20, 3);
        add_action('acf/init', [$this, 'register_case_study_acf_fields']);
        add_filter('acf/location/match_field_group', [$this, 'hide_duplicate_acf_groups_on_edit_screen'], 20, 3);
        add_action('add_meta_boxes', [$this, 'add_placement_metabox']);
        add_action('add_meta_boxes', [$this, 'remove_duplicate_acf_metaboxes'], 999, 2);
        add_action('enqueue_block_editor_assets', [$this, 'hide_block_editor_featured_image_panel']);
        add_action('admin_head', [$this, 'hide_featured_image_panel_css']);
        add_action('admin_enqueue_scripts', [$this, 'enqueue_admin_assets']);
        add_action('save_post_case-studies', [$this, 'save_placement_metabox'], 15, 2);
        add_action('save_post_case-studies', [$this, 'save_content_metabox'], 16, 2);
        add_filter('manage_case-studies_posts_columns', [$this, 'add_admin_columns']);
        add_action('manage_case-studies_posts_custom_column', [$this, 'render_admin_columns'], 10, 2);
    }

    /**
     * Checks whether a Case Study already has native structured data saved in _growthic_cs_data.
     */
    public static function has_native_data($post_id) {
        $raw = get_post_meta($post_id, self::META_CASE_STUDY_DATA, true);
        if (is_array($raw)) {
            return true;
        }
        if (is_string($raw) && trim($raw) !== '') {
            $decoded = json_decode($raw, true);
            return is_array($decoded);
        }
        return false;
    }

    private function is_post_edit_screen_for_native_cpt($screen_context = null) {
        if (!is_admin() || wp_doing_ajax() || (defined('REST_REQUEST') && REST_REQUEST)) {
            return '';
        }

        $target_types = ['case-studies', 'testimonials'];
        if (is_array($screen_context) && !empty($screen_context['post_type'])) {
            $pt = (string) $screen_context['post_type'];
            if (in_array($pt, $target_types, true) && empty($screen_context['rest'])) {
                global $pagenow;
                if (in_array($pagenow ?? '', ['post.php', 'post-new.php'], true)) {
                    return $pt;
                }
            }
        }

        $wp_screen = function_exists('get_current_screen') ? get_current_screen() : null;
        if ($wp_screen && $wp_screen->base === 'post' && in_array($wp_screen->post_type, $target_types, true)) {
            return (string) $wp_screen->post_type;
        }

        return '';
    }

    private function is_managed_duplicate_acf_group($field_group, $post_type) {
        if (!is_array($field_group)) {
            return false;
        }
        $key = (string) ($field_group['key'] ?? '');
        if ($post_type === 'case-studies' && $key === 'group_growthic_case_studies') {
            return true;
        }
        if ($post_type === 'testimonials' && $key === 'group_growthic_testimonials') {
            return true;
        }

        $native_field_names = $post_type === 'case-studies'
            ? ['headline', 'client_name', 'hero_metric', 'seo_noindex', 'challenge', 'solution', 'objective', 'hero_image']
            : ['quote', 'author_name', 'author_role', 'company', 'avatar'];

        if (function_exists('acf_get_fields')) {
            $fields = acf_get_fields($field_group);
            if (is_array($fields)) {
                foreach ($fields as $f) {
                    if (!empty($f['name']) && in_array((string) $f['name'], $native_field_names, true)) {
                        return true;
                    }
                }
            }
        }

        return false;
    }

    /**
     * Hides duplicate Case Study & Testimonial ACF metaboxes on edit screens only,
     * preserving stored ACF data, field groups in Custom Fields admin, and REST output.
     */
    public function hide_duplicate_acf_groups_on_edit_screen($match, $field_group, $screen) {
        if (!$match) {
            return $match;
        }
        $post_type = $this->is_post_edit_screen_for_native_cpt(is_array($screen) ? $screen : null);
        if ($post_type === '') {
            return $match;
        }
        if ($this->is_managed_duplicate_acf_group($field_group, $post_type)) {
            return false;
        }
        return $match;
    }

    /**
     * Safety net on add_meta_boxes(999) to strip duplicate ACF boxes and the WordPress
     * Featured image panel on Case Studies & Testimonials edit screens (keeping CPT thumbnail support & REST intact).
     */
    public function remove_duplicate_acf_metaboxes($post_type, $post) {
        if (!in_array($post_type, ['case-studies', 'testimonials'], true)) {
            return;
        }

        // Hide Classic Editor Featured Image metabox so Hero Image / Avatar stays the sole control
        remove_meta_box('postimagediv', $post_type, 'side');
        remove_meta_box('postimagediv', $post_type, 'normal');
        remove_meta_box('postimagediv', $post_type, 'advanced');

        global $wp_meta_boxes;
        if (empty($wp_meta_boxes[$post_type]) || !is_array($wp_meta_boxes[$post_type])) {
            return;
        }

        foreach ($wp_meta_boxes[$post_type] as $context => $priorities) {
            if (!is_array($priorities)) continue;
            foreach ($priorities as $priority => $boxes) {
                if (!is_array($boxes)) continue;
                foreach ($boxes as $box_id => $box) {
                    if (!is_string($box_id) || strpos($box_id, 'acf-') !== 0) {
                        continue;
                    }
                    $fg = isset($box['args']['field_group']) && is_array($box['args']['field_group'])
                        ? $box['args']['field_group']
                        : ['key' => substr($box_id, 4)];
                    if ($this->is_managed_duplicate_acf_group($fg, $post_type)) {
                        remove_meta_box($box_id, $post_type, $context);
                    }
                }
            }
        }
    }

    /**
     * Hides the Block Editor (Gutenberg) Featured Image sidebar panel on Case Studies & Testimonials edit screens.
     */
    public function hide_block_editor_featured_image_panel() {
        $screen = function_exists('get_current_screen') ? get_current_screen() : null;
        if (!$screen || !in_array($screen->post_type, ['case-studies', 'testimonials'], true)) {
            return;
        }

        $js = "if (window.wp && wp.domReady) { wp.domReady(function() { if (wp.data && wp.data.dispatch) { ['core/editor', 'core/edit-post'].forEach(function(store) { var d = wp.data.dispatch(store); if (d && typeof d.removeEditorPanel === 'function') { d.removeEditorPanel('featured-image'); } }); } }); }";
        wp_register_script('growthic-hide-featured-image', false, ['wp-dom-ready', 'wp-data', 'wp-edit-post', 'wp-editor'], GROWTHIC_CORE_VERSION, true);
        wp_enqueue_script('growthic-hide-featured-image');
        wp_add_inline_script('growthic-hide-featured-image', $js);
    }

    public function hide_featured_image_panel_css() {
        $screen = function_exists('get_current_screen') ? get_current_screen() : null;
        if (!$screen || $screen->base !== 'post' || !in_array($screen->post_type, ['case-studies', 'testimonials'], true)) {
            return;
        }
        echo '<style>#postimagediv, .editor-post-featured-image { display: none !important; }</style>';
    }

    public function enqueue_admin_assets($hook_suffix) {
        if (!in_array($hook_suffix, ['post.php', 'post-new.php'], true)) {
            return;
        }
        $screen = function_exists('get_current_screen') ? get_current_screen() : null;
        if ($screen && $screen->post_type === 'case-studies') {
            wp_enqueue_media();
        }
    }

    public static function resolve_attachment_or_url($val) {
        if (empty($val)) {
            return '';
        }
        if (is_numeric($val) || (is_string($val) && ctype_digit(trim($val)))) {
            $url = wp_get_attachment_url((int) trim((string) $val));
            return $url ? (string) $url : '';
        }
        if (is_array($val) && !empty($val['url'])) {
            return (string) $val['url'];
        }
        return is_string($val) ? trim($val) : '';
    }

    private static function get_scalar_or_meta($post_id, $stored, $key, $default = '') {
        if (is_array($stored) && array_key_exists($key, $stored)) {
            return $stored[$key];
        }
        $meta = get_post_meta($post_id, $key, true);
        return ($meta !== '' && $meta !== false) ? $meta : $default;
    }

    /**
     * Loads full structured case study payload from native meta (falling back cleanly to legacy scalar ACF/post meta).
     */
    public static function get_case_study_data($post_id, $resolve_media = false) {
        $raw = get_post_meta($post_id, self::META_CASE_STUDY_DATA, true);
        $stored = [];
        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                $stored = $decoded;
            }
        } elseif (is_array($raw)) {
            $stored = $raw;
        }

        $scalar_keys = [
            'headline',
            'subtitle',
            'category',
            'year',
            'hero_metric',
            'hero_metric_label',
            'client_name',
            'client_role',
            'client_company',
            'quote',
            'challenge_title',
            'challenge',
            'objective_title',
            'objective',
            'solution',
            'approach_title',
            'approach_description',
            'post_proof_eyebrow',
            'post_proof_title',
            'post_proof_subtitle',
            'chart_title',
            'chart_subtitle',
            'before_after_caption',
            'speaking_title',
            'speaking_description',
            'podcast_title',
            'podcast_description',
            'social_comments_title',
            'social_comments_description',
            'testimonial_quote',
            'testimonial_author',
            'seo_title',
            'seo_description',
            'card_bg_color',
        ];

        $out = [];
        foreach ($scalar_keys as $k) {
            $out[$k] = (string) self::get_scalar_or_meta($post_id, $stored, $k, '');
        }
        if ($out['objective'] === '' && $out['solution'] !== '' && !array_key_exists('objective', $stored)) {
            $out['objective'] = $out['solution'];
        }

        // Boolean noindex
        $raw_noindex = self::get_scalar_or_meta($post_id, $stored, 'seo_noindex', '');
        $out['seo_noindex'] = in_array($raw_noindex, [true, 1, '1', 'true'], true);

        // Aliases & categories string arrays
        if (array_key_exists('aliases', $stored)) {
            $aliases = is_array($stored['aliases']) ? $stored['aliases'] : [];
            $out['aliases'] = array_values(array_map('strval', $aliases));
        } else {
            $aliases = [];
            $alias_meta = get_post_meta($post_id, 'aliases', true);
            if (is_array($alias_meta)) {
                $aliases = $alias_meta;
            } elseif (is_string($alias_meta) && trim($alias_meta) !== '') {
                $aliases = array_values(array_filter(array_map('trim', preg_split('/[\r\n,]+/', $alias_meta))));
            }
            if (!empty($aliases)) {
                $out['aliases'] = array_values(array_map('strval', $aliases));
            }
        }

        $categories = isset($stored['categories']) && is_array($stored['categories']) ? $stored['categories'] : [];
        if (!empty($categories)) {
            $out['categories'] = array_values(array_map('strval', $categories));
        }

        // Single image fields
        $has_native = self::has_native_data($post_id);
        $single_images = [
            'hero_image',
            'client_avatar',
            'company_logo',
            'analytics_screenshot',
            'before_after_image',
            'seo_image',
        ];
        foreach ($single_images as $img_key) {
            $val = self::get_scalar_or_meta($post_id, $stored, $img_key, '');
            if ($img_key === 'hero_image' && !$has_native && ($val === '' || $val === false || $val === 0)) {
                $thumb_id = (int) get_post_thumbnail_id($post_id);
                if ($thumb_id > 0) {
                    $val = $thumb_id;
                }
            }
            $out[$img_key] = $resolve_media ? self::resolve_attachment_or_url($val) : $val;
        }

        // Legacy Stats (1..3)
        if (isset($stored['legacy_stats']) && is_array($stored['legacy_stats'])) {
            $out['legacy_stats'] = $stored['legacy_stats'];
        } else {
            $legacy = [];
            for ($i = 1; $i <= 3; $i++) {
                $v = (string) get_post_meta($post_id, "legacy_stat_{$i}_val", true);
                $l = (string) get_post_meta($post_id, "legacy_stat_{$i}_lbl", true);
                if ($v !== '' && $l !== '') $legacy[] = ['value' => $v, 'label' => $l];
            }
            $out['legacy_stats'] = $legacy;
        }
        foreach ($out['legacy_stats'] as $idx => $row) {
            if ($idx < 3) {
                $n = $idx + 1;
                $out["legacy_stat_{$n}_val"] = (string) ($row['value'] ?? '');
                $out["legacy_stat_{$n}_lbl"] = (string) ($row['label'] ?? '');
            }
        }

        // Challenge Stats (1..3)
        if (isset($stored['challenge_stats']) && is_array($stored['challenge_stats'])) {
            $out['challenge_stats'] = $stored['challenge_stats'];
        } else {
            $ch = [];
            for ($i = 1; $i <= 3; $i++) {
                $v = (string) get_post_meta($post_id, "challenge_stat_{$i}_val", true);
                $l = (string) get_post_meta($post_id, "challenge_stat_{$i}_lbl", true);
                if ($v !== '' && $l !== '') $ch[] = ['value' => $v, 'label' => $l];
            }
            $out['challenge_stats'] = $ch;
        }
        foreach ($out['challenge_stats'] as $idx => $row) {
            if ($idx < 3) {
                $n = $idx + 1;
                $out["challenge_stat_{$n}_val"] = (string) ($row['value'] ?? '');
                $out["challenge_stat_{$n}_lbl"] = (string) ($row['label'] ?? '');
            }
        }

        // Objective Bullets
        if (isset($stored['objective_bullets']) && is_array($stored['objective_bullets'])) {
            $out['objective_bullets'] = array_values($stored['objective_bullets']);
        } else {
            $bullets = [];
            for ($i = 1; $i <= 5; $i++) {
                $b = (string) get_post_meta($post_id, "objective_bullet_{$i}", true);
                if ($b !== '') $bullets[] = $b;
            }
            $out['objective_bullets'] = $bullets;
        }
        foreach ($out['objective_bullets'] as $idx => $b) {
            if ($idx < 5) {
                $out['objective_bullet_' . ($idx + 1)] = (string) $b;
            }
        }

        // Approach Pillars
        if (isset($stored['approach_pillars']) && is_array($stored['approach_pillars'])) {
            $out['approach_pillars'] = $stored['approach_pillars'];
        } else {
            $pillars = [];
            for ($i = 1; $i <= 6; $i++) {
                $t = (string) get_post_meta($post_id, "pillar_{$i}_title", true);
                $d = (string) get_post_meta($post_id, "pillar_{$i}_desc", true);
                if ($t !== '') $pillars[] = ['number' => str_pad((string) $i, 2, '0', STR_PAD_LEFT), 'title' => $t, 'description' => $d];
            }
            $out['approach_pillars'] = $pillars;
        }
        foreach ($out['approach_pillars'] as $idx => $p) {
            if ($idx < 6) {
                $n = $idx + 1;
                $out["pillar_{$n}_title"] = (string) ($p['title'] ?? '');
                $out["pillar_{$n}_desc"]  = (string) ($p['description'] ?? '');
            }
        }

        // Post Proof Screenshots
        if (array_key_exists('post_screenshots', $stored)) {
            $raw_posts = is_array($stored['post_screenshots']) ? $stored['post_screenshots'] : [];
        } else {
            $raw_posts = [];
            for ($i = 1; $i <= 6; $i++) {
                $t = (string) get_post_meta($post_id, "post_{$i}_title", true);
                $img = get_post_meta($post_id, "post_{$i}_image", true);
                if ($t !== '' || !empty($img)) {
                    $raw_posts[] = [
                        'title'       => $t,
                        'bucket'      => (string) get_post_meta($post_id, "post_{$i}_bucket", true),
                        'metric'      => (string) get_post_meta($post_id, "post_{$i}_metric", true),
                        'impressions' => (string) get_post_meta($post_id, "post_{$i}_impressions", true),
                        'comments'    => (string) get_post_meta($post_id, "post_{$i}_comments", true),
                        'reposts'     => (string) get_post_meta($post_id, "post_{$i}_reposts", true),
                        'fit'         => (string) get_post_meta($post_id, "post_{$i}_fit", true),
                        'image'       => $img,
                    ];
                }
            }
        }
        $out['post_screenshots'] = [];
        foreach ($raw_posts as $row) {
            if (!is_array($row)) continue;
            $img_val = $row['image'] ?? '';
            $row['image'] = $resolve_media ? self::resolve_attachment_or_url($img_val) : $img_val;
            $out['post_screenshots'][] = $row;
        }

        // Results Stats
        if (isset($stored['results_stats']) && is_array($stored['results_stats'])) {
            $out['results_stats'] = $stored['results_stats'];
        } else {
            $res = [];
            for ($i = 1; $i <= 6; $i++) {
                $v = (string) get_post_meta($post_id, "result_stat_{$i}_val", true);
                $l = (string) get_post_meta($post_id, "result_stat_{$i}_lbl", true);
                $s = (string) get_post_meta($post_id, "result_stat_{$i}_sub", true);
                if ($v !== '' && $l !== '') $res[] = ['value' => $v, 'label' => $l, 'subtext' => $s];
            }
            $out['results_stats'] = $res;
        }
        foreach ($out['results_stats'] as $idx => $r) {
            if ($idx < 6) {
                $n = $idx + 1;
                $out["result_stat_{$n}_val"] = (string) ($r['value'] ?? '');
                $out["result_stat_{$n}_lbl"] = (string) ($r['label'] ?? '');
                $out["result_stat_{$n}_sub"] = (string) ($r['subtext'] ?? '');
            }
        }

        // Chart Points
        if (isset($stored['chart_points']) && is_array($stored['chart_points'])) {
            $out['chart_points'] = $stored['chart_points'];
        } else {
            $chart_json = (string) get_post_meta($post_id, 'chart_data_json', true);
            $decoded_chart = $chart_json !== '' ? json_decode($chart_json, true) : null;
            $out['chart_points'] = is_array($decoded_chart) ? $decoded_chart : [];
        }

        // Before / After rows
        $out['before_after'] = isset($stored['before_after']) && is_array($stored['before_after']) ? $stored['before_after'] : [];

        // Transformation Steps
        $out['transformation_steps'] = isset($stored['transformation_steps']) && is_array($stored['transformation_steps']) ? $stored['transformation_steps'] : [];

        // Speaking Photos
        $raw_speaking = isset($stored['speaking_photos']) && is_array($stored['speaking_photos']) ? $stored['speaking_photos'] : [];
        $out['speaking_photos'] = [];
        foreach ($raw_speaking as $p) {
            $resolved = $resolve_media ? self::resolve_attachment_or_url($p) : $p;
            if (!empty($resolved)) $out['speaking_photos'][] = $resolved;
        }

        // Podcast Covers
        $raw_pods = isset($stored['podcast_covers']) && is_array($stored['podcast_covers']) ? $stored['podcast_covers'] : [];
        $out['podcast_covers'] = [];
        foreach ($raw_pods as $pod) {
            if (!is_array($pod)) continue;
            $img_val = $pod['image'] ?? '';
            $pod['image'] = $resolve_media ? self::resolve_attachment_or_url($img_val) : $img_val;
            $out['podcast_covers'][] = $pod;
        }

        // Social Comments
        $raw_comments = isset($stored['social_comments']) && is_array($stored['social_comments']) ? $stored['social_comments'] : [];
        $out['social_comments'] = [];
        foreach ($raw_comments as $cm) {
            if (!is_array($cm)) continue;
            if (!empty($cm['avatar'])) {
                $cm['avatar'] = $resolve_media ? self::resolve_attachment_or_url($cm['avatar']) : $cm['avatar'];
            }
            $out['social_comments'][] = $cm;
        }

        return $out;
    }

    private function get_placement_values($post_id) {
        $raw_use_wp = get_post_meta($post_id, self::META_USE_WP_FULL_SOURCE, true);
        if ($raw_use_wp === '') {
            $raw_use_wp = get_post_meta($post_id, 'use_wp_full_source', true);
        }
        $use_wp_full_source = in_array($raw_use_wp, ['1', 1, true, 'true'], true);

        $raw_show = get_post_meta($post_id, self::META_SHOW_ON_HOMEPAGE, true);
        if ($raw_show === '') {
            $raw_show = get_post_meta($post_id, 'show_on_homepage', true);
        }
        $has_config = ($raw_show !== '');
        $show_on_homepage = in_array($raw_show, ['1', 1, true, 'true'], true);

        $raw_order = get_post_meta($post_id, self::META_HOMEPAGE_ORDER, true);
        if ($raw_order === '') {
            $raw_order = get_post_meta($post_id, 'homepage_order', true);
        }
        $homepage_order = is_numeric($raw_order) && (int) $raw_order > 0 ? (int) $raw_order : 10;

        $hp_img_raw = get_post_meta($post_id, self::META_HOMEPAGE_IMAGE, true);
        if (empty($hp_img_raw)) {
            $hp_img_raw = get_post_meta($post_id, 'homepage_image', true);
        }

        $ow_img_raw = get_post_meta($post_id, self::META_OUR_WORK_IMAGE, true);
        if (empty($ow_img_raw)) {
            $ow_img_raw = get_post_meta($post_id, 'our_work_image', true);
        }

        return [
            'use_wp_full_source' => $use_wp_full_source,
            'has_config'         => $has_config,
            'show_on_homepage'   => $show_on_homepage,
            'homepage_order'     => $homepage_order,
            'homepage_image_id'  => is_numeric($hp_img_raw) ? (int) $hp_img_raw : 0,
            'homepage_image'     => self::resolve_attachment_or_url($hp_img_raw),
            'our_work_image_id'  => is_numeric($ow_img_raw) ? (int) $ow_img_raw : 0,
            'our_work_image'     => self::resolve_attachment_or_url($ow_img_raw),
        ];
    }

    public function add_placement_metabox() {
        add_meta_box(
            'growthic_case_study_placement_box',
            __('Source Switch, Homepage Placement & Separate Featured Images', 'growthic'),
            [$this, 'render_placement_metabox'],
            'case-studies',
            'normal',
            'high'
        );

        add_meta_box(
            'growthic_case_study_content_box',
            __('Case Study Structured Content Editor (All Website Sections)', 'growthic'),
            [$this, 'render_content_metabox'],
            'case-studies',
            'normal',
            'high'
        );
    }

    public function render_placement_metabox($post) {
        wp_nonce_field('growthic_save_case_study_placement', 'growthic_case_study_placement_nonce');
        $vals = $this->get_placement_values($post->ID);
        ?>
        <div style="padding:6px 2px; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
            <!-- 0. Real WordPress Full-Source Switch (OFF by default) -->
            <div style="background:#fff7ed; border:1px solid #fdba74; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
                <label style="display:flex; align-items:flex-start; gap:10px; cursor:pointer;">
                    <input
                        type="checkbox"
                        name="growthic_use_wp_full_source"
                        value="1"
                        <?php checked($vals['use_wp_full_source'], true); ?>
                        style="margin-top:3px; width:18px; height:18px;"
                    />
                    <span>
                        <strong style="display:block; font-size:14px; color:#9a3412;">
                            <?php _e('Use WordPress as full source for this Case Study', 'growthic'); ?>
                        </strong>
                        <span style="display:block; font-size:12px; color:#7c2d12; margin-top:2px;">
                            <?php _e('Leave OFF during initial staging to merge only placement/artwork/SEO onto the curated copy in code. Turn ON once all fields below are reviewed so the website renders 100% of text, stats, charts, and sections directly from WordPress.', 'growthic'); ?>
                        </span>
                    </span>
                </label>
            </div>

            <!-- 1. Homepage Visibility & Order -->
            <div style="background:#f5f8ff; border:1px solid #cfe0ff; border-radius:8px; padding:14px 16px; margin-bottom:16px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px;">
                <label style="display:flex; align-items:flex-start; gap:10px; cursor:pointer; max-width:560px;">
                    <input
                        type="checkbox"
                        name="growthic_show_on_homepage"
                        value="1"
                        <?php checked($vals['show_on_homepage'], true); ?>
                        style="margin-top:3px; width:18px; height:18px;"
                    />
                    <span>
                        <strong style="display:block; font-size:14px; color:#0f172a;">
                            <?php _e('Show this Case Study on the Homepage ("Our Recent Work" Deck)', 'growthic'); ?>
                        </strong>
                        <span style="display:block; font-size:12px; color:#475569; margin-top:2px;">
                            <?php _e('Turn ON to include this project in the homepage stacked cards. Leave OFF to display it on /our-work only.', 'growthic'); ?>
                        </span>
                    </span>
                </label>

                <div style="display:flex; align-items:center; gap:8px; background:#fff; border:1px solid #cbd5e1; border-radius:6px; padding:8px 12px;">
                    <label for="growthic_homepage_order" style="font-size:12px; font-weight:600; color:#334155;">
                        <?php _e('Homepage Order:', 'growthic'); ?>
                    </label>
                    <input
                        type="number"
                        id="growthic_homepage_order"
                        name="growthic_homepage_order"
                        min="1"
                        max="99"
                        value="<?php echo esc_attr($vals['homepage_order']); ?>"
                        style="width:68px;"
                    />
                </div>
            </div>

            <!-- 2. Two Dimension-Specific Image Pickers -->
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:16px;">
                <div style="border:1px solid #dcdcde; border-radius:8px; padding:14px; background:#fff;">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
                        <span style="background:#2e5ef0; color:#fff; font-size:11px; font-weight:600; padding:2px 8px; border-radius:999px;"><?php _e('Homepage (/)', 'growthic'); ?></span>
                        <span style="background:#eef2ff; color:#1e40af; font-size:11px; font-weight:600; padding:2px 8px; border-radius:4px;">1264 × 680 px</span>
                    </div>
                    <strong style="display:block; font-size:13.5px; color:#0f172a; margin-bottom:4px;"><?php _e('Homepage Featured Card Image', 'growthic'); ?></strong>
                    <input type="hidden" id="growthic_homepage_image_val" name="growthic_homepage_image" value="<?php echo esc_attr($vals['homepage_image_id'] ?: $vals['homepage_image']); ?>" />
                    <div id="growthic_homepage_image_preview" class="growthic-media-preview-box" style="width:100%; aspect-ratio:1264/679; border:1px dashed #cbd5e1; border-radius:8px; background:#f8fafc; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:10px;">
                        <?php if (!empty($vals['homepage_image'])): ?>
                            <img src="<?php echo esc_url($vals['homepage_image']); ?>" style="width:100%; height:100%; object-fit:cover; display:block;" />
                        <?php else: ?>
                            <span style="font-size:12px; color:#94a3b8;"><?php _e('No separate Homepage image set', 'growthic'); ?></span>
                        <?php endif; ?>
                    </div>
                    <div style="display:flex; gap:8px;">
                        <button type="button" class="button growthic-upload-media" data-target-input="#growthic_homepage_image_val" data-target-preview="#growthic_homepage_image_preview"><?php _e('Choose Homepage Image', 'growthic'); ?></button>
                        <button type="button" class="button-link growthic-clear-media" data-target-input="#growthic_homepage_image_val" data-target-preview="#growthic_homepage_image_preview" style="color:#b32d2e;"><?php _e('Remove', 'growthic'); ?></button>
                    </div>
                    <p style="font-size:11.5px; color:#64748b; margin:8px 0 0; line-height:1.4;">
                        <?php _e('With Full WP Source OFF, leaving this empty uses the curated Homepage card image in code. Clicking Remove clears the link without deleting the file from Media Library.', 'growthic'); ?>
                    </p>
                </div>

                <div style="border:1px solid #dcdcde; border-radius:8px; padding:14px; background:#fff;">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
                        <span style="background:#0f172a; color:#fff; font-size:11px; font-weight:600; padding:2px 8px; border-radius:999px;"><?php _e('/our-work Grid', 'growthic'); ?></span>
                        <span style="background:#f1f5f9; color:#334155; font-size:11px; font-weight:600; padding:2px 8px; border-radius:4px;">1050 × 800 px (4:3)</span>
                    </div>
                    <strong style="display:block; font-size:13.5px; color:#0f172a; margin-bottom:4px;"><?php _e('Our Work Page Thumbnail', 'growthic'); ?></strong>
                    <input type="hidden" id="growthic_our_work_image_val" name="growthic_our_work_image" value="<?php echo esc_attr($vals['our_work_image_id'] ?: $vals['our_work_image']); ?>" />
                    <div id="growthic_our_work_image_preview" class="growthic-media-preview-box" style="width:100%; aspect-ratio:1.31646; max-height:220px; border:1px dashed #cbd5e1; border-radius:8px; background:#f8fafc; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:10px;">
                        <?php if (!empty($vals['our_work_image'])): ?>
                            <img src="<?php echo esc_url($vals['our_work_image']); ?>" style="width:100%; height:100%; object-fit:cover; display:block;" />
                        <?php else: ?>
                            <span style="font-size:12px; color:#94a3b8;"><?php _e('No separate Our Work image set', 'growthic'); ?></span>
                        <?php endif; ?>
                    </div>
                    <div style="display:flex; gap:8px;">
                        <button type="button" class="button growthic-upload-media" data-target-input="#growthic_our_work_image_val" data-target-preview="#growthic_our_work_image_preview"><?php _e('Choose Our Work Thumbnail', 'growthic'); ?></button>
                        <button type="button" class="button-link growthic-clear-media" data-target-input="#growthic_our_work_image_val" data-target-preview="#growthic_our_work_image_preview" style="color:#b32d2e;"><?php _e('Remove', 'growthic'); ?></button>
                    </div>
                    <p style="font-size:11.5px; color:#64748b; margin:8px 0 0; line-height:1.4;">
                        <?php _e('With Full WP Source OFF, leaving this empty uses the curated Our Work thumbnail in code. Clicking Remove clears the link without deleting the file from Media Library.', 'growthic'); ?>
                    </p>
                </div>
            </div>
        </div>
        <?php
    }

    private function render_media_picker_field($name, $label, $raw_val, $preview_shape = 'landscape', $note = '') {
        $url = self::resolve_attachment_or_url($raw_val);
        $val_attr = is_numeric($raw_val) && (int) $raw_val > 0 ? (int) $raw_val : $url;
        $uid = 'growthic_mp_' . preg_replace('/[^a-zA-Z0-9_]/', '_', $name) . '_' . wp_rand(100, 999);
        $style = $preview_shape === 'square'
            ? 'width:76px; height:76px; border-radius:8px;'
            : 'width:160px; height:100px; border-radius:8px;';
        ?>
        <div class="growthic-media-field" style="display:flex; align-items:center; gap:12px; margin-top:4px;">
            <input type="hidden" id="<?php echo esc_attr($uid); ?>_val" name="<?php echo esc_attr($name); ?>" value="<?php echo esc_attr($val_attr); ?>" />
            <div id="<?php echo esc_attr($uid); ?>_preview" style="<?php echo esc_attr($style); ?> border:1px dashed #cbd5e1; background:#f8fafc; overflow:hidden; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                <?php if ($url): ?>
                    <img src="<?php echo esc_url($url); ?>" style="width:100%; height:100%; object-fit:contain; display:block;" />
                <?php else: ?>
                    <span style="font-size:11px; color:#94a3b8; text-align:center; padding:4px;"><?php esc_html_e('No image', 'growthic'); ?></span>
                <?php endif; ?>
            </div>
            <div>
                <div style="font-size:12px; font-weight:600; color:#334155; margin-bottom:6px;"><?php echo esc_html($label); ?></div>
                <button type="button" class="button growthic-upload-media" data-target-input="#<?php echo esc_attr($uid); ?>_val" data-target-preview="#<?php echo esc_attr($uid); ?>_preview"><?php esc_html_e('Choose Image', 'growthic'); ?></button>
                <button type="button" class="button-link growthic-clear-media" data-target-input="#<?php echo esc_attr($uid); ?>_val" data-target-preview="#<?php echo esc_attr($uid); ?>_preview" style="color:#b32d2e; margin-left:6px;"><?php esc_html_e('Remove', 'growthic'); ?></button>
                <?php if ($note !== ''): ?>
                    <p style="font-size:11.5px; color:#64748b; margin:6px 0 0; line-height:1.35;"><?php echo esc_html($note); ?></p>
                <?php endif; ?>
            </div>
        </div>
        <?php
    }

    public function render_content_metabox($post) {
        wp_nonce_field('growthic_save_case_study_content', 'growthic_case_study_content_nonce');
        $d = self::get_case_study_data($post->ID, false);
        $aliases_str = isset($d['aliases']) && is_array($d['aliases']) ? implode(', ', $d['aliases']) : '';
        $categories_str = isset($d['categories']) && is_array($d['categories']) ? implode(', ', $d['categories']) : '';
        ?>
        <style>
            .growthic-cs-tabs { display:flex; flex-wrap:wrap; gap:6px; border-bottom:1px solid #dcdcde; padding-bottom:10px; margin-bottom:16px; }
            .growthic-cs-tab-btn { background:#f6f7f7; border:1px solid #dcdcde; border-radius:6px; padding:7px 12px; cursor:pointer; font-size:12.5px; font-weight:600; color:#1d2327; }
            .growthic-cs-tab-btn.is-active { background:#2e5ef0; border-color:#2e5ef0; color:#fff; }
            .growthic-cs-panel { display:none; }
            .growthic-cs-panel.is-active { display:block; }
            .growthic-cs-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px; margin-bottom:14px; }
            .growthic-cs-field label { display:block; font-weight:600; font-size:12.5px; margin-bottom:4px; color:#1e293b; }
            .growthic-cs-field input[type="text"], .growthic-cs-field input[type="number"], .growthic-cs-field textarea, .growthic-cs-field select { width:100%; }
            .growthic-repeater-row { border:1px solid #dcdcde; background:#fafafa; border-radius:8px; padding:12px; margin-bottom:10px; position:relative; }
            .growthic-row-remove { float:right; color:#b32d2e !important; text-decoration:none; }
        </style>

        <div class="growthic-cs-tabs" role="tablist">
            <button type="button" class="growthic-cs-tab-btn is-active" data-tab="hero">1. Hero &amp; Client</button>
            <button type="button" class="growthic-cs-tab-btn" data-tab="legacy">2. Legacy &amp; Quote</button>
            <button type="button" class="growthic-cs-tab-btn" data-tab="diagnosis">3. Challenge &amp; Objective</button>
            <button type="button" class="growthic-cs-tab-btn" data-tab="approach">4. Strategic Pillars</button>
            <button type="button" class="growthic-cs-tab-btn" data-tab="posts">5. Post Proof &amp; Buckets</button>
            <button type="button" class="growthic-cs-tab-btn" data-tab="results">6. Results &amp; Chart</button>
            <button type="button" class="growthic-cs-tab-btn" data-tab="beforeafter">7. Before/After &amp; Flywheel</button>
            <button type="button" class="growthic-cs-tab-btn" data-tab="social">8. Media &amp; Social Proof</button>
            <button type="button" class="growthic-cs-tab-btn" data-tab="seo">9. SEO &amp; Card</button>
        </div>

        <!-- TAB 1: HERO & CLIENT -->
        <div class="growthic-cs-panel is-active" data-panel="hero">
            <div class="growthic-cs-grid">
                <div class="growthic-cs-field">
                    <label>Hero Headline</label>
                    <input type="text" name="gcs[headline]" value="<?php echo esc_attr($d['headline']); ?>" />
                </div>
                <div class="growthic-cs-field">
                    <label>Primary Hero Metric (e.g. 30x, 200+, 979K+)</label>
                    <input type="text" name="gcs[hero_metric]" value="<?php echo esc_attr($d['hero_metric']); ?>" />
                </div>
                <div class="growthic-cs-field">
                    <label>Hero Metric Label</label>
                    <input type="text" name="gcs[hero_metric_label]" value="<?php echo esc_attr($d['hero_metric_label']); ?>" />
                </div>
                <div class="growthic-cs-field">
                    <label>Primary Category</label>
                    <input type="text" name="gcs[category]" value="<?php echo esc_attr($d['category']); ?>" />
                </div>
                <div class="growthic-cs-field">
                    <label>Categories (comma-separated)</label>
                    <input type="text" name="gcs_categories" value="<?php echo esc_attr($categories_str); ?>" placeholder="Personal Branding, Content Strategy" />
                </div>
                <div class="growthic-cs-field">
                    <label>Year</label>
                    <input type="text" name="gcs[year]" value="<?php echo esc_attr($d['year']); ?>" />
                </div>
                <div class="growthic-cs-field">
                    <label>Client Name</label>
                    <input type="text" name="gcs[client_name]" value="<?php echo esc_attr($d['client_name']); ?>" />
                </div>
                <div class="growthic-cs-field">
                    <label>Client Role</label>
                    <input type="text" name="gcs[client_role]" value="<?php echo esc_attr($d['client_role']); ?>" />
                </div>
                <div class="growthic-cs-field">
                    <label>Client Company</label>
                    <input type="text" name="gcs[client_company]" value="<?php echo esc_attr($d['client_company']); ?>" />
                </div>
                <div class="growthic-cs-field">
                    <label>URL Aliases (comma-separated, e.g. 65, kiwi-orm, gokiwi)</label>
                    <input type="text" name="gcs_aliases" value="<?php echo esc_attr($aliases_str); ?>" />
                </div>
            </div>
            <div class="growthic-cs-field" style="margin-bottom:14px;">
                <label>Subtitle / Overview</label>
                <textarea name="gcs[subtitle]" rows="2"><?php echo esc_textarea($d['subtitle']); ?></textarea>
            </div>
            <div class="growthic-cs-grid">
                <?php $this->render_media_picker_field('gcs[hero_image]', 'Detail Hero Cover Image', $d['hero_image'], 'landscape', __('With Full WP Source OFF, leaving this empty uses the curated hero image in code. With Full WP Source ON, Remove hides the hero image (does not delete from Media Library).', 'growthic')); ?>
                <?php $this->render_media_picker_field('gcs[client_avatar]', 'Client Avatar / Badge Photo', $d['client_avatar'], 'square'); ?>
                <?php $this->render_media_picker_field('gcs[company_logo]', 'Company Logo (Optional)', $d['company_logo'], 'square'); ?>
            </div>
        </div>

        <!-- TAB 2: LEGACY & QUOTE -->
        <div class="growthic-cs-panel" data-panel="legacy">
            <div class="growthic-cs-field" style="margin-bottom:14px;">
                <label>Strategic Pull Quote</label>
                <textarea name="gcs[quote]" rows="3"><?php echo esc_textarea($d['quote']); ?></textarea>
            </div>
            <h4>Legacy Background Stats</h4>
            <div id="gcs-legacy-list" data-repeater="legacy_stats">
                <?php foreach ($d['legacy_stats'] as $idx => $row): ?>
                    <div class="growthic-repeater-row">
                        <button type="button" class="button-link growthic-row-remove">Remove</button>
                        <div class="growthic-cs-grid">
                            <div class="growthic-cs-field"><label>Value</label><input type="text" name="gcs_legacy_stats[<?php echo (int) $idx; ?>][value]" value="<?php echo esc_attr($row['value'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Label</label><input type="text" name="gcs_legacy_stats[<?php echo (int) $idx; ?>][label]" value="<?php echo esc_attr($row['label'] ?? ''); ?>" /></div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
            <button type="button" class="button growthic-add-row" data-template="tpl-legacy-stat" data-target="#gcs-legacy-list">+ Add Legacy Stat</button>
        </div>

        <!-- TAB 3: CHALLENGE & OBJECTIVE -->
        <div class="growthic-cs-panel" data-panel="diagnosis">
            <div class="growthic-cs-grid">
                <div class="growthic-cs-field"><label>Challenge Title</label><input type="text" name="gcs[challenge_title]" value="<?php echo esc_attr($d['challenge_title']); ?>" /></div>
                <div class="growthic-cs-field"><label>Objective Title</label><input type="text" name="gcs[objective_title]" value="<?php echo esc_attr($d['objective_title']); ?>" /></div>
            </div>
            <div class="growthic-cs-grid">
                <div class="growthic-cs-field"><label>The Challenge Description</label><textarea name="gcs[challenge]" rows="4"><?php echo esc_textarea($d['challenge']); ?></textarea></div>
                <div class="growthic-cs-field"><label>The Objective Summary</label><textarea name="gcs[objective]" rows="4"><?php echo esc_textarea($d['objective']); ?></textarea></div>
            </div>
            <h4>Challenge Baseline Stats</h4>
            <div id="gcs-challenge-stats-list">
                <?php foreach ($d['challenge_stats'] as $idx => $row): ?>
                    <div class="growthic-repeater-row">
                        <button type="button" class="button-link growthic-row-remove">Remove</button>
                        <div class="growthic-cs-grid">
                            <div class="growthic-cs-field"><label>Number</label><input type="text" name="gcs_challenge_stats[<?php echo (int) $idx; ?>][value]" value="<?php echo esc_attr($row['value'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Label</label><input type="text" name="gcs_challenge_stats[<?php echo (int) $idx; ?>][label]" value="<?php echo esc_attr($row['label'] ?? ''); ?>" /></div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
            <button type="button" class="button growthic-add-row" data-template="tpl-challenge-stat" data-target="#gcs-challenge-stats-list" style="margin-bottom:14px;">+ Add Baseline Stat</button>

            <h4>Objective Bullets</h4>
            <div id="gcs-obj-bullets-list">
                <?php foreach ($d['objective_bullets'] as $idx => $bullet): ?>
                    <div class="growthic-repeater-row">
                        <button type="button" class="button-link growthic-row-remove">Remove</button>
                        <div class="growthic-cs-field"><label>Bullet Point</label><input type="text" name="gcs_objective_bullets[]" value="<?php echo esc_attr($bullet); ?>" /></div>
                    </div>
                <?php endforeach; ?>
            </div>
            <button type="button" class="button growthic-add-row" data-template="tpl-obj-bullet" data-target="#gcs-obj-bullets-list">+ Add Objective Bullet</button>
        </div>

        <!-- TAB 4: STRATEGIC PILLARS -->
        <div class="growthic-cs-panel" data-panel="approach">
            <div class="growthic-cs-grid">
                <div class="growthic-cs-field"><label>Approach Section Title</label><input type="text" name="gcs[approach_title]" value="<?php echo esc_attr($d['approach_title']); ?>" /></div>
                <div class="growthic-cs-field"><label>Approach Subtitle (Optional)</label><input type="text" name="gcs[approach_description]" value="<?php echo esc_attr($d['approach_description']); ?>" /></div>
            </div>
            <h4>Pillars</h4>
            <div id="gcs-pillars-list">
                <?php foreach ($d['approach_pillars'] as $idx => $row): ?>
                    <div class="growthic-repeater-row">
                        <button type="button" class="button-link growthic-row-remove">Remove</button>
                        <div class="growthic-cs-grid">
                            <div class="growthic-cs-field"><label>Step Number (e.g. 01)</label><input type="text" name="gcs_pillars[<?php echo (int) $idx; ?>][number]" value="<?php echo esc_attr($row['number'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Pillar Title</label><input type="text" name="gcs_pillars[<?php echo (int) $idx; ?>][title]" value="<?php echo esc_attr($row['title'] ?? ''); ?>" /></div>
                        </div>
                        <div class="growthic-cs-field"><label>Description</label><textarea name="gcs_pillars[<?php echo (int) $idx; ?>][description]" rows="2"><?php echo esc_textarea($row['description'] ?? ''); ?></textarea></div>
                    </div>
                <?php endforeach; ?>
            </div>
            <button type="button" class="button growthic-add-row" data-template="tpl-pillar" data-target="#gcs-pillars-list">+ Add Strategic Pillar</button>
        </div>

        <!-- TAB 5: POST PROOF & BUCKETS -->
        <div class="growthic-cs-panel" data-panel="posts">
            <div class="growthic-cs-grid">
                <div class="growthic-cs-field"><label>Section Eyebrow</label><input type="text" name="gcs[post_proof_eyebrow]" value="<?php echo esc_attr($d['post_proof_eyebrow']); ?>" /></div>
                <div class="growthic-cs-field"><label>Section Title</label><input type="text" name="gcs[post_proof_title]" value="<?php echo esc_attr($d['post_proof_title']); ?>" /></div>
            </div>
            <div class="growthic-cs-field" style="margin-bottom:14px;">
                <label>Section Subtitle</label>
                <textarea name="gcs[post_proof_subtitle]" rows="2"><?php echo esc_textarea($d['post_proof_subtitle']); ?></textarea>
            </div>
            <h4>Post Screenshots &amp; Examples</h4>
            <div id="gcs-posts-list">
                <?php foreach ($d['post_screenshots'] as $idx => $row): ?>
                    <div class="growthic-repeater-row">
                        <button type="button" class="button-link growthic-row-remove">Remove Post</button>
                        <div class="growthic-cs-grid">
                            <div class="growthic-cs-field"><label>Title</label><input type="text" name="gcs_posts[<?php echo (int) $idx; ?>][title]" value="<?php echo esc_attr($row['title'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Bucket Tag</label><input type="text" name="gcs_posts[<?php echo (int) $idx; ?>][bucket]" value="<?php echo esc_attr($row['bucket'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Metric Pill (Optional)</label><input type="text" name="gcs_posts[<?php echo (int) $idx; ?>][metric]" value="<?php echo esc_attr($row['metric'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Impressions (Optional)</label><input type="text" name="gcs_posts[<?php echo (int) $idx; ?>][impressions]" value="<?php echo esc_attr($row['impressions'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Comments (Optional)</label><input type="text" name="gcs_posts[<?php echo (int) $idx; ?>][comments]" value="<?php echo esc_attr($row['comments'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Reposts (Optional)</label><input type="text" name="gcs_posts[<?php echo (int) $idx; ?>][reposts]" value="<?php echo esc_attr($row['reposts'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field">
                                <label>Image Fit</label>
                                <select name="gcs_posts[<?php echo (int) $idx; ?>][fit]">
                                    <option value="cover" <?php selected(($row['fit'] ?? ''), 'cover'); ?>>Cover (16:10 crop)</option>
                                    <option value="contain" <?php selected(($row['fit'] ?? ''), 'contain'); ?>>Contain (full screenshot)</option>
                                </select>
                            </div>
                        </div>
                        <?php $this->render_media_picker_field("gcs_posts[" . (int) $idx . "][image]", 'Post Screenshot Image', $row['image'] ?? ''); ?>
                    </div>
                <?php endforeach; ?>
            </div>
            <button type="button" class="button growthic-add-row" data-template="tpl-post-item" data-target="#gcs-posts-list">+ Add Post Proof Card</button>
        </div>

        <!-- TAB 6: RESULTS & CHART -->
        <div class="growthic-cs-panel" data-panel="results">
            <div style="margin-bottom:16px;">
                <?php $this->render_media_picker_field('gcs[analytics_screenshot]', 'Verified Analytics Dashboard Screenshot', $d['analytics_screenshot']); ?>
            </div>
            <h4>Result Bento Stats</h4>
            <div id="gcs-results-list">
                <?php foreach ($d['results_stats'] as $idx => $row): ?>
                    <div class="growthic-repeater-row">
                        <button type="button" class="button-link growthic-row-remove">Remove</button>
                        <div class="growthic-cs-grid">
                            <div class="growthic-cs-field"><label>Number / Value</label><input type="text" name="gcs_results[<?php echo (int) $idx; ?>][value]" value="<?php echo esc_attr($row['value'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Label</label><input type="text" name="gcs_results[<?php echo (int) $idx; ?>][label]" value="<?php echo esc_attr($row['label'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Subtext</label><input type="text" name="gcs_results[<?php echo (int) $idx; ?>][subtext]" value="<?php echo esc_attr($row['subtext'] ?? ''); ?>" /></div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
            <button type="button" class="button growthic-add-row" data-template="tpl-result-stat" data-target="#gcs-results-list" style="margin-bottom:16px;">+ Add Result Metric</button>

            <h4>Interactive Trajectory Chart</h4>
            <div class="growthic-cs-grid">
                <div class="growthic-cs-field"><label>Chart Title</label><input type="text" name="gcs[chart_title]" value="<?php echo esc_attr($d['chart_title']); ?>" /></div>
                <div class="growthic-cs-field"><label>Chart Subtitle</label><input type="text" name="gcs[chart_subtitle]" value="<?php echo esc_attr($d['chart_subtitle']); ?>" /></div>
            </div>
            <div id="gcs-chart-list">
                <?php foreach ($d['chart_points'] as $idx => $pt): ?>
                    <div class="growthic-repeater-row">
                        <button type="button" class="button-link growthic-row-remove">Remove</button>
                        <div class="growthic-cs-grid">
                            <div class="growthic-cs-field"><label>Month / Period</label><input type="text" name="gcs_chart[<?php echo (int) $idx; ?>][month]" value="<?php echo esc_attr($pt['month'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Numeric Value</label><input type="number" step="any" name="gcs_chart[<?php echo (int) $idx; ?>][value]" value="<?php echo esc_attr($pt['value'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Milestone Label (Optional)</label><input type="text" name="gcs_chart[<?php echo (int) $idx; ?>][label]" value="<?php echo esc_attr($pt['label'] ?? ''); ?>" /></div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
            <button type="button" class="button growthic-add-row" data-template="tpl-chart-point" data-target="#gcs-chart-list">+ Add Chart Point</button>
        </div>

        <!-- TAB 7: BEFORE / AFTER & FLYWHEEL -->
        <div class="growthic-cs-panel" data-panel="beforeafter">
            <div class="growthic-cs-grid" style="margin-bottom:14px;">
                <div><?php $this->render_media_picker_field('gcs[before_after_image]', 'Visual Comparison Image (Optional)', $d['before_after_image']); ?></div>
                <div class="growthic-cs-field"><label>Visual Comparison Caption</label><textarea name="gcs[before_after_caption]" rows="3"><?php echo esc_textarea($d['before_after_caption']); ?></textarea></div>
            </div>
            <h4>Before vs. After Rows</h4>
            <div id="gcs-ba-list">
                <?php foreach ($d['before_after'] as $idx => $row): ?>
                    <div class="growthic-repeater-row">
                        <button type="button" class="button-link growthic-row-remove">Remove</button>
                        <div class="growthic-cs-grid">
                            <div class="growthic-cs-field"><label>Dimension / Metric</label><input type="text" name="gcs_before_after[<?php echo (int) $idx; ?>][metric]" value="<?php echo esc_attr($row['metric'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Before</label><input type="text" name="gcs_before_after[<?php echo (int) $idx; ?>][before]" value="<?php echo esc_attr($row['before'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>After Growthic</label><input type="text" name="gcs_before_after[<?php echo (int) $idx; ?>][after]" value="<?php echo esc_attr($row['after'] ?? ''); ?>" /></div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
            <button type="button" class="button growthic-add-row" data-template="tpl-before-after" data-target="#gcs-ba-list" style="margin-bottom:16px;">+ Add Comparison Row</button>

            <h4>Transformation Flywheel Steps</h4>
            <div id="gcs-flywheel-list">
                <?php foreach ($d['transformation_steps'] as $idx => $row): ?>
                    <div class="growthic-repeater-row">
                        <button type="button" class="button-link growthic-row-remove">Remove</button>
                        <div class="growthic-cs-grid">
                            <div class="growthic-cs-field"><label>Step #</label><input type="text" name="gcs_steps[<?php echo (int) $idx; ?>][step]" value="<?php echo esc_attr($row['step'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Step Title</label><input type="text" name="gcs_steps[<?php echo (int) $idx; ?>][title]" value="<?php echo esc_attr($row['title'] ?? ''); ?>" /></div>
                        </div>
                        <div class="growthic-cs-field"><label>Step Description</label><textarea name="gcs_steps[<?php echo (int) $idx; ?>][description]" rows="2"><?php echo esc_textarea($row['description'] ?? ''); ?></textarea></div>
                    </div>
                <?php endforeach; ?>
            </div>
            <button type="button" class="button growthic-add-row" data-template="tpl-step-item" data-target="#gcs-flywheel-list">+ Add Flywheel Step</button>
        </div>

        <!-- TAB 8: MEDIA & SOCIAL PROOF -->
        <div class="growthic-cs-panel" data-panel="social">
            <h4>Podcasts / Media Panels</h4>
            <div class="growthic-cs-grid">
                <div class="growthic-cs-field"><label>Media Section Title</label><input type="text" name="gcs[podcast_title]" value="<?php echo esc_attr($d['podcast_title']); ?>" /></div>
                <div class="growthic-cs-field"><label>Media Section Description</label><input type="text" name="gcs[podcast_description]" value="<?php echo esc_attr($d['podcast_description']); ?>" /></div>
            </div>
            <div id="gcs-podcasts-list">
                <?php foreach ($d['podcast_covers'] as $idx => $row): ?>
                    <div class="growthic-repeater-row">
                        <button type="button" class="button-link growthic-row-remove">Remove</button>
                        <div class="growthic-cs-grid">
                            <div class="growthic-cs-field"><label>Episode / Tag</label><input type="text" name="gcs_podcasts[<?php echo (int) $idx; ?>][episode]" value="<?php echo esc_attr($row['episode'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Title</label><input type="text" name="gcs_podcasts[<?php echo (int) $idx; ?>][title]" value="<?php echo esc_attr($row['title'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Guest / Summary</label><input type="text" name="gcs_podcasts[<?php echo (int) $idx; ?>][guest]" value="<?php echo esc_attr($row['guest'] ?? ''); ?>" /></div>
                        </div>
                        <?php $this->render_media_picker_field("gcs_podcasts[" . (int) $idx . "][image]", 'Cover / Photo', $row['image'] ?? ''); ?>
                    </div>
                <?php endforeach; ?>
            </div>
            <button type="button" class="button growthic-add-row" data-template="tpl-podcast-item" data-target="#gcs-podcasts-list" style="margin-bottom:16px;">+ Add Media / Podcast Card</button>

            <h4>Speaking &amp; Event Photos</h4>
            <div class="growthic-cs-grid">
                <div class="growthic-cs-field"><label>Speaking Title</label><input type="text" name="gcs[speaking_title]" value="<?php echo esc_attr($d['speaking_title']); ?>" /></div>
                <div class="growthic-cs-field"><label>Speaking Description</label><input type="text" name="gcs[speaking_description]" value="<?php echo esc_attr($d['speaking_description']); ?>" /></div>
            </div>
            <div id="gcs-speaking-list">
                <?php foreach ($d['speaking_photos'] as $idx => $photo): ?>
                    <div class="growthic-repeater-row">
                        <button type="button" class="button-link growthic-row-remove">Remove Photo</button>
                        <?php $this->render_media_picker_field('gcs_speaking_photos[]', 'Speaking / Stage Photo', $photo); ?>
                    </div>
                <?php endforeach; ?>
            </div>
            <button type="button" class="button growthic-add-row" data-template="tpl-speaking-photo" data-target="#gcs-speaking-list" style="margin-bottom:16px;">+ Add Speaking Photo</button>

            <h4>Peer &amp; Executive Comments</h4>
            <div class="growthic-cs-grid">
                <div class="growthic-cs-field"><label>Comments Title</label><input type="text" name="gcs[social_comments_title]" value="<?php echo esc_attr($d['social_comments_title']); ?>" /></div>
                <div class="growthic-cs-field"><label>Comments Description</label><input type="text" name="gcs[social_comments_description]" value="<?php echo esc_attr($d['social_comments_description']); ?>" /></div>
            </div>
            <div id="gcs-comments-list">
                <?php foreach ($d['social_comments'] as $idx => $cm): ?>
                    <div class="growthic-repeater-row">
                        <button type="button" class="button-link growthic-row-remove">Remove</button>
                        <div class="growthic-cs-grid">
                            <div class="growthic-cs-field"><label>Author</label><input type="text" name="gcs_comments[<?php echo (int) $idx; ?>][author]" value="<?php echo esc_attr($cm['author'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Role / Company</label><input type="text" name="gcs_comments[<?php echo (int) $idx; ?>][role]" value="<?php echo esc_attr($cm['role'] ?? ''); ?>" /></div>
                            <div class="growthic-cs-field"><label>Likes (Optional)</label><input type="text" name="gcs_comments[<?php echo (int) $idx; ?>][likes]" value="<?php echo esc_attr($cm['likes'] ?? ''); ?>" /></div>
                        </div>
                        <div class="growthic-cs-field"><label>Comment</label><textarea name="gcs_comments[<?php echo (int) $idx; ?>][comment]" rows="2"><?php echo esc_textarea($cm['comment'] ?? ''); ?></textarea></div>
                    </div>
                <?php endforeach; ?>
            </div>
            <button type="button" class="button growthic-add-row" data-template="tpl-comment-item" data-target="#gcs-comments-list" style="margin-bottom:16px;">+ Add Peer Comment</button>

            <h4>Standalone Testimonial Callout (Optional)</h4>
            <div class="growthic-cs-grid">
                <div class="growthic-cs-field"><label>Testimonial Quote</label><textarea name="gcs[testimonial_quote]" rows="2"><?php echo esc_textarea($d['testimonial_quote']); ?></textarea></div>
                <div class="growthic-cs-field"><label>Testimonial Author</label><input type="text" name="gcs[testimonial_author]" value="<?php echo esc_attr($d['testimonial_author']); ?>" /></div>
            </div>
        </div>

        <!-- TAB 9: SEO & CARD -->
        <div class="growthic-cs-panel" data-panel="seo">
            <div class="growthic-cs-grid">
                <div class="growthic-cs-field"><label>SEO Title Override</label><input type="text" name="gcs[seo_title]" value="<?php echo esc_attr($d['seo_title']); ?>" /></div>
                <div class="growthic-cs-field"><label>Homepage Card Accent Color (Optional hex, e.g. #0c287a)</label><input type="text" name="gcs[card_bg_color]" value="<?php echo esc_attr($d['card_bg_color']); ?>" /></div>
            </div>
            <div class="growthic-cs-field" style="margin-bottom:12px;">
                <label>Meta Description Override</label>
                <textarea name="gcs[seo_description]" rows="3"><?php echo esc_textarea($d['seo_description']); ?></textarea>
            </div>
            <div style="margin-bottom:12px;">
                <?php $this->render_media_picker_field('gcs[seo_image]', 'Social Share Image (1200x630)', $d['seo_image']); ?>
            </div>
            <label style="display:flex; align-items:center; gap:8px;">
                <input type="checkbox" name="gcs_seo_noindex" value="1" <?php checked(!empty($d['seo_noindex']), true); ?> />
                <strong><?php _e('Hide from Google Search (noindex)', 'growthic'); ?></strong>
            </label>
        </div>

        <!-- REPEATER ROW TEMPLATES -->
        <template id="tpl-legacy-stat">
            <div class="growthic-repeater-row">
                <button type="button" class="button-link growthic-row-remove">Remove</button>
                <div class="growthic-cs-grid">
                    <div class="growthic-cs-field"><label>Value</label><input type="text" name="gcs_legacy_stats[__IDX__][value]" value="" /></div>
                    <div class="growthic-cs-field"><label>Label</label><input type="text" name="gcs_legacy_stats[__IDX__][label]" value="" /></div>
                </div>
            </div>
        </template>
        <template id="tpl-challenge-stat">
            <div class="growthic-repeater-row">
                <button type="button" class="button-link growthic-row-remove">Remove</button>
                <div class="growthic-cs-grid">
                    <div class="growthic-cs-field"><label>Number</label><input type="text" name="gcs_challenge_stats[__IDX__][value]" value="" /></div>
                    <div class="growthic-cs-field"><label>Label</label><input type="text" name="gcs_challenge_stats[__IDX__][label]" value="" /></div>
                </div>
            </div>
        </template>
        <template id="tpl-obj-bullet">
            <div class="growthic-repeater-row">
                <button type="button" class="button-link growthic-row-remove">Remove</button>
                <div class="growthic-cs-field"><label>Bullet Point</label><input type="text" name="gcs_objective_bullets[]" value="" /></div>
            </div>
        </template>
        <template id="tpl-pillar">
            <div class="growthic-repeater-row">
                <button type="button" class="button-link growthic-row-remove">Remove</button>
                <div class="growthic-cs-grid">
                    <div class="growthic-cs-field"><label>Step Number</label><input type="text" name="gcs_pillars[__IDX__][number]" value="" /></div>
                    <div class="growthic-cs-field"><label>Pillar Title</label><input type="text" name="gcs_pillars[__IDX__][title]" value="" /></div>
                </div>
                <div class="growthic-cs-field"><label>Description</label><textarea name="gcs_pillars[__IDX__][description]" rows="2"></textarea></div>
            </div>
        </template>
        <template id="tpl-post-item">
            <div class="growthic-repeater-row">
                <button type="button" class="button-link growthic-row-remove">Remove Post</button>
                <div class="growthic-cs-grid">
                    <div class="growthic-cs-field"><label>Title</label><input type="text" name="gcs_posts[__IDX__][title]" value="" /></div>
                    <div class="growthic-cs-field"><label>Bucket Tag</label><input type="text" name="gcs_posts[__IDX__][bucket]" value="" /></div>
                    <div class="growthic-cs-field"><label>Metric Pill</label><input type="text" name="gcs_posts[__IDX__][metric]" value="" /></div>
                    <div class="growthic-cs-field"><label>Impressions</label><input type="text" name="gcs_posts[__IDX__][impressions]" value="" /></div>
                    <div class="growthic-cs-field"><label>Comments</label><input type="text" name="gcs_posts[__IDX__][comments]" value="" /></div>
                    <div class="growthic-cs-field"><label>Reposts</label><input type="text" name="gcs_posts[__IDX__][reposts]" value="" /></div>
                    <div class="growthic-cs-field"><label>Image Fit</label><select name="gcs_posts[__IDX__][fit]"><option value="cover">Cover</option><option value="contain">Contain</option></select></div>
                </div>
                <div class="growthic-media-field" style="display:flex; align-items:center; gap:12px;">
                    <input type="hidden" id="gcs_dyn_post___IDX___val" name="gcs_posts[__IDX__][image]" value="" />
                    <div id="gcs_dyn_post___IDX___preview" style="width:160px; height:100px; border-radius:8px; border:1px dashed #cbd5e1; background:#f8fafc; overflow:hidden; display:flex; align-items:center; justify-content:center;"><span style="font-size:11px; color:#94a3b8;">No image</span></div>
                    <div>
                        <button type="button" class="button growthic-upload-media" data-target-input="#gcs_dyn_post___IDX___val" data-target-preview="#gcs_dyn_post___IDX___preview">Choose Image</button>
                        <button type="button" class="button-link growthic-clear-media" data-target-input="#gcs_dyn_post___IDX___val" data-target-preview="#gcs_dyn_post___IDX___preview" style="color:#b32d2e;">Remove</button>
                    </div>
                </div>
            </div>
        </template>
        <template id="tpl-result-stat">
            <div class="growthic-repeater-row">
                <button type="button" class="button-link growthic-row-remove">Remove</button>
                <div class="growthic-cs-grid">
                    <div class="growthic-cs-field"><label>Number / Value</label><input type="text" name="gcs_results[__IDX__][value]" value="" /></div>
                    <div class="growthic-cs-field"><label>Label</label><input type="text" name="gcs_results[__IDX__][label]" value="" /></div>
                    <div class="growthic-cs-field"><label>Subtext</label><input type="text" name="gcs_results[__IDX__][subtext]" value="" /></div>
                </div>
            </div>
        </template>
        <template id="tpl-chart-point">
            <div class="growthic-repeater-row">
                <button type="button" class="button-link growthic-row-remove">Remove</button>
                <div class="growthic-cs-grid">
                    <div class="growthic-cs-field"><label>Month / Period</label><input type="text" name="gcs_chart[__IDX__][month]" value="" /></div>
                    <div class="growthic-cs-field"><label>Numeric Value</label><input type="number" step="any" name="gcs_chart[__IDX__][value]" value="" /></div>
                    <div class="growthic-cs-field"><label>Milestone Label</label><input type="text" name="gcs_chart[__IDX__][label]" value="" /></div>
                </div>
            </div>
        </template>
        <template id="tpl-before-after">
            <div class="growthic-repeater-row">
                <button type="button" class="button-link growthic-row-remove">Remove</button>
                <div class="growthic-cs-grid">
                    <div class="growthic-cs-field"><label>Dimension / Metric</label><input type="text" name="gcs_before_after[__IDX__][metric]" value="" /></div>
                    <div class="growthic-cs-field"><label>Before</label><input type="text" name="gcs_before_after[__IDX__][before]" value="" /></div>
                    <div class="growthic-cs-field"><label>After Growthic</label><input type="text" name="gcs_before_after[__IDX__][after]" value="" /></div>
                </div>
            </div>
        </template>
        <template id="tpl-step-item">
            <div class="growthic-repeater-row">
                <button type="button" class="button-link growthic-row-remove">Remove</button>
                <div class="growthic-cs-grid">
                    <div class="growthic-cs-field"><label>Step #</label><input type="text" name="gcs_steps[__IDX__][step]" value="" /></div>
                    <div class="growthic-cs-field"><label>Step Title</label><input type="text" name="gcs_steps[__IDX__][title]" value="" /></div>
                </div>
                <div class="growthic-cs-field"><label>Step Description</label><textarea name="gcs_steps[__IDX__][description]" rows="2"></textarea></div>
            </div>
        </template>
        <template id="tpl-podcast-item">
            <div class="growthic-repeater-row">
                <button type="button" class="button-link growthic-row-remove">Remove</button>
                <div class="growthic-cs-grid">
                    <div class="growthic-cs-field"><label>Episode / Tag</label><input type="text" name="gcs_podcasts[__IDX__][episode]" value="" /></div>
                    <div class="growthic-cs-field"><label>Title</label><input type="text" name="gcs_podcasts[__IDX__][title]" value="" /></div>
                    <div class="growthic-cs-field"><label>Guest / Summary</label><input type="text" name="gcs_podcasts[__IDX__][guest]" value="" /></div>
                </div>
                <div class="growthic-media-field" style="display:flex; align-items:center; gap:12px;">
                    <input type="hidden" id="gcs_dyn_pod___IDX___val" name="gcs_podcasts[__IDX__][image]" value="" />
                    <div id="gcs_dyn_pod___IDX___preview" style="width:160px; height:100px; border-radius:8px; border:1px dashed #cbd5e1; background:#f8fafc; overflow:hidden; display:flex; align-items:center; justify-content:center;"><span style="font-size:11px; color:#94a3b8;">No image</span></div>
                    <div>
                        <button type="button" class="button growthic-upload-media" data-target-input="#gcs_dyn_pod___IDX___val" data-target-preview="#gcs_dyn_pod___IDX___preview">Choose Image</button>
                        <button type="button" class="button-link growthic-clear-media" data-target-input="#gcs_dyn_pod___IDX___val" data-target-preview="#gcs_dyn_pod___IDX___preview" style="color:#b32d2e;">Remove</button>
                    </div>
                </div>
            </div>
        </template>
        <template id="tpl-speaking-photo">
            <div class="growthic-repeater-row">
                <button type="button" class="button-link growthic-row-remove">Remove Photo</button>
                <div class="growthic-media-field" style="display:flex; align-items:center; gap:12px;">
                    <input type="hidden" id="gcs_dyn_spk___IDX___val" name="gcs_speaking_photos[]" value="" />
                    <div id="gcs_dyn_spk___IDX___preview" style="width:160px; height:100px; border-radius:8px; border:1px dashed #cbd5e1; background:#f8fafc; overflow:hidden; display:flex; align-items:center; justify-content:center;"><span style="font-size:11px; color:#94a3b8;">No image</span></div>
                    <div>
                        <button type="button" class="button growthic-upload-media" data-target-input="#gcs_dyn_spk___IDX___val" data-target-preview="#gcs_dyn_spk___IDX___preview">Choose Image</button>
                        <button type="button" class="button-link growthic-clear-media" data-target-input="#gcs_dyn_spk___IDX___val" data-target-preview="#gcs_dyn_spk___IDX___preview" style="color:#b32d2e;">Remove</button>
                    </div>
                </div>
            </div>
        </template>
        <template id="tpl-comment-item">
            <div class="growthic-repeater-row">
                <button type="button" class="button-link growthic-row-remove">Remove</button>
                <div class="growthic-cs-grid">
                    <div class="growthic-cs-field"><label>Author</label><input type="text" name="gcs_comments[__IDX__][author]" value="" /></div>
                    <div class="growthic-cs-field"><label>Role / Company</label><input type="text" name="gcs_comments[__IDX__][role]" value="" /></div>
                    <div class="growthic-cs-field"><label>Likes (Optional)</label><input type="text" name="gcs_comments[__IDX__][likes]" value="" /></div>
                </div>
                <div class="growthic-cs-field"><label>Comment</label><textarea name="gcs_comments[__IDX__][comment]" rows="2"></textarea></div>
            </div>
        </template>

        <script>
        (function($){
            var dynCounter = 500;
            $(document).on('click', '.growthic-cs-tab-btn', function(){
                var tab = $(this).data('tab');
                $('.growthic-cs-tab-btn').removeClass('is-active');
                $(this).addClass('is-active');
                $('.growthic-cs-panel').removeClass('is-active');
                $('.growthic-cs-panel[data-panel="' + tab + '"]').addClass('is-active');
            });
            $(document).on('click', '.growthic-add-row', function(){
                var tpl = document.getElementById($(this).data('template'));
                var target = $($(this).data('target'));
                if (!tpl || !target.length) return;
                dynCounter++;
                var html = tpl.innerHTML.replace(/__IDX__/g, String(dynCounter));
                target.append(html);
            });
            $(document).on('click', '.growthic-row-remove', function(e){
                e.preventDefault();
                $(this).closest('.growthic-repeater-row').remove();
            });
            $(document).on('click', '.growthic-upload-media', function(e){
                e.preventDefault();
                var btn = $(this);
                var input = $(btn.data('target-input'));
                var preview = $(btn.data('target-preview'));
                var frame = wp.media({ title: 'Select Image', button: { text: 'Use image' }, multiple: false });
                frame.on('select', function(){
                    var att = frame.state().get('selection').first().toJSON();
                    input.val(att.id || att.url);
                    preview.html('<img src="' + att.url + '" style="width:100%; height:100%; object-fit:contain; display:block;" />');
                });
                frame.open();
            });
            $(document).on('click', '.growthic-clear-media', function(e){
                e.preventDefault();
                var btn = $(this);
                $(btn.data('target-input')).val('');
                $(btn.data('target-preview')).html('<span style="font-size:11px; color:#94a3b8;">No image</span>');
            });
        })(jQuery);
        </script>
        <?php
    }

    private static function sanitize_text($val) {
        return sanitize_text_field((string) $val);
    }

    private static function sanitize_multiline($val) {
        return sanitize_textarea_field((string) $val);
    }

    private static function sanitize_media_ref($val) {
        $v = trim((string) $val);
        if ($v === '') return '';
        if (ctype_digit($v)) return (int) $v;
        return esc_url_raw($v);
    }

    public function save_placement_metabox($post_id, $post) {
        if (!isset($_POST['growthic_case_study_placement_nonce']) || !wp_verify_nonce($_POST['growthic_case_study_placement_nonce'], 'growthic_save_case_study_placement')) {
            return;
        }
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
        if (!current_user_can('edit_post', $post_id)) return;

        $use_wp = isset($_POST['growthic_use_wp_full_source']) ? '1' : '0';
        $show = isset($_POST['growthic_show_on_homepage']) ? '1' : '0';
        $order = isset($_POST['growthic_homepage_order']) ? max(1, absint($_POST['growthic_homepage_order'])) : 10;

        $hp_img_raw = isset($_POST['growthic_homepage_image']) ? wp_unslash($_POST['growthic_homepage_image']) : '';
        $hp_img = is_numeric($hp_img_raw) ? (string) absint($hp_img_raw) : esc_url_raw($hp_img_raw);

        $ow_img_raw = isset($_POST['growthic_our_work_image']) ? wp_unslash($_POST['growthic_our_work_image']) : '';
        $ow_img = is_numeric($ow_img_raw) ? (string) absint($ow_img_raw) : esc_url_raw($ow_img_raw);

        update_post_meta($post_id, self::META_USE_WP_FULL_SOURCE, wp_slash($use_wp));
        update_post_meta($post_id, self::META_SHOW_ON_HOMEPAGE, wp_slash($show));
        update_post_meta($post_id, self::META_HOMEPAGE_ORDER, wp_slash((string) $order));
        update_post_meta($post_id, self::META_HOMEPAGE_IMAGE, wp_slash($hp_img));
        update_post_meta($post_id, self::META_OUR_WORK_IMAGE, wp_slash($ow_img));
    }

    public function save_content_metabox($post_id, $post) {
        if (!isset($_POST['growthic_case_study_content_nonce']) || !wp_verify_nonce($_POST['growthic_case_study_content_nonce'], 'growthic_save_case_study_content')) {
            return;
        }
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
        if (!current_user_can('edit_post', $post_id)) return;

        $raw_gcs = isset($_POST['gcs']) && is_array($_POST['gcs']) ? wp_unslash($_POST['gcs']) : [];
        $multiline_fields = [
            'subtitle', 'quote', 'challenge', 'objective', 'approach_description',
            'post_proof_subtitle', 'before_after_caption', 'speaking_description',
            'podcast_description', 'social_comments_description', 'testimonial_quote',
            'seo_description',
        ];
        $image_fields = [
            'hero_image', 'client_avatar', 'company_logo', 'analytics_screenshot', 'before_after_image', 'seo_image',
        ];

        $payload = self::get_case_study_data($post_id, false);
        foreach ($raw_gcs as $k => $v) {
            $key = sanitize_key((string) $k);
            if (in_array($key, $image_fields, true)) {
                $payload[$key] = self::sanitize_media_ref($v);
            } elseif (in_array($key, $multiline_fields, true)) {
                $payload[$key] = self::sanitize_multiline($v);
            } else {
                $payload[$key] = self::sanitize_text($v);
            }
        }
        $payload['solution'] = $payload['objective'] ?? '';
        $payload['seo_noindex'] = isset($_POST['gcs_seo_noindex']);

        $aliases_raw = self::sanitize_text(wp_unslash($_POST['gcs_aliases'] ?? ''));
        $payload['aliases'] = $aliases_raw !== ''
            ? array_values(array_filter(array_map('trim', explode(',', $aliases_raw))))
            : [];

        $cats_raw = self::sanitize_text(wp_unslash($_POST['gcs_categories'] ?? ''));
        $payload['categories'] = $cats_raw !== ''
            ? array_values(array_filter(array_map('trim', explode(',', $cats_raw))))
            : [];

        // Repeaters
        $legacy = [];
        foreach ((array) wp_unslash($_POST['gcs_legacy_stats'] ?? []) as $row) {
            if (!is_array($row)) continue;
            $val = self::sanitize_text($row['value'] ?? '');
            $lbl = self::sanitize_text($row['label'] ?? '');
            if ($val !== '' && $lbl !== '') $legacy[] = ['value' => $val, 'label' => $lbl];
        }
        $payload['legacy_stats'] = $legacy;

        $challenge_stats = [];
        foreach ((array) wp_unslash($_POST['gcs_challenge_stats'] ?? []) as $row) {
            if (!is_array($row)) continue;
            $val = self::sanitize_text($row['value'] ?? '');
            $lbl = self::sanitize_text($row['label'] ?? '');
            if ($val !== '' && $lbl !== '') $challenge_stats[] = ['value' => $val, 'label' => $lbl];
        }
        $payload['challenge_stats'] = $challenge_stats;

        $bullets = [];
        foreach ((array) wp_unslash($_POST['gcs_objective_bullets'] ?? []) as $b) {
            $txt = self::sanitize_text($b);
            if ($txt !== '') $bullets[] = $txt;
        }
        $payload['objective_bullets'] = $bullets;

        $pillars = [];
        foreach ((array) wp_unslash($_POST['gcs_pillars'] ?? []) as $row) {
            if (!is_array($row)) continue;
            $t = self::sanitize_text($row['title'] ?? '');
            $d = self::sanitize_multiline($row['description'] ?? '');
            $n = self::sanitize_text($row['number'] ?? '');
            if ($t !== '') $pillars[] = ['number' => $n, 'title' => $t, 'description' => $d];
        }
        $payload['approach_pillars'] = $pillars;

        $posts = [];
        foreach ((array) wp_unslash($_POST['gcs_posts'] ?? []) as $row) {
            if (!is_array($row)) continue;
            $t = self::sanitize_text($row['title'] ?? '');
            $b = self::sanitize_text($row['bucket'] ?? '');
            $img = self::sanitize_media_ref($row['image'] ?? '');
            if ($t === '' && $b === '' && $img === '') continue;
            $fit = ($row['fit'] ?? '') === 'contain' ? 'contain' : 'cover';
            $posts[] = [
                'title'       => $t,
                'bucket'      => $b,
                'metric'      => self::sanitize_text($row['metric'] ?? ''),
                'impressions' => self::sanitize_text($row['impressions'] ?? ''),
                'comments'    => self::sanitize_text($row['comments'] ?? ''),
                'reposts'     => self::sanitize_text($row['reposts'] ?? ''),
                'fit'         => $fit,
                'image'       => $img,
            ];
        }
        $payload['post_screenshots'] = $posts;

        $results = [];
        foreach ((array) wp_unslash($_POST['gcs_results'] ?? []) as $row) {
            if (!is_array($row)) continue;
            $v = self::sanitize_text($row['value'] ?? '');
            $l = self::sanitize_text($row['label'] ?? '');
            $s = self::sanitize_text($row['subtext'] ?? '');
            if ($v !== '' && $l !== '') $results[] = ['value' => $v, 'label' => $l, 'subtext' => $s];
        }
        $payload['results_stats'] = $results;

        $chart = [];
        foreach ((array) wp_unslash($_POST['gcs_chart'] ?? []) as $row) {
            if (!is_array($row)) continue;
            $m = self::sanitize_text($row['month'] ?? '');
            $val_str = trim((string) ($row['value'] ?? ''));
            if ($m !== '' && $val_str !== '' && is_numeric($val_str)) {
                $item = ['month' => $m, 'value' => (float) $val_str];
                $lbl = self::sanitize_text($row['label'] ?? '');
                if ($lbl !== '') $item['label'] = $lbl;
                $chart[] = $item;
            }
        }
        $payload['chart_points'] = $chart;

        $ba = [];
        foreach ((array) wp_unslash($_POST['gcs_before_after'] ?? []) as $row) {
            if (!is_array($row)) continue;
            $m = self::sanitize_text($row['metric'] ?? '');
            $b = self::sanitize_text($row['before'] ?? '');
            $a = self::sanitize_text($row['after'] ?? '');
            if ($m !== '' || $b !== '' || $a !== '') $ba[] = ['metric' => $m, 'before' => $b, 'after' => $a];
        }
        $payload['before_after'] = $ba;

        $steps = [];
        foreach ((array) wp_unslash($_POST['gcs_steps'] ?? []) as $row) {
            if (!is_array($row)) continue;
            $t = self::sanitize_text($row['title'] ?? '');
            $desc = self::sanitize_multiline($row['description'] ?? '');
            $s = self::sanitize_text($row['step'] ?? '');
            if ($t !== '' || $desc !== '') $steps[] = ['step' => $s, 'title' => $t, 'description' => $desc];
        }
        $payload['transformation_steps'] = $steps;

        $speaking = [];
        foreach ((array) wp_unslash($_POST['gcs_speaking_photos'] ?? []) as $p) {
            $ref = self::sanitize_media_ref($p);
            if ($ref !== '') $speaking[] = $ref;
        }
        $payload['speaking_photos'] = $speaking;

        $podcasts = [];
        foreach ((array) wp_unslash($_POST['gcs_podcasts'] ?? []) as $row) {
            if (!is_array($row)) continue;
            $t = self::sanitize_text($row['title'] ?? '');
            $img = self::sanitize_media_ref($row['image'] ?? '');
            if ($t !== '' || $img !== '') {
                $podcasts[] = [
                    'episode' => self::sanitize_text($row['episode'] ?? ''),
                    'title'   => $t,
                    'guest'   => self::sanitize_text($row['guest'] ?? ''),
                    'image'   => $img,
                ];
            }
        }
        $payload['podcast_covers'] = $podcasts;

        $comments = [];
        foreach ((array) wp_unslash($_POST['gcs_comments'] ?? []) as $row) {
            if (!is_array($row)) continue;
            $a = self::sanitize_text($row['author'] ?? '');
            $c = self::sanitize_multiline($row['comment'] ?? '');
            if ($a !== '' || $c !== '') {
                $comments[] = [
                    'author'  => $a,
                    'role'    => self::sanitize_text($row['role'] ?? ''),
                    'likes'   => self::sanitize_text($row['likes'] ?? ''),
                    'comment' => $c,
                ];
            }
        }
        $payload['social_comments'] = $comments;

        self::persist_case_study_payload($post_id, $payload);

        // Keep Featured Image in sync with hero_image (clearing without deleting Media Library file)
        $hero_ref = $payload['hero_image'] ?? '';
        if (is_numeric($hero_ref) && (int) $hero_ref > 0) {
            set_post_thumbnail($post_id, (int) $hero_ref);
        } elseif ($hero_ref === '') {
            delete_post_thumbnail($post_id);
        }
    }

    /**
     * Persists structured Case Study payload cleanly using wp_slash() so quotes, backslashes, ₹ and dashes survive DB saves.
     */
    public static function persist_case_study_payload($post_id, $payload) {
        $json = wp_json_encode($payload, JSON_UNESCAPED_UNICODE);
        if ($json !== false) {
            update_post_meta($post_id, self::META_CASE_STUDY_DATA, wp_slash($json));
        }

        // Sync Yoast SEO meta cleanly if present so WordPress Yoast panel mirrors imported/edited values
        if (!empty($payload['seo_title'])) {
            update_post_meta($post_id, '_yoast_wpseo_title', wp_slash((string) $payload['seo_title']));
            update_post_meta($post_id, '_yoast_wpseo_opengraph-title', wp_slash((string) $payload['seo_title']));
        }
        if (!empty($payload['seo_description'])) {
            update_post_meta($post_id, '_yoast_wpseo_metadesc', wp_slash((string) $payload['seo_description']));
            update_post_meta($post_id, '_yoast_wpseo_opengraph-description', wp_slash((string) $payload['seo_description']));
        }
    }

    public function add_admin_columns($columns) {
        $new = [];
        foreach ($columns as $k => $v) {
            $new[$k] = $v;
            if ($k === 'title') {
                $new['growthic_source']   = __('Data Source', 'growthic');
                $new['growthic_homepage'] = __('Homepage', 'growthic');
                $new['growthic_artwork']  = __('Placement Art', 'growthic');
            }
        }
        return $new;
    }

    public function render_admin_columns($column, $post_id) {
        $vals = $this->get_placement_values($post_id);
        if ($column === 'growthic_source') {
            if ($vals['use_wp_full_source']) {
                echo '<span style="display:inline-block;background:#dcfce7;color:#166534;border:1px solid #86efac;padding:2px 8px;border-radius:999px;font-weight:600;font-size:11px;">Full WP Source</span>';
            } else {
                echo '<span style="display:inline-block;background:#f1f5f9;color:#475569;border:1px solid #cbd5e1;padding:2px 8px;border-radius:999px;font-weight:600;font-size:11px;">Code + WP Media</span>';
            }
        } elseif ($column === 'growthic_homepage') {
            if ($vals['show_on_homepage']) {
                echo '<span style="display:inline-block;background:#eef2ff;color:#1d4ed8;border:1px solid #bfdbfe;padding:2px 8px;border-radius:999px;font-weight:600;font-size:11px;">★ Featured (#' . esc_html($vals['homepage_order']) . ')</span>';
            } else {
                echo '<span style="color:#64748b;font-size:11px;">Our Work Only</span>';
            }
        } elseif ($column === 'growthic_artwork') {
            $hp_ok = !empty($vals['homepage_image']);
            $ow_ok = !empty($vals['our_work_image']);
            echo '<span style="font-size:11px;display:inline-block;margin-right:6px;color:' . ($hp_ok ? '#15803d' : '#94a3b8') . ';">' . ($hp_ok ? 'Homepage ✓' : 'Homepage fallback') . '</span><br>';
            echo '<span style="font-size:11px;display:inline-block;color:' . ($ow_ok ? '#15803d' : '#94a3b8') . ';">' . ($ow_ok ? 'Our Work ✓' : 'Our Work fallback') . '</span>';
        }
    }

    public function resolve_media_and_terms($response, $post, $request) {
        $has_native_data  = self::has_native_data($post->ID);
        $resolved_cs_data = self::get_case_study_data($post->ID, true);

        if (!$has_native_data && !empty($response->data['acf']) && is_array($response->data['acf'])) {
            $image_fields = [
                'hero_image', 'homepage_image', 'our_work_image', 'client_avatar', 'company_logo',
                'analytics_screenshot', 'before_after_image', 'post_1_image', 'post_2_image',
                'post_3_image', 'post_4_image', 'seo_image',
            ];

            foreach ($image_fields as $field) {
                $val = $response->data['acf'][$field] ?? null;
                $resolved = self::resolve_attachment_or_url($val);
                if (!empty($resolved)) {
                    $response->data['acf'][$field] = $resolved;
                }
            }
        }

        $placement = $this->get_placement_values($post->ID);
        $response->data['has_native_data'] = $has_native_data;
        $response->data['placement'] = [
            'use_wp_full_source' => $placement['use_wp_full_source'],
            'has_config'         => $placement['has_config'],
            'show_on_homepage'   => $placement['show_on_homepage'],
            'homepage_order'     => $placement['homepage_order'],
            'homepage_image'     => $placement['homepage_image'],
            'our_work_image'     => $placement['our_work_image'],
        ];
        $response->data['case_study_data'] = $resolved_cs_data;

        $terms = wp_get_post_terms($post->ID, Growthic_Post_Types::TAXONOMY_SERVICE_LINE);
        $resolved_terms = [];
        if (!is_wp_error($terms) && is_array($terms)) {
            foreach ($terms as $term) {
                $resolved_terms[] = [
                    'id'   => (int) $term->term_id,
                    'slug' => $term->slug,
                    'name' => $term->name,
                ];
            }
        }
        $response->data['service_lines'] = $resolved_terms;

        return $response;
    }

    public function register_case_study_acf_fields() {
        if (!function_exists('acf_add_local_field_group')) return;

        acf_add_local_field_group([
            'key' => 'group_growthic_case_studies',
            'title' => 'Growthic Case Study ACF Compatibility Fields',
            'fields' => [
                ['key' => 'field_cs_headline', 'label' => 'Hero Transformation Headline', 'name' => 'headline', 'type' => 'text'],
                ['key' => 'field_cs_subtitle', 'label' => 'Subtitle / Client Overview', 'name' => 'subtitle', 'type' => 'textarea', 'rows' => 2],
                ['key' => 'field_cs_hero_metric', 'label' => 'Primary Hero Metric', 'name' => 'hero_metric', 'type' => 'text'],
                ['key' => 'field_cs_hero_metric_label', 'label' => 'Metric Subtitle / Detail', 'name' => 'hero_metric_label', 'type' => 'text'],
                ['key' => 'field_cs_client_name', 'label' => 'Client Name', 'name' => 'client_name', 'type' => 'text'],
                ['key' => 'field_cs_client_role', 'label' => 'Client Role / Title', 'name' => 'client_role', 'type' => 'text'],
                ['key' => 'field_cs_client_company', 'label' => 'Client Company', 'name' => 'client_company', 'type' => 'text'],
                ['key' => 'field_cs_hero_image', 'label' => 'Case Study Detail Hero Image', 'name' => 'hero_image', 'type' => 'image', 'return_format' => 'url'],
                ['key' => 'field_cs_client_avatar', 'label' => 'Client Avatar', 'name' => 'client_avatar', 'type' => 'image', 'return_format' => 'url'],
                ['key' => 'field_cs_category', 'label' => 'Category', 'name' => 'category', 'type' => 'text'],
                ['key' => 'field_cs_year', 'label' => 'Year', 'name' => 'year', 'type' => 'text'],
                ['key' => 'field_cs_seo_title', 'label' => 'Google Search Title (Optional)', 'name' => 'seo_title', 'type' => 'text'],
                ['key' => 'field_cs_seo_description', 'label' => 'Meta Description (Optional)', 'name' => 'seo_description', 'type' => 'textarea', 'rows' => 3],
                ['key' => 'field_cs_seo_image', 'label' => 'Social Share Card Image (Optional)', 'name' => 'seo_image', 'type' => 'image', 'return_format' => 'url'],
                ['key' => 'field_cs_seo_noindex', 'label' => 'Hide from Google Search (noindex)?', 'name' => 'seo_noindex', 'type' => 'true_false', 'default_value' => 0, 'ui' => 1],
            ],
            'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'case-studies']]],
        ]);
    }
}
