<?php
/**
 * Leads & Inquiries CRM Module: Admin Columns, Dossier Metabox & Contact API Bridge.
 */

if (!defined('ABSPATH')) {
    exit;
}

class Growthic_Leads_CRM {

    public function __construct() {
        add_filter('manage_inquiries_posts_columns', [$this, 'set_columns']);
        add_action('manage_inquiries_posts_custom_column', [$this, 'render_columns'], 10, 2);
        add_filter('manage_edit-inquiries_sortable_columns', [$this, 'sortable_columns']);
        add_action('add_meta_boxes', [$this, 'add_meta_boxes']);
        add_action('save_post_inquiries', [$this, 'save_meta']);
        add_action('rest_api_init', [$this, 'register_route']);
    }

    public function set_columns($columns) {
        return [
            'cb'              => $columns['cb'] ?? '<input type="checkbox" />',
            'title'           => __('Client Name', 'growthic'),
            'inquiry_email'   => __('Email', 'growthic'),
            'inquiry_phone'   => __('Phone', 'growthic'),
            'inquiry_company' => __('Company / Brand', 'growthic'),
            'inquiry_service' => __('Service Requested', 'growthic'),
            'inquiry_status'  => __('Pipeline Status', 'growthic'),
            'date'            => __('Received Date', 'growthic'),
        ];
    }

    public function render_columns($column, $post_id) {
        switch ($column) {
            case 'inquiry_email':
                $email = get_post_meta($post_id, '_growthic_inquiry_email', true);
                echo !empty($email) ? '<a href="mailto:' . esc_attr($email) . '" style="font-weight:600; text-decoration:none;">' . esc_html($email) . '</a>' : '<span style="color:#94a3b8;">—</span>';
                break;
            case 'inquiry_phone':
                $phone = get_post_meta($post_id, '_growthic_inquiry_phone', true);
                echo !empty($phone) ? '<a href="tel:' . esc_attr($phone) . '">' . esc_html($phone) . '</a>' : '<span style="color:#94a3b8;">—</span>';
                break;
            case 'inquiry_company':
                echo esc_html(get_post_meta($post_id, '_growthic_inquiry_company', true) ?: '—');
                break;
            case 'inquiry_service':
                echo esc_html(get_post_meta($post_id, '_growthic_inquiry_service', true) ?: 'Growth Strategy');
                break;
            case 'inquiry_status':
                $status = get_post_meta($post_id, '_growthic_inquiry_status', true) ?: 'New';
                $bg = '#e2e8f0'; $color = '#334155';
                if ($status === 'New') { $bg = '#dcfce7'; $color = '#15803d'; }
                elseif ($status === 'Contacted' || $status === 'Meeting Scheduled') { $bg = '#dbeafe'; $color = '#1d4ed8'; }
                elseif ($status === 'Proposal Sent') { $bg = '#fef3c7'; $color = '#b45309'; }
                elseif ($status === 'Won') { $bg = '#f3e8ff'; $color = '#7e22ce'; }
                elseif ($status === 'Lost') { $bg = '#fee2e2'; $color = '#b91c1c'; }
                echo '<span style="display:inline-block; padding: 2px 8px; border-radius: 9999px; font-size: 11px; font-weight: 600; background:' . $bg . '; color:' . $color . ';">' . esc_html($status) . '</span>';
                break;
        }
    }

    public function sortable_columns($columns) {
        $columns['inquiry_status'] = 'inquiry_status';
        return $columns;
    }

    public function add_meta_boxes() {
        add_meta_box(
            'growthic_inquiry_details',
            __('Growthic Lead Dossier', 'growthic'),
            [$this, 'render_meta_box'],
            'inquiries',
            'normal',
            'high'
        );
    }

    public function render_meta_box($post) {
        wp_nonce_field('growthic_save_inquiry_meta', 'growthic_inquiry_nonce');

        $name     = get_post_meta($post->ID, '_growthic_inquiry_name', true) ?: $post->post_title;
        $email    = get_post_meta($post->ID, '_growthic_inquiry_email', true);
        $phone    = get_post_meta($post->ID, '_growthic_inquiry_phone', true);
        $company  = get_post_meta($post->ID, '_growthic_inquiry_company', true);
        $service  = get_post_meta($post->ID, '_growthic_inquiry_service', true);
        $budget   = get_post_meta($post->ID, '_growthic_inquiry_budget', true);
        $timeline = get_post_meta($post->ID, '_growthic_inquiry_timeline', true);
        $message  = get_post_meta($post->ID, '_growthic_inquiry_message', true) ?: $post->post_content;
        $status   = get_post_meta($post->ID, '_growthic_inquiry_status', true) ?: 'New';
        $ip       = get_post_meta($post->ID, '_growthic_inquiry_ip', true);
        $received = get_the_date('F j, Y \a\t g:i a', $post);

        $status_options = ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'];
        ?>
        <style>
            .growthic-dossier-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; margin-bottom: 20px; }
            .growthic-dossier-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 16px; }
            .growthic-dossier-card label { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; font-weight: 600; margin-bottom: 4px; }
            .growthic-dossier-card .val { font-size: 14px; color: #0f172a; font-weight: 500; word-break: break-all; }
            .growthic-dossier-message { background: #f8fafc; border-left: 4px solid #0099ff; border-radius: 4px; padding: 16px; font-size: 14px; line-height: 1.6; color: #1e293b; white-space: pre-wrap; margin-top: 8px; }
        </style>

        <div style="margin: 12px 0 20px 0; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; background:#fff; padding: 12px 16px; border:1px solid #e2e8f0; border-radius:8px;">
            <div style="display: flex; align-items: center; gap: 10px;">
                <label for="growthic_inquiry_status" style="font-weight: 600;"><?php _e('Pipeline Status:', 'growthic'); ?></label>
                <select name="growthic_inquiry_status" id="growthic_inquiry_status" style="font-weight: 600;">
                    <?php foreach ($status_options as $opt): ?>
                        <option value="<?php echo esc_attr($opt); ?>" <?php selected($status, $opt); ?>><?php echo esc_html($opt); ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <?php if (!empty($email)): ?>
                <a href="<?php echo esc_url('mailto:' . $email . '?subject=' . rawurlencode('Growthic Inquiry - ' . $name)); ?>" class="button button-primary" style="display: inline-flex; align-items: center; gap: 6px;">
                    <span class="dashicons dashicons-email-alt" style="margin-top: 4px;"></span> <?php echo esc_html(sprintf(__('Reply Directly to %s', 'growthic'), $name)); ?>
                </a>
            <?php endif; ?>
        </div>

        <div class="growthic-dossier-grid">
            <div class="growthic-dossier-card"><label><?php _e('Client Full Name', 'growthic'); ?></label><div class="val"><?php echo esc_html($name ?: '—'); ?></div></div>
            <div class="growthic-dossier-card"><label><?php _e('Email Address', 'growthic'); ?></label><div class="val"><?php echo !empty($email) ? '<a href="mailto:' . esc_attr($email) . '" style="color:#0099ff; text-decoration:none;">' . esc_html($email) . '</a>' : '—'; ?></div></div>
            <div class="growthic-dossier-card"><label><?php _e('Phone Number', 'growthic'); ?></label><div class="val"><?php echo !empty($phone) ? '<a href="tel:' . esc_attr($phone) . '" style="color:#0099ff; text-decoration:none;">' . esc_html($phone) . '</a>' : '—'; ?></div></div>
            <div class="growthic-dossier-card"><label><?php _e('Company / Brand', 'growthic'); ?></label><div class="val"><?php echo esc_html($company ?: '—'); ?></div></div>
            <div class="growthic-dossier-card"><label><?php _e('Service Requested', 'growthic'); ?></label><div class="val"><?php echo esc_html($service ?: 'Growth Strategy'); ?></div></div>
            <div class="growthic-dossier-card"><label><?php _e('Estimated Budget', 'growthic'); ?></label><div class="val"><?php echo esc_html($budget ?: 'Not specified'); ?></div></div>
            <div class="growthic-dossier-card"><label><?php _e('Target Timeline', 'growthic'); ?></label><div class="val"><?php echo esc_html($timeline ?: 'Not specified'); ?></div></div>
            <div class="growthic-dossier-card"><label><?php _e('Received Timestamp', 'growthic'); ?></label><div class="val"><?php echo esc_html($received); ?> <?php if ($ip) echo '<span style="color:#94a3b8; font-size:11px;">(' . esc_html($ip) . ')</span>'; ?></div></div>
        </div>

        <div>
            <label style="font-weight: 600; font-size: 13px;"><?php _e('Client Message / Project Scope:', 'growthic'); ?></label>
            <div class="growthic-dossier-message"><?php echo esc_html($message ?: 'No message provided.'); ?></div>
        </div>
        <?php
    }

    public function save_meta($post_id) {
        if (!isset($_POST['growthic_inquiry_nonce']) || !wp_verify_nonce($_POST['growthic_inquiry_nonce'], 'growthic_save_inquiry_meta')) {
            return;
        }
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
        if (!current_user_can('edit_post', $post_id)) return;

        if (isset($_POST['growthic_inquiry_status'])) {
            update_post_meta($post_id, '_growthic_inquiry_status', sanitize_text_field($_POST['growthic_inquiry_status']));
        }
    }

    public function register_route() {
        register_rest_route('growthic/v1', '/contact', [
            'methods'             => 'POST',
            'callback'            => [$this, 'handle_contact'],
            'permission_callback' => '__return_true',
        ]);
    }

    public function handle_contact($request) {
        $gate = Growthic_Headless_Infra::authorize_and_rate_limit($request, 'contact', 5, 300);
        if (is_wp_error($gate)) {
            return $gate;
        }

        $params = $request->get_json_params() ?: $request->get_params();
        if (!is_array($params)) {
            return new WP_Error('invalid_payload', __('Invalid request payload.', 'growthic'), ['status' => 400]);
        }

        // Honest spam & timing checks (never fake success)
        if (!empty($params['_hp'])) {
            return new WP_Error('invalid_submission', __('We could not verify your submission. Please check your details and try again.', 'growthic'), ['status' => 400]);
        }
        if (isset($params['_elapsed_ms']) && intval($params['_elapsed_ms']) < 2000) {
            return new WP_Error('too_fast', __('Please take a moment to review your details before submitting.', 'growthic'), ['status' => 400]);
        }

        $name     = sanitize_text_field((string) ($params['name'] ?? ''));
        $email    = sanitize_email((string) ($params['email'] ?? ''));
        $phone    = sanitize_text_field((string) ($params['phone'] ?? ''));
        $company  = sanitize_text_field((string) ($params['company'] ?? ''));
        $service  = sanitize_text_field((string) ($params['service'] ?? ''));
        $budget   = sanitize_text_field((string) ($params['budget'] ?? ''));
        $timeline = sanitize_text_field((string) ($params['timeline'] ?? ''));
        $message  = sanitize_textarea_field((string) ($params['message'] ?? ''));

        if (empty($name) || empty($email) || !is_email($email)) {
            return new WP_Error('invalid_contact', __('Please enter your name and a valid email address.', 'growthic'), ['status' => 400]);
        }

        $bounds = [
            'name'     => [Growthic_Headless_Infra::char_length($name), 120],
            'email'    => [Growthic_Headless_Infra::char_length($email), 254],
            'phone'    => [Growthic_Headless_Infra::char_length($phone), 40],
            'company'  => [Growthic_Headless_Infra::char_length($company), 160],
            'service'  => [Growthic_Headless_Infra::char_length($service), 120],
            'budget'   => [Growthic_Headless_Infra::char_length($budget), 80],
            'timeline' => [Growthic_Headless_Infra::char_length($timeline), 80],
            'message'  => [Growthic_Headless_Infra::char_length($message), 4000],
        ];
        foreach ($bounds as $field => $pair) {
            if ($pair[0] > $pair[1]) {
                return new WP_Error('field_too_long', sprintf(__('Field %s exceeds maximum length.', 'growthic'), $field), ['status' => 400]);
            }
        }

        $client_ip = Growthic_Headless_Infra::get_submission_client_ip($request);
        $title     = $name . (!empty($company) ? ' (' . $company . ')' : '');
        $post_id   = wp_insert_post([
            'post_title'   => $title,
            'post_content' => $message,
            'post_type'    => 'inquiries',
            'post_status'  => 'publish',
        ], true);

        if (is_wp_error($post_id) || empty($post_id) || intval($post_id) <= 0) {
            return is_wp_error($post_id)
                ? $post_id
                : new WP_Error('inquiry_insert_failed', __('Unable to save inquiry.', 'growthic'), ['status' => 500]);
        }

        update_post_meta($post_id, '_growthic_inquiry_name', $name);
        update_post_meta($post_id, '_growthic_inquiry_email', $email);
        update_post_meta($post_id, '_growthic_inquiry_phone', $phone);
        update_post_meta($post_id, '_growthic_inquiry_company', $company);
        update_post_meta($post_id, '_growthic_inquiry_service', $service);
        update_post_meta($post_id, '_growthic_inquiry_budget', $budget);
        update_post_meta($post_id, '_growthic_inquiry_timeline', $timeline);
        update_post_meta($post_id, '_growthic_inquiry_message', $message);
        update_post_meta($post_id, '_growthic_inquiry_status', 'New');
        update_post_meta($post_id, '_growthic_inquiry_ip', sanitize_text_field($client_ip));

        $notification_email = Growthic_Headless_Infra::get_notification_email();
        $subject            = 'New Website Lead: ' . $name . (!empty($company) ? ' (' . $company . ')' : '');
        $wp_edit_url        = admin_url('post.php?post=' . $post_id . '&action=edit');

        $html = '<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:24px;background:#f4f6f8;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">';
        $html .= '<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.06);border:1px solid #e2e8f0;">';
        $html .= '<div style="background:#0b0f19;padding:28px 32px;border-bottom:3px solid #0099ff;"><h1 style="margin:0;font-size:22px;color:#ffffff;font-weight:700;letter-spacing:-0.02em;">Growthic</h1><p style="margin:6px 0 0 0;font-size:13px;color:#94a3b8;">New Website Lead Received</p></div>';
        $html .= '<div style="padding:32px;"><p style="margin:0 0 20px 0;font-size:15px;line-height:1.5;color:#334155;">A new inquiry has been submitted through the Growthic website:</p><table style="width:100%;border-collapse:collapse;margin-bottom:24px;">';

        $fields = [
            'Client Name'        => esc_html($name),
            'Email Address'      => '<a href="mailto:' . esc_attr($email) . '" style="color:#0099ff;text-decoration:none;font-weight:600;">' . esc_html($email) . '</a>',
            'Phone'              => !empty($phone) ? '<a href="tel:' . esc_attr($phone) . '" style="color:#0099ff;text-decoration:none;">' . esc_html($phone) . '</a>' : '<span style="color:#94a3b8;">—</span>',
            'Company / Brand'    => !empty($company) ? esc_html($company) : '<span style="color:#94a3b8;">—</span>',
            'Service Interested' => !empty($service) ? esc_html($service) : 'Growth Marketing & Strategy',
            'Budget Range'       => !empty($budget) ? esc_html($budget) : '<span style="color:#94a3b8;">Not specified</span>',
            'Target Timeline'    => !empty($timeline) ? esc_html($timeline) : '<span style="color:#94a3b8;">Not specified</span>',
        ];
        foreach ($fields as $label => $val) {
            $html .= '<tr style="border-bottom:1px solid #f1f5f9;"><td style="padding:10px 12px;font-size:13px;font-weight:600;color:#64748b;width:140px;">' . $label . '</td><td style="padding:10px 12px;font-size:14px;color:#0f172a;">' . $val . '</td></tr>';
        }
        $html .= '</table>';

        if (!empty($message)) {
            $html .= '<div style="margin-bottom:28px;"><div style="font-size:13px;font-weight:600;color:#64748b;margin-bottom:8px;">Message:</div><div style="background:#f8fafc;border-left:4px solid #0099ff;border-radius:4px;padding:14px 16px;font-size:14px;line-height:1.6;color:#1e293b;white-space:pre-wrap;">' . esc_html($message) . '</div></div>';
        }

        $html .= '<div style="margin-top:28px;padding-top:20px;border-top:1px solid #e2e8f0;"><a href="' . esc_url($wp_edit_url) . '" style="background:#0099ff;color:#ffffff;padding:12px 22px;border-radius:6px;text-decoration:none;font-size:14px;font-weight:600;display:inline-block;margin-right:10px;">Open Lead in WordPress</a><a href="mailto:' . esc_attr($email) . '?subject=' . rawurlencode('Re: Inquiry with Growthic - ' . $name) . '" style="background:#f1f5f9;color:#0f172a;padding:12px 22px;border-radius:6px;text-decoration:none;font-size:14px;font-weight:600;display:inline-block;">Reply to Client</a></div>';
        $html .= '</div><div style="background:#f8fafc;padding:16px 32px;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8;text-align:center;">Delivered natively by Growthic Headless Core.</div></div></body></html>';

        wp_mail($notification_email, $subject, $html, [
            'Content-Type: text/html; charset=UTF-8',
            'From: Growthic Leads <contact@thegrowthic.com>',
            'Reply-To: ' . $name . ' <' . $email . '>',
        ]);

        return rest_ensure_response([
            'success'    => true,
            'inquiry_id' => $post_id,
            'message'    => __('Thank you for reaching out! We will be in touch shortly.', 'growthic'),
        ]);
    }
}
