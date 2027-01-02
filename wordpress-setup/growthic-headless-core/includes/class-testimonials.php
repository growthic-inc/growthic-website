<?php
/**
 * Native Testimonials Editor & REST Normalizer (works without ACF Pro).
 */

if (!defined('ABSPATH')) {
    exit;
}

class Growthic_Testimonials {

    public function __construct() {
        add_action('add_meta_boxes', [$this, 'add_metabox']);
        add_action('admin_enqueue_scripts', [$this, 'enqueue_assets']);
        add_action('save_post_testimonials', [$this, 'save_metabox'], 15, 2);
        add_filter('rest_prepare_testimonials', [$this, 'prepare_rest_response'], 20, 3);
        add_filter('manage_testimonials_posts_columns', [$this, 'add_columns']);
        add_action('manage_testimonials_posts_custom_column', [$this, 'render_columns'], 10, 2);
    }

    public function enqueue_assets($hook_suffix) {
        if (!in_array($hook_suffix, ['post.php', 'post-new.php'], true)) {
            return;
        }
        $screen = function_exists('get_current_screen') ? get_current_screen() : null;
        if ($screen && $screen->post_type === 'testimonials') {
            wp_enqueue_media();
        }
    }

    private function resolve_avatar_url($post_id, $raw = null) {
        if ($raw === null) {
            $raw = get_post_meta($post_id, 'avatar', true);
        }
        if (is_numeric($raw) && (int) $raw > 0) {
            $url = wp_get_attachment_url((int) $raw);
            if ($url) return (string) $url;
        }
        if (is_array($raw) && !empty($raw['url'])) {
            return (string) $raw['url'];
        }
        if (is_string($raw) && trim($raw) !== '') {
            return trim($raw);
        }
        $thumb = get_the_post_thumbnail_url($post_id, 'full');
        return $thumb ? (string) $thumb : '';
    }

    public function add_metabox() {
        add_meta_box(
            'growthic_testimonial_meta_box',
            __('Client Testimonial Details', 'growthic'),
            [$this, 'render_metabox'],
            'testimonials',
            'normal',
            'high'
        );
    }

    public function render_metabox($post) {
        wp_nonce_field('growthic_save_testimonial_meta', 'growthic_testimonial_meta_nonce');

        $quote       = (string) get_post_meta($post->ID, 'quote', true);
        $author_name = (string) get_post_meta($post->ID, 'author_name', true);
        $author_role = (string) get_post_meta($post->ID, 'author_role', true);
        $company     = (string) get_post_meta($post->ID, 'company', true);
        $avatar_raw  = get_post_meta($post->ID, 'avatar', true);
        $avatar_url  = $this->resolve_avatar_url($post->ID, $avatar_raw);
        ?>
        <div style="display:grid; gap:14px; padding:6px 0; max-width:780px;">
            <div>
                <label for="growthic_t_quote" style="display:block; font-weight:600; margin-bottom:4px;">
                    <?php _e('Quote', 'growthic'); ?>
                </label>
                <textarea id="growthic_t_quote" name="growthic_t_quote" rows="4" class="large-text"><?php echo esc_textarea($quote); ?></textarea>
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
                <div>
                    <label for="growthic_t_author_name" style="display:block; font-weight:600; margin-bottom:4px;">
                        <?php _e('Author Name', 'growthic'); ?>
                    </label>
                    <input type="text" id="growthic_t_author_name" name="growthic_t_author_name" value="<?php echo esc_attr($author_name); ?>" class="regular-text" style="width:100%;" />
                </div>
                <div>
                    <label for="growthic_t_author_role" style="display:block; font-weight:600; margin-bottom:4px;">
                        <?php _e('Author Role / Designation', 'growthic'); ?>
                    </label>
                    <input type="text" id="growthic_t_author_role" name="growthic_t_author_role" value="<?php echo esc_attr($author_role); ?>" class="regular-text" style="width:100%;" />
                </div>
                <div>
                    <label for="growthic_t_company" style="display:block; font-weight:600; margin-bottom:4px;">
                        <?php _e('Company (Optional)', 'growthic'); ?>
                    </label>
                    <input type="text" id="growthic_t_company" name="growthic_t_company" value="<?php echo esc_attr($company); ?>" class="regular-text" style="width:100%;" />
                </div>
            </div>

            <div>
                <label style="display:block; font-weight:600; margin-bottom:6px;">
                    <?php _e('Author Avatar Photo', 'growthic'); ?>
                </label>
                <input type="hidden" id="growthic_t_avatar_val" name="growthic_t_avatar" value="<?php echo esc_attr(is_numeric($avatar_raw) ? (int) $avatar_raw : $avatar_raw); ?>" />
                <div style="display:flex; align-items:center; gap:14px;">
                    <div id="growthic_t_avatar_preview" style="width:72px; height:72px; border-radius:999px; border:1px dashed #cbd5e1; background:#f8fafc; overflow:hidden; display:flex; align-items:center; justify-content:center;">
                        <?php if ($avatar_url): ?>
                            <img src="<?php echo esc_url($avatar_url); ?>" style="width:100%; height:100%; object-fit:cover; display:block;" />
                        <?php else: ?>
                            <span style="font-size:11px; color:#94a3b8;"><?php _e('No photo', 'growthic'); ?></span>
                        <?php endif; ?>
                    </div>
                    <div style="display:flex; gap:8px;">
                        <button type="button" class="button growthic-t-upload-avatar"><?php _e('Choose Avatar', 'growthic'); ?></button>
                        <button type="button" class="button-link growthic-t-clear-avatar" style="color:#b32d2e;"><?php _e('Remove', 'growthic'); ?></button>
                    </div>
                </div>
            </div>
        </div>
        <script>
        (function($){
            $(document).on('click', '.growthic-t-upload-avatar', function(e){
                e.preventDefault();
                var frame = wp.media({ title: 'Select Author Avatar', button: { text: 'Use photo' }, multiple: false });
                frame.on('select', function(){
                    var att = frame.state().get('selection').first().toJSON();
                    $('#growthic_t_avatar_val').val(att.id || att.url);
                    $('#growthic_t_avatar_preview').html('<img src="' + att.url + '" style="width:100%; height:100%; object-fit:cover; display:block;" />');
                });
                frame.open();
            });
            $(document).on('click', '.growthic-t-clear-avatar', function(e){
                e.preventDefault();
                $('#growthic_t_avatar_val').val('');
                $('#growthic_t_avatar_preview').html('<span style="font-size:11px; color:#94a3b8;">No photo</span>');
            });
        })(jQuery);
        </script>
        <?php
    }

    public function save_metabox($post_id, $post) {
        if (!isset($_POST['growthic_testimonial_meta_nonce']) || !wp_verify_nonce($_POST['growthic_testimonial_meta_nonce'], 'growthic_save_testimonial_meta')) {
            return;
        }
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
        if (!current_user_can('edit_post', $post_id)) return;

        $quote       = sanitize_textarea_field(wp_unslash($_POST['growthic_t_quote'] ?? ''));
        $author_name = sanitize_text_field(wp_unslash($_POST['growthic_t_author_name'] ?? ''));
        $author_role = sanitize_text_field(wp_unslash($_POST['growthic_t_author_role'] ?? ''));
        $company     = sanitize_text_field(wp_unslash($_POST['growthic_t_company'] ?? ''));
        $avatar_raw  = wp_unslash($_POST['growthic_t_avatar'] ?? '');
        $avatar_val  = is_numeric($avatar_raw) ? (string) absint($avatar_raw) : esc_url_raw($avatar_raw);

        update_post_meta($post_id, 'quote', wp_slash($quote));
        update_post_meta($post_id, 'author_name', wp_slash($author_name));
        update_post_meta($post_id, 'author_role', wp_slash($author_role));
        update_post_meta($post_id, 'company', wp_slash($company));
        update_post_meta($post_id, 'avatar', wp_slash($avatar_val));
    }

    public function prepare_rest_response($response, $post, $request) {
        $data = $response->get_data();
        $acf  = isset($data['acf']) && is_array($data['acf']) ? $data['acf'] : [];

        $quote       = !empty($acf['quote']) ? $acf['quote'] : get_post_meta($post->ID, 'quote', true);
        $author_name = !empty($acf['author_name']) ? $acf['author_name'] : get_post_meta($post->ID, 'author_name', true);
        $author_role = !empty($acf['author_role']) ? $acf['author_role'] : get_post_meta($post->ID, 'author_role', true);
        $company     = !empty($acf['company']) ? $acf['company'] : get_post_meta($post->ID, 'company', true);

        $avatar_url = '';
        if (!empty($acf['avatar'])) {
            $avatar_url = $this->resolve_avatar_url($post->ID, $acf['avatar']);
        }
        if (empty($avatar_url)) {
            $avatar_url = $this->resolve_avatar_url($post->ID);
        }

        $acf['quote']       = (string) $quote;
        $acf['author_name'] = (string) $author_name;
        $acf['author_role'] = (string) $author_role;
        $acf['company']     = (string) $company;
        if (!empty($avatar_url)) {
            $acf['avatar'] = ['url' => $avatar_url];
        }

        $data['acf'] = $acf;
        $response->set_data($data);
        return $response;
    }

    public function add_columns($columns) {
        $new = [];
        foreach ($columns as $k => $v) {
            $new[$k] = $v;
            if ($k === 'title') {
                $new['growthic_t_author'] = __('Author', 'growthic');
                $new['growthic_t_org']    = __('Role / Company', 'growthic');
            }
        }
        return $new;
    }

    public function render_columns($column, $post_id) {
        if ($column === 'growthic_t_author') {
            echo esc_html((string) get_post_meta($post_id, 'author_name', true));
        } elseif ($column === 'growthic_t_org') {
            $role = (string) get_post_meta($post_id, 'author_role', true);
            $comp = (string) get_post_meta($post_id, 'company', true);
            echo esc_html(trim($role . ($role && $comp ? ' — ' : '') . $comp));
        }
    }
}
