<?php
/**
 * Careers & Visual Galleries Module:
 * - Drag-and-drop Media Library Galleries for /career (Clothesline) and /team-and-culture (Spatial Collage)
 * - Attachment checkboxes in WordPress Media Library
 * - HireZoot Job Applications REST Bridge
 */

if (!defined('ABSPATH')) {
    exit;
}

class Growthic_Careers {

    const OPTION_CAREER_HERO_GALLERY  = 'growthic_career_hero_gallery';
    const OPTION_TEAM_CULTURE_GALLERY = 'growthic_team_culture_gallery';

    public function __construct() {
        add_action('admin_menu', [$this, 'add_menu']);
        add_action('admin_enqueue_scripts', [$this, 'enqueue_media']);
        add_action('admin_post_growthic_save_gallery', [$this, 'handle_save_gallery']);
        add_action('admin_post_growthic_save_career_gallery', [$this, 'handle_save_gallery']);
        add_action('admin_post_growthic_download_resume', [$this, 'handle_download_resume']);
        add_action('admin_post_growthic_migrate_resumes', [$this, 'handle_migrate_resumes']);
        add_action('add_meta_boxes_awsm_job_application', [$this, 'register_resume_metabox']);
        add_filter('manage_awsm_job_application_posts_columns', [$this, 'add_resume_column']);
        add_action('manage_awsm_job_application_posts_custom_column', [$this, 'render_resume_column'], 10, 2);
        add_action('before_delete_post', [$this, 'cleanup_private_resume_on_delete']);
        add_action('update_option_' . self::OPTION_CAREER_HERO_GALLERY, [$this, 'revalidate_career_page'], 10, 0);
        add_action('update_option_' . self::OPTION_TEAM_CULTURE_GALLERY, [$this, 'revalidate_team_culture_page'], 10, 0);
        add_filter('attachment_fields_to_edit', [$this, 'filter_attachment_field'], 10, 2);
        add_filter('attachment_fields_to_save', [$this, 'save_attachment_field'], 10, 2);
        add_action('rest_api_init', [$this, 'register_routes']);
    }

    /**
     * Parameterized configuration for all Media Library-powered hero galleries.
     */
    private function get_gallery_configs() {
        return [
            'career' => [
                'option'        => self::OPTION_CAREER_HERO_GALLERY,
                'slug'          => 'growthic-career-gallery',
                'menu_title'    => __('Career Gallery', 'growthic'),
                'page_title'    => __('Career Clothesline Carousel Gallery', 'growthic'),
                'description'   => __('Drag thumbnails to reorder how photos appear in the hanging clothesline carousel on /career. You can also toggle photos directly from the Media Library using the "Career Carousel" checkbox.', 'growthic'),
                'field'         => 'growthic_career_trail',
                'field_label'   => __('Career Carousel', 'growthic'),
                'checkbox_text' => __('Include in Career Clothesline Carousel (/career)', 'growthic'),
                'field_help'    => __('Checked images automatically appear in the hanging clothesline carousel on /career. Drag to reorder under Career Gallery.', 'growthic'),
                'live_path'     => 'career',
                'rest_route'    => '/career-gallery',
                'reval_tag'     => 'career-gallery',
                'action_tag'    => 'career_gallery_updated',
                'modal_title'   => 'Select Career Clothesline Images',
                'modal_button'  => 'Add to Career Gallery',
                'save_button'   => __('Save Career Gallery', 'growthic'),
                'empty_hint'    => __('No custom images selected yet. /career currently displays the built-in fallback photos.', 'growthic'),
            ],
            'team_culture' => [
                'option'        => self::OPTION_TEAM_CULTURE_GALLERY,
                'slug'          => 'growthic-team-culture-gallery',
                'menu_title'    => __('Team & Culture Gallery', 'growthic'),
                'page_title'    => __('Team & Culture Hero Collage Gallery', 'growthic'),
                'description'   => __('Drag thumbnails to reorder photos in the interactive Spatial Canvas Collage on /team-and-culture (first 8 slots render on desktop, first 6 on mobile). You can also toggle photos directly from the Media Library.', 'growthic'),
                'field'         => 'growthic_team_culture_collage',
                'field_label'   => __('Team & Culture Hero', 'growthic'),
                'checkbox_text' => __('Include in Team & Culture Spatial Collage (/team-and-culture)', 'growthic'),
                'field_help'    => __('Checked images automatically populate the floating photo collage on /team-and-culture. Drag to reorder under Career Gallery -> Team & Culture Gallery.', 'growthic'),
                'live_path'     => 'team-and-culture',
                'rest_route'    => '/team-culture-gallery',
                'reval_tag'     => 'team-culture-gallery',
                'action_tag'    => 'team_culture_gallery_updated',
                'modal_title'   => 'Select Team & Culture Collage Images',
                'modal_button'  => 'Add to Team & Culture Gallery',
                'save_button'   => __('Save Team & Culture Gallery', 'growthic'),
                'empty_hint'    => __('No custom images selected yet. /team-and-culture currently displays the built-in fallback photos.', 'growthic'),
            ],
        ];
    }

    private function get_gallery_ids($option_name = self::OPTION_CAREER_HERO_GALLERY) {
        $raw = (string) get_option($option_name, '');
        return array_values(array_filter(array_map('absint', explode(',', $raw))));
    }

    public function sanitize_gallery_ids($value) {
        $ids = array_values(array_filter(array_map('absint', explode(',', (string) $value))));
        return implode(',', array_unique($ids));
    }

    public function add_menu() {
        $configs = $this->get_gallery_configs();
        $career  = $configs['career'];
        $team    = $configs['team_culture'];

        add_menu_page(
            $career['menu_title'],
            $career['menu_title'],
            'edit_posts',
            $career['slug'],
            [$this, 'render_career_gallery_page'],
            'dashicons-images-alt2',
            26
        );

        add_submenu_page(
            $career['slug'],
            $team['page_title'],
            $team['menu_title'],
            'edit_posts',
            $team['slug'],
            [$this, 'render_team_culture_gallery_page']
        );

        add_submenu_page(
            $career['slug'],
            __('Private CV Storage & Migration', 'growthic'),
            __('Private CV Storage', 'growthic'),
            'manage_options',
            'growthic-private-resumes',
            [$this, 'render_private_resumes_page']
        );
    }

    public function enqueue_media($hook_suffix) {
        if (
            strpos($hook_suffix, 'growthic-career-gallery') !== false ||
            strpos($hook_suffix, 'growthic-team-culture-gallery') !== false
        ) {
            wp_enqueue_media();
            wp_enqueue_script('jquery-ui-sortable');
        }
    }

    public function handle_save_gallery() {
        if (!current_user_can('edit_posts')) {
            wp_die(__('You do not have permission to update gallery images.', 'growthic'));
        }

        check_admin_referer('growthic_save_gallery_action', 'growthic_gallery_nonce');

        $configs     = $this->get_gallery_configs();
        $gallery_key = isset($_POST['gallery_key']) ? sanitize_key(wp_unslash($_POST['gallery_key'])) : 'career';
        $cfg         = isset($configs[$gallery_key]) ? $configs[$gallery_key] : $configs['career'];

        $raw_ids = isset($_POST['gallery_ids'])
            ? wp_unslash($_POST['gallery_ids'])
            : (isset($_POST[$cfg['option']]) ? wp_unslash($_POST[$cfg['option']]) : '');

        update_option($cfg['option'], $this->sanitize_gallery_ids($raw_ids));

        wp_safe_redirect(admin_url('admin.php?page=' . $cfg['slug'] . '&updated=1'));
        exit;
    }

    public function filter_attachment_field($form_fields, $post) {
        if (!wp_attachment_is_image($post->ID)) {
            return $form_fields;
        }

        foreach ($this->get_gallery_configs() as $cfg) {
            $gallery_ids = $this->get_gallery_ids($cfg['option']);
            $is_checked  = in_array((int) $post->ID, $gallery_ids, true);
            $field_key   = $cfg['field'];
            $field_name  = "attachments[{$post->ID}][{$field_key}]";

            $html  = '<input type="hidden" name="' . esc_attr($field_name) . '" value="0" />';
            $html .= '<label style="display:inline-flex; align-items:center; gap:6px; font-weight:500;">';
            $html .= '<input type="checkbox" name="' . esc_attr($field_name) . '" value="1" ' . checked($is_checked, true, false) . ' />';
            $html .= esc_html($cfg['checkbox_text']);
            $html .= '</label>';

            $form_fields[$field_key] = [
                'label' => $cfg['field_label'],
                'input' => 'html',
                'html'  => $html,
                'helps' => $cfg['field_help'],
            ];
        }

        return $form_fields;
    }

    public function save_attachment_field($post, $attachment) {
        if (!wp_attachment_is_image($post['ID'])) {
            return $post;
        }

        $post_id = (int) $post['ID'];
        foreach ($this->get_gallery_configs() as $cfg) {
            $field_key = $cfg['field'];
            if (!isset($attachment[$field_key])) {
                continue;
            }

            $gallery_ids = $this->get_gallery_ids($cfg['option']);
            $should_add  = ($attachment[$field_key] === '1' || $attachment[$field_key] === 'on');

            if ($should_add && !in_array($post_id, $gallery_ids, true)) {
                $gallery_ids[] = $post_id;
                update_option($cfg['option'], implode(',', $gallery_ids));
            } elseif (!$should_add && in_array($post_id, $gallery_ids, true)) {
                $gallery_ids = array_values(array_diff($gallery_ids, [$post_id]));
                update_option($cfg['option'], implode(',', $gallery_ids));
            }
        }

        return $post;
    }

    public function revalidate_career_page() {
        Growthic_Headless_Infra::purge_litespeed_urls(['growthic/v1/career-gallery']);
        Growthic_Headless_Infra::dispatch_revalidation('career-gallery', '/career', [
            'action' => 'career_gallery_updated',
        ]);
    }

    public function revalidate_team_culture_page() {
        Growthic_Headless_Infra::purge_litespeed_urls(['growthic/v1/team-culture-gallery']);
        Growthic_Headless_Infra::dispatch_revalidation('team-culture-gallery', '/team-and-culture', [
            'action' => 'team_culture_gallery_updated',
        ]);
    }

    public function render_career_gallery_page() {
        $this->render_gallery_admin_page('career');
    }

    public function render_team_culture_gallery_page() {
        $this->render_gallery_admin_page('team_culture');
    }

    private function render_gallery_admin_page($gallery_key) {
        $configs      = $this->get_gallery_configs();
        $cfg          = $configs[$gallery_key];
        $gallery_ids  = $this->get_gallery_ids($cfg['option']);
        $frontend_url = Growthic_Headless_Infra::get_frontend_url();
        $live_url     = trailingslashit($frontend_url) . $cfg['live_path'];
        $saved        = isset($_GET['updated']) && $_GET['updated'] === '1';
        ?>
        <div class="wrap">
            <h1 style="display:flex; align-items:center; gap:8px;">
                <span class="dashicons dashicons-images-alt2"></span>
                <?php echo esc_html($cfg['page_title']); ?>
            </h1>
            <p><?php echo esc_html($cfg['description']); ?></p>

            <?php if ($saved) : ?>
                <div class="notice notice-success is-dismissible">
                    <p><?php _e('Gallery saved and live cache revalidation triggered.', 'growthic'); ?></p>
                </div>
            <?php endif; ?>

            <style>
                #growthic-drag-gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 14px; margin: 18px 0 22px; max-width: 980px; }
                .growthic-drag-card { position: relative; background: #fff; border: 1px solid #dcdcde; border-radius: 10px; padding: 8px; cursor: move; box-shadow: 0 1px 3px rgba(0,0,0,0.04); transition: box-shadow 0.15s ease, border-color 0.15s ease; user-select: none; }
                .growthic-drag-card:hover { border-color: #2271b1; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
                .growthic-drag-placeholder { border: 2px dashed #2271b1; border-radius: 10px; background: #f0f6fc; min-height: 170px; }
                .growthic-drag-thumb { width: 100%; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 6px; display: block; background: #f6f7f7; }
                .growthic-order-badge { position: absolute; top: 14px; left: 14px; background: rgba(17, 17, 17, 0.82); color: #fff; font-size: 11px; font-weight: 600; padding: 2px 7px; border-radius: 999px; pointer-events: none; }
                .growthic-remove-btn { position: absolute; top: 14px; right: 14px; width: 24px; height: 24px; border: none; border-radius: 999px; background: rgba(255,255,255,0.95); color: #b32d2e; font-size: 16px; line-height: 1; cursor: pointer; box-shadow: 0 1px 4px rgba(0,0,0,0.18); }
                .growthic-remove-btn:hover { background: #b32d2e; color: #fff; }
                .growthic-drag-title { margin-top: 8px; font-size: 12px; color: #3c434a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            </style>

            <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>" id="growthic-gallery-form">
                <input type="hidden" name="action" value="growthic_save_gallery" />
                <input type="hidden" name="gallery_key" value="<?php echo esc_attr($gallery_key); ?>" />
                <?php wp_nonce_field('growthic_save_gallery_action', 'growthic_gallery_nonce'); ?>
                <input type="hidden" id="growthic-gallery-input" name="gallery_ids" value="<?php echo esc_attr(implode(',', $gallery_ids)); ?>" />

                <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-top:16px;">
                    <button type="button" class="button button-secondary button-large" id="growthic-gallery-add">
                        <span class="dashicons dashicons-plus-alt2" style="margin-top:4px;"></span>
                        <?php _e('Select / Add Images', 'growthic'); ?>
                    </button>
                    <button type="button" class="button" id="growthic-gallery-clear" <?php echo empty($gallery_ids) ? 'style="display:none;"' : ''; ?>>
                        <?php _e('Clear All', 'growthic'); ?>
                    </button>
                    <a href="<?php echo esc_url($live_url); ?>" target="_blank" rel="noopener noreferrer" class="button">
                        <?php printf(esc_html__('View Live /%s Page', 'growthic'), esc_html($cfg['live_path'])); ?> &nearr;
                    </a>
                    <span id="growthic-unsaved-badge" style="display:none; color:#996800; font-weight:600; font-size:13px;">&bull; <?php _e('Unsaved changes', 'growthic'); ?></span>
                </div>

                <div id="growthic-drag-gallery">
                    <?php foreach ($gallery_ids as $idx => $gid) :
                        $thumb = wp_get_attachment_image_url($gid, 'medium') ?: wp_get_attachment_image_url($gid, 'thumbnail');
                        if (!$thumb) continue;
                        $title = get_the_title($gid) ?: ('Image #' . $gid);
                    ?>
                        <div class="growthic-drag-card" data-id="<?php echo esc_attr($gid); ?>">
                            <span class="growthic-order-badge">#<?php echo (int) ($idx + 1); ?></span>
                            <button type="button" class="growthic-remove-btn" title="<?php esc_attr_e('Remove', 'growthic'); ?>">&times;</button>
                            <img src="<?php echo esc_url($thumb); ?>" alt="" class="growthic-drag-thumb" draggable="false" />
                            <div class="growthic-drag-title"><?php echo esc_html($title); ?></div>
                        </div>
                    <?php endforeach; ?>
                </div>

                <p id="growthic-empty-hint" class="description" <?php echo !empty($gallery_ids) ? 'style="display:none;"' : ''; ?>>
                    <?php echo esc_html($cfg['empty_hint']); ?>
                </p>

                <?php submit_button($cfg['save_button'], 'primary large'); ?>
            </form>

            <script>
            jQuery(function($) {
                var $input = $('#growthic-gallery-input');
                var $grid  = $('#growthic-drag-gallery');
                var $clear = $('#growthic-gallery-clear');
                var $empty = $('#growthic-empty-hint');
                var $dirty = $('#growthic-unsaved-badge');
                var frame;

                function syncOrder(markDirty) {
                    var ids = [];
                    $grid.find('.growthic-drag-card').each(function(idx) {
                        var $card = $(this);
                        var id = $card.data('id');
                        if (id) {
                            ids.push(id);
                            $card.find('.growthic-order-badge').text('#' + (idx + 1));
                        }
                    });
                    $input.val(ids.join(','));
                    $clear.toggle(ids.length > 0);
                    $empty.toggle(ids.length === 0);
                    if (markDirty) $dirty.show();
                }

                function appendCard(id, thumbUrl, titleText) {
                    if ($grid.find('[data-id="' + id + '"]').length) return;
                    var count = $grid.find('.growthic-drag-card').length + 1;
                    var $card = $('<div class="growthic-drag-card"></div>').attr('data-id', id);
                    $card.append('<span class="growthic-order-badge">#' + count + '</span>');
                    $card.append('<button type="button" class="growthic-remove-btn" title="Remove">&times;</button>');
                    $card.append($('<img class="growthic-drag-thumb" alt="" draggable="false" />').attr('src', thumbUrl));
                    $card.append($('<div class="growthic-drag-title"></div>').text(titleText || ('Image #' + id)));
                    $grid.append($card);
                }

                $grid.sortable({ items: '.growthic-drag-card', placeholder: 'growthic-drag-placeholder', tolerance: 'pointer', update: function() { syncOrder(true); } });

                $('#growthic-gallery-add').on('click', function(e) {
                    e.preventDefault();
                    if (frame) { frame.open(); return; }
                    frame = wp.media({
                        title: <?php echo wp_json_encode($cfg['modal_title']); ?>,
                        button: { text: <?php echo wp_json_encode($cfg['modal_button']); ?> },
                        library: { type: 'image' },
                        multiple: 'add'
                    });
                    frame.on('select', function() {
                        var selection = frame.state().get('selection').toJSON();
                        selection.forEach(function(att) {
                            var thumb = (att.sizes && att.sizes.medium && att.sizes.medium.url)
                                ? att.sizes.medium.url
                                : ((att.sizes && att.sizes.thumbnail && att.sizes.thumbnail.url) ? att.sizes.thumbnail.url : att.url);
                            appendCard(att.id, thumb, att.title || att.filename);
                        });
                        syncOrder(true);
                    });
                    frame.open();
                });

                $('#growthic-gallery-clear').on('click', function() { $grid.empty(); syncOrder(true); });
                $grid.on('click', '.growthic-remove-btn', function(e) { e.stopPropagation(); $(this).closest('.growthic-drag-card').remove(); syncOrder(true); });
            });
            </script>
        </div>
        <?php
    }

    public function register_routes() {
        register_rest_route('growthic/v1', '/career-gallery', [
            'methods'             => 'GET',
            'callback'            => [$this, 'handle_career_gallery'],
            'permission_callback' => '__return_true',
        ]);

        register_rest_route('growthic/v1', '/team-culture-gallery', [
            'methods'             => 'GET',
            'callback'            => [$this, 'handle_team_culture_gallery'],
            'permission_callback' => '__return_true',
        ]);

        register_rest_route('growthic/v1', '/apply', [
            'methods'             => 'POST',
            'callback'            => [$this, 'handle_headless_apply'],
            'permission_callback' => '__return_true',
        ]);

        register_rest_field('awsm_job_openings', 'job_meta', [
            'get_callback' => function ($post_arr) {
                $post_id = intval($post_arr['id'] ?? 0);
                if (!$post_id) {
                    return null;
                }

                $read_terms = function ($taxonomy) use ($post_id) {
                    if (!taxonomy_exists($taxonomy)) {
                        return [];
                    }
                    $terms = wp_get_post_terms($post_id, $taxonomy, ['fields' => 'names']);
                    if (is_wp_error($terms) || !is_array($terms)) {
                        return [];
                    }
                    return array_values(array_filter(array_map('strval', $terms)));
                };

                $categories  = $read_terms('job-category');
                $types       = $read_terms('job-type');
                $locations   = $read_terms('job-location');
                $expiry      = trim((string) get_post_meta($post_id, 'awsm_job_expiry', true));
                $experience  = trim((string) get_post_meta($post_id, 'awsm_job_experience', true));
                $remote_meta = get_post_meta($post_id, 'awsm_is_remote', true);

                $is_remote = !empty($remote_meta);
                if (!$is_remote) {
                    foreach (array_merge($locations, $types) as $val) {
                        if (preg_match('/\b(remote|anywhere|telecommute|work from home)\b/i', $val)) {
                            $is_remote = true;
                            break;
                        }
                    }
                }

                return [
                    'categories' => $categories,
                    'types'      => $types,
                    'locations'  => $locations,
                    'expiry'     => $expiry,
                    'experience' => $experience,
                    'is_remote'  => $is_remote,
                ];
            },
            'schema' => null,
        ]);
    }

    private function build_gallery_response($option_name) {
        $ids    = $this->get_gallery_ids($option_name);
        $images = [];

        foreach ($ids as $id) {
            $url = wp_get_attachment_image_url($id, 'large') ?: wp_get_attachment_url($id);
            if (!$url) continue;
            $images[] = [
                'id'  => $id,
                'url' => $url,
                'alt' => get_post_meta($id, '_wp_attachment_image_alt', true) ?: get_the_title($id) ?: 'Growthic culture',
            ];
        }

        $response = rest_ensure_response([
            'images' => $images,
            'count'  => count($images),
        ]);
        $response->header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
        $response->header('X-LiteSpeed-Cache-Control', 'no-cache');
        return $response;
    }

    public function handle_career_gallery() {
        return $this->build_gallery_response(self::OPTION_CAREER_HERO_GALLERY);
    }

    public function handle_team_culture_gallery() {
        return $this->build_gallery_response(self::OPTION_TEAM_CULTURE_GALLERY);
    }

    private function normalize_dir_path($path) {
        $resolved = @realpath($path);
        $target   = $resolved !== false ? $resolved : (string) $path;
        return rtrim(str_replace('\\', '/', $target), '/');
    }

    private function is_path_within($candidate, $parent) {
        $candidate = rtrim(str_replace('\\', '/', (string) $candidate), '/');
        $parent    = rtrim(str_replace('\\', '/', (string) $parent), '/');
        if (empty($parent) || $parent === '/') {
            return false;
        }
        return $candidate === $parent || strpos($candidate . '/', $parent . '/') === 0;
    }

    private function get_outside_webroot_dir() {
        $abs_norm = $this->normalize_dir_path(ABSPATH);
        $doc_norm = !empty($_SERVER['DOCUMENT_ROOT'])
            ? $this->normalize_dir_path($_SERVER['DOCUMENT_ROOT'])
            : '';

        $parent = dirname($abs_norm);
        for ($i = 0; $i < 5; $i++) {
            if (empty($parent) || $parent === '/' || $parent === '.') {
                return '';
            }
            $in_doc = !empty($doc_norm) && $this->is_path_within($parent, $doc_norm);
            $in_abs = $this->is_path_within($parent, $abs_norm);
            if (!$in_doc && !$in_abs) {
                return $parent . '/growthic-private-resumes';
            }
            $next = dirname($parent);
            if ($next === $parent) {
                return '';
            }
            $parent = $next;
        }
        return '';
    }

    private function get_allowed_private_resume_roots() {
        $roots = [];
        $outside_root = $this->get_outside_webroot_dir();
        if (!empty($outside_root)) {
            $roots[] = ['type' => 'outside_webroot', 'dir' => $outside_root];
        }

        // Legacy fallback check only in case files existed in dirname(ABSPATH) from 1.6.0
        $legacy_parent_root = $this->normalize_dir_path(dirname(ABSPATH)) . '/growthic-private-resumes';
        $doc_norm           = !empty($_SERVER['DOCUMENT_ROOT']) ? $this->normalize_dir_path($_SERVER['DOCUMENT_ROOT']) : '';
        if (!empty($legacy_parent_root) && $legacy_parent_root !== $outside_root && (empty($doc_norm) || !$this->is_path_within($legacy_parent_root, $doc_norm))) {
            $roots[] = ['type' => 'outside_webroot', 'dir' => $legacy_parent_root];
        }

        $uploads = wp_upload_dir();
        if (!empty($uploads['basedir'])) {
            $uploads_root = rtrim(str_replace('\\', '/', $uploads['basedir']), '/') . '/growthic-private-resumes';
            $roots[] = ['type' => 'protected_uploads', 'dir' => $uploads_root];
        }
        return $roots;
    }

    public function cleanup_private_resume_on_delete($post_id) {
        if (get_post_type($post_id) !== 'awsm_job_application') {
            return;
        }
        $stored_path = (string) get_post_meta($post_id, 'awsm_private_resume_path', true);
        if (empty($stored_path)) {
            return;
        }
        $real_file = @realpath($stored_path);
        if (!$real_file || !is_file($real_file)) {
            return;
        }
        foreach ($this->get_allowed_private_resume_roots() as $root) {
            $real_root = @realpath($root['dir']);
            if ($real_root && strpos($real_file, rtrim($real_root, '/\\') . DIRECTORY_SEPARATOR) === 0) {
                @unlink($real_file);
                break;
            }
        }
    }

    private function harden_protected_directory($dir) {
        if (!file_exists($dir . '/.htaccess')) {
            @file_put_contents($dir . '/.htaccess', "Order Allow,Deny\nDeny from all\n<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n");
        }
        if (!file_exists($dir . '/index.php')) {
            @file_put_contents($dir . '/index.php', "<?php http_response_code(403); exit;\n");
        }
    }

    private function resolve_writable_private_resume_dir() {
        foreach ($this->get_allowed_private_resume_roots() as $candidate) {
            $dir = $candidate['dir'];
            if (!is_dir($dir)) {
                @mkdir($dir, 0750, true);
            }
            if (is_dir($dir) && is_writable($dir)) {
                if ($candidate['type'] === 'protected_uploads') {
                    $this->harden_protected_directory($dir);
                } else {
                    if (!file_exists($dir . '/index.php')) {
                        @file_put_contents($dir . '/index.php', "<?php http_response_code(403); exit;\n");
                    }
                }
                return ['type' => $candidate['type'], 'dir' => $dir];
            }
        }
        return null;
    }

    private function has_required_docx_entries($binary) {
        $len = strlen($binary);
        if ($len < 30 || substr($binary, 0, 4) !== "\x50\x4b\x03\x04") {
            return false;
        }

        $search_start = max(0, $len - 65558);
        $eocd_offset  = -1;
        for ($i = $len - 22; $i >= $search_start; $i--) {
            if (substr($binary, $i, 4) === "\x50\x4b\x05\x06") {
                $eocd_offset = $i;
                break;
            }
        }
        if ($eocd_offset < 0) {
            return false;
        }

        $unpacked = unpack('ventries/Vcd_size/Vcd_offset', substr($binary, $eocd_offset + 10, 10));
        if (!$unpacked) {
            return false;
        }
        $entries   = $unpacked['entries'];
        $cd_size   = $unpacked['cd_size'];
        $cd_offset = $unpacked['cd_offset'];
        if ($entries <= 0 || $entries >= 10000 || ($cd_offset + $cd_size) > $len) {
            return false;
        }

        $found  = [];
        $cursor = $cd_offset;
        for ($i = 0; $i < $entries && ($cursor + 46) <= ($cd_offset + $cd_size); $i++) {
            if (substr($binary, $cursor, 4) !== "\x50\x4b\x01\x02") {
                break;
            }
            $lens = unpack('vname_len/vextra_len/vcomment_len', substr($binary, $cursor + 28, 6));
            if (!$lens) {
                break;
            }
            $header_end = $cursor + 46 + $lens['name_len'];
            if ($header_end > $len) {
                break;
            }
            $name         = substr($binary, $cursor + 46, $lens['name_len']);
            $found[$name] = true;
            $cursor       = $header_end + $lens['extra_len'] + $lens['comment_len'];
        }

        return !empty($found['[Content_Types].xml']) && !empty($found['word/document.xml']);
    }

    private function validate_resume_binary($ext, $binary) {
        $ext = strtolower((string) $ext);
        if ($ext === 'pdf') {
            return strlen($binary) >= 5 && substr($binary, 0, 5) === '%PDF-';
        }
        if ($ext === 'doc') {
            return strlen($binary) >= 8 && substr($binary, 0, 8) === "\xD0\xCF\x11\xE0\xA1\xB1\x1A\xE1";
        }
        if ($ext === 'docx') {
            return $this->has_required_docx_entries($binary);
        }
        return false;
    }

    private function mime_for_resume_ext($ext) {
        $ext = strtolower((string) $ext);
        if ($ext === 'pdf') return 'application/pdf';
        if ($ext === 'doc') return 'application/msword';
        if ($ext === 'docx') return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        return 'application/octet-stream';
    }

    private function save_private_resume_bytes($ext, $binary) {
        $storage = $this->resolve_writable_private_resume_dir();
        if (!$storage) {
            return new WP_Error('resume_storage_unavailable', __('Unable to prepare private resume storage.', 'growthic'), ['status' => 500]);
        }

        $rand = function_exists('random_bytes')
            ? bin2hex(random_bytes(16))
            : md5(wp_generate_password(32, true, true) . microtime(true));

        $stored_name = $rand . '.' . strtolower($ext);
        $target_path = rtrim($storage['dir'], '/\\') . DIRECTORY_SEPARATOR . $stored_name;
        $written     = @file_put_contents($target_path, $binary, LOCK_EX);

        if ($written === false || intval($written) !== strlen($binary)) {
            if (file_exists($target_path)) {
                @unlink($target_path);
            }
            return new WP_Error('resume_write_failed', __('Failed to save the uploaded CV securely.', 'growthic'), ['status' => 500]);
        }

        @chmod($target_path, 0640);
        return [
            'path'    => $target_path,
            'storage' => $storage['type'],
            'mime'    => $this->mime_for_resume_ext($ext),
        ];
    }

    private function build_private_resume_download_url($app_id) {
        return wp_nonce_url(
            admin_url('admin-post.php?action=growthic_download_resume&application_id=' . absint($app_id)),
            'growthic_download_resume_' . absint($app_id)
        );
    }

    public function handle_download_resume() {
        if (!is_user_logged_in()) {
            auth_redirect();
        }

        $app_id = isset($_GET['application_id']) ? absint($_GET['application_id']) : 0;
        if (!$app_id || get_post_type($app_id) !== 'awsm_job_application') {
            wp_die(__('Application not found.', 'growthic'), __('Not Found', 'growthic'), ['response' => 404]);
        }

        if (!current_user_can('edit_post', $app_id)) {
            wp_die(__('You do not have permission to download this resume.', 'growthic'), __('Forbidden', 'growthic'), ['response' => 403]);
        }

        check_admin_referer('growthic_download_resume_' . $app_id);

        $stored_path = (string) get_post_meta($app_id, 'awsm_private_resume_path', true);
        if (empty($stored_path)) {
            wp_die(__('No private resume file recorded for this application.', 'growthic'), __('Not Found', 'growthic'), ['response' => 404]);
        }

        $real_file = realpath($stored_path);
        $allowed   = false;
        if ($real_file && is_file($real_file) && is_readable($real_file)) {
            foreach ($this->get_allowed_private_resume_roots() as $root) {
                $real_root = realpath($root['dir']);
                if ($real_root && strpos($real_file, rtrim($real_root, '/\\') . DIRECTORY_SEPARATOR) === 0) {
                    $allowed = true;
                    break;
                }
            }
        }

        if (!$allowed) {
            wp_die(__('Requested resume could not be accessed.', 'growthic'), __('Not Found', 'growthic'), ['response' => 404]);
        }

        $display_name = sanitize_file_name((string) get_post_meta($app_id, 'awsm_private_resume_filename', true));
        if (empty($display_name)) {
            $display_name = basename($real_file);
        }
        $ext  = strtolower(pathinfo($real_file, PATHINFO_EXTENSION));
        $mime = $this->mime_for_resume_ext($ext);

        while (ob_get_level() > 0) {
            ob_end_clean();
        }
        nocache_headers();
        header('Content-Type: ' . $mime);
        header('Content-Disposition: attachment; filename="' . str_replace('"', '', $display_name) . '"');
        header('Content-Length: ' . filesize($real_file));
        header('X-Content-Type-Options: nosniff');
        header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
        header('Pragma: no-cache');
        readfile($real_file);
        exit;
    }

    public function register_resume_metabox() {
        add_meta_box(
            'growthic_private_resume_box',
            __('Candidate Resume / CV (Private Storage)', 'growthic'),
            [$this, 'render_resume_metabox'],
            'awsm_job_application',
            'side',
            'high'
        );
    }

    public function render_resume_metabox($post) {
        $private_path = (string) get_post_meta($post->ID, 'awsm_private_resume_path', true);
        $filename     = (string) get_post_meta($post->ID, 'awsm_private_resume_filename', true);
        $storage      = (string) get_post_meta($post->ID, 'awsm_private_resume_storage', true);

        if (!empty($private_path)) {
            $download_url = $this->build_private_resume_download_url($post->ID);
            echo '<p><strong>' . esc_html($filename ?: basename($private_path)) . '</strong></p>';
            echo '<p class="description" style="margin-bottom:10px;">Storage: <code>' . esc_html($storage ?: 'private') . '</code></p>';
            echo '<a href="' . esc_url($download_url) . '" class="button button-primary">' . esc_html__('Download Resume (Private)', 'growthic') . '</a>';
            return;
        }

        $legacy_url = (string) get_post_meta($post->ID, 'awsm_attachment_url', true);
        $attach_id  = absint(get_post_meta($post->ID, 'awsm_attachment_id', true));
        if ($attach_id > 0 || $this->is_local_upload_url($legacy_url)) {
            echo '<p class="description">' . esc_html__('Legacy public resume URL detected. Run Private CV Storage migration to move it.', 'growthic') . '</p>';
            echo '<a href="' . esc_url(admin_url('admin.php?page=growthic-private-resumes')) . '" class="button">' . esc_html__('Open Migration Tool', 'growthic') . '</a>';
            return;
        }
        if (!empty($legacy_url)) {
            echo '<p><a href="' . esc_url($legacy_url) . '" target="_blank" rel="noopener noreferrer">' . esc_html__('View External Portfolio Link', 'growthic') . '</a></p>';
            return;
        }

        echo '<p class="description">' . esc_html__('No resume attached.', 'growthic') . '</p>';
    }

    public function add_resume_column($columns) {
        $columns['growthic_private_cv'] = __('Private CV', 'growthic');
        return $columns;
    }

    public function render_resume_column($column, $post_id) {
        if ($column !== 'growthic_private_cv') {
            return;
        }
        $private_path = (string) get_post_meta($post_id, 'awsm_private_resume_path', true);
        if (!empty($private_path) && current_user_can('edit_post', $post_id)) {
            $url = $this->build_private_resume_download_url($post_id);
            echo '<a href="' . esc_url($url) . '" class="button button-small">' . esc_html__('Download CV', 'growthic') . '</a>';
        } else {
            echo '&mdash;';
        }
    }

    private function normalize_url_for_compare($url) {
        return preg_replace('#^https?://#i', '', trim((string) $url));
    }

    private function is_local_upload_url($url) {
        $url = trim((string) $url);
        if (empty($url)) {
            return false;
        }
        $uploads     = wp_upload_dir();
        $uploads_url = !empty($uploads['baseurl']) ? rtrim($uploads['baseurl'], '/') : '';
        if (empty($uploads_url)) {
            return false;
        }
        $norm_url  = $this->normalize_url_for_compare($url);
        $norm_base = $this->normalize_url_for_compare($uploads_url);
        return strpos($norm_url, $norm_base . '/') === 0;
    }

    private function collect_attachment_files($attach_id, $primary_file = '', $uploads_base = '') {
        $files = [];
        $add_if_safe = function ($path) use (&$files, $uploads_base) {
            if (empty($path) || !is_string($path)) {
                return;
            }
            $clean = str_replace(["\0", '..'], '', $path);
            $real  = @realpath($clean);
            $target = $real !== false ? $real : $clean;
            if (!empty($uploads_base) && !$this->is_path_within($target, $uploads_base)) {
                return;
            }
            if (!in_array($target, $files, true)) {
                $files[] = $target;
            }
        };

        if (!empty($primary_file)) {
            $add_if_safe($primary_file);
        }

        if ($attach_id > 0) {
            $attached = get_attached_file($attach_id);
            if ($attached) {
                $add_if_safe($attached);
            }
            if (function_exists('wp_get_original_image_path')) {
                $orig = wp_get_original_image_path($attach_id);
                if ($orig) {
                    $add_if_safe($orig);
                }
            }
            $meta = wp_get_attachment_metadata($attach_id);
            $base_ref = $attached ?: $primary_file;
            if (is_array($meta) && !empty($base_ref)) {
                $dir = dirname($base_ref);
                if (!empty($meta['original_image'])) {
                    $add_if_safe($dir . DIRECTORY_SEPARATOR . basename($meta['original_image']));
                }
                if (!empty($meta['sizes']) && is_array($meta['sizes'])) {
                    foreach ($meta['sizes'] as $size_info) {
                        if (!empty($size_info['file'])) {
                            $add_if_safe($dir . DIRECTORY_SEPARATOR . basename($size_info['file']));
                        }
                    }
                }
            }
            $backups = get_post_meta($attach_id, '_wp_attachment_backup_sizes', true);
            if (is_array($backups) && !empty($base_ref)) {
                $dir = dirname($base_ref);
                foreach ($backups as $b_info) {
                    if (!empty($b_info['file'])) {
                        $add_if_safe($dir . DIRECTORY_SEPARATOR . basename($b_info['file']));
                    }
                }
            }
        }

        return $files;
    }

    private function find_legacy_public_resume_app_ids() {
        $posts = get_posts([
            'post_type'   => 'awsm_job_application',
            'post_status' => 'any',
            'numberposts' => -1,
            'fields'      => 'ids',
        ]);
        $legacy_ids = [];
        foreach ($posts as $pid) {
            $attach_id      = absint(get_post_meta($pid, 'awsm_attachment_id', true));
            $attach_url     = (string) get_post_meta($pid, 'awsm_attachment_url', true);
            $tracked_legacy = get_post_meta($pid, 'awsm_legacy_public_files', true);

            $has_legacy_meta =
                $attach_id > 0 ||
                $this->is_local_upload_url($attach_url) ||
                (!empty($tracked_legacy) && is_array($tracked_legacy));

            if ($has_legacy_meta) {
                $legacy_ids[] = $pid;
            }
        }
        return $legacy_ids;
    }

    public function render_private_resumes_page() {
        if (!current_user_can('manage_options')) {
            wp_die(__('Insufficient permissions.', 'growthic'));
        }
        $legacy_ids     = $this->find_legacy_public_resume_app_ids();
        $legacy_count   = count($legacy_ids);
        $active_storage = $this->resolve_writable_private_resume_dir();
        $migrated       = isset($_GET['migrated']) ? absint($_GET['migrated']) : null;
        $skipped        = isset($_GET['skipped']) ? absint($_GET['skipped']) : null;
        $failed         = isset($_GET['failed']) ? absint($_GET['failed']) : null;
        $still_public   = isset($_GET['still_public']) ? absint($_GET['still_public']) : 0;
        ?>
        <div class="wrap">
            <h1><?php _e('Private CV Storage &amp; Legacy Migration', 'growthic'); ?></h1>

            <?php if ($active_storage) : ?>
                <p>
                    <strong><?php _e('Active Storage Type:', 'growthic'); ?></strong>
                    <code><?php echo esc_html($active_storage['type']); ?></code>
                    &nbsp;|&nbsp;
                    <strong><?php _e('Active Directory:', 'growthic'); ?></strong>
                    <code><?php echo esc_html($active_storage['dir']); ?></code>
                </p>
                <?php if ($active_storage['type'] === 'protected_uploads') : ?>
                    <div class="notice notice-warning"><p>
                        <strong><?php _e('Uploads Fallback Active:', 'growthic'); ?></strong>
                        <?php _e('A writable directory outside the document root was not available, so private CVs are saved inside the hardened uploads fallback directory using random filenames.', 'growthic'); ?>
                    </p></div>
                <?php endif; ?>
            <?php else : ?>
                <div class="notice notice-error"><p>
                    <?php _e('No writable private CV storage directory is currently available.', 'growthic'); ?>
                </p></div>
            <?php endif; ?>

            <?php if ($migrated !== null) : ?>
                <div class="notice <?php echo $failed > 0 ? 'notice-warning' : 'notice-success'; ?> is-dismissible"><p>
                    <?php echo esc_html(sprintf('Migration batch complete: %d moved, %d skipped, %d failed. %d remaining.', $migrated, intval($skipped), intval($failed), $legacy_count)); ?>
                    <?php if ($still_public > 0) : ?>
                        <br /><strong><?php echo esc_html(sprintf('%d item(s): private copy saved, public file still exists — kept listed for retry.', $still_public)); ?></strong>
                    <?php endif; ?>
                </p></div>
            <?php endif; ?>

            <div class="notice notice-info"><p>
                <?php _e('New candidate resumes are saved with random filenames and served only through authenticated admin downloads. Batches process up to 20 applications per click.', 'growthic'); ?>
                <br /><strong><?php _e('Hostinger CDN Reminder:', 'growthic'); ?></strong>
                <?php _e('After completing migration, purge the Hostinger CDN / LiteSpeed cache from Hostinger hPanel so any previously cached public file URLs are invalidated.', 'growthic'); ?>
            </p></div>

            <p><strong><?php _e('Remaining applications with legacy public CVs:', 'growthic'); ?></strong> <code><?php echo esc_html($legacy_count); ?></code></p>
            <?php if ($legacy_count > 0) : ?>
                <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
                    <?php wp_nonce_field('growthic_migrate_resumes'); ?>
                    <input type="hidden" name="action" value="growthic_migrate_resumes" />
                    <?php submit_button(__('Move Next Batch (Up to 20 CVs) to Private Storage', 'growthic'), 'primary'); ?>
                </form>
            <?php else : ?>
                <p><em><?php _e('All existing applications are private or have no legacy public CV remaining.', 'growthic'); ?></em></p>
            <?php endif; ?>
        </div>
        <?php
    }

    private function verify_saved_private_copy($path, $expected_size, $expected_sha256) {
        if (empty($path)) {
            return false;
        }
        clearstatcache(true, $path);
        if (!is_file($path) || !is_readable($path)) {
            return false;
        }
        $actual_size = filesize($path);
        if ($expected_size !== null && intval($expected_size) > 0 && intval($actual_size) !== intval($expected_size)) {
            return false;
        }
        if (!empty($expected_sha256)) {
            $actual_hash = hash_file('sha256', $path);
            if (!$actual_hash || !hash_equals($expected_sha256, $actual_hash)) {
                return false;
            }
        }
        return intval($actual_size) > 0;
    }

    public function handle_migrate_resumes() {
        if (!current_user_can('manage_options')) {
            wp_die(__('Insufficient permissions.', 'growthic'), '', ['response' => 403]);
        }
        check_admin_referer('growthic_migrate_resumes');

        $uploads       = wp_upload_dir();
        $uploads_base  = !empty($uploads['basedir']) ? realpath($uploads['basedir']) : '';
        $uploads_url   = !empty($uploads['baseurl']) ? rtrim($uploads['baseurl'], '/') : '';
        $norm_base_url = $this->normalize_url_for_compare($uploads_url);

        $all_legacy_ids = $this->find_legacy_public_resume_app_ids();
        $batch_ids      = array_slice($all_legacy_ids, 0, 20);
        $migrated       = 0;
        $skipped        = 0;
        $failed         = 0;
        $still_public   = 0;

        // Track full map of attachment_id => count of all legacy apps referencing it so
        // we never delete a shared attachment until every referencing app has a verified private copy.
        $all_ref_counts = [];
        foreach ($all_legacy_ids as $pid) {
            $aid = absint(get_post_meta($pid, 'awsm_attachment_id', true));
            if ($aid > 0) {
                $all_ref_counts[$aid] = ($all_ref_counts[$aid] ?? 0) + 1;
            }
        }

        // Steps (a) & (b): Write private copy + verify size & SHA-256 -> persist private path + old file list cleanly.
        $ready_groups = [];
        foreach ($batch_ids as $app_id) {
            $attach_id       = absint(get_post_meta($app_id, 'awsm_attachment_id', true));
            $attach_url      = (string) get_post_meta($app_id, 'awsm_attachment_url', true);
            $tracked_legacy  = get_post_meta($app_id, 'awsm_legacy_public_files', true);
            $existing_path   = (string) get_post_meta($app_id, 'awsm_private_resume_path', true);
            $existing_size   = get_post_meta($app_id, 'awsm_private_resume_size', true);
            $existing_sha256 = (string) get_post_meta($app_id, 'awsm_private_resume_sha256', true);

            $source = $attach_id ? get_attached_file($attach_id) : '';
            if ((!$source || !file_exists($source)) && $uploads_base && $norm_base_url && $this->is_local_upload_url($attach_url)) {
                $norm_attach = $this->normalize_url_for_compare($attach_url);
                $rel         = ltrim(substr($norm_attach, strlen($norm_base_url)), '/');
                $source      = $uploads_base . DIRECTORY_SEPARATOR . str_replace(['..', "\0"], '', $rel);
            }
            $real_src = ($source && $uploads_base) ? realpath($source) : false;
            if ($real_src && !$this->is_path_within($real_src, $uploads_base)) {
                $real_src = false;
            }

            $files_to_delete = is_array($tracked_legacy) ? $tracked_legacy : [];
            foreach ($this->collect_attachment_files($attach_id, $real_src ?: '', $uploads_base ?: '') as $cf) {
                if (!in_array($cf, $files_to_delete, true)) {
                    $files_to_delete[] = $cf;
                }
            }

            $has_valid_private = $this->verify_saved_private_copy($existing_path, $existing_size ?: null, $existing_sha256);

            if (!$has_valid_private) {
                if (!$real_src || !is_file($real_src)) {
                    $failed++;
                    continue;
                }
                $ext    = strtolower(pathinfo($real_src, PATHINFO_EXTENSION));
                $binary = @file_get_contents($real_src);
                if ($binary === false || !in_array($ext, ['pdf', 'doc', 'docx'], true) || !$this->validate_resume_binary($ext, $binary)) {
                    $failed++;
                    continue;
                }

                $src_size   = strlen($binary);
                $src_sha256 = hash('sha256', $binary);
                $saved      = $this->save_private_resume_bytes($ext, $binary);
                if (is_wp_error($saved)) {
                    $failed++;
                    continue;
                }

                // Step (a) verify size & SHA-256 on disk
                if (!$this->verify_saved_private_copy($saved['path'], $src_size, $src_sha256)) {
                    @unlink($saved['path']);
                    $failed++;
                    continue;
                }

                // Step (b) persist private metadata BEFORE deleting original; keep old attachment meta
                update_post_meta($app_id, 'awsm_private_resume_path', $saved['path']);
                update_post_meta($app_id, 'awsm_private_resume_filename', sanitize_file_name(basename($real_src)));
                update_post_meta($app_id, 'awsm_private_resume_mime', $saved['mime']);
                update_post_meta($app_id, 'awsm_private_resume_storage', $saved['storage']);
                update_post_meta($app_id, 'awsm_private_resume_size', $src_size);
                update_post_meta($app_id, 'awsm_private_resume_sha256', $src_sha256);
                update_post_meta($app_id, 'awsm_legacy_public_files', $files_to_delete);
            } else {
                // Resuming an interrupted migration: ensure tracked files stay persisted before Step (c)
                update_post_meta($app_id, 'awsm_legacy_public_files', $files_to_delete);
            }

            $group_key = $attach_id > 0
                ? ('att:' . $attach_id)
                : ('files:' . md5(implode('|', $files_to_delete) . '|' . $app_id));

            if (!isset($ready_groups[$group_key])) {
                $ready_groups[$group_key] = [
                    'attach_id' => $attach_id,
                    'files'     => [],
                    'app_ids'   => [],
                ];
            }
            $ready_groups[$group_key]['app_ids'][] = $app_id;
            foreach ($files_to_delete as $f) {
                if (!in_array($f, $ready_groups[$group_key]['files'], true)) {
                    $ready_groups[$group_key]['files'][] = $f;
                }
            }
        }

        // Steps (c) & (d): Delete originals ONLY when all apps in that shared group have valid
        // private copies; verify files are physically gone before removing legacy meta.
        foreach ($ready_groups as $group) {
            $attach_id = $group['attach_id'];
            $group_app_ids = $group['app_ids'];

            if ($attach_id > 0) {
                $total_refs = $all_ref_counts[$attach_id] ?? count($group_app_ids);
                if (count($group_app_ids) < $total_refs) {
                    // Sibling apps sharing this attachment weren't all copied in this batch yet;
                    // keep original intact so remaining siblings can copy on next batch.
                    $skipped += count($group_app_ids);
                    continue;
                }
            }

            // Re-verify every app in the group genuinely holds a valid private file on disk
            $all_copies_valid = true;
            foreach ($group_app_ids as $pid) {
                $p_path = (string) get_post_meta($pid, 'awsm_private_resume_path', true);
                $p_size = get_post_meta($pid, 'awsm_private_resume_size', true);
                $p_hash = (string) get_post_meta($pid, 'awsm_private_resume_sha256', true);
                if (!$this->verify_saved_private_copy($p_path, $p_size ?: null, $p_hash)) {
                    $all_copies_valid = false;
                    break;
                }
            }
            if (!$all_copies_valid) {
                $failed += count($group_app_ids);
                continue;
            }

            // Step (c): Delete attachment post & unlink every tracked public file cleanly
            if ($attach_id > 0 && get_post($attach_id)) {
                wp_delete_attachment($attach_id, true);
            }
            $remaining_files = [];
            foreach ($group['files'] as $f) {
                if (empty($f)) {
                    continue;
                }
                clearstatcache(true, $f);
                if (file_exists($f)) {
                    @unlink($f);
                    clearstatcache(true, $f);
                    if (file_exists($f)) {
                        $remaining_files[] = $f;
                    }
                }
            }

            // Step (d): Only clear old meta when ALL original public files are gone
            if (!empty($remaining_files)) {
                foreach ($group_app_ids as $pid) {
                    update_post_meta($pid, 'awsm_legacy_public_files', $remaining_files);
                    $failed++;
                    $still_public++;
                }
                continue;
            }

            foreach ($group_app_ids as $pid) {
                delete_post_meta($pid, 'awsm_attachment_id');
                delete_post_meta($pid, 'awsm_attachment_url');
                delete_post_meta($pid, 'awsm_applicant_resume_url');
                delete_post_meta($pid, 'awsm_applicant_resume');
                delete_post_meta($pid, 'awsm_legacy_public_files');
                $migrated++;
            }
        }

        wp_safe_redirect(add_query_arg([
            'page'         => 'growthic-private-resumes',
            'migrated'     => $migrated,
            'skipped'      => $skipped,
            'failed'       => $failed,
            'still_public' => $still_public,
        ], admin_url('admin.php')));
        exit;
    }

    public function handle_headless_apply($request) {
        $gate = Growthic_Headless_Infra::authorize_and_rate_limit($request, 'apply', 5, 300);
        if (is_wp_error($gate)) {
            return $gate;
        }

        $params = $request->get_json_params() ?: $request->get_params();
        if (!is_array($params)) {
            return new WP_Error('invalid_payload', __('Invalid application payload.', 'growthic'), ['status' => 400]);
        }

        if (!empty($params['_hp'])) {
            return new WP_Error('invalid_submission', __('We could not verify your submission. Please check your details and try again.', 'growthic'), ['status' => 400]);
        }
        if (isset($params['_elapsed_ms']) && intval($params['_elapsed_ms']) < 2000) {
            return new WP_Error('too_fast', __('Please take a moment to review your application before submitting.', 'growthic'), ['status' => 400]);
        }

        $name     = sanitize_text_field((string) ($params['name'] ?? ''));
        $email    = sanitize_email((string) ($params['email'] ?? ''));
        $phone    = sanitize_text_field((string) ($params['phone'] ?? ''));
        $bio      = sanitize_textarea_field((string) ($params['bio'] ?? ''));
        $job_id   = intval($params['job_id'] ?? 0);
        $job_slug = sanitize_title((string) ($params['job_slug'] ?? ''));

        if (empty($name) || empty($email) || !is_email($email)) {
            return new WP_Error('missing_required_fields', __('Please provide your full name and a valid email address.', 'growthic'), ['status' => 400]);
        }
        if (
            Growthic_Headless_Infra::char_length($name) > 120 ||
            Growthic_Headless_Infra::char_length($email) > 254 ||
            Growthic_Headless_Infra::char_length($phone) > 40 ||
            Growthic_Headless_Infra::char_length($bio) > 4000
        ) {
            return new WP_Error('field_too_long', __('One or more fields exceed the maximum allowed length.', 'growthic'), ['status' => 400]);
        }

        $resume_base64 = (string) ($params['resume_file_base64'] ?? '');
        $resume_name   = sanitize_file_name((string) ($params['resume_filename'] ?? ''));
        if (empty($resume_base64) || empty($resume_name)) {
            return new WP_Error('missing_resume', __('Please attach your CV / Resume (.pdf, .doc, or .docx).', 'growthic'), ['status' => 400]);
        }

        $ext = strtolower(pathinfo($resume_name, PATHINFO_EXTENSION));
        if (!in_array($ext, ['pdf', 'doc', 'docx'], true)) {
            return new WP_Error('unsupported_resume_format', __('Unsupported CV format. Allowed formats: .pdf, .doc, .docx.', 'growthic'), ['status' => 400]);
        }

        $clean_base64 = preg_replace('#^data:.*?;base64,#i', '', $resume_base64);
        $clean_base64 = preg_replace('/\s+/', '', (string) $clean_base64);
        $file_binary  = base64_decode($clean_base64, true);
        $max_bytes    = 3 * 1024 * 1024;

        if ($file_binary === false || strlen($file_binary) === 0) {
            return new WP_Error('invalid_resume_data', __('Uploaded CV data is unreadable.', 'growthic'), ['status' => 400]);
        }
        if (strlen($file_binary) > $max_bytes) {
            return new WP_Error('resume_too_large', __('Resume file exceeds the 3 MB maximum size.', 'growthic'), ['status' => 413]);
        }
        if (!$this->validate_resume_binary($ext, $file_binary)) {
            return new WP_Error('invalid_resume_signature', __('The uploaded file content does not match a valid PDF, DOC, or DOCX document.', 'growthic'), ['status' => 400]);
        }

        $saved_resume = $this->save_private_resume_bytes($ext, $file_binary);
        if (is_wp_error($saved_resume)) {
            return $saved_resume;
        }

        if (!$job_id && !empty($job_slug)) {
            $matched = get_posts([
                'name'        => $job_slug,
                'post_type'   => 'awsm_job_openings',
                'post_status' => 'publish',
                'numberposts' => 1,
            ]);
            if (!empty($matched)) {
                $job_id = $matched[0]->ID;
            }
        }

        $app_id = wp_insert_post([
            'post_title'   => $name,
            'post_content' => $bio,
            'post_type'    => 'awsm_job_application',
            'post_status'  => 'publish',
        ], true);

        if (is_wp_error($app_id) || empty($app_id) || intval($app_id) <= 0) {
            @unlink($saved_resume['path']);
            return is_wp_error($app_id)
                ? $app_id
                : new WP_Error('application_insert_failed', __('Unable to save application.', 'growthic'), ['status' => 500]);
        }

        if ($job_id) {
            update_post_meta($app_id, 'awsm_job_id', $job_id);
        }
        update_post_meta($app_id, 'awsm_applicant_name', $name);
        update_post_meta($app_id, 'awsm_applicant_email', $email);
        update_post_meta($app_id, 'awsm_applicant_phone', $phone);
        update_post_meta($app_id, 'awsm_applicant_letter', $bio);
        update_post_meta($app_id, 'awsm_private_resume_path', $saved_resume['path']);
        update_post_meta($app_id, 'awsm_private_resume_filename', $resume_name);
        update_post_meta($app_id, 'awsm_private_resume_mime', $saved_resume['mime']);
        update_post_meta($app_id, 'awsm_private_resume_storage', $saved_resume['storage']);

        do_action('awsm_job_application_submitted', $app_id);

        $job_title           = $job_id ? get_the_title($job_id) : 'General Position';
        $notification_email  = Growthic_Headless_Infra::get_notification_email();
        $subject             = 'New Job Application: ' . $name . ' (' . $job_title . ')';
        $wp_edit_url         = admin_url('post.php?post=' . $app_id . '&action=edit');

        $html = '<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:24px;background:#f4f6f8;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">';
        $html .= '<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.06);border:1px solid #e2e8f0;">';
        $html .= '<div style="background:#0b0f19;padding:28px 32px;border-bottom:3px solid #0099ff;"><h1 style="margin:0;font-size:22px;color:#ffffff;font-weight:700;">Growthic Careers</h1><p style="margin:6px 0 0 0;font-size:13px;color:#94a3b8;">New Candidate Application Received</p></div>';
        $html .= '<div style="padding:32px;"><table style="width:100%;border-collapse:collapse;margin-bottom:24px;">';

        $app_fields = [
            'Position'    => esc_html($job_title),
            'Candidate'   => esc_html($name),
            'Email'       => '<a href="mailto:' . esc_attr($email) . '" style="color:#0099ff;text-decoration:none;font-weight:600;">' . esc_html($email) . '</a>',
            'Phone'       => !empty($phone) ? '<a href="tel:' . esc_attr($phone) . '" style="color:#0099ff;text-decoration:none;">' . esc_html($phone) . '</a>' : '<span style="color:#94a3b8;">—</span>',
            'Resume / CV' => '<a href="' . esc_url($wp_edit_url) . '" style="color:#0099ff;text-decoration:none;font-weight:600;">Open Application in HireZoot</a>',
        ];
        foreach ($app_fields as $l => $v) {
            $html .= '<tr style="border-bottom:1px solid #f1f5f9;"><td style="padding:10px 12px;font-size:13px;font-weight:600;color:#64748b;width:140px;">' . $l . '</td><td style="padding:10px 12px;font-size:14px;color:#0f172a;">' . $v . '</td></tr>';
        }
        $html .= '</table>';

        if (!empty($bio)) {
            $html .= '<div style="margin-bottom:28px;"><div style="font-size:13px;font-weight:600;color:#64748b;margin-bottom:8px;">Cover Note / Bio:</div><div style="background:#f8fafc;border-left:4px solid #0099ff;border-radius:4px;padding:14px 16px;font-size:14px;line-height:1.6;color:#1e293b;white-space:pre-wrap;">' . esc_html($bio) . '</div></div>';
        }

        $html .= '<div style="margin-top:28px;padding-top:20px;border-top:1px solid #e2e8f0;"><a href="' . esc_url($wp_edit_url) . '" style="background:#0099ff;color:#ffffff;padding:12px 22px;border-radius:6px;text-decoration:none;font-size:14px;font-weight:600;display:inline-block;margin-right:10px;">View &amp; Download CV in HireZoot</a><a href="mailto:' . esc_attr($email) . '?subject=' . rawurlencode('Application for ' . $job_title . ' at Growthic') . '" style="background:#f1f5f9;color:#0f172a;padding:12px 22px;border-radius:6px;text-decoration:none;font-size:14px;font-weight:600;display:inline-block;">Reply to Candidate</a></div>';
        $html .= '</div><div style="background:#f8fafc;padding:16px 32px;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8;text-align:center;">Delivered by Growthic Headless Core &amp; HireZoot.</div></div></body></html>';

        wp_mail($notification_email, $subject, $html, [
            'Content-Type: text/html; charset=UTF-8',
            'From: Growthic Careers <contact@thegrowthic.com>',
            'Reply-To: ' . $name . ' <' . $email . '>',
        ]);

        return rest_ensure_response([
            'success'        => true,
            'application_id' => $app_id,
            'job_id'         => $job_id,
            'message'        => 'Application successfully recorded in HireZoot!',
        ]);
    }
}
