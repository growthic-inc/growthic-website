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

    public function handle_headless_apply($request) {
        $params   = $request->get_json_params() ?: $request->get_params();
        $name     = sanitize_text_field($params['name'] ?? '');
        $email    = sanitize_email($params['email'] ?? '');
        $phone    = sanitize_text_field($params['phone'] ?? '');
        $bio      = sanitize_textarea_field($params['bio'] ?? '');
        $resume   = esc_url_raw($params['portfolio'] ?? $params['resume'] ?? '');
        $job_id   = intval($params['job_id'] ?? 0);
        $job_slug = sanitize_title($params['job_slug'] ?? '');

        if (empty($name) || empty($email)) {
            return new WP_Error('missing_required_fields', 'Name and email are required.', ['status' => 400]);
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
            'post_content' => $bio . ($resume ? "\n\nPortfolio / Resume Link: " . $resume : ''),
            'post_type'    => 'awsm_job_application',
            'post_status'  => 'publish',
        ]);

        if (is_wp_error($app_id)) {
            return $app_id;
        }

        $resume_base64 = $params['resume_file_base64'] ?? '';
        $resume_name   = sanitize_file_name($params['resume_filename'] ?? 'resume.pdf');

        if (!empty($resume_base64) && !empty($resume_name)) {
            $clean_base64 = preg_replace('#^data:.*?base64,#', '', $resume_base64);
            $file_binary  = base64_decode($clean_base64);

            if ($file_binary !== false) {
                $upload = wp_upload_bits($resume_name, null, $file_binary);
                if (empty($upload['error'])) {
                    $resume   = $upload['url'];
                    $filetype = wp_check_filetype($upload['file']);
                    $attachment_id = wp_insert_attachment([
                        'post_mime_type' => $filetype['type'],
                        'post_title'     => preg_replace('/\.[^.]+$/', '', $resume_name),
                        'post_content'   => '',
                        'post_status'    => 'inherit',
                    ], $upload['file'], $app_id);

                    if (!is_wp_error($attachment_id)) {
                        require_once ABSPATH . 'wp-admin/includes/image.php';
                        $attach_data = wp_generate_attachment_metadata($attachment_id, $upload['file']);
                        wp_update_attachment_metadata($attachment_id, $attach_data);
                        update_post_meta($app_id, 'awsm_attachment_id', $attachment_id);
                    }
                }
            }
        }

        if ($job_id) {
            update_post_meta($app_id, 'awsm_job_id', $job_id);
        }
        update_post_meta($app_id, 'awsm_applicant_name', $name);
        update_post_meta($app_id, 'awsm_applicant_email', $email);
        update_post_meta($app_id, 'awsm_applicant_phone', $phone);
        update_post_meta($app_id, 'awsm_applicant_letter', $bio);
        if (!empty($resume)) {
            update_post_meta($app_id, 'awsm_attachment_url', $resume);
            update_post_meta($app_id, 'awsm_applicant_resume_url', $resume);
            update_post_meta($app_id, 'awsm_applicant_resume', $resume);
        }

        do_action('awsm_job_application_submitted', $app_id);

        $job_title          = $job_id ? get_the_title($job_id) : 'General Position';
        $notification_email = Growthic_Headless_Infra::get_notification_email();
        $subject            = 'New Job Application: ' . $name . ' (' . $job_title . ')';
        $wp_edit_url        = admin_url('post.php?post=' . $app_id . '&action=edit');

        $html = '<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:24px;background:#f4f6f8;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">';
        $html .= '<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.06);border:1px solid #e2e8f0;">';
        $html .= '<div style="background:#0b0f19;padding:28px 32px;border-bottom:3px solid #0099ff;"><h1 style="margin:0;font-size:22px;color:#ffffff;font-weight:700;">Growthic Careers</h1><p style="margin:6px 0 0 0;font-size:13px;color:#94a3b8;">New Candidate Application Received</p></div>';
        $html .= '<div style="padding:32px;"><table style="width:100%;border-collapse:collapse;margin-bottom:24px;">';

        $app_fields = [
            'Position'           => esc_html($job_title),
            'Candidate Name'     => esc_html($name),
            'Email Address'      => '<a href="mailto:' . esc_attr($email) . '" style="color:#0099ff;text-decoration:none;font-weight:600;">' . esc_html($email) . '</a>',
            'Phone'              => !empty($phone) ? '<a href="tel:' . esc_attr($phone) . '" style="color:#0099ff;text-decoration:none;">' . esc_html($phone) . '</a>' : '<span style="color:#94a3b8;">—</span>',
            'Resume / Portfolio' => !empty($resume) ? '<a href="' . esc_url($resume) . '" target="_blank" style="color:#0099ff;text-decoration:none;font-weight:600;">View Resume / Portfolio</a>' : '<span style="color:#94a3b8;">—</span>',
        ];
        foreach ($app_fields as $l => $v) {
            $html .= '<tr style="border-bottom:1px solid #f1f5f9;"><td style="padding:10px 12px;font-size:13px;font-weight:600;color:#64748b;width:140px;">' . $l . '</td><td style="padding:10px 12px;font-size:14px;color:#0f172a;">' . $v . '</td></tr>';
        }
        $html .= '</table>';

        if (!empty($bio)) {
            $html .= '<div style="margin-bottom:28px;"><div style="font-size:13px;font-weight:600;color:#64748b;margin-bottom:8px;">Cover Note / Bio:</div><div style="background:#f8fafc;border-left:4px solid #0099ff;border-radius:4px;padding:14px 16px;font-size:14px;line-height:1.6;color:#1e293b;white-space:pre-wrap;">' . esc_html($bio) . '</div></div>';
        }

        $html .= '<div style="margin-top:28px;padding-top:20px;border-top:1px solid #e2e8f0;"><a href="' . esc_url($wp_edit_url) . '" style="background:#0099ff;color:#ffffff;padding:12px 22px;border-radius:6px;text-decoration:none;font-size:14px;font-weight:600;display:inline-block;margin-right:10px;">View in HireZoot Dashboard</a><a href="mailto:' . esc_attr($email) . '?subject=' . rawurlencode('Application for ' . $job_title . ' at Growthic') . '" style="background:#f1f5f9;color:#0f172a;padding:12px 22px;border-radius:6px;text-decoration:none;font-size:14px;font-weight:600;display:inline-block;">Reply to Candidate</a></div>';
        $html .= '</div><div style="background:#f8fafc;padding:16px 32px;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8;text-align:center;">Delivered by Growthic Headless Core & HireZoot.</div></div></body></html>';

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
