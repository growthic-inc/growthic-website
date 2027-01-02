<?php
/**
 * Bundled Case Study & Testimonial Draft Importer.
 *
 * Imports the 7 curated Case Studies and 7 approved Testimonials as DRAFTS
 * using bundled seed-data.json and seed-media/ (no remote image downloads).
 * Idempotent: re-runs never overwrite existing posts or owner edits, and retry
 * only image slots that previously failed and remain empty.
 */

if (!defined('ABSPATH')) {
    exit;
}

class Growthic_Content_Importer {

    const META_SOURCE_KEY    = '_growthic_import_source_key';
    const META_PENDING_MEDIA = '_growthic_import_pending_media';
    const META_ASSET_PATH    = '_growthic_source_asset_path';

    public function __construct() {
        add_action('admin_menu', [$this, 'add_submenu']);
        add_action('admin_post_growthic_run_content_import', [$this, 'handle_import_action']);
    }

    public function add_submenu() {
        add_submenu_page(
            'edit.php?post_type=case-studies',
            __('Content Importer', 'growthic'),
            __('Content Importer', 'growthic'),
            'manage_options',
            'growthic-content-importer',
            [$this, 'render_page']
        );
    }

    private static function get_seed_json_path() {
        return GROWTHIC_CORE_DIR . 'assets/seed-data.json';
    }

    private static function get_seed_media_root() {
        return GROWTHIC_CORE_DIR . 'assets/seed-media';
    }

    private static function load_seed_data() {
        $path = self::get_seed_json_path();
        if (!file_exists($path)) {
            return new WP_Error('missing_seed_json', __('Bundled seed-data.json not found.', 'growthic'));
        }
        $raw = file_get_contents($path);
        $decoded = is_string($raw) ? json_decode($raw, true) : null;
        if (!is_array($decoded)) {
            return new WP_Error('invalid_seed_json', __('Failed to parse bundled seed-data.json.', 'growthic'));
        }
        return $decoded;
    }

    /**
     * Finds existing non-trashed post by import source key first, then canonical slug.
     */
    private static function find_existing_post($post_type, $source_key, $slug) {
        $by_key = get_posts([
            'post_type'      => $post_type,
            'post_status'    => ['publish', 'draft', 'pending', 'future', 'private'],
            'meta_key'       => self::META_SOURCE_KEY,
            'meta_value'     => $source_key,
            'posts_per_page' => 1,
            'fields'         => 'ids',
        ]);
        if (!empty($by_key)) {
            return (int) $by_key[0];
        }

        if ($slug !== '') {
            $by_slug = get_posts([
                'post_type'      => $post_type,
                'post_status'    => ['publish', 'draft', 'pending', 'future', 'private'],
                'name'           => $slug,
                'posts_per_page' => 1,
                'fields'         => 'ids',
            ]);
            if (!empty($by_slug)) {
                return (int) $by_slug[0];
            }
        }

        return 0;
    }

    public static function allow_webp_upload($mimes) {
        $mimes['webp'] = 'image/webp';
        return $mimes;
    }

    /**
     * Finds or sideloads a bundled image under assets/seed-media/.
     * Returns int attachment ID or WP_Error.
     */
    private static function resolve_or_sideload_bundled_image($asset_rel_url, $parent_post_id, $slot_label = '') {
        $rel = ltrim(trim((string) $asset_rel_url), '/');
        if ($rel === '') {
            return 0;
        }

        $override = apply_filters('growthic_importer_pre_sideload_asset', null, $asset_rel_url, $parent_post_id, $slot_label);
        if (is_wp_error($override)) {
            return $override;
        }
        if (is_int($override) && $override > 0) {
            return $override;
        }

        $normalized_url = '/' . $rel;

        // Reuse existing attachment imported from this same bundled asset path
        $existing = get_posts([
            'post_type'      => 'attachment',
            'post_status'    => 'inherit',
            'meta_key'       => self::META_ASSET_PATH,
            'meta_value'     => $normalized_url,
            'posts_per_page' => 1,
            'fields'         => 'ids',
        ]);
        if (!empty($existing)) {
            $att_id = (int) $existing[0];
            $attached_file = get_attached_file($att_id);
            if ($attached_file && file_exists($attached_file)) {
                return $att_id;
            }
        }

        $media_root = realpath(self::get_seed_media_root());
        if (!$media_root) {
            return new WP_Error('missing_media_dir', __('Bundled seed-media directory is missing.', 'growthic'));
        }

        $candidate_path = realpath($media_root . '/' . $rel);
        if (!$candidate_path || strpos($candidate_path, $media_root . DIRECTORY_SEPARATOR) !== 0 || !is_file($candidate_path)) {
            return new WP_Error('missing_seed_asset', sprintf('Bundled image file not found: %s', $normalized_url));
        }

        if (!function_exists('media_handle_sideload')) {
            require_once ABSPATH . 'wp-admin/includes/media.php';
            require_once ABSPATH . 'wp-admin/includes/file.php';
            require_once ABSPATH . 'wp-admin/includes/image.php';
        }

        $tmp_file = wp_tempnam(basename($candidate_path));
        if (!$tmp_file || !@copy($candidate_path, $tmp_file)) {
            if ($tmp_file && file_exists($tmp_file)) {
                @unlink($tmp_file);
            }
            return new WP_Error('copy_failed', sprintf('Could not copy temp file for asset: %s', $normalized_url));
        }

        add_filter('upload_mimes', [__CLASS__, 'allow_webp_upload']);
        $file_array = [
            'name'     => basename($candidate_path),
            'tmp_name' => $tmp_file,
        ];
        $att_id = media_handle_sideload($file_array, $parent_post_id);
        remove_filter('upload_mimes', [__CLASS__, 'allow_webp_upload']);

        if (is_wp_error($att_id)) {
            if (file_exists($tmp_file)) {
                @unlink($tmp_file);
            }
            return $att_id;
        }

        update_post_meta((int) $att_id, self::META_ASSET_PATH, wp_slash($normalized_url));
        return (int) $att_id;
    }

    private static function get_pending_media($post_id) {
        $raw = get_post_meta($post_id, self::META_PENDING_MEDIA, true);
        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) return $decoded;
        }
        return is_array($raw) ? $raw : [];
    }

    private static function save_pending_media($post_id, $pending) {
        if (empty($pending)) {
            delete_post_meta($post_id, self::META_PENDING_MEDIA);
            return;
        }
        $json = wp_json_encode($pending, JSON_UNESCAPED_UNICODE);
        if ($json !== false) {
            update_post_meta($post_id, self::META_PENDING_MEDIA, wp_slash($json));
        }
    }

    private static function apply_slot_to_payload(&$payload, $post_id, $slot, $att_id) {
        if ($slot === 'placement:homepage_image') {
            update_post_meta($post_id, Growthic_Case_Studies::META_HOMEPAGE_IMAGE, wp_slash((string) $att_id));
            return;
        }
        if ($slot === 'placement:our_work_image') {
            update_post_meta($post_id, Growthic_Case_Studies::META_OUR_WORK_IMAGE, wp_slash((string) $att_id));
            return;
        }
        if (preg_match('/^scalar:([a-z0-9_]+)$/', $slot, $m)) {
            $key = $m[1];
            $payload[$key] = (int) $att_id;
            if ($key === 'hero_image') {
                set_post_thumbnail($post_id, (int) $att_id);
            }
            return;
        }
        if (preg_match('/^(post_screenshots|podcast_covers):(\d+):image$/', $slot, $m)) {
            $arr = $m[1];
            $idx = (int) $m[2];
            if (isset($payload[$arr][$idx]) && is_array($payload[$arr][$idx])) {
                $payload[$arr][$idx]['image'] = (int) $att_id;
            }
            return;
        }
        if (preg_match('/^speaking_photos:(\d+)$/', $slot, $m)) {
            $idx = (int) $m[1];
            if (!isset($payload['speaking_photos']) || !is_array($payload['speaking_photos'])) {
                $payload['speaking_photos'] = [];
            }
            $payload['speaking_photos'][$idx] = (int) $att_id;
            return;
        }
        if (preg_match('/^social_comments:(\d+):avatar$/', $slot, $m)) {
            $idx = (int) $m[1];
            if (isset($payload['social_comments'][$idx]) && is_array($payload['social_comments'][$idx])) {
                $payload['social_comments'][$idx]['avatar'] = (int) $att_id;
            }
        }
    }

    private static function is_slot_empty($payload, $post_id, $slot) {
        if ($slot === 'placement:homepage_image') {
            return empty(get_post_meta($post_id, Growthic_Case_Studies::META_HOMEPAGE_IMAGE, true));
        }
        if ($slot === 'placement:our_work_image') {
            return empty(get_post_meta($post_id, Growthic_Case_Studies::META_OUR_WORK_IMAGE, true));
        }
        if (preg_match('/^scalar:([a-z0-9_]+)$/', $slot, $m)) {
            return empty($payload[$m[1]]);
        }
        if (preg_match('/^(post_screenshots|podcast_covers):(\d+):image$/', $slot, $m)) {
            $arr = $m[1];
            $idx = (int) $m[2];
            return empty($payload[$arr][$idx]['image']);
        }
        if (preg_match('/^speaking_photos:(\d+)$/', $slot, $m)) {
            $idx = (int) $m[1];
            return empty($payload['speaking_photos'][$idx]);
        }
        if (preg_match('/^social_comments:(\d+):avatar$/', $slot, $m)) {
            $idx = (int) $m[1];
            return empty($payload['social_comments'][$idx]['avatar']);
        }
        return false;
    }

    public static function run_import() {
        $seed = self::load_seed_data();
        if (is_wp_error($seed)) {
            return $seed;
        }

        $report = [
            'case_studies' => [],
            'testimonials' => [],
            'summary'      => [
                'created'       => 0,
                'skipped'       => 0,
                'images_retried'=> 0,
                'image_errors'  => 0,
                'post_errors'   => 0,
            ],
        ];

        // 1. Import Case Studies
        $cs_items = isset($seed['case_studies']) && is_array($seed['case_studies']) ? $seed['case_studies'] : [];
        foreach ($cs_items as $entry) {
            $source_key = sanitize_text_field((string) ($entry['source_key'] ?? ''));
            $slug       = sanitize_title((string) ($entry['slug'] ?? ''));
            $title      = (string) ($entry['title'] ?? $slug);
            $existing_id = self::find_existing_post('case-studies', $source_key, $slug);

            if ($existing_id > 0) {
                $pending = self::get_pending_media($existing_id);
                if (empty($pending)) {
                    $report['summary']['skipped']++;
                    $report['case_studies'][] = [
                        'slug'   => $slug,
                        'post_id'=> $existing_id,
                        'status' => 'skipped',
                        'message'=> 'Already exists (manual edits preserved).',
                        'errors' => [],
                    ];
                    continue;
                }

                // Retry ONLY failed image slots that are still empty — never touch any other fields
                $payload = Growthic_Case_Studies::get_case_study_data($existing_id, false);
                $still_pending = [];
                $retried_ok = 0;
                $slot_errors = [];
                foreach ($pending as $slot => $asset_rel) {
                    if (!self::is_slot_empty($payload, $existing_id, $slot)) {
                        // Owner already supplied a custom image in this slot; mark resolved without overwriting
                        continue;
                    }
                    $att = self::resolve_or_sideload_bundled_image($asset_rel, $existing_id, $slot);
                    if (is_wp_error($att)) {
                        $still_pending[$slot] = $asset_rel;
                        $slot_errors[] = $slot . ': ' . $att->get_error_message();
                        $report['summary']['image_errors']++;
                    } elseif ($att > 0) {
                        self::apply_slot_to_payload($payload, $existing_id, $slot, $att);
                        $retried_ok++;
                        $report['summary']['images_retried']++;
                    }
                }
                if ($retried_ok > 0) {
                    Growthic_Case_Studies::persist_case_study_payload($existing_id, $payload);
                }
                self::save_pending_media($existing_id, $still_pending);

                $report['summary']['skipped']++;
                $report['case_studies'][] = [
                    'slug'   => $slug,
                    'post_id'=> $existing_id,
                    'status' => empty($slot_errors) ? 'retried_ok' : 'partial',
                    'message'=> sprintf('Existing edits preserved; retried %d missing image(s).', $retried_ok),
                    'errors' => $slot_errors,
                ];
                continue;
            }

            // Create brand-new DRAFT Case Study
            $post_id = wp_insert_post([
                'post_type'   => 'case-studies',
                'post_title'  => wp_slash($title),
                'post_name'   => $slug,
                'post_status' => 'draft',
            ], true);

            if (is_wp_error($post_id) || (int) $post_id <= 0) {
                $report['summary']['post_errors']++;
                $report['case_studies'][] = [
                    'slug'   => $slug,
                    'post_id'=> 0,
                    'status' => 'error',
                    'message'=> is_wp_error($post_id) ? $post_id->get_error_message() : 'wp_insert_post failed',
                    'errors' => [],
                ];
                continue;
            }
            $post_id = (int) $post_id;

            update_post_meta($post_id, self::META_SOURCE_KEY, wp_slash($source_key));
            update_post_meta($post_id, Growthic_Case_Studies::META_USE_WP_FULL_SOURCE, wp_slash('0'));
            update_post_meta(
                $post_id,
                Growthic_Case_Studies::META_SHOW_ON_HOMEPAGE,
                wp_slash(!empty($entry['show_on_homepage']) ? '1' : '0')
            );
            update_post_meta(
                $post_id,
                Growthic_Case_Studies::META_HOMEPAGE_ORDER,
                wp_slash((string) max(1, (int) ($entry['homepage_order'] ?? 10)))
            );

            // Attach Service Line terms
            $line_slugs = [];
            if (!empty($entry['service_lines']) && is_array($entry['service_lines'])) {
                foreach ($entry['service_lines'] as $sl) {
                    $sl_slug = sanitize_title((string) ($sl['slug'] ?? ''));
                    $sl_name = sanitize_text_field((string) ($sl['name'] ?? $sl_slug));
                    if ($sl_slug === '') continue;
                    if (!term_exists($sl_slug, Growthic_Post_Types::TAXONOMY_SERVICE_LINE)) {
                        wp_insert_term($sl_name, Growthic_Post_Types::TAXONOMY_SERVICE_LINE, ['slug' => $sl_slug]);
                    }
                    $line_slugs[] = $sl_slug;
                }
            }
            if (!empty($line_slugs)) {
                wp_set_object_terms($post_id, $line_slugs, Growthic_Post_Types::TAXONOMY_SERVICE_LINE);
            }

            $data = isset($entry['data']) && is_array($entry['data']) ? $entry['data'] : [];
            $pending_media = [];
            $item_errors = [];

            // Helper closure for image slot import
            $import_slot = function ($slot, $rel_asset) use (&$data, $post_id, &$pending_media, &$item_errors, &$report) {
                $rel_asset = trim((string) $rel_asset);
                if ($rel_asset === '') return;
                $att = self::resolve_or_sideload_bundled_image($rel_asset, $post_id, $slot);
                if (is_wp_error($att)) {
                    $pending_media[$slot] = $rel_asset;
                    $item_errors[] = $slot . ': ' . $att->get_error_message();
                    $report['summary']['image_errors']++;
                    // Clear unresolved string URL so retry detects empty slot cleanly
                    if (preg_match('/^scalar:([a-z0-9_]+)$/', $slot, $m)) {
                        $data[$m[1]] = '';
                    } elseif (preg_match('/^(post_screenshots|podcast_covers):(\d+):image$/', $slot, $m)) {
                        $data[$m[1]][(int) $m[2]]['image'] = '';
                    } elseif (preg_match('/^speaking_photos:(\d+)$/', $slot, $m)) {
                        $data['speaking_photos'][(int) $m[1]] = '';
                    } elseif (preg_match('/^social_comments:(\d+):avatar$/', $slot, $m)) {
                        $data['social_comments'][(int) $m[1]]['avatar'] = '';
                    }
                } elseif ($att > 0) {
                    self::apply_slot_to_payload($data, $post_id, $slot, $att);
                }
            };

            if (!empty($entry['homepage_image'])) {
                $import_slot('placement:homepage_image', $entry['homepage_image']);
            }
            if (!empty($entry['our_work_image'])) {
                $import_slot('placement:our_work_image', $entry['our_work_image']);
            }
            foreach (['hero_image', 'client_avatar', 'company_logo', 'analytics_screenshot', 'before_after_image', 'seo_image'] as $skey) {
                if (!empty($data[$skey])) {
                    $import_slot('scalar:' . $skey, $data[$skey]);
                }
            }
            if (!empty($data['post_screenshots']) && is_array($data['post_screenshots'])) {
                foreach ($data['post_screenshots'] as $idx => $p_row) {
                    if (!empty($p_row['image'])) {
                        $import_slot('post_screenshots:' . $idx . ':image', $p_row['image']);
                    }
                }
            }
            if (!empty($data['podcast_covers']) && is_array($data['podcast_covers'])) {
                foreach ($data['podcast_covers'] as $idx => $pod_row) {
                    if (!empty($pod_row['image'])) {
                        $import_slot('podcast_covers:' . $idx . ':image', $pod_row['image']);
                    }
                }
            }
            if (!empty($data['speaking_photos']) && is_array($data['speaking_photos'])) {
                foreach ($data['speaking_photos'] as $idx => $spk_url) {
                    if (!empty($spk_url)) {
                        $import_slot('speaking_photos:' . $idx, $spk_url);
                    }
                }
            }
            if (!empty($data['social_comments']) && is_array($data['social_comments'])) {
                foreach ($data['social_comments'] as $idx => $cm_row) {
                    if (!empty($cm_row['avatar'])) {
                        $import_slot('social_comments:' . $idx . ':avatar', $cm_row['avatar']);
                    }
                }
            }

            Growthic_Case_Studies::persist_case_study_payload($post_id, $data);
            self::save_pending_media($post_id, $pending_media);

            $report['summary']['created']++;
            $report['case_studies'][] = [
                'slug'   => $slug,
                'post_id'=> $post_id,
                'status' => empty($item_errors) ? 'created_draft' : 'created_with_image_errors',
                'message'=> empty($item_errors) ? 'Created as draft.' : 'Created as draft with failed image(s) queued for retry.',
                'errors' => $item_errors,
            ];
        }

        // 2. Import 7 Approved Testimonials (never includes deleted test entry 52)
        $t_items = isset($seed['testimonials']) && is_array($seed['testimonials']) ? $seed['testimonials'] : [];
        foreach ($t_items as $entry) {
            $source_key = sanitize_text_field((string) ($entry['source_key'] ?? ''));
            $slug       = sanitize_title((string) ($entry['slug'] ?? ''));
            $title      = (string) ($entry['title'] ?? $slug);
            $existing_id = self::find_existing_post('testimonials', $source_key, $slug);

            if ($existing_id > 0) {
                $pending = self::get_pending_media($existing_id);
                if (empty($pending) || !empty(get_post_meta($existing_id, 'avatar', true))) {
                    self::save_pending_media($existing_id, []);
                    $report['summary']['skipped']++;
                    $report['testimonials'][] = [
                        'slug'   => $slug,
                        'post_id'=> $existing_id,
                        'status' => 'skipped',
                        'message'=> 'Already exists (manual edits preserved).',
                        'errors' => [],
                    ];
                    continue;
                }

                $avatar_rel = (string) ($pending['avatar'] ?? '');
                $att = $avatar_rel !== '' ? self::resolve_or_sideload_bundled_image($avatar_rel, $existing_id, 'testimonial:avatar') : 0;
                $slot_errors = [];
                if (is_wp_error($att)) {
                    $slot_errors[] = 'avatar: ' . $att->get_error_message();
                    $report['summary']['image_errors']++;
                } elseif ($att > 0) {
                    update_post_meta($existing_id, 'avatar', wp_slash((string) $att));
                    set_post_thumbnail($existing_id, (int) $att);
                    self::save_pending_media($existing_id, []);
                    $report['summary']['images_retried']++;
                }
                $report['summary']['skipped']++;
                $report['testimonials'][] = [
                    'slug'   => $slug,
                    'post_id'=> $existing_id,
                    'status' => empty($slot_errors) ? 'retried_ok' : 'partial',
                    'message'=> empty($slot_errors) ? 'Existing edits preserved; retried avatar.' : 'Avatar retry failed.',
                    'errors' => $slot_errors,
                ];
                continue;
            }

            $post_id = wp_insert_post([
                'post_type'   => 'testimonials',
                'post_title'  => wp_slash($title),
                'post_name'   => $slug,
                'post_status' => 'draft',
            ], true);

            if (is_wp_error($post_id) || (int) $post_id <= 0) {
                $report['summary']['post_errors']++;
                $report['testimonials'][] = [
                    'slug'   => $slug,
                    'post_id'=> 0,
                    'status' => 'error',
                    'message'=> is_wp_error($post_id) ? $post_id->get_error_message() : 'wp_insert_post failed',
                    'errors' => [],
                ];
                continue;
            }
            $post_id = (int) $post_id;

            update_post_meta($post_id, self::META_SOURCE_KEY, wp_slash($source_key));
            update_post_meta($post_id, Growthic_Testimonials::META_NATIVE_SAVED, '1');
            update_post_meta($post_id, 'quote', wp_slash((string) ($entry['quote'] ?? '')));
            update_post_meta($post_id, 'author_name', wp_slash((string) ($entry['author_name'] ?? '')));
            update_post_meta($post_id, 'author_role', wp_slash((string) ($entry['author_role'] ?? '')));
            update_post_meta($post_id, 'company', wp_slash((string) ($entry['company'] ?? '')));

            $t_errors = [];
            $avatar_rel = trim((string) ($entry['avatar'] ?? ''));
            if ($avatar_rel !== '') {
                $att = self::resolve_or_sideload_bundled_image($avatar_rel, $post_id, 'testimonial:avatar');
                if (is_wp_error($att)) {
                    self::save_pending_media($post_id, ['avatar' => $avatar_rel]);
                    $t_errors[] = 'avatar: ' . $att->get_error_message();
                    $report['summary']['image_errors']++;
                } elseif ($att > 0) {
                    update_post_meta($post_id, 'avatar', wp_slash((string) $att));
                    set_post_thumbnail($post_id, (int) $att);
                }
            }

            $report['summary']['created']++;
            $report['testimonials'][] = [
                'slug'   => $slug,
                'post_id'=> $post_id,
                'status' => empty($t_errors) ? 'created_draft' : 'created_with_image_errors',
                'message'=> empty($t_errors) ? 'Created as draft.' : 'Created as draft; avatar failed and queued for retry.',
                'errors' => $t_errors,
            ];
        }

        return $report;
    }

    public function handle_import_action() {
        if (!current_user_can('manage_options')) {
            wp_die(__('You do not have permission to run the Content Importer.', 'growthic'), '', ['response' => 403]);
        }
        check_admin_referer('growthic_run_content_import', 'growthic_import_nonce');

        $report = self::run_import();
        $user_id = get_current_user_id();
        set_transient('growthic_content_import_report_' . $user_id, $report, 300);

        wp_safe_redirect(admin_url('edit.php?post_type=case-studies&page=growthic-content-importer&imported=1'));
        exit;
    }

    public function render_page() {
        if (!current_user_can('manage_options')) {
            wp_die(__('Insufficient permissions.', 'growthic'), '', ['response' => 403]);
        }

        $seed = self::load_seed_data();
        $user_id = get_current_user_id();
        $report = get_transient('growthic_content_import_report_' . $user_id);
        if (isset($_GET['imported']) && $report !== false) {
            delete_transient('growthic_content_import_report_' . $user_id);
        } else {
            $report = null;
        }
        ?>
        <div class="wrap">
            <h1><?php _e('Growthic Content Importer (Draft-Only Seed & Media)', 'growthic'); ?></h1>
            <p><?php _e('Safely imports the 7 Case Studies and 7 approved Testimonials along with their bundled Media Library images as Drafts. Never publishes entries and never overwrites existing posts or manual edits.', 'growthic'); ?></p>

            <?php if (is_wp_error($report)): ?>
                <div class="notice notice-error"><p><?php echo esc_html($report->get_error_message()); ?></p></div>
            <?php elseif (is_array($report)): ?>
                <div class="notice notice-success">
                    <p>
                        <strong><?php _e('Import completed:', 'growthic'); ?></strong>
                        <?php echo esc_html(sprintf(
                            'Created: %d drafts | Skipped existing: %d | Retried images: %d | Image errors: %d | Post errors: %d',
                            $report['summary']['created'] ?? 0,
                            $report['summary']['skipped'] ?? 0,
                            $report['summary']['images_retried'] ?? 0,
                            $report['summary']['image_errors'] ?? 0,
                            $report['summary']['post_errors'] ?? 0
                        )); ?>
                    </p>
                </div>
                <table class="widefat striped" style="max-width:960px; margin-bottom:20px;">
                    <thead><tr><th>Type</th><th>Slug</th><th>Post ID</th><th>Status</th><th>Details</th></tr></thead>
                    <tbody>
                        <?php foreach (['case-studies' => $report['case_studies'] ?? [], 'testimonials' => $report['testimonials'] ?? []] as $t => $rows): ?>
                            <?php foreach ($rows as $r): ?>
                                <tr>
                                    <td><?php echo esc_html($t); ?></td>
                                    <td><code><?php echo esc_html($r['slug']); ?></code></td>
                                    <td><?php echo esc_html((string) $r['post_id']); ?></td>
                                    <td><strong><?php echo esc_html($r['status']); ?></strong></td>
                                    <td>
                                        <?php echo esc_html($r['message']); ?>
                                        <?php if (!empty($r['errors'])): ?>
                                            <div style="color:#b32d2e; margin-top:4px; font-size:12px;"><?php echo esc_html(implode(' | ', $r['errors'])); ?></div>
                                        <?php endif; ?>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            <?php endif; ?>

            <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
                <input type="hidden" name="action" value="growthic_run_content_import" />
                <?php wp_nonce_field('growthic_run_content_import', 'growthic_import_nonce'); ?>
                <?php submit_button(__('Import Drafts & Bundled Media', 'growthic'), 'primary'); ?>
            </form>

            <?php if (!is_wp_error($seed)): ?>
                <h2><?php _e('Current WordPress Status vs. Seed Bundle', 'growthic'); ?></h2>
                <table class="widefat striped" style="max-width:960px;">
                    <thead><tr><th>Type</th><th>Slug</th><th>WP Status</th><th>WP Source Mode</th><th>Pending Retries</th></tr></thead>
                    <tbody>
                        <?php foreach ($seed['case_studies'] ?? [] as $cs):
                            $pid = self::find_existing_post('case-studies', $cs['source_key'] ?? '', $cs['slug'] ?? '');
                            $st = $pid ? get_post_status($pid) : 'Not Imported';
                            $full = $pid && get_post_meta($pid, Growthic_Case_Studies::META_USE_WP_FULL_SOURCE, true) === '1' ? 'Full WP' : ($pid ? 'Code + WP Media' : '-');
                            $pend = $pid ? count(self::get_pending_media($pid)) : 0;
                        ?>
                            <tr>
                                <td>Case Study</td>
                                <td><code><?php echo esc_html($cs['slug']); ?></code></td>
                                <td><?php echo esc_html($st); ?></td>
                                <td><?php echo esc_html($full); ?></td>
                                <td><?php echo esc_html((string) $pend); ?></td>
                            </tr>
                        <?php endforeach; ?>
                        <?php foreach ($seed['testimonials'] ?? [] as $t):
                            $pid = self::find_existing_post('testimonials', $t['source_key'] ?? '', $t['slug'] ?? '');
                            $st = $pid ? get_post_status($pid) : 'Not Imported';
                            $pend = $pid ? count(self::get_pending_media($pid)) : 0;
                        ?>
                            <tr>
                                <td>Testimonial</td>
                                <td><code><?php echo esc_html($t['slug']); ?></code></td>
                                <td><?php echo esc_html($st); ?></td>
                                <td>-</td>
                                <td><?php echo esc_html((string) $pend); ?></td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            <?php endif; ?>
        </div>
        <?php
    }
}
