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
    const OPTION_NOTIFICATION_EMAIL          = 'growthic_notification_email';

    public function __construct() {
        add_action('rest_api_init', [$this, 'setup_cors'], 15);
        add_action('rest_api_init', [$this, 'register_preview_route']);
        add_action('save_post', [$this, 'trigger_post_revalidation'], 20, 2);
        add_filter('preview_post_link', [$this, 'headless_preview_post_link'], 10, 2);
        add_action('admin_menu', [$this, 'add_settings_menu']);
        add_action('admin_init', [$this, 'register_settings']);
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

    public static function require_signed_submissions() {
        return (bool) get_option(self::OPTION_REQUIRE_SIGNED_SUBMISSIONS, false);
    }

    public static function verify_submission_request($request) {
        $configured = self::get_submission_secret();
        if (empty($configured) || !method_exists($request, 'get_header')) {
            return false;
        }
        $provided = trim((string) $request->get_header('x_growthic_submission_secret'));
        if (empty($provided)) {
            return false;
        }
        return hash_equals($configured, $provided);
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
     * Enforces optional signed submissions (when enabled in settings) and acts
     * as the authoritative transient-backed per-IP rate limiter on WordPress.
     */
    public static function authorize_and_rate_limit($request, $bucket, $max_requests = 5, $window_seconds = 300) {
        $is_signed = self::verify_submission_request($request);
        if (self::require_signed_submissions() && !$is_signed) {
            return new WP_Error(
                'invalid_submission_signature',
                __('Unauthorized form submission.', 'growthic'),
                ['status' => 401]
            );
        }

        $client_ip = self::get_submission_client_ip($request);
        $key       = 'growthic_rl_' . md5($bucket . '|' . $client_ip);
        $now       = time();
        $cutoff    = $now - intval($window_seconds);

        $timestamps = get_transient($key);
        if (!is_array($timestamps)) {
            $timestamps = [];
        }
        $recent = array_values(array_filter($timestamps, function ($ts) use ($cutoff) {
            return is_int($ts) && $ts >= $cutoff;
        }));

        if (count($recent) >= intval($max_requests)) {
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
            'sanitize_callback' => 'sanitize_text_field',
            'default'           => '',
        ]);

        register_setting('growthic_headless_group', self::OPTION_REQUIRE_SIGNED_SUBMISSIONS, [
            'type'              => 'boolean',
            'sanitize_callback' => 'rest_sanitize_boolean',
            'default'           => false,
        ]);

        register_setting('growthic_headless_group', self::OPTION_NOTIFICATION_EMAIL, [
            'type'              => 'string',
            'sanitize_callback' => 'sanitize_email',
            'default'           => 'contact@thegrowthic.com',
        ]);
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
                            <input name="<?php echo esc_attr(self::OPTION_SUBMISSION_SECRET); ?>" type="password" autocomplete="new-password" id="<?php echo esc_attr(self::OPTION_SUBMISSION_SECRET); ?>" value="<?php echo esc_attr(self::get_submission_secret()); ?>" placeholder="<?php esc_attr_e('Separate secret matching WORDPRESS_SUBMISSION_SECRET', 'growthic'); ?>" class="regular-text code" />
                            <p class="description"><?php _e('Authenticates form posts from Next.js via the <code>X-Growthic-Submission-Secret</code> header. Keep separate from the preview secret.', 'growthic'); ?></p>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><?php _e('Require Signed Submissions', 'growthic'); ?></th>
                        <td>
                            <label for="<?php echo esc_attr(self::OPTION_REQUIRE_SIGNED_SUBMISSIONS); ?>">
                                <input name="<?php echo esc_attr(self::OPTION_REQUIRE_SIGNED_SUBMISSIONS); ?>" type="checkbox" id="<?php echo esc_attr(self::OPTION_REQUIRE_SIGNED_SUBMISSIONS); ?>" value="1" <?php checked(self::require_signed_submissions()); ?> />
                                <?php _e('Reject unsigned direct POSTs to /contact and /apply', 'growthic'); ?>
                            </label>
                            <p class="description"><?php _e('Leave OFF until <code>WORDPRESS_SUBMISSION_SECRET</code> is deployed in Next.js, then turn ON.', 'growthic'); ?></p>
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
