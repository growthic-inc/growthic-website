<?php
/**
 * Case Studies Module: Homepage Visibility Toggle, Dedicated Homepage vs. Our Work Placement Images,
 * ACF 8-Tab Blueprint, Image URL Resolution & Service Line Term Attachment.
 */

if (!defined('ABSPATH')) {
    exit;
}

class Growthic_Case_Studies {

    const META_SHOW_ON_HOMEPAGE = '_growthic_show_on_homepage';
    const META_HOMEPAGE_ORDER   = '_growthic_homepage_order';
    const META_HOMEPAGE_IMAGE   = '_growthic_homepage_image';
    const META_OUR_WORK_IMAGE   = '_growthic_our_work_image';

    public function __construct() {
        add_filter('acf/rest_api/field_settings/show_in_rest', '__return_true');
        add_filter('rest_prepare_case-studies', [$this, 'resolve_media_and_terms'], 20, 3);
        add_action('acf/init', [$this, 'register_case_study_acf_fields']);
        add_action('add_meta_boxes', [$this, 'add_placement_metabox']);
        add_action('admin_enqueue_scripts', [$this, 'enqueue_admin_assets']);
        add_action('save_post_case-studies', [$this, 'save_placement_metabox'], 15, 2);
        add_filter('manage_case-studies_posts_columns', [$this, 'add_admin_columns']);
        add_action('manage_case-studies_posts_custom_column', [$this, 'render_admin_columns'], 10, 2);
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

    private function resolve_attachment_or_url($val) {
        if (empty($val)) {
            return '';
        }
        if (is_numeric($val) || (is_string($val) && ctype_digit($val))) {
            $url = wp_get_attachment_url((int) $val);
            return $url ? (string) $url : '';
        }
        if (is_array($val) && !empty($val['url'])) {
            return (string) $val['url'];
        }
        return is_string($val) ? (string) $val : '';
    }

    private function get_placement_values($post_id) {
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
            'has_config'       => $has_config,
            'show_on_homepage' => $show_on_homepage,
            'homepage_order'   => $homepage_order,
            'homepage_image_id' => is_numeric($hp_img_raw) ? (int) $hp_img_raw : 0,
            'homepage_image'   => $this->resolve_attachment_or_url($hp_img_raw),
            'our_work_image_id' => is_numeric($ow_img_raw) ? (int) $ow_img_raw : 0,
            'our_work_image'   => $this->resolve_attachment_or_url($ow_img_raw),
        ];
    }

    public function add_placement_metabox() {
        add_meta_box(
            'growthic_case_study_placement_box',
            __('Homepage Placement & Separate Featured Images (Homepage vs. Our Work)', 'growthic'),
            [$this, 'render_placement_metabox'],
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
                            <?php _e('Turn ON to include this project in the homepage stacked cards. Leave OFF to display it on the /our-work page (and matching Service pages) only.', 'growthic'); ?>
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
                    <span style="font-size:11px; color:#64748b;">
                        <?php _e('1 = First view (up to 3 shown)', 'growthic'); ?>
                    </span>
                </div>
            </div>

            <!-- 2. Two Dimension-Specific Image Pickers -->
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:16px;">
                <!-- Card A: Homepage Featured Image -->
                <div class="growthic-placement-img-card" data-target="homepage" style="border:1px solid #dcdcde; border-radius:8px; padding:14px; background:#fff;">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                        <span style="background:#2e5ef0; color:#fff; font-size:11px; font-weight:600; padding:2px 8px; border-radius:999px;">
                            <?php _e('Appears on: Homepage (/)', 'growthic'); ?>
                        </span>
                        <span style="background:#eef2ff; color:#1e40af; font-size:11px; font-weight:600; padding:2px 8px; border-radius:4px;">
                            <?php _e('1264 × 680 px (Wide 16:9)', 'growthic'); ?>
                        </span>
                    </div>
                    <strong style="display:block; font-size:13.5px; color:#0f172a; margin-bottom:4px;">
                        <?php _e('Homepage Featured Card Image', 'growthic'); ?>
                    </strong>
                    <p style="margin:0 0 10px 0; font-size:12px; color:#64748b; line-height:1.45;">
                        <?php _e('Used strictly in the wide Homepage stacked card deck. Design wide so faces and text sit cleanly in the middle without vertical cropping.', 'growthic'); ?>
                    </p>

                    <input type="hidden" id="growthic_homepage_image_val" name="growthic_homepage_image" value="<?php echo esc_attr($vals['homepage_image_id'] ?: $vals['homepage_image']); ?>" />
                    <div id="growthic_homepage_image_preview" style="width:100%; aspect-ratio:1264/679; border:1px dashed #cbd5e1; border-radius:8px; background:#f8fafc; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:10px;">
                        <?php if (!empty($vals['homepage_image'])): ?>
                            <img src="<?php echo esc_url($vals['homepage_image']); ?>" style="width:100%; height:100%; object-fit:cover; display:block;" />
                        <?php else: ?>
                            <span style="font-size:12px; color:#94a3b8; text-align:center; padding:12px;">
                                <?php _e('No separate Homepage image set (using Detail Hero / Featured Image fallback)', 'growthic'); ?>
                            </span>
                        <?php endif; ?>
                    </div>
                    <div style="display:flex; gap:8px; align-items:center;">
                        <button type="button" class="button growthic-upload-placement-img" data-input="#growthic_homepage_image_val" data-preview="#growthic_homepage_image_preview" data-title="<?php esc_attr_e('Select Homepage Featured Image (1264 × 680 px)', 'growthic'); ?>">
                            <?php _e('Choose Homepage Image', 'growthic'); ?>
                        </button>
                        <button type="button" class="button-link growthic-clear-placement-img" data-input="#growthic_homepage_image_val" data-preview="#growthic_homepage_image_preview" data-empty="<?php esc_attr_e('No separate Homepage image set (using Detail Hero / Featured Image fallback)', 'growthic'); ?>" style="color:#b32d2e;">
                            <?php _e('Remove', 'growthic'); ?>
                        </button>
                    </div>
                </div>

                <!-- Card B: Our Work Page Thumbnail -->
                <div class="growthic-placement-img-card" data-target="our-work" style="border:1px solid #dcdcde; border-radius:8px; padding:14px; background:#fff;">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                        <span style="background:#0f172a; color:#fff; font-size:11px; font-weight:600; padding:2px 8px; border-radius:999px;">
                            <?php _e('Appears on: /our-work & Services', 'growthic'); ?>
                        </span>
                        <span style="background:#f1f5f9; color:#334155; font-size:11px; font-weight:600; padding:2px 8px; border-radius:4px;">
                            <?php _e('1050 × 800 px (4:3 Card)', 'growthic'); ?>
                        </span>
                    </div>
                    <strong style="display:block; font-size:13.5px; color:#0f172a; margin-bottom:4px;">
                        <?php _e('Our Work Page Thumbnail', 'growthic'); ?>
                    </strong>
                    <p style="margin:0 0 10px 0; font-size:12px; color:#64748b; line-height:1.45;">
                        <?php _e('Used strictly in the /our-work portfolio grid and Service showcase cards (4:3 aspect ratio). Keeps grid cards sharp without stretching.', 'growthic'); ?>
                    </p>

                    <input type="hidden" id="growthic_our_work_image_val" name="growthic_our_work_image" value="<?php echo esc_attr($vals['our_work_image_id'] ?: $vals['our_work_image']); ?>" />
                    <div id="growthic_our_work_image_preview" style="width:100%; aspect-ratio:1.31646; max-height:220px; border:1px dashed #cbd5e1; border-radius:8px; background:#f8fafc; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:10px;">
                        <?php if (!empty($vals['our_work_image'])): ?>
                            <img src="<?php echo esc_url($vals['our_work_image']); ?>" style="width:100%; height:100%; object-fit:cover; display:block;" />
                        <?php else: ?>
                            <span style="font-size:12px; color:#94a3b8; text-align:center; padding:12px;">
                                <?php _e('No separate Our Work thumbnail set (using Detail Hero / Featured Image fallback)', 'growthic'); ?>
                            </span>
                        <?php endif; ?>
                    </div>
                    <div style="display:flex; gap:8px; align-items:center;">
                        <button type="button" class="button growthic-upload-placement-img" data-input="#growthic_our_work_image_val" data-preview="#growthic_our_work_image_preview" data-title="<?php esc_attr_e('Select Our Work Thumbnail (1050 × 800 px)', 'growthic'); ?>">
                            <?php _e('Choose Our Work Thumbnail', 'growthic'); ?>
                        </button>
                        <button type="button" class="button-link growthic-clear-placement-img" data-input="#growthic_our_work_image_val" data-preview="#growthic_our_work_image_preview" data-empty="<?php esc_attr_e('No separate Our Work thumbnail set (using Detail Hero / Featured Image fallback)', 'growthic'); ?>" style="color:#b32d2e;">
                            <?php _e('Remove', 'growthic'); ?>
                        </button>
                    </div>
                </div>
            </div>

            <p style="margin:12px 0 0 0; font-size:11.5px; color:#64748b;">
                <strong><?php _e('How fallback works:', 'growthic'); ?></strong>
                <?php _e('1) Custom Homepage / Our Work image above -> 2) Case Study Detail Hero Image (in Tab 1 below) -> 3) Standard WordPress Featured Image.', 'growthic'); ?>
            </p>
        </div>

        <script>
        (function($){
            $(document).on('click', '.growthic-upload-placement-img', function(e){
                e.preventDefault();
                var btn = $(this);
                var input = $(btn.data('input'));
                var preview = $(btn.data('preview'));
                var frame = wp.media({
                    title: btn.data('title') || 'Select Image',
                    button: { text: 'Use this image' },
                    multiple: false
                });
                frame.on('select', function(){
                    var att = frame.state().get('selection').first().toJSON();
                    input.val(att.id || att.url);
                    preview.html('<img src="' + att.url + '" style="width:100%; height:100%; object-fit:cover; display:block;" />');
                });
                frame.open();
            });
            $(document).on('click', '.growthic-clear-placement-img', function(e){
                e.preventDefault();
                var btn = $(this);
                $(btn.data('input')).val('');
                $(btn.data('preview')).html('<span style="font-size:12px; color:#94a3b8; text-align:center; padding:12px;">' + btn.data('empty') + '</span>');
            });
        })(jQuery);
        </script>
        <?php
    }

    public function save_placement_metabox($post_id, $post) {
        if (!isset($_POST['growthic_case_study_placement_nonce']) || !wp_verify_nonce($_POST['growthic_case_study_placement_nonce'], 'growthic_save_case_study_placement')) {
            return;
        }
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
        if (!current_user_can('edit_post', $post_id)) return;

        $show = isset($_POST['growthic_show_on_homepage']) ? '1' : '0';
        $order = isset($_POST['growthic_homepage_order']) ? max(1, absint($_POST['growthic_homepage_order'])) : 10;

        $hp_img_raw = isset($_POST['growthic_homepage_image']) ? wp_unslash($_POST['growthic_homepage_image']) : '';
        $hp_img = is_numeric($hp_img_raw) ? (string) absint($hp_img_raw) : esc_url_raw($hp_img_raw);

        $ow_img_raw = isset($_POST['growthic_our_work_image']) ? wp_unslash($_POST['growthic_our_work_image']) : '';
        $ow_img = is_numeric($ow_img_raw) ? (string) absint($ow_img_raw) : esc_url_raw($ow_img_raw);

        update_post_meta($post_id, self::META_SHOW_ON_HOMEPAGE, $show);
        update_post_meta($post_id, self::META_HOMEPAGE_ORDER, $order);
        update_post_meta($post_id, self::META_HOMEPAGE_IMAGE, $hp_img);
        update_post_meta($post_id, self::META_OUR_WORK_IMAGE, $ow_img);
    }

    public function add_admin_columns($columns) {
        $new = [];
        foreach ($columns as $k => $v) {
            $new[$k] = $v;
            if ($k === 'title') {
                $new['growthic_homepage'] = __('Homepage', 'growthic');
                $new['growthic_artwork']  = __('Placement Art', 'growthic');
            }
        }
        return $new;
    }

    public function render_admin_columns($column, $post_id) {
        $vals = $this->get_placement_values($post_id);
        if ($column === 'growthic_homepage') {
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
        if (!empty($response->data['acf']) && is_array($response->data['acf'])) {
            $image_fields = [
                'hero_image',
                'homepage_image',
                'our_work_image',
                'client_avatar',
                'analytics_screenshot',
                'post_1_image',
                'post_2_image',
                'post_3_image',
                'post_4_image',
                'seo_image',
            ];

            foreach ($image_fields as $field) {
                $val = $response->data['acf'][$field] ?? null;
                $resolved = $this->resolve_attachment_or_url($val);
                if (!empty($resolved)) {
                    $response->data['acf'][$field] = $resolved;
                }
            }
        }

        $placement = $this->get_placement_values($post->ID);
        $response->data['placement'] = [
            'has_config'       => $placement['has_config'],
            'show_on_homepage' => $placement['show_on_homepage'],
            'homepage_order'   => $placement['homepage_order'],
            'homepage_image'   => $placement['homepage_image'],
            'our_work_image'   => $placement['our_work_image'],
        ];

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
            'title' => 'Growthic Case Study Modular Blueprint',
            'fields' => [
                // ==========================================
                // TAB 1: Hero & Client Identity
                // ==========================================
                [
                    'key' => 'tab_cs_hero',
                    'label' => '1. Hero & Identity',
                    'type' => 'tab',
                    'placement' => 'top',
                ],
                [
                    'key' => 'field_cs_headline',
                    'label' => 'Hero Transformation Headline',
                    'name' => 'headline',
                    'type' => 'text',
                    'placeholder' => 'From Limited Presence to Industry Authority',
                ],
                [
                    'key' => 'field_cs_subtitle',
                    'label' => 'Subtitle / Client Overview',
                    'name' => 'subtitle',
                    'type' => 'textarea',
                    'rows' => 2,
                    'placeholder' => 'How Growthic helped Ankur Aggarwal, MD of Crystal Crop Protection, build a consistent voice on LinkedIn.',
                ],
                [
                    'key' => 'field_cs_hero_metric',
                    'label' => 'Primary Hero Metric',
                    'name' => 'hero_metric',
                    'type' => 'text',
                    'placeholder' => '30x or +233.3% or 2.48M',
                ],
                [
                    'key' => 'field_cs_hero_metric_label',
                    'label' => 'Metric Subtitle / Detail',
                    'name' => 'hero_metric_label',
                    'type' => 'text',
                    'placeholder' => 'Total Follower Growth (1,880 → 55,968)',
                ],
                [
                    'key' => 'field_cs_client_name',
                    'label' => 'Client Name',
                    'name' => 'client_name',
                    'type' => 'text',
                ],
                [
                    'key' => 'field_cs_client_role',
                    'label' => 'Client Role / Title',
                    'name' => 'client_role',
                    'type' => 'text',
                    'placeholder' => 'Managing Director, Co-Founder, VP Growth',
                ],
                [
                    'key' => 'field_cs_client_company',
                    'label' => 'Client Company',
                    'name' => 'client_company',
                    'type' => 'text',
                ],
                [
                    'key' => 'field_cs_hero_image',
                    'label' => 'Case Study Detail Hero Image (Also Fallback Cover)',
                    'name' => 'hero_image',
                    'type' => 'image',
                    'return_format' => 'url',
                    'instructions' => 'Displayed on the individual /our-work/[slug] page hero banner, and used as a fallback if either the separate Homepage (1264x680) or Our Work (1050x800) images in the Placement box above are left empty.',
                ],
                [
                    'key' => 'field_cs_client_avatar',
                    'label' => 'Client Avatar / Headshot / Brand Logo (Optional)',
                    'name' => 'client_avatar',
                    'type' => 'image',
                    'return_format' => 'url',
                    'instructions' => 'Portrait photo of founder/client or brand logo displayed on the client tag badge.',
                ],
                [
                    'key' => 'field_cs_category',
                    'label' => 'Category',
                    'name' => 'category',
                    'type' => 'text',
                    'placeholder' => 'Authority Building, Content Engine, Employer Branding',
                ],
                [
                    'key' => 'field_cs_year',
                    'label' => 'Year',
                    'name' => 'year',
                    'type' => 'text',
                    'default_value' => '2026',
                ],

                // ==========================================
                // TAB 2: Client Legacy & Quote
                // ==========================================
                [
                    'key' => 'tab_cs_legacy',
                    'label' => '2. Legacy & Quote',
                    'type' => 'tab',
                    'placement' => 'top',
                ],
                [
                    'key' => 'field_cs_quote',
                    'label' => 'Strategic Pull Quote',
                    'name' => 'quote',
                    'type' => 'textarea',
                    'rows' => 3,
                    'placeholder' => 'A credible industry leader with strong offline authority, now building a powerful digital legacy.',
                ],
                [
                    'key' => 'field_cs_leg_stat_1_val',
                    'label' => 'Legacy Stat 1 Value',
                    'name' => 'legacy_stat_1_val',
                    'type' => 'text',
                    'placeholder' => '30+ Year',
                ],
                [
                    'key' => 'field_cs_leg_stat_1_lbl',
                    'label' => 'Legacy Stat 1 Label',
                    'name' => 'legacy_stat_1_lbl',
                    'type' => 'text',
                    'placeholder' => 'Legacy',
                ],
                [
                    'key' => 'field_cs_leg_stat_2_val',
                    'label' => 'Legacy Stat 2 Value',
                    'name' => 'legacy_stat_2_val',
                    'type' => 'text',
                    'placeholder' => '₹3,000+ Cr',
                ],
                [
                    'key' => 'field_cs_leg_stat_2_lbl',
                    'label' => 'Legacy Stat 2 Label',
                    'name' => 'legacy_stat_2_lbl',
                    'type' => 'text',
                    'placeholder' => 'Portfolio Worth',
                ],
                [
                    'key' => 'field_cs_leg_stat_3_val',
                    'label' => 'Legacy Stat 3 Value',
                    'name' => 'legacy_stat_3_val',
                    'type' => 'text',
                    'placeholder' => '70+',
                ],
                [
                    'key' => 'field_cs_leg_stat_3_lbl',
                    'label' => 'Legacy Stat 3 Label',
                    'name' => 'legacy_stat_3_lbl',
                    'type' => 'text',
                    'placeholder' => 'Brands Across Segments',
                ],

                // ==========================================
                // TAB 3: Diagnosis & Objectives
                // ==========================================
                [
                    'key' => 'tab_cs_diagnosis',
                    'label' => '3. Diagnosis & Objectives',
                    'type' => 'tab',
                    'placement' => 'top',
                ],
                [
                    'key' => 'field_cs_challenge_title',
                    'label' => 'Challenge Title',
                    'name' => 'challenge_title',
                    'type' => 'text',
                    'placeholder' => 'Credibility vs. Visibility Gap',
                ],
                [
                    'key' => 'field_cs_challenge',
                    'label' => 'The Challenge Description',
                    'name' => 'challenge',
                    'type' => 'textarea',
                    'rows' => 4,
                ],
                [
                    'key' => 'field_cs_ch_stat_1_val',
                    'label' => 'Baseline Metric 1 Number',
                    'name' => 'challenge_stat_1_val',
                    'type' => 'text',
                    'placeholder' => '1,880',
                ],
                [
                    'key' => 'field_cs_ch_stat_1_lbl',
                    'label' => 'Baseline Metric 1 Label',
                    'name' => 'challenge_stat_1_lbl',
                    'type' => 'text',
                    'placeholder' => 'Starting Followers',
                ],
                [
                    'key' => 'field_cs_ch_stat_2_val',
                    'label' => 'Baseline Metric 2 Number',
                    'name' => 'challenge_stat_2_val',
                    'type' => 'text',
                    'placeholder' => 'Irregular',
                ],
                [
                    'key' => 'field_cs_ch_stat_2_lbl',
                    'label' => 'Baseline Metric 2 Label',
                    'name' => 'challenge_stat_2_lbl',
                    'type' => 'text',
                    'placeholder' => 'Content Cadence',
                ],
                [
                    'key' => 'field_cs_ch_stat_3_val',
                    'label' => 'Baseline Metric 3 Number',
                    'name' => 'challenge_stat_3_val',
                    'type' => 'text',
                    'placeholder' => 'Minimal',
                ],
                [
                    'key' => 'field_cs_ch_stat_3_lbl',
                    'label' => 'Baseline Metric 3 Label',
                    'name' => 'challenge_stat_3_lbl',
                    'type' => 'text',
                    'placeholder' => 'Employer Branding',
                ],
                [
                    'key' => 'field_cs_objective_title',
                    'label' => 'Objective Title',
                    'name' => 'objective_title',
                    'type' => 'text',
                    'placeholder' => 'Positioning as Agribusiness Thought Leader',
                ],
                [
                    'key' => 'field_cs_objective',
                    'label' => 'The Objective / Solution Strategy Summary',
                    'name' => 'solution',
                    'type' => 'textarea',
                    'rows' => 4,
                ],
                [
                    'key' => 'field_cs_obj_bullet_1',
                    'label' => 'Objective Target Bullet 1',
                    'name' => 'objective_bullet_1',
                    'type' => 'text',
                    'placeholder' => 'Attract top-tier leadership and agronomy talent.',
                ],
                [
                    'key' => 'field_cs_obj_bullet_2',
                    'label' => 'Objective Target Bullet 2',
                    'name' => 'objective_bullet_2',
                    'type' => 'text',
                    'placeholder' => 'Strengthen credibility with investors and partners.',
                ],
                [
                    'key' => 'field_cs_obj_bullet_3',
                    'label' => 'Objective Target Bullet 3',
                    'name' => 'objective_bullet_3',
                    'type' => 'text',
                    'placeholder' => 'Give the enterprise brand a human, authentic face.',
                ],

                // ==========================================
                // TAB 4: Strategic Pillars (Dynamic)
                // ==========================================
                [
                    'key' => 'tab_cs_pillars',
                    'label' => '4. Strategic Pillars',
                    'type' => 'tab',
                    'placement' => 'top',
                ],
                [
                    'key' => 'field_cs_approach_title',
                    'label' => 'Pillars Section Title',
                    'name' => 'approach_title',
                    'type' => 'text',
                    'default_value' => "Growthic's Strategic Approach",
                ],
                [
                    'key' => 'field_cs_pillar_1_title',
                    'label' => 'Pillar 1 Title',
                    'name' => 'pillar_1_title',
                    'type' => 'text',
                    'placeholder' => 'Profile Optimisation',
                ],
                [
                    'key' => 'field_cs_pillar_1_desc',
                    'label' => 'Pillar 1 Description',
                    'name' => 'pillar_1_desc',
                    'type' => 'textarea',
                    'rows' => 3,
                ],
                [
                    'key' => 'field_cs_pillar_2_title',
                    'label' => 'Pillar 2 Title',
                    'name' => 'pillar_2_title',
                    'type' => 'text',
                    'placeholder' => 'Consistent Content Cadence',
                ],
                [
                    'key' => 'field_cs_pillar_2_desc',
                    'label' => 'Pillar 2 Description',
                    'name' => 'pillar_2_desc',
                    'type' => 'textarea',
                    'rows' => 3,
                ],
                [
                    'key' => 'field_cs_pillar_3_title',
                    'label' => 'Pillar 3 Title',
                    'name' => 'pillar_3_title',
                    'type' => 'text',
                    'placeholder' => 'Defined Content Buckets',
                ],
                [
                    'key' => 'field_cs_pillar_3_desc',
                    'label' => 'Pillar 3 Description',
                    'name' => 'pillar_3_desc',
                    'type' => 'textarea',
                    'rows' => 3,
                ],
                [
                    'key' => 'field_cs_pillar_4_title',
                    'label' => 'Pillar 4 Title (Optional)',
                    'name' => 'pillar_4_title',
                    'type' => 'text',
                    'placeholder' => 'Distinct IP / Format Building',
                ],
                [
                    'key' => 'field_cs_pillar_4_desc',
                    'label' => 'Pillar 4 Description',
                    'name' => 'pillar_4_desc',
                    'type' => 'textarea',
                    'rows' => 3,
                ],
                [
                    'key' => 'field_cs_pillar_5_title',
                    'label' => 'Pillar 5 Title (Optional)',
                    'name' => 'pillar_5_title',
                    'type' => 'text',
                ],
                [
                    'key' => 'field_cs_pillar_5_desc',
                    'label' => 'Pillar 5 Description',
                    'name' => 'pillar_5_desc',
                    'type' => 'textarea',
                    'rows' => 3,
                ],

                // ==========================================
                // TAB 5: Post Proof & Screenshots
                // ==========================================
                [
                    'key' => 'tab_cs_proof',
                    'label' => '5. Post Proof & Screenshots',
                    'type' => 'tab',
                    'placement' => 'top',
                ],
                [
                    'key' => 'field_cs_post_proof_eyebrow',
                    'label' => 'Section Eyebrow Tag',
                    'name' => 'post_proof_eyebrow',
                    'type' => 'text',
                    'default_value' => 'Execution in Action',
                    'placeholder' => 'Execution in Action, Community Distribution, Campaign Proof',
                ],
                [
                    'key' => 'field_cs_post_proof_title',
                    'label' => 'Section Main Title',
                    'name' => 'post_proof_title',
                    'type' => 'text',
                    'default_value' => 'Defined Content Buckets & Post Performance',
                    'placeholder' => 'e.g. Reddit & Community Distribution, Viral Post Proof, Campaign Creatives',
                ],
                [
                    'key' => 'field_cs_post_proof_subtitle',
                    'label' => 'Section Description / Subtitle',
                    'name' => 'post_proof_subtitle',
                    'type' => 'textarea',
                    'rows' => 2,
                    'default_value' => 'High-converting content pillars engineered to balance industry depth, personal storytelling, and viral reach.',
                    'placeholder' => 'Brief explanation of the content distribution, creative assets, or community engagement strategy.',
                ],
                [
                    'key' => 'field_cs_post_1_title',
                    'label' => 'Post 1 Headline / Topic',
                    'name' => 'post_1_title',
                    'type' => 'text',
                    'placeholder' => 'Entrepreneurship & Team Review',
                ],
                [
                    'key' => 'field_cs_post_1_bucket',
                    'label' => 'Post 1 Bucket Tag',
                    'name' => 'post_1_bucket',
                    'type' => 'text',
                    'placeholder' => 'Founder Journey, Industry Insights',
                ],
                [
                    'key' => 'field_cs_post_1_image',
                    'label' => 'Post 1 Screenshot Image',
                    'name' => 'post_1_image',
                    'type' => 'image',
                    'return_format' => 'url',
                ],
                [
                    'key' => 'field_cs_post_1_impressions',
                    'label' => 'Post 1 Impressions',
                    'name' => 'post_1_impressions',
                    'type' => 'text',
                    'placeholder' => '66,403 Impressions',
                ],
                [
                    'key' => 'field_cs_post_1_comments',
                    'label' => 'Post 1 Comments',
                    'name' => 'post_1_comments',
                    'type' => 'text',
                    'placeholder' => '96 comments',
                ],
                [
                    'key' => 'field_cs_post_2_title',
                    'label' => 'Post 2 Headline / Topic',
                    'name' => 'post_2_title',
                    'type' => 'text',
                ],
                [
                    'key' => 'field_cs_post_2_bucket',
                    'label' => 'Post 2 Bucket Tag',
                    'name' => 'post_2_bucket',
                    'type' => 'text',
                ],
                [
                    'key' => 'field_cs_post_2_image',
                    'label' => 'Post 2 Screenshot Image',
                    'name' => 'post_2_image',
                    'type' => 'image',
                    'return_format' => 'url',
                ],
                [
                    'key' => 'field_cs_post_2_impressions',
                    'label' => 'Post 2 Impressions',
                    'name' => 'post_2_impressions',
                    'type' => 'text',
                ],
                [
                    'key' => 'field_cs_post_2_comments',
                    'label' => 'Post 2 Comments',
                    'name' => 'post_2_comments',
                    'type' => 'text',
                ],

                // ==========================================
                // TAB 6: Results, Analytics & Chart
                // ==========================================
                [
                    'key' => 'tab_cs_results',
                    'label' => '6. Results & Analytics',
                    'type' => 'tab',
                    'placement' => 'top',
                ],
                [
                    'key' => 'field_cs_analytics_screenshot',
                    'label' => 'Analytics / Growth Chart Image (LinkedIn / Shield / Figma Screenshot)',
                    'name' => 'analytics_screenshot',
                    'type' => 'image',
                    'return_format' => 'url',
                    'instructions' => 'Upload a screenshot from LinkedIn Analytics dashboard or custom chart graphic.',
                ],
                // Bento Stat 1
                [
                    'key' => 'field_cs_res_stat_1_val',
                    'label' => 'Result Metric 1 Number',
                    'name' => 'result_stat_1_val',
                    'type' => 'text',
                    'placeholder' => '30x',
                ],
                [
                    'key' => 'field_cs_res_stat_1_lbl',
                    'label' => 'Result Metric 1 Label',
                    'name' => 'result_stat_1_lbl',
                    'type' => 'text',
                    'placeholder' => 'Total Follower Growth',
                ],
                [
                    'key' => 'field_cs_res_stat_1_sub',
                    'label' => 'Result Metric 1 Subtext',
                    'name' => 'result_stat_1_sub',
                    'type' => 'text',
                    'placeholder' => '1,880 → 55,968 Followers',
                ],
                // Bento Stat 2
                [
                    'key' => 'field_cs_res_stat_2_val',
                    'label' => 'Result Metric 2 Number',
                    'name' => 'result_stat_2_val',
                    'type' => 'text',
                    'placeholder' => '2.31M',
                ],
                [
                    'key' => 'field_cs_res_stat_2_lbl',
                    'label' => 'Result Metric 2 Label',
                    'name' => 'result_stat_2_lbl',
                    'type' => 'text',
                    'placeholder' => 'Total Impressions',
                ],
                [
                    'key' => 'field_cs_res_stat_2_sub',
                    'label' => 'Result Metric 2 Subtext',
                    'name' => 'result_stat_2_sub',
                    'type' => 'text',
                    'placeholder' => 'Compounding reach across India',
                ],
                // Bento Stat 3
                [
                    'key' => 'field_cs_res_stat_3_val',
                    'label' => 'Result Metric 3 Number',
                    'name' => 'result_stat_3_val',
                    'type' => 'text',
                    'placeholder' => '2.6L',
                ],
                [
                    'key' => 'field_cs_res_stat_3_lbl',
                    'label' => 'Result Metric 3 Label',
                    'name' => 'result_stat_3_lbl',
                    'type' => 'text',
                    'placeholder' => 'Members Reached',
                ],
                [
                    'key' => 'field_cs_res_stat_3_sub',
                    'label' => 'Result Metric 3 Subtext',
                    'name' => 'result_stat_3_sub',
                    'type' => 'text',
                    'placeholder' => 'Verified decision makers & peers',
                ],
                // Bento Stat 4
                [
                    'key' => 'field_cs_res_stat_4_val',
                    'label' => 'Result Metric 4 Number',
                    'name' => 'result_stat_4_val',
                    'type' => 'text',
                    'placeholder' => '+739%',
                ],
                [
                    'key' => 'field_cs_res_stat_4_lbl',
                    'label' => 'Result Metric 4 Label',
                    'name' => 'result_stat_4_lbl',
                    'type' => 'text',
                    'placeholder' => 'Increase in Engagement',
                ],
                [
                    'key' => 'field_cs_res_stat_4_sub',
                    'label' => 'Result Metric 4 Subtext',
                    'name' => 'result_stat_4_sub',
                    'type' => 'text',
                    'placeholder' => 'Active likes, comments & shares',
                ],
                // Bento Stat 5
                [
                    'key' => 'field_cs_res_stat_5_val',
                    'label' => 'Result Metric 5 Number',
                    'name' => 'result_stat_5_val',
                    'type' => 'text',
                    'placeholder' => 'Top 1%',
                ],
                [
                    'key' => 'field_cs_res_stat_5_lbl',
                    'label' => 'Result Metric 5 Label',
                    'name' => 'result_stat_5_lbl',
                    'type' => 'text',
                    'placeholder' => 'Industry SSI Score',
                ],
                [
                    'key' => 'field_cs_res_stat_5_sub',
                    'label' => 'Result Metric 5 Subtext',
                    'name' => 'result_stat_5_sub',
                    'type' => 'text',
                    'placeholder' => 'Recognised thought leader benchmark',
                ],
                // Bento Stat 6
                [
                    'key' => 'field_cs_res_stat_6_val',
                    'label' => 'Result Metric 6 Number',
                    'name' => 'result_stat_6_val',
                    'type' => 'text',
                    'placeholder' => '61K',
                ],
                [
                    'key' => 'field_cs_res_stat_6_lbl',
                    'label' => 'Result Metric 6 Label',
                    'name' => 'result_stat_6_lbl',
                    'type' => 'text',
                    'placeholder' => 'Total Engagements',
                ],
                [
                    'key' => 'field_cs_res_stat_6_sub',
                    'label' => 'Result Metric 6 Subtext',
                    'name' => 'result_stat_6_sub',
                    'type' => 'text',
                    'placeholder' => 'Direct peer interactions',
                ],
                // Optional Curve Data
                [
                    'key' => 'field_cs_chart_data',
                    'label' => 'Optional: Interactive Curve Data (Lines / Numbers)',
                    'name' => 'chart_data_json',
                    'type' => 'textarea',
                    'rows' => 4,
                    'instructions' => 'Optional: Enter month-by-month values (e.g. Month 1: 1880, Month 2: 4500) if you also want the interactive animated SVG curve.',
                ],

                // ==========================================
                // TAB 7: Client Testimonial
                // ==========================================
                [
                    'key' => 'tab_cs_testimonial',
                    'label' => '7. Testimonial',
                    'type' => 'tab',
                    'placement' => 'top',
                ],
                [
                    'key' => 'field_cs_testimonial_quote',
                    'label' => 'Testimonial Quote',
                    'name' => 'testimonial_quote',
                    'type' => 'textarea',
                    'rows' => 3,
                ],
                [
                    'key' => 'field_cs_testimonial_author',
                    'label' => 'Testimonial Author',
                    'name' => 'testimonial_author',
                    'type' => 'text',
                ],

                // ==========================================
                // TAB 8: SEO & Social Share Overrides
                // ==========================================
                [
                    'key' => 'tab_cs_seo',
                    'label' => '8. SEO & Social',
                    'type' => 'tab',
                    'placement' => 'top',
                ],
                [
                    'key' => 'field_cs_seo_title',
                    'label' => 'Google Search Title (Optional)',
                    'name' => 'seo_title',
                    'type' => 'text',
                    'instructions' => 'Custom title for Google search results. If left blank, Next.js automatically uses the Case Study Title/Headline.',
                    'placeholder' => 'e.g. Kiwi Success Story: 3X Growth in 30 Days | Growthic',
                ],
                [
                    'key' => 'field_cs_seo_description',
                    'label' => 'Meta Description (Optional)',
                    'name' => 'seo_description',
                    'type' => 'textarea',
                    'rows' => 3,
                    'instructions' => '150-160 character summary for Google search snippet. If left blank, Next.js automatically uses the Subtitle / Client Overview.',
                    'placeholder' => 'Discover how Growthic partnered with Kiwi to drive compounding organic reach and engagement on Reddit and Quora.',
                ],
                [
                    'key' => 'field_cs_seo_image',
                    'label' => 'Social Share Card Image (Optional)',
                    'name' => 'seo_image',
                    'type' => 'image',
                    'return_format' => 'url',
                    'instructions' => 'Custom image (1200x630px recommended) when shared on LinkedIn, Twitter, or WhatsApp. If blank, uses the primary showcase image.',
                ],
                [
                    'key' => 'field_cs_seo_noindex',
                    'label' => 'Hide from Google Search (noindex)?',
                    'name' => 'seo_noindex',
                    'type' => 'true_false',
                    'instructions' => 'Enable this only if you want to keep this case study unlisted and hidden from Google and search engines.',
                    'default_value' => 0,
                    'ui' => 1,
                ],
            ],
            'location' => [
                [
                    [
                        'param' => 'post_type',
                        'operator' => '==',
                        'value' => 'case-studies',
                    ],
                ],
            ],
        ]);
    }

}
