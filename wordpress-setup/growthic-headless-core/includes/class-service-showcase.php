<?php
/**
 * Service Showcase & Hybrid SEO / AEO Configuration per Service Line.
 */

if (!defined('ABSPATH')) {
    exit;
}

class Growthic_Service_Showcase {

    const META_PINNED_STUDIES  = '_growthic_pinned_case_studies';
    const META_SEO_TITLE       = '_growthic_service_seo_title';
    const META_SEO_DESCRIPTION = '_growthic_service_seo_description';
    const META_SEO_IMAGE       = '_growthic_service_seo_image';
    const META_AEO_SUMMARY     = '_growthic_service_aeo_summary';
    const META_FAQS            = '_growthic_service_faqs';

    public function __construct() {
        add_action('admin_menu', [$this, 'add_submenu']);
        add_action('admin_enqueue_scripts', [$this, 'enqueue_scripts']);
        add_action('admin_post_growthic_save_service_showcase', [$this, 'handle_save']);
        add_action('rest_api_init', [$this, 'register_rest_routes']);
        add_action('created_' . Growthic_Post_Types::TAXONOMY_SERVICE_LINE, [$this, 'revalidate']);
        add_action('edited_' . Growthic_Post_Types::TAXONOMY_SERVICE_LINE, [$this, 'revalidate']);
        add_action('delete_' . Growthic_Post_Types::TAXONOMY_SERVICE_LINE, [$this, 'revalidate']);
    }

    public function add_submenu() {
        add_submenu_page(
            'edit.php?post_type=case-studies',
            __('Service Showcase & SEO/AEO', 'growthic'),
            __('Service Showcase', 'growthic'),
            'edit_posts',
            'growthic-service-showcase',
            [$this, 'render_page']
        );
    }

    public function enqueue_scripts($hook_suffix) {
        if ($hook_suffix === 'case-studies_page_growthic-service-showcase') {
            wp_enqueue_script('jquery-ui-sortable');
        }
    }

    public function revalidate() {
        Growthic_Headless_Infra::purge_litespeed_urls([
            'growthic/v1/service-case-studies',
            'wp/v2/case-studies',
            'wp/v2/services',
        ]);
        Growthic_Headless_Infra::dispatch_revalidation('services', '/services', [
            'action' => 'service_showcase_updated',
        ]);
    }

    public function handle_save() {
        if (!current_user_can('edit_posts')) {
            wp_die(__('You do not have permission to update Service Showcase assignments.', 'growthic'));
        }

        check_admin_referer('growthic_save_service_showcase_action', 'growthic_showcase_nonce');

        $pins_input   = isset($_POST['service_pins']) && is_array($_POST['service_pins']) ? wp_unslash($_POST['service_pins']) : [];
        $seo_input    = isset($_POST['service_seo']) && is_array($_POST['service_seo']) ? wp_unslash($_POST['service_seo']) : [];
        $faqs_input   = isset($_POST['service_faqs']) && is_array($_POST['service_faqs']) ? wp_unslash($_POST['service_faqs']) : [];

        $terms = get_terms([
            'taxonomy'   => Growthic_Post_Types::TAXONOMY_SERVICE_LINE,
            'hide_empty' => false,
        ]);

        if (!is_wp_error($terms) && is_array($terms)) {
            foreach ($terms as $term) {
                $tid = (int) $term->term_id;

                $raw_csv = isset($pins_input[$tid]) ? (string) $pins_input[$tid] : '';
                $ids     = array_values(array_unique(array_filter(array_map('absint', explode(',', $raw_csv)))));
                update_term_meta($tid, self::META_PINNED_STUDIES, $ids);

                $seo = isset($seo_input[$tid]) && is_array($seo_input[$tid]) ? $seo_input[$tid] : [];
                update_term_meta($tid, self::META_SEO_TITLE, sanitize_text_field($seo['title'] ?? ''));
                update_term_meta($tid, self::META_SEO_DESCRIPTION, sanitize_textarea_field($seo['description'] ?? ''));
                update_term_meta($tid, self::META_SEO_IMAGE, esc_url_raw($seo['image'] ?? ''));
                update_term_meta($tid, self::META_AEO_SUMMARY, sanitize_textarea_field($seo['aeo_summary'] ?? ''));

                $clean_faqs = [];
                $raw_faqs = isset($faqs_input[$tid]) && is_array($faqs_input[$tid]) ? $faqs_input[$tid] : [];
                foreach ($raw_faqs as $row) {
                    if (!is_array($row)) continue;
                    $q = sanitize_text_field($row['q'] ?? '');
                    $a = sanitize_textarea_field($row['a'] ?? '');
                    if (!empty($q) && !empty($a)) {
                        $clean_faqs[] = [
                            'question' => $q,
                            'answer'   => $a,
                        ];
                    }
                }
                update_term_meta($tid, self::META_FAQS, $clean_faqs);
            }
        }

        $this->revalidate();

        wp_safe_redirect(admin_url('edit.php?post_type=case-studies&page=growthic-service-showcase&updated=1'));
        exit;
    }

    public function render_page() {
        $terms = get_terms([
            'taxonomy'   => Growthic_Post_Types::TAXONOMY_SERVICE_LINE,
            'hide_empty' => false,
            'orderby'    => 'name',
            'order'      => 'ASC',
        ]);

        $studies = get_posts([
            'post_type'      => 'case-studies',
            'post_status'    => 'publish',
            'posts_per_page' => -1,
            'orderby'        => 'date',
            'order'          => 'DESC',
        ]);

        $study_map = [];
        foreach ($studies as $study) {
            $noindex = (bool) get_post_meta($study->ID, 'seo_noindex', true);
            $terms_for_study = wp_get_post_terms($study->ID, Growthic_Post_Types::TAXONOMY_SERVICE_LINE, ['fields' => 'slugs']);
            $study_map[$study->ID] = [
                'id'       => (int) $study->ID,
                'title'    => $study->post_title ?: get_post_meta($study->ID, 'client_name', true) ?: ('Case Study #' . $study->ID),
                'noindex'  => $noindex,
                'services' => is_array($terms_for_study) ? $terms_for_study : [],
            ];
        }

        $saved = isset($_GET['updated']) && $_GET['updated'] === '1';
        ?>
        <div class="wrap">
            <h1 style="display:flex; align-items:center; gap:8px;">
                <span class="dashicons dashicons-layout"></span>
                <?php _e('Service Showcase, Case Studies & Hybrid SEO / AEO', 'growthic'); ?>
            </h1>
            <p style="max-width:900px;">
                <?php _e('Manage pinned Case Studies (curated first, Service Line auto-fill second) and optional SEO / AEO metadata & FAQs per service page. Leave SEO / AEO fields blank to keep Next.js defaults.', 'growthic'); ?>
                <a href="<?php echo esc_url(admin_url('edit-tags.php?taxonomy=' . Growthic_Post_Types::TAXONOMY_SERVICE_LINE . '&post_type=case-studies')); ?>" style="margin-left:8px; font-weight:600;">
                    <?php _e('Manage / Add Service Lines →', 'growthic'); ?>
                </a>
            </p>

            <?php if ($saved): ?>
                <div class="notice notice-success is-dismissible">
                    <p><strong><?php _e('Saved!', 'growthic'); ?></strong> <?php _e('Service Showcase & SEO/AEO settings saved and Next.js cache revalidated.', 'growthic'); ?></p>
                </div>
            <?php endif; ?>

            <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>" id="growthic-service-showcase-form">
                <input type="hidden" name="action" value="growthic_save_service_showcase" />
                <?php wp_nonce_field('growthic_save_service_showcase_action', 'growthic_showcase_nonce'); ?>

                <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(420px, 1fr)); gap:18px; margin-top:20px;">
                    <?php if (!is_wp_error($terms) && !empty($terms)): ?>
                        <?php foreach ($terms as $term):
                            $tid        = (int) $term->term_id;
                            $pinned_ids = get_term_meta($tid, self::META_PINNED_STUDIES, true);
                            $pinned_ids = is_array($pinned_ids) ? array_values(array_filter(array_map('absint', $pinned_ids))) : [];
                            $seo_title  = (string) get_term_meta($tid, self::META_SEO_TITLE, true);
                            $seo_desc   = (string) get_term_meta($tid, self::META_SEO_DESCRIPTION, true);
                            $seo_image  = (string) get_term_meta($tid, self::META_SEO_IMAGE, true);
                            $aeo_summary = (string) get_term_meta($tid, self::META_AEO_SUMMARY, true);
                            $faqs       = get_term_meta($tid, self::META_FAQS, true);
                            $faqs       = is_array($faqs) ? $faqs : [];

                            $auto_matches = array_filter($study_map, function($st) use ($term, $pinned_ids) {
                                return !$st['noindex'] && in_array($term->slug, $st['services'], true) && !in_array($st['id'], $pinned_ids, true);
                            });
                            ?>
                            <div class="growthic-showcase-card" data-term-id="<?php echo esc_attr($tid); ?>" style="background:#fff; border:1px solid #dcdcde; border-radius:10px; padding:18px; box-shadow:0 1px 3px rgba(0,0,0,0.04);">
                                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
                                    <div>
                                        <h2 style="margin:0; font-size:16px; color:#1d2327;"><?php echo esc_html($term->name); ?></h2>
                                        <code style="font-size:11px; color:#646970;">/services/<?php echo esc_html($term->slug); ?></code>
                                    </div>
                                    <span style="font-size:11px; background:#f0f6ff; color:#2e5ef0; padding:3px 8px; border-radius:999px; font-weight:600;">
                                        <?php echo count($pinned_ids); ?> <?php _e('pinned', 'growthic'); ?> &bull; <?php echo count($faqs); ?> <?php _e('FAQs', 'growthic'); ?>
                                    </span>
                                </div>

                                <input type="hidden" class="growthic-pins-input" name="service_pins[<?php echo esc_attr($tid); ?>]" value="<?php echo esc_attr(implode(',', $pinned_ids)); ?>" />

                                <strong style="display:block; font-size:12px; color:#50575e; margin-bottom:6px;"><?php _e('Pinned Case Studies (Drag to reorder):', 'growthic'); ?></strong>
                                <ul class="growthic-pin-list" style="list-style:none; margin:0 0 10px 0; padding:8px; background:#f6f7f7; border:1px dashed #c3c4c7; border-radius:6px; min-height:42px;">
                                    <?php foreach ($pinned_ids as $pid):
                                        if (!isset($study_map[$pid])) continue;
                                        $st = $study_map[$pid];
                                        ?>
                                        <li class="growthic-pin-item" data-id="<?php echo esc_attr($pid); ?>" style="display:flex; align-items:center; justify-content:space-between; gap:8px; background:#fff; border:1px solid #dcdcde; border-radius:5px; padding:7px 10px; margin-bottom:6px; cursor:grab;">
                                            <span style="display:flex; align-items:center; gap:6px; font-weight:500; font-size:13px;">
                                                <span class="dashicons dashicons-move" style="color:#8c8f94; font-size:16px;"></span>
                                                <?php echo esc_html($st['title']); ?>
                                                <?php if ($st['noindex']): ?>
                                                    <span style="color:#d63638; font-size:11px;">(noindex)</span>
                                                <?php endif; ?>
                                            </span>
                                            <button type="button" class="button-link growthic-unpin-btn" style="color:#b32d2e; font-size:12px;"><?php _e('Remove', 'growthic'); ?></button>
                                        </li>
                                    <?php endforeach; ?>
                                </ul>

                                <div style="display:flex; gap:6px; align-items:center; margin-bottom:10px;">
                                    <select class="growthic-pin-select" style="flex:1; max-width:100%;">
                                        <option value=""><?php _e('+ Pin a Case Study to top...', 'growthic'); ?></option>
                                        <?php foreach ($study_map as $st): ?>
                                            <option value="<?php echo esc_attr($st['id']); ?>" data-title="<?php echo esc_attr($st['title']); ?>" data-noindex="<?php echo $st['noindex'] ? '1' : '0'; ?>">
                                                <?php echo esc_html($st['title']); ?><?php echo $st['noindex'] ? ' (Unlisted noindex)' : (in_array($term->slug, $st['services'], true) ? ' ✓ Tagged' : ''); ?>
                                            </option>
                                        <?php endforeach; ?>
                                    </select>
                                    <button type="button" class="button growthic-add-pin-btn"><?php _e('Pin', 'growthic'); ?></button>
                                </div>

                                <div style="font-size:12px; color:#646970; border-top:1px solid #f0f0f1; padding-top:8px; margin-bottom:12px;">
                                    <strong><?php _e('Auto-matched via Service Line tag:', 'growthic'); ?></strong>
                                    <?php if (!empty($auto_matches)): ?>
                                        <?php echo esc_html(implode(', ', array_map(function($s) { return $s['title']; }, $auto_matches))); ?>
                                    <?php else: ?>
                                        <em><?php _e('None yet', 'growthic'); ?></em>
                                    <?php endif; ?>
                                </div>

                                <details style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px 12px;">
                                    <summary style="cursor:pointer; font-weight:600; font-size:13px; color:#1d2327;">
                                        <?php _e('SEO Metadata, AEO Summary & FAQs (Hybrid Overrides)', 'growthic'); ?>
                                    </summary>
                                    <div style="margin-top:12px; display:flex; flex-direction:column; gap:10px;">
                                        <div>
                                            <label style="display:block; font-size:11px; font-weight:600; color:#50575e; margin-bottom:4px;"><?php _e('Custom Search Title (SEO)', 'growthic'); ?></label>
                                            <input type="text" name="service_seo[<?php echo esc_attr($tid); ?>][title]" value="<?php echo esc_attr($seo_title); ?>" class="widefat" placeholder="Leave blank to use default title" />
                                        </div>
                                        <div>
                                            <label style="display:block; font-size:11px; font-weight:600; color:#50575e; margin-bottom:4px;"><?php _e('Meta Description (150-160 chars)', 'growthic'); ?></label>
                                            <textarea name="service_seo[<?php echo esc_attr($tid); ?>][description]" rows="2" class="widefat" placeholder="Leave blank to use default meta description"><?php echo esc_textarea($seo_desc); ?></textarea>
                                        </div>
                                        <div>
                                            <label style="display:block; font-size:11px; font-weight:600; color:#50575e; margin-bottom:4px;"><?php _e('AEO Direct Answer / Summary Override (for AI & Service JSON-LD)', 'growthic'); ?></label>
                                            <textarea name="service_seo[<?php echo esc_attr($tid); ?>][aeo_summary]" rows="2" class="widefat" placeholder="Concise factual explanation of who this service helps and what outcomes it drives."><?php echo esc_textarea($aeo_summary); ?></textarea>
                                        </div>
                                        <div>
                                            <label style="display:block; font-size:11px; font-weight:600; color:#50575e; margin-bottom:4px;"><?php _e('Social Share Image URL (Optional OG Image)', 'growthic'); ?></label>
                                            <input type="url" name="service_seo[<?php echo esc_attr($tid); ?>][image]" value="<?php echo esc_attr($seo_image); ?>" class="widefat" placeholder="https://..." />
                                        </div>

                                        <div style="border-top:1px solid #e2e8f0; padding-top:10px;">
                                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                                                <strong style="font-size:12px; color:#1d2327;"><?php _e('Service FAQs (Rendered visibly + FAQPage JSON-LD)', 'growthic'); ?></strong>
                                                <button type="button" class="button button-small growthic-add-faq-btn" data-term-id="<?php echo esc_attr($tid); ?>">+ <?php _e('Add FAQ', 'growthic'); ?></button>
                                            </div>
                                            <div class="growthic-faq-rows" data-next-index="<?php echo count($faqs); ?>" style="display:flex; flex-direction:column; gap:8px;">
                                                <?php foreach ($faqs as $fidx => $faq): ?>
                                                    <div class="growthic-faq-row" style="background:#fff; border:1px solid #dcdcde; border-radius:6px; padding:8px;">
                                                        <input type="text" name="service_faqs[<?php echo esc_attr($tid); ?>][<?php echo esc_attr($fidx); ?>][q]" value="<?php echo esc_attr($faq['question'] ?? ''); ?>" class="widefat" style="margin-bottom:5px;" placeholder="Question (e.g., How long until results compound?)" />
                                                        <textarea name="service_faqs[<?php echo esc_attr($tid); ?>][<?php echo esc_attr($fidx); ?>][a]" rows="2" class="widefat" placeholder="Direct factual answer..."><?php echo esc_textarea($faq['answer'] ?? ''); ?></textarea>
                                                        <button type="button" class="button-link growthic-remove-faq-btn" style="color:#b32d2e; font-size:11px; margin-top:4px;"><?php _e('Remove FAQ', 'growthic'); ?></button>
                                                    </div>
                                                <?php endforeach; ?>
                                            </div>
                                        </div>
                                    </div>
                                </details>
                            </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <p><?php _e('No Service Lines found yet.', 'growthic'); ?></p>
                    <?php endif; ?>
                </div>

                <p class="submit">
                    <?php submit_button(__('Save All Service Showcase & SEO Settings', 'growthic'), 'primary', 'submit', false); ?>
                </p>
            </form>

            <script>
            jQuery(function($) {
                function syncCard($card) {
                    var ids = [];
                    $card.find('.growthic-pin-item').each(function() {
                        ids.push($(this).data('id'));
                    });
                    $card.find('.growthic-pins-input').val(ids.join(','));
                }

                $('.growthic-pin-list').sortable({
                    placeholder: 'ui-state-highlight',
                    update: function() {
                        syncCard($(this).closest('.growthic-showcase-card'));
                    }
                });

                $('.growthic-add-pin-btn').on('click', function() {
                    var $card = $(this).closest('.growthic-showcase-card');
                    var $sel = $card.find('.growthic-pin-select');
                    var id = $sel.val();
                    if (!id) return;
                    if ($card.find('.growthic-pin-item[data-id="' + id + '"]').length) return;
                    var $opt = $sel.find('option:selected');
                    var title = $opt.data('title');
                    var noindex = String($opt.data('noindex')) === '1';
                    var badge = noindex ? ' <span style="color:#d63638; font-size:11px;">(noindex)</span>' : '';
                    $card.find('.growthic-pin-list').append(
                        '<li class="growthic-pin-item" data-id="' + id + '" style="display:flex; align-items:center; justify-content:space-between; gap:8px; background:#fff; border:1px solid #dcdcde; border-radius:5px; padding:7px 10px; margin-bottom:6px; cursor:grab;">' +
                            '<span style="display:flex; align-items:center; gap:6px; font-weight:500; font-size:13px;">' +
                                '<span class="dashicons dashicons-move" style="color:#8c8f94; font-size:16px;"></span>' +
                                $('<div/>').text(title).html() + badge +
                            '</span>' +
                            '<button type="button" class="button-link growthic-unpin-btn" style="color:#b32d2e; font-size:12px;">Remove</button>' +
                        '</li>'
                    );
                    $sel.val('');
                    syncCard($card);
                });

                $('.growthic-showcase-card').on('click', '.growthic-unpin-btn', function() {
                    var $card = $(this).closest('.growthic-showcase-card');
                    $(this).closest('.growthic-pin-item').remove();
                    syncCard($card);
                });

                $('.growthic-add-faq-btn').on('click', function() {
                    var tid = $(this).data('term-id');
                    var $list = $(this).closest('details').find('.growthic-faq-rows');
                    var idx = parseInt($list.attr('data-next-index') || '0', 10);
                    $list.attr('data-next-index', idx + 1);
                    $list.append(
                        '<div class="growthic-faq-row" style="background:#fff; border:1px solid #dcdcde; border-radius:6px; padding:8px;">' +
                            '<input type="text" name="service_faqs[' + tid + '][' + idx + '][q]" class="widefat" style="margin-bottom:5px;" placeholder="Question..." />' +
                            '<textarea name="service_faqs[' + tid + '][' + idx + '][a]" rows="2" class="widefat" placeholder="Direct factual answer..."></textarea>' +
                            '<button type="button" class="button-link growthic-remove-faq-btn" style="color:#b32d2e; font-size:11px; margin-top:4px;">Remove FAQ</button>' +
                        '</div>'
                    );
                });

                $('.growthic-showcase-card').on('click', '.growthic-remove-faq-btn', function() {
                    $(this).closest('.growthic-faq-row').remove();
                });
            });
            </script>
        </div>
        <?php
    }

    public function register_rest_routes() {
        register_rest_route('growthic/v1', '/service-case-studies', [
            'methods'             => 'GET',
            'callback'            => [$this, 'handle_rest'],
            'permission_callback' => '__return_true',
        ]);
    }

    public function handle_rest() {
        $terms = get_terms([
            'taxonomy'   => Growthic_Post_Types::TAXONOMY_SERVICE_LINE,
            'hide_empty' => false,
            'orderby'    => 'name',
            'order'      => 'ASC',
        ]);

        $services = [];
        if (!is_wp_error($terms) && is_array($terms)) {
            foreach ($terms as $term) {
                $tid = (int) $term->term_id;
                $pinned = get_term_meta($tid, self::META_PINNED_STUDIES, true);
                $pinned_ids = is_array($pinned)
                    ? array_values(array_unique(array_filter(array_map('absint', $pinned))))
                    : [];

                $faqs = get_term_meta($tid, self::META_FAQS, true);
                $clean_faqs = [];
                if (is_array($faqs)) {
                    foreach ($faqs as $f) {
                        if (!empty($f['question']) && !empty($f['answer'])) {
                            $clean_faqs[] = [
                                'question' => (string) $f['question'],
                                'answer'   => (string) $f['answer'],
                            ];
                        }
                    }
                }

                $services[] = [
                    'id'             => $tid,
                    'slug'           => (string) $term->slug,
                    'name'           => (string) $term->name,
                    'description'    => (string) $term->description,
                    'pinnedIds'      => $pinned_ids,
                    'seoTitle'       => (string) get_term_meta($tid, self::META_SEO_TITLE, true),
                    'seoDescription' => (string) get_term_meta($tid, self::META_SEO_DESCRIPTION, true),
                    'seoImage'       => (string) get_term_meta($tid, self::META_SEO_IMAGE, true),
                    'aeoSummary'     => (string) get_term_meta($tid, self::META_AEO_SUMMARY, true),
                    'faqs'           => $clean_faqs,
                ];
            }
        }

        $response = rest_ensure_response([
            'services' => $services,
            'count'    => count($services),
        ]);
        $response->header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
        $response->header('X-LiteSpeed-Cache-Control', 'no-cache');
        return $response;
    }
}
