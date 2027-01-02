<?php
/**
 * Core Headless Infrastructure: Settings, CORS, Draft Preview, LiteSpeed Cache Purge & Next.js ISR Webhooks.
 */

if (!defined('ABSPATH')) {
    exit;
}

class Growthic_Headless_Infra {

    const OPTION_FRONTEND_URL                = 'growthic_frontend_url';
    const OPTION_SECRET_TOKEN                = 'growthic_revalidate_secret';
    const OPTION_SUBMISSION_SECRET           = 'growthic_submission_secret';
    const OPTION_REQUIRE_SIGNED_SUBMISSIONS  = 'growthic_require_signed_submissions';
    const OPTION_SECRET_MISMATCH             = 'growthic_submission_secret_mismatch';
    const OPTION_NOTIFICATION_EMAIL          = 'growthic_notification_email';

    public function __construct() {
        add_action('rest_api_init', [$this, 'setup_cors'], 15);
        add_action('rest_api_init', [$this, 'register_preview_route']);
        add_action('save_post', [$this, 'trigger_post_revalidation'], 20, 2);
        add_filter('preview_post_link', [$this, 'headless_preview_post_link'], 10, 2);
        add_action('admin_menu', [$this, 'add_settings_menu']);
        add_action('admin_init', [$this, 'register_settings']);
        add_action('admin_notices', [$this, 'render_secret_mismatch_notice']);
        add_action('admin_post_growthic_dismiss_secret_mismatch', [$this, 'handle_dismiss_secret_mismatch']);
        add_action('update_option_' . self::OPTION_SUBMISSION_SECRET, [$this, 'clear_secret_mismatch_on_update'], 10, 0);
    }

    public static function char_length($str) {
        $str = (string) $str;
        if (function_exists('mb_strlen')) {
            return mb_strlen($str, 'UTF-8');
        }
        if (preg_match_all('/./u', $str, $matches) !== false) {
            return count($matches[0]);
        }
        return strlen($str);
    }

    public static function get_frontend_url() {
        return get_option(self::OPTION_FRONTEND_URL, 'http://localhost:3000');
    }

    public static function get_secret_token() {
        $token = get_option(self::OPTION_SECRET_TOKEN, '');
        return is_string($token) ? trim($token) : '';
    }

    public static function get_submission_secret() {
        $token = get_option(self::OPTION_SUBMISSION_SECRET, '');
        return is_string($token) ? trim($token) : '';
    }

    public static function is_valid_submission_secret($secret) {
        return is_string($secret) && preg_match('/^[A-Za-z0-9_-]{32,128}$/', $secret) === 1;
    }

    public static function require_signed_submissions() {
        if (!self::is_valid_submission_secret(self::get_submission_secret())) {
            return false;
        }
        return (bool) get_option(self::OPTION_REQUIRE_SIGNED_SUBMISSIONS, false);
    }

    public static function record_signature_mismatch($bucket = 'submission') {
        $prev  = get_option(self::OPTION_SECRET_MISMATCH, []);
        $count = is_array($prev) && isset($prev['count']) ? intval($prev['count']) : 0;
        // Store strictly non-secret metadata only (never store either secret value)
        update_option(self::OPTION_SECRET_MISMATCH, [
            'count'    => $count + 1,
            'last_at'  => time(),
            'endpoint' => sanitize_key((string) $bucket),
        ], false);
    }

    public function clear_secret_mismatch_on_update() {
        delete_option(self::OPTION_SECRET_MISMATCH);
    }

    public function handle_dismiss_secret_mismatch() {
        if (!current_user_can('manage_options')) {
            wp_die(__('Insufficient permissions.', 'growthic'), '', ['response' => 403]);
        }
        check_admin_referer('growthic_dismiss_secret_mismatch');
        delete_option(self::OPTION_SECRET_MISMATCH);
        wp_safe_redirect(admin_url('options-general.php?page=growthic-headless'));
        exit;
    }

    public function render_secret_mismatch_notice() {
        if (!current_user_can('manage_options')) {
            return;
        }
        $mismatch = get_option(self::OPTION_SECRET_MISMATCH, null);
        if (!is_array($mismatch) || empty($mismatch['count'])) {
            return;
        }
        $count        = intval($mismatch['count']);
        $last_at      = !empty($mismatch['last_at']) ? gmdate('Y-m-d H:i', intval($mismatch['last_at'])) . ' UTC' : 'recently';
        $settings_url = admin_url('options-general.php?page=growthic-headless');
        $dismiss_url  = wp_nonce_url(
            admin_url('admin-post.php?action=growthic_dismiss_secret_mismatch'),
            'growthic_dismiss_secret_mismatch'
        );
        echo '<div class="notice notice-warning"><p>';
        echo '<strong>' . esc_html__('Growthic Headless Warning:', 'growthic') . '</strong> ';
        echo esc_html(sprintf(
            'Recorded %d form submission(s) with an unrecognized signing secret (last seen %s). Check that WORDPRESS_SUBMISSION_SECRET in your hosting environment matches the Form Submission Signing Secret in settings.',
            $count,
            $last_at
        ));
        echo ' <a href="' . esc_url($settings_url) . '">' . esc_html__('Review Settings', 'growthic') . '</a>';
        echo ' &nbsp;|&nbsp; <a href="' . esc_url($dismiss_url) . '">' . esc_html__('Dismiss', 'growthic') . '</a>';
        echo '</p></div>';
    }

    public static function verify_submission_request($request, $record_mismatch_bucket = null) {
        $configured = self::get_submission_secret();
        $provided   = method_exists($request, 'get_header')
            ? trim((string) $request->get_header('x_growthic_submission_secret'))
            : '';

        if (empty($provided)) {
            return false;
        }

        if (empty($configured) || !hash_equals($configured, $provided)) {
            if ($record_mismatch_bucket !== null) {
                self::record_signature_mismatch($record_mismatch_bucket);
            }
            return false;
        }

        return true;
    }

    /**
     * Resolves visitor IP safely: trusts X-Growthic-Visitor-IP only when the
     * Next.js server signature is verified; otherwise uses REMOTE_ADDR directly.
     */
    public static function get_submission_client_ip($request) {
        if (self::verify_submission_request($request) && method_exists($request, 'get_header')) {
            $forwarded = trim((string) $request->get_header('x_growthic_visitor_ip'));
            if (!empty($forwarded) && filter_var($forwarded, FILTER_VALIDATE_IP)) {
                return $forwarded;
            }
        }
        $remote = sanitize_text_field($_SERVER['REMOTE_ADDR'] ?? '');
        return filter_var($remote, FILTER_VALIDATE_IP) ? $remote : 'unknown';
    }

    /**
     * Enforces optional signed submissions (when enabled with a secret) and acts
     * as the authoritative transient-backed rate limiter on WordPress.
     * When no submission secret is configured yet, allows shared proxy traffic
     * across distinct visitors (soft 60/300s ceiling) so rollout doesn't lock out
     * distinct users behind Vercel/Next's shared IP.
     */
    public static function authorize_and_rate_limit($request, $bucket, $max_requests = 5, $window_seconds = 300) {
        $has_secret = !empty(self::get_submission_secret());
        $is_signed  = self::verify_submission_request($request, $bucket);

        if (self::require_signed_submissions() && !$is_signed) {
            return new WP_Error(
                'invalid_submission_signature',
                __('Unauthorized form submission.', 'growthic'),
                ['status' => 401]
            );
        }

        $effective_max = $has_secret ? intval($max_requests) : max(60, intval($max_requests));
        $client_ip     = self::get_submission_client_ip($request);
        $key           = 'growthic_rl_' . md5($bucket . '|' . ($has_secret ? 'signed_mode:' : 'open_mode:') . $client_ip);
        $now           = time();
        $cutoff        = $now - intval($window_seconds);

        $timestamps = get_transient($key);
        if (!is_array($timestamps)) {
            $timestamps = [];
        }
        $recent = array_values(array_filter($timestamps, function ($ts) use ($cutoff) {
            return is_int($ts) && $ts >= $cutoff;
        }));

        if (count($recent) >= $effective_max) {
            return new WP_Error(
                'rate_limit_exceeded',
                __('Too many submissions in a short time. Please wait a few minutes and try again.', 'growthic'),
                ['status' => 429]
            );
        }

        $recent[] = $now;
        set_transient($key, $recent, intval($window_seconds));
        return true;
    }

    public static function get_notification_email() {
        $email = get_option(self::OPTION_NOTIFICATION_EMAIL, 'contact@thegrowthic.com');
        return !empty($email) ? $email : 'contact@thegrowthic.com';
    }

    public static function purge_litespeed_urls($rest_paths = []) {
        if (!has_action('litespeed_purge_url')) {
            return;
        }
        foreach ($rest_paths as $path) {
            do_action('litespeed_purge_url', rest_url(ltrim($path, '/')));
        }
    }

    public static function dispatch_revalidation($tag, $path = '/', $payload = []) {
        $frontend_url = self::get_frontend_url();
        $secret_token = self::get_secret_token();

        if (empty($frontend_url) || empty($secret_token)) {
            return;
        }

        $endpoint = trailingslashit($frontend_url) . 'api/revalidate?' . http_build_query([
            'secret' => $secret_token,
            'tag'    => $tag,
            'path'   => $path,
        ]);

        wp_remote_post($endpoint, [
            'timeout'   => 5,
            'blocking'  => false,
            'sslverify' => true,
            'headers'   => ['Content-Type' => 'application/json'],
            'body'      => json_encode($payload ?: ['action' => 'revalidated']),
        ]);
    }

    public function setup_cors() {
        remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
        add_filter('rest_pre_serve_request', function($value) {
            $frontend_url = self::get_frontend_url() ?: '*';
            header('Access-Control-Allow-Origin: ' . esc_url_raw($frontend_url));
            header('Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE');
            header('Access-Control-Allow-Credentials: true');
            header('Access-Control-Allow-Headers: Authorization, Content-Type, X-WP-Nonce, X-Growthic-Secret, X-Growthic-Submission-Secret, X-Growthic-Visitor-IP');
            return $value;
        });
    }

    public function headless_preview_post_link($link, $post) {
        if (!$post || !in_array($post->post_type, ['post', 'case-studies', 'services'], true)) {
            return $link;
        }

        $frontend_url = self::get_frontend_url();
        $secret_token = self::get_secret_token();

        if (empty($frontend_url) || empty($secret_token)) {
            return $link;
        }

        $slug = !empty($post->post_name) ? $post->post_name : (string) $post->ID;

        return add_query_arg([
            'secret' => $secret_token,
            'slug'   => $slug,
            'type'   => $post->post_type,
            'id'     => $post->ID,
        ], trailingslashit($frontend_url) . 'api/draft');
    }

    public function trigger_post_revalidation($post_id, $post) {
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
        if (wp_is_post_revision($post_id) || wp_is_post_autosave($post_id)) return;
        if ($post->post_status !== 'publish') return;

        $supported_types = ['post', 'services', 'case-studies', 'testimonials', 'faqs'];
        if (!in_array($post->post_type, $supported_types, true)) return;

        $tag  = $post->post_type;
        $path = '/';
        if ($post->post_type === 'services') {
            $path = '/services';
        } elseif ($post->post_type === 'post') {
            $path = '/blogs/' . $post->post_name;
        } elseif ($post->post_type === 'case-studies') {
            $path = '/our-work';
        }

        if (in_array($post->post_type, ['case-studies', 'services'], true)) {
            self::purge_litespeed_urls([
                'wp/v2/case-studies',
                'wp/v2/services',
                'growthic/v1/service-case-studies',
            ]);
        }

        self::dispatch_revalidation($tag, $path, [
            'post_id'   => $post_id,
            'post_type' => $post->post_type,
            'slug'      => $post->post_name,
            'action'    => 'published',
        ]);
    }

    public function register_preview_route() {
        register_rest_route('growthic/v1', '/preview', [
            'methods'             => 'GET',
            'callback'            => [$this, 'handle_headless_preview'],
            'permission_callback' => '__return_true',
        ]);
    }

    public function handle_headless_preview($request) {
        $secret = (string) ($request->get_param('secret') ?? '');
        $configured_secret = (string) self::get_secret_token();

        if (empty($configured_secret) || !hash_equals($configured_secret, $secret)) {
            return new WP_Error('invalid_preview_secret', __('Invalid preview secret token.', 'growthic'), ['status' => 401]);
        }

        $post_id   = intval($request->get_param('id') ?? 0);
        $slug      = sanitize_title($request->get_param('slug') ?? '');
        $post_type = sanitize_key($request->get_param('type') ?? 'post');

        if (!in_array($post_type, ['post', 'case-studies', 'services'], true)) {
            return new WP_Error('invalid_post_type', __('Unsupported preview post type.', 'growthic'), ['status' => 400]);
        }

        $post = null;
        if ($post_id > 0) {
            $candidate = get_post($post_id);
            if ($candidate && $candidate->post_type === $post_type) {
                $post = $candidate;
            }
        }

        if (!$post && !empty($slug)) {
            if (ctype_digit($slug)) {
                $candidate = get_post((int) $slug);
                if ($candidate && $candidate->post_type === $post_type) {
                    $post = $candidate;
                }
            }
            if (!$post) {
                $matched = get_posts([
                    'name'        => $slug,
                    'post_type'   => $post_type,
                    'post_status' => ['publish', 'draft', 'pending', 'future', 'private'],
                    'numberposts' => 1,
                ]);
                if (!empty($matched)) {
                    $post = $matched[0];
                }
            }
            if (!$post && $post_type === 'case-studies') {
                $candidates = get_posts([
                    'post_type'   => 'case-studies',
                    'post_status' => ['publish', 'draft', 'pending', 'future', 'private'],
                    'numberposts' => 100,
                ]);
                foreach ($candidates as $cand) {
                    $raw_data = get_post_meta($cand->ID, '_growthic_cs_data', true);
                    $decoded = is_string($raw_data) ? json_decode($raw_data, true) : [];
                    $aliases = is_array($decoded) && !empty($decoded['aliases']) && is_array($decoded['aliases'])
                        ? $decoded['aliases']
                        : [];
                    foreach ($aliases as $alias) {
                        if (strtolower(trim((string) $alias)) === strtolower($slug)) {
                            $post = $cand;
                            break 2;
                        }
                    }
                }
            }
        }

        if (!$post) {
            return new WP_Error('preview_not_found', __('Preview post not found.', 'growthic'), ['status' => 404]);
        }

        $render_post = $post;
        $autosave = wp_get_post_autosave($post->ID);
        if ($autosave && strtotime($autosave->post_modified_gmt) > strtotime($post->post_modified_gmt)) {
            $render_post = clone $post;
            $render_post->post_title   = $autosave->post_title;
            $render_post->post_content = $autosave->post_content;
            $render_post->post_excerpt = $autosave->post_excerpt;
        }

        $controller = new WP_REST_Posts_Controller($post->post_type);
        $response   = $controller->prepare_item_for_response($render_post, $request);
        $data       = $response->get_data();

        if (function_exists('get_fields') && empty($data['acf'])) {
            $acf_fields = get_fields($post->ID);
            if (is_array($acf_fields)) {
                $data['acf'] = $acf_fields;
                $response->set_data($data);
                if ($post->post_type === 'case-studies') {
                    $response = apply_filters('rest_prepare_case-studies', $response, $post, $request);
                    $data = $response->get_data();
                }
            }
        }

        $thumb_url = get_the_post_thumbnail_url($post->ID, 'full');
        $author_name = get_the_author_meta('display_name', $post->post_author);
        $data['_embedded'] = [
            'wp:featuredmedia' => $thumb_url ? [['source_url' => $thumb_url]] : [],
            'author'           => $author_name ? [['name' => $author_name]] : [],
        ];

        return rest_ensure_response($data);
    }

    public function add_settings_menu() {
        add_options_page(
            __('Growthic Headless Settings', 'growthic'),
            __('Growthic Headless', 'growthic'),
            'manage_options',
            'growthic-headless',
            [$this, 'render_settings_page']
        );
    }

    public function register_settings() {
        register_setting('growthic_headless_group', self::OPTION_FRONTEND_URL, [
            'type'              => 'string',
            'sanitize_callback' => 'esc_url_raw',
            'default'           => 'http://localhost:3000',
        ]);

        register_setting('growthic_headless_group', self::OPTION_SECRET_TOKEN, [
            'type'              => 'string',
            'sanitize_callback' => 'sanitize_text_field',
            'default'           => '',
        ]);

        register_setting('growthic_headless_group', self::OPTION_SUBMISSION_SECRET, [
            'type'              => 'string',
            'sanitize_callback' => [$this, 'sanitize_submission_secret'],
            'default'           => '',
        ]);

        register_setting('growthic_headless_group', self::OPTION_REQUIRE_SIGNED_SUBMISSIONS, [
            'type'              => 'boolean',
            'sanitize_callback' => [$this, 'sanitize_require_signed_submissions'],
            'default'           => false,
        ]);

        register_setting('growthic_headless_group', self::OPTION_NOTIFICATION_EMAIL, [
            'type'              => 'string',
            'sanitize_callback' => 'sanitize_email',
            'default'           => 'contact@thegrowthic.com',
        ]);
    }

    public function sanitize_submission_secret($value) {
        $raw      = is_string($value) ? wp_unslash($value) : '';
        $previous = self::get_submission_secret();

        if ($raw === '' && $previous === '') {
            return '';
        }

        if (!self::is_valid_submission_secret($raw)) {
            add_settings_error(
                self::OPTION_SUBMISSION_SECRET,
                'invalid_submission_secret',
                __('Form Submission Signing Secret must be 32 to 128 characters using only letters, numbers, underscores (_), and hyphens (-). Previous value was kept.', 'growthic'),
                'error'
            );
            return $previous;
        }

        return $raw;
    }

    public function sanitize_require_signed_submissions($value) {
        $enabled = rest_sanitize_boolean($value);
        if (!$enabled) {
            return false;
        }
        $posted_secret = isset($_POST[self::OPTION_SUBMISSION_SECRET]) && is_string($_POST[self::OPTION_SUBMISSION_SECRET])
            ? wp_unslash($_POST[self::OPTION_SUBMISSION_SECRET])
            : self::get_submission_secret();

        if (!self::is_valid_submission_secret($posted_secret)) {
            add_settings_error(
                self::OPTION_REQUIRE_SIGNED_SUBMISSIONS,
                'missing_submission_secret',
                __('Cannot enable "Require signed submissions" without a valid 32–128 character signing secret.', 'growthic'),
                'error'
            );
            return false;
        }
        return true;
    }

    public function render_settings_page() {
        ?>
        <div class="wrap">
            <h1><span class="dashicons dashicons-rest-api"></span> <?php _e('Growthic Headless Next.js Configuration', 'growthic'); ?></h1>
            <p><?php _e('Configure the connection to your Next.js frontend for live REST queries, CORS permissions, and instant On-Demand ISR cache clearing.', 'growthic'); ?></p>
            <form method="post" action="options.php">
                <?php
                settings_fields('growthic_headless_group');
                do_settings_sections('growthic_headless_group');
                ?>
                <table class="form-table" role="presentation">
                    <tr>
                        <th scope="row"><label for="<?php echo esc_attr(self::OPTION_FRONTEND_URL); ?>"><?php _e('Next.js Frontend URL', 'growthic'); ?></label></th>
                        <td>
                            <input name="<?php echo esc_attr(self::OPTION_FRONTEND_URL); ?>" type="url" id="<?php echo esc_attr(self::OPTION_FRONTEND_URL); ?>" value="<?php echo esc_attr(self::get_frontend_url()); ?>" class="regular-text code" />
                            <p class="description"><?php _e('Example: <code>https://thegrowthic.com</code> or <code>http://localhost:3000</code> during local testing.', 'growthic'); ?></p>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="<?php echo esc_attr(self::OPTION_SECRET_TOKEN); ?>"><?php _e('Revalidation Secret Key', 'growthic'); ?></label></th>
                        <td>
                            <input name="<?php echo esc_attr(self::OPTION_SECRET_TOKEN); ?>" type="text" id="<?php echo esc_attr(self::OPTION_SECRET_TOKEN); ?>" value="<?php echo esc_attr(self::get_secret_token()); ?>" placeholder="<?php esc_attr_e('Paste generated secret matching WORDPRESS_PREVIEW_SECRET', 'growthic'); ?>" class="regular-text code" />
                            <p class="description"><?php _e('Required for draft previews and on-demand ISR revalidation. Must match <code>WORDPRESS_PREVIEW_SECRET</code> in Next.js.', 'growthic'); ?></p>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="<?php echo esc_attr(self::OPTION_SUBMISSION_SECRET); ?>"><?php _e('Form Submission Signing Secret', 'growthic'); ?></label></th>
                        <td>
                            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                <input name="<?php echo esc_attr(self::OPTION_SUBMISSION_SECRET); ?>" type="password" autocomplete="new-password" id="<?php echo esc_attr(self::OPTION_SUBMISSION_SECRET); ?>" value="<?php echo esc_attr(self::get_submission_secret()); ?>" placeholder="<?php esc_attr_e('32-128 chars [A-Za-z0-9_-] matching WORDPRESS_SUBMISSION_SECRET', 'growthic'); ?>" class="regular-text code" />
                                <button type="button" id="growthic-generate-sub-secret" class="button"><?php _e('Generate', 'growthic'); ?></button>
                                <button type="button" id="growthic-toggle-sub-secret" class="button"><?php _e('Show', 'growthic'); ?></button>
                            </div>
                            <p class="description"><?php _e('Must be 32 to 128 characters matching <code>[A-Za-z0-9_-]</code>. Sent via <code>X-Growthic-Submission-Secret</code>; separate from the preview secret.', 'growthic'); ?></p>
                            <script>
                            (function () {
                                var input = document.getElementById('<?php echo esc_js(self::OPTION_SUBMISSION_SECRET); ?>');
                                var genBtn = document.getElementById('growthic-generate-sub-secret');
                                var toggleBtn = document.getElementById('growthic-toggle-sub-secret');
                                var reqBox = document.getElementById('<?php echo esc_js(self::OPTION_REQUIRE_SIGNED_SUBMISSIONS); ?>');
                                if (genBtn && input) {
                                    genBtn.addEventListener('click', function () {
                                        var alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
                                        var bytes = new Uint8Array(48);
                                        if (window.crypto && window.crypto.getRandomValues) {
                                            window.crypto.getRandomValues(bytes);
                                        }
                                        var token = '';
                                        for (var i = 0; i < bytes.length; i++) {
                                            token += alphabet.charAt(bytes[i] % alphabet.length);
                                        }
                                        input.value = token;
                                        input.type = 'text';
                                        if (toggleBtn) toggleBtn.textContent = 'Hide';
                                        if (reqBox) reqBox.disabled = false;
                                    });
                                }
                                if (toggleBtn && input) {
                                    toggleBtn.addEventListener('click', function () {
                                        var isPwd = input.type === 'password';
                                        input.type = isPwd ? 'text' : 'password';
                                        toggleBtn.textContent = isPwd ? 'Hide' : 'Show';
                                    });
                                }
                            })();
                            </script>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><?php _e('Require Signed Submissions', 'growthic'); ?></th>
                        <td>
                            <?php $has_submission_secret = self::is_valid_submission_secret(self::get_submission_secret()); ?>
                            <label for="<?php echo esc_attr(self::OPTION_REQUIRE_SIGNED_SUBMISSIONS); ?>">
                                <input name="<?php echo esc_attr(self::OPTION_REQUIRE_SIGNED_SUBMISSIONS); ?>" type="checkbox" id="<?php echo esc_attr(self::OPTION_REQUIRE_SIGNED_SUBMISSIONS); ?>" value="1" <?php checked(self::require_signed_submissions()); ?> <?php disabled(!$has_submission_secret); ?> />
                                <?php _e('Reject unsigned direct POSTs to /contact and /apply', 'growthic'); ?>
                            </label>
                            <p class="description">
                                <?php if (!$has_submission_secret) : ?>
                                    <?php _e('Save a Form Submission Signing Secret first before enabling this option.', 'growthic'); ?>
                                <?php else : ?>
                                    <?php _e('Leave OFF until <code>WORDPRESS_SUBMISSION_SECRET</code> is deployed in Next.js, then turn ON.', 'growthic'); ?>
                                <?php endif; ?>
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="<?php echo esc_attr(self::OPTION_NOTIFICATION_EMAIL); ?>"><?php _e('Lead & Application Recipient Email', 'growthic'); ?></label></th>
                        <td>
                            <input name="<?php echo esc_attr(self::OPTION_NOTIFICATION_EMAIL); ?>" type="email" id="<?php echo esc_attr(self::OPTION_NOTIFICATION_EMAIL); ?>" value="<?php echo esc_attr(self::get_notification_email()); ?>" class="regular-text code" />
                            <p class="description"><?php _e('Where website leads and career applications are routed via native <code>wp_mail()</code>. Defaults to <code>contact@thegrowthic.com</code>.', 'growthic'); ?></p>
                        </td>
                    </tr>
                </table>
                <?php submit_button(__('Save Headless Configuration', 'growthic')); ?>
            </form>
            <hr />
            <h2><?php _e('Quick Content & CRM Links', 'growthic'); ?></h2>
            <p>
                <a href="<?php echo esc_url(admin_url('admin.php?page=growthic-career-gallery')); ?>" class="button button-secondary" style="margin-right: 10px;">
                    <span class="dashicons dashicons-images-alt2" style="margin-top: 3px;"></span> <?php _e('Manage Career Gallery', 'growthic'); ?>
                </a>
                <a href="<?php echo esc_url(admin_url('edit.php?post_type=case-studies&page=growthic-service-showcase')); ?>" class="button button-secondary" style="margin-right: 10px;">
                    <span class="dashicons dashicons-layout" style="margin-top: 3px;"></span> <?php _e('Service Showcase & SEO/AEO', 'growthic'); ?>
                </a>
                <a href="<?php echo esc_url(admin_url('edit.php?post_type=inquiries')); ?>" class="button button-secondary" style="margin-right: 10px;">
                    <span class="dashicons dashicons-email-alt" style="margin-top: 3px;"></span> <?php _e('View All Leads & Inquiries', 'growthic'); ?>
                </a>
                <a href="<?php echo esc_url(admin_url('edit.php?post_type=awsm_job_application')); ?>" class="button button-secondary">
                    <span class="dashicons dashicons-id-alt" style="margin-top: 3px;"></span> <?php _e('View HireZoot Applications', 'growthic'); ?>
                </a>
            </p>
            <hr />
            <h2><?php _e('REST API Health Check', 'growthic'); ?></h2>
            <p><?php _e('Verify that your public REST endpoints are active:', 'growthic'); ?></p>
            <ul>
                <li><a href="<?php echo esc_url(rest_url('wp/v2/services')); ?>" target="_blank"><code><?php echo esc_url(rest_url('wp/v2/services')); ?></code></a></li>
                <li><a href="<?php echo esc_url(rest_url('wp/v2/case-studies')); ?>" target="_blank"><code><?php echo esc_url(rest_url('wp/v2/case-studies')); ?></code></a></li>
                <li><a href="<?php echo esc_url(rest_url('growthic/v1/service-case-studies')); ?>" target="_blank"><code><?php echo esc_url(rest_url('growthic/v1/service-case-studies')); ?></code></a></li>
                <li><a href="<?php echo esc_url(rest_url('wp/v2/testimonials')); ?>" target="_blank"><code><?php echo esc_url(rest_url('wp/v2/testimonials')); ?></code></a></li>
                <li><a href="<?php echo esc_url(rest_url('wp/v2/faqs')); ?>" target="_blank"><code><?php echo esc_url(rest_url('wp/v2/faqs')); ?></code></a></li>
                <li><a href="<?php echo esc_url(rest_url('wp/v2/awsm_job_openings')); ?>" target="_blank"><code><?php echo esc_url(rest_url('wp/v2/awsm_job_openings')); ?></code></a></li>
                <li><a href="<?php echo esc_url(rest_url('growthic/v1/career-gallery')); ?>" target="_blank"><code><?php echo esc_url(rest_url('growthic/v1/career-gallery')); ?></code></a></li>
            </ul>
        </div>
        <?php
    }
}
