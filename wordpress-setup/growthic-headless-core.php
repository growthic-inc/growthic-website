<?php
/**
 * Plugin Name: Growthic Headless Core
 * Plugin URI:  https://growthic.com
 * Description: Registers Growthic Custom Post Types (Services, Case Studies, Testimonials, FAQs), exposes ACF in REST API, manages CORS headers, and triggers On-Demand Next.js ISR revalidation on publish/update.
 * Version:     1.1.3
 * Author:      Growthic Engineering
 * Author URI:  https://growthic.com
 * License:     GPL-2.0+
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly
}

if (!class_exists('Growthic_Headless_Core')) {

class Growthic_Headless_Core {

    const OPTION_FRONTEND_URL = 'growthic_frontend_url';
    const OPTION_SECRET_TOKEN  = 'growthic_revalidate_secret';

    public function __construct() {
        // Register Custom Post Types
        add_action('init', [$this, 'register_post_types']);

        // Enable CORS for Next.js queries
        add_action('rest_api_init', [$this, 'setup_cors'], 15);

        // Expose ACF fields in WP REST API
        add_filter('acf/rest_api/field_settings/show_in_rest', '__return_true');

        // Automatically resolve ACF image attachment IDs into full URLs in REST response
        add_filter('rest_prepare_case-studies', [$this, 'resolve_case_study_media_urls'], 20, 3);

        // On-demand ISR revalidation webhook trigger
        add_action('save_post', [$this, 'trigger_nextjs_revalidation'], 20, 2);

        // Headless REST API endpoints (HireZoot application bridge)
        add_action('rest_api_init', [$this, 'register_headless_routes']);

        // Register ACF Case Study Blueprint Fields
        add_action('acf/init', [$this, 'register_case_study_acf_fields']);

        // Admin settings menu
        add_action('admin_menu', [$this, 'add_admin_menu']);
        add_action('admin_init', [$this, 'register_settings']);
    }

    /**
     * 1. Register Custom Post Types (Services, Case Studies, Testimonials, FAQs)
     */
    public function register_post_types() {

        // A. Services CPT
        register_post_type('services', [
            'labels' => [
                'name'               => __('Services', 'growthic'),
                'singular_name'      => __('Service', 'growthic'),
                'add_new_item'       => __('Add New Service', 'growthic'),
                'edit_item'          => __('Edit Service', 'growthic'),
                'all_items'          => __('All Services', 'growthic'),
            ],
            'public'             => true,
            'publicly_queryable' => true,
            'show_ui'            => true,
            'show_in_menu'       => true,
            'show_in_rest'       => true,
            'rest_base'          => 'services',
            'menu_icon'          => 'dashicons-chart-pie',
            'supports'           => ['title', 'editor', 'thumbnail', 'excerpt', 'custom-fields'],
            'has_archive'        => true,
            'rewrite'            => ['slug' => 'services'],
        ]);

        // B. Case Studies CPT
        register_post_type('case-studies', [
            'labels' => [
                'name'               => __('Case Studies', 'growthic'),
                'singular_name'      => __('Case Study', 'growthic'),
                'add_new_item'       => __('Add New Case Study', 'growthic'),
                'edit_item'          => __('Edit Case Study', 'growthic'),
                'all_items'          => __('All Case Studies', 'growthic'),
            ],
            'public'             => true,
            'publicly_queryable' => true,
            'show_ui'            => true,
            'show_in_menu'       => true,
            'show_in_rest'       => true,
            'rest_base'          => 'case-studies',
            'menu_icon'          => 'dashicons-portfolio',
            'supports'           => ['title', 'editor', 'thumbnail', 'excerpt', 'custom-fields'],
            'has_archive'        => true,
            'rewrite'            => ['slug' => 'case-studies'],
        ]);

        // C. Testimonials CPT
        register_post_type('testimonials', [
            'labels' => [
                'name'               => __('Testimonials', 'growthic'),
                'singular_name'      => __('Testimonial', 'growthic'),
                'add_new_item'       => __('Add New Testimonial', 'growthic'),
                'edit_item'          => __('Edit Testimonial', 'growthic'),
                'all_items'          => __('All Testimonials', 'growthic'),
            ],
            'public'             => true,
            'publicly_queryable' => false,
            'show_ui'            => true,
            'show_in_menu'       => true,
            'show_in_rest'       => true,
            'rest_base'          => 'testimonials',
            'menu_icon'          => 'dashicons-testimonial',
            'supports'           => ['title', 'custom-fields'],
        ]);

        // D. FAQs CPT
        register_post_type('faqs', [
            'labels' => [
                'name'               => __('FAQs', 'growthic'),
                'singular_name'      => __('FAQ', 'growthic'),
                'add_new_item'       => __('Add New FAQ', 'growthic'),
                'edit_item'          => __('Edit FAQ', 'growthic'),
                'all_items'          => __('All FAQs', 'growthic'),
            ],
            'public'             => true,
            'publicly_queryable' => false,
            'show_ui'            => true,
            'show_in_menu'       => true,
            'show_in_rest'       => true,
            'rest_base'          => 'faqs',
            'menu_icon'          => 'dashicons-editor-help',
            'supports'           => ['title', 'editor', 'custom-fields'],
        ]);
    }

    /**
     * 2. Setup CORS headers so Next.js can query REST endpoints without browser blocking
     */
    public function setup_cors() {
        remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
        add_filter('rest_pre_serve_request', function($value) {
            $frontend_url = get_option(self::OPTION_FRONTEND_URL, '*');
            $origin = !empty($frontend_url) ? esc_url_raw($frontend_url) : '*';

            header('Access-Control-Allow-Origin: ' . $origin);
            header('Access-Control-Allow-Methods: GET, OPTIONS');
            header('Access-Control-Allow-Credentials: true');
            header('Access-Control-Allow-Headers: Authorization, X-WP-Nonce, Content-Type, Cache-Control');
            return $value;
        });
    }

    /**
     * 3. Trigger Next.js On-Demand ISR Revalidation when editor publishes/updates content
     */
    public function trigger_nextjs_revalidation($post_id, $post) {
        // Skip auto-drafts, revisions, or unauthenticated autosaves
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
        if (wp_is_post_revision($post_id) || wp_is_post_autosave($post_id)) return;
        if ($post->post_status !== 'publish') return;

        $supported_types = ['post', 'services', 'case-studies', 'testimonials', 'faqs'];
        if (!in_array($post->post_type, $supported_types)) return;

        $frontend_url = get_option(self::OPTION_FRONTEND_URL, 'http://localhost:3000');
        $secret_token  = get_option(self::OPTION_SECRET_TOKEN, 'growthic_secure_reval_token_2026');

        if (empty($frontend_url) || empty($secret_token)) return;

        // Determine revalidation path and tag
        $tag = $post->post_type;
        $path = '/';
        if ($post->post_type === 'services') {
            $path = '/services';
        } elseif ($post->post_type === 'post') {
            $path = '/blogs/' . $post->post_name;
        } elseif ($post->post_type === 'case-studies') {
            $path = '/case-studies';
        }

        $webhook_endpoint = trailingslashit($frontend_url) . 'api/revalidate?' . http_build_query([
            'secret' => $secret_token,
            'tag'    => $tag,
            'path'   => $path
        ]);

        // Send non-blocking async POST request so WP admin remains fast
        wp_remote_post($webhook_endpoint, [
            'timeout'   => 5,
            'blocking'  => false,
            'sslverify' => false,
            'headers'   => ['Content-Type' => 'application/json'],
            'body'      => json_encode([
                'post_id'   => $post_id,
                'post_type' => $post->post_type,
                'slug'      => $post->post_name,
                'action'    => 'published'
            ])
        ]);
    }

    /**
     * Resolve ACF image attachment IDs into full URLs in REST response
     */
    public function resolve_case_study_media_urls($response, $post, $request) {
        if (empty($response->data['acf']) || !is_array($response->data['acf'])) {
            return $response;
        }

        $image_fields = [
            'hero_image',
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
            if (!empty($val) && (is_numeric($val) || (is_string($val) && ctype_digit($val)))) {
                $url = wp_get_attachment_url((int)$val);
                if ($url) {
                    $response->data['acf'][$field] = $url;
                }
            } elseif (is_array($val) && !empty($val['url'])) {
                $response->data['acf'][$field] = $val['url'];
            }
        }

        return $response;
    }

    /**
     * 4. Admin Settings Page under Settings > Growthic Headless
     */
    public function add_admin_menu() {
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
            'default'           => 'http://localhost:3000'
        ]);

        register_setting('growthic_headless_group', self::OPTION_SECRET_TOKEN, [
            'type'              => 'string',
            'sanitize_callback' => 'sanitize_text_field',
            'default'           => 'growthic_secure_reval_token_2026'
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
                            <input name="<?php echo esc_attr(self::OPTION_FRONTEND_URL); ?>" type="url" id="<?php echo esc_attr(self::OPTION_FRONTEND_URL); ?>" value="<?php echo esc_attr(get_option(self::OPTION_FRONTEND_URL, 'http://localhost:3000')); ?>" class="regular-text code" />
                            <p class="description"><?php _e('Example: <code>https://growthic.com</code> or <code>http://localhost:3000</code> during local testing.', 'growthic'); ?></p>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="<?php echo esc_attr(self::OPTION_SECRET_TOKEN); ?>"><?php _e('Revalidation Secret Key', 'growthic'); ?></label></th>
                        <td>
                            <input name="<?php echo esc_attr(self::OPTION_SECRET_TOKEN); ?>" type="text" id="<?php echo esc_attr(self::OPTION_SECRET_TOKEN); ?>" value="<?php echo esc_attr(get_option(self::OPTION_SECRET_TOKEN, 'growthic_secure_reval_token_2026')); ?>" class="regular-text code" />
                            <p class="description"><?php _e('Must match <code>WORDPRESS_PREVIEW_SECRET</code> in your Next.js <code>.env.local</code>.', 'growthic'); ?></p>
                        </td>
                    </tr>
                </table>
                <?php submit_button(__('Save Headless Configuration', 'growthic')); ?>
            </form>
            <hr />
            <h2><?php _e('REST API Health Check', 'growthic'); ?></h2>
            <p><?php _e('Verify that your public REST endpoints are active:', 'growthic'); ?></p>
            <ul>
                <li><a href="<?php echo esc_url(rest_url('wp/v2/services')); ?>" target="_blank"><code><?php echo esc_url(rest_url('wp/v2/services')); ?></code></a></li>
                <li><a href="<?php echo esc_url(rest_url('wp/v2/case-studies')); ?>" target="_blank"><code><?php echo esc_url(rest_url('wp/v2/case-studies')); ?></code></a></li>
                <li><a href="<?php echo esc_url(rest_url('wp/v2/testimonials')); ?>" target="_blank"><code><?php echo esc_url(rest_url('wp/v2/testimonials')); ?></code></a></li>
                <li><a href="<?php echo esc_url(rest_url('wp/v2/faqs')); ?>" target="_blank"><code><?php echo esc_url(rest_url('wp/v2/faqs')); ?></code></a></li>
                <li><a href="<?php echo esc_url(rest_url('wp/v2/awsm_job_openings')); ?>" target="_blank"><code><?php echo esc_url(rest_url('wp/v2/awsm_job_openings')); ?></code></a></li>
            </ul>
        </div>
        <?php
    }

    /**
     * 5. Register REST routes for Headless Actions (Job Applications into HireZoot)
     */
    public function register_headless_routes() {
        register_rest_route('growthic/v1', '/apply', [
            'methods'             => 'POST',
            'callback'            => [$this, 'handle_headless_apply'],
            'permission_callback' => '__return_true',
        ]);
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

        // Resolve Job ID by slug if needed
        if (!$job_id && !empty($job_slug)) {
            $matched = get_posts([
                'name'        => $job_slug,
                'post_type'   => 'awsm_job_openings',
                'post_status' => 'publish',
                'numberposts' => 1
            ]);
            if (!empty($matched)) {
                $job_id = $matched[0]->ID;
            }
        }

        // 1. Insert application post into HireZoot / AWSM
        $app_id = wp_insert_post([
            'post_title'   => $name,
            'post_content' => $bio . ($resume ? "\n\nPortfolio / Resume Link: " . $resume : ''),
            'post_type'    => 'awsm_job_application',
            'post_status'  => 'publish',
        ]);

        if (is_wp_error($app_id)) {
            return $app_id;
        }

        // 2. Handle Resume File Upload (Base64 file from Next.js)
        $resume_base64 = $params['resume_file_base64'] ?? '';
        $resume_name   = sanitize_file_name($params['resume_filename'] ?? 'resume.pdf');
        $attachment_id = 0;

        if (!empty($resume_base64) && !empty($resume_name)) {
            $clean_base64 = preg_replace('#^data:.*?base64,#', '', $resume_base64);
            $file_binary  = base64_decode($clean_base64);

            if ($file_binary !== false) {
                $upload = wp_upload_bits($resume_name, null, $file_binary);
                if (empty($upload['error'])) {
                    $resume = $upload['url'];
                    $filetype = wp_check_filetype($upload['file']);
                    $attachment = [
                        'post_mime_type' => $filetype['type'],
                        'post_title'     => preg_replace('/\.[^.]+$/', '', $resume_name),
                        'post_content'   => '',
                        'post_status'    => 'inherit'
                    ];
                    $attachment_id = wp_insert_attachment($attachment, $upload['file'], $app_id);
                    if (!is_wp_error($attachment_id)) {
                        require_once(ABSPATH . 'wp-admin/includes/image.php');
                        $attach_data = wp_generate_attachment_metadata($attachment_id, $upload['file']);
                        wp_update_attachment_metadata($attachment_id, $attach_data);
                        update_post_meta($app_id, 'awsm_attachment_id', $attachment_id);
                    }
                }
            }
        }

        // 3. Attach HireZoot candidate metadata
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

        // 4. Trigger HireZoot action hook & email notification
        do_action('awsm_job_application_submitted', $app_id);

        $job_title = $job_id ? get_the_title($job_id) : 'General Position';
        $admin_email = get_option('admin_email');
        $subject = 'New Job Application: ' . $name . ' (' . $job_title . ')';
        $message = "New candidate application received via Growthic Careers:\n\n" .
                   "Position: " . $job_title . "\n" .
                   "Candidate: " . $name . "\n" .
                   "Email: " . $email . "\n" .
                   "Phone: " . $phone . "\n" .
                   "Resume / Portfolio: " . $resume . "\n\n" .
                   "Bio / Note:\n" . $bio . "\n\n" .
                   "View in WordPress Dashboard: " . admin_url('post.php?post=' . $app_id . '&action=edit');
        wp_mail($admin_email, $subject, $message);

        return rest_ensure_response([
            'success'        => true,
            'application_id' => $app_id,
            'job_id'         => $job_id,
            'message'        => 'Application successfully recorded in HireZoot!',
        ]);
    }

    /**
     * 6. Register ACF Field Group for Case Studies (Tabbed Modular Blueprint)
     */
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
                    'label' => 'Main Showcase / Hero Graphic (Optional)',
                    'name' => 'hero_image',
                    'type' => 'image',
                    'return_format' => 'url',
                    'instructions' => 'Primary graphic displayed in the hero section and portfolio card. Overrides the WordPress Featured Image if set.',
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

} // End if !class_exists

if (class_exists('Growthic_Headless_Core')) {
    new Growthic_Headless_Core();
}
