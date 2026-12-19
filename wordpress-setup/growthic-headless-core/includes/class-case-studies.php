<?php
/**
 * Case Studies Module: ACF 8-Tab Blueprint, Image URL Resolution & Service Line Term Attachment.
 */

if (!defined('ABSPATH')) {
    exit;
}

class Growthic_Case_Studies {

    public function __construct() {
        add_filter('acf/rest_api/field_settings/show_in_rest', '__return_true');
        add_filter('rest_prepare_case-studies', [$this, 'resolve_media_and_terms'], 20, 3);
        add_action('acf/init', [$this, 'register_case_study_acf_fields']);
    }

    public function resolve_media_and_terms($response, $post, $request) {
        if (!empty($response->data['acf']) && is_array($response->data['acf'])) {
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
                    $url = wp_get_attachment_url((int) $val);
                    if ($url) {
                        $response->data['acf'][$field] = $url;
                    }
                } elseif (is_array($val) && !empty($val['url'])) {
                    $response->data['acf'][$field] = $val['url'];
                }
            }
        }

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
