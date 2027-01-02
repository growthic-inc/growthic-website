<?php
/**
 * Custom Post Types & Shared Service Line Taxonomy.
 */

if (!defined('ABSPATH')) {
    exit;
}

class Growthic_Post_Types {

    const TAXONOMY_SERVICE_LINE       = 'service_line';
    const OPTION_SERVICE_LINES_SEEDED = 'growthic_service_lines_seeded_v1';

    public function __construct() {
        add_action('init', [$this, 'register_post_types']);
        add_action('init', [$this, 'register_taxonomies'], 15);
    }

    private function get_default_service_lines() {
        return [
            'authority-building'  => 'Authority Building',
            'content-engine'      => 'Content Engine',
            'demand-acceleration' => 'Demand Acceleration',
            'digital-presence'    => 'Digital Presence',
            'employer-branding'   => 'Employer Branding',
        ];
    }

    public function register_post_types() {
        // A. Services CPT
        register_post_type('services', [
            'labels' => [
                'name'          => __('Services', 'growthic'),
                'singular_name' => __('Service', 'growthic'),
                'add_new_item'  => __('Add New Service', 'growthic'),
                'edit_item'     => __('Edit Service', 'growthic'),
                'all_items'     => __('All Services', 'growthic'),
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
                'name'          => __('Case Studies', 'growthic'),
                'singular_name' => __('Case Study', 'growthic'),
                'add_new_item'  => __('Add New Case Study', 'growthic'),
                'edit_item'     => __('Edit Case Study', 'growthic'),
                'all_items'     => __('All Case Studies', 'growthic'),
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
                'name'          => __('Testimonials', 'growthic'),
                'singular_name' => __('Testimonial', 'growthic'),
                'add_new_item'  => __('Add New Testimonial', 'growthic'),
                'edit_item'     => __('Edit Testimonial', 'growthic'),
                'all_items'     => __('All Testimonials', 'growthic'),
            ],
            'public'             => true,
            'publicly_queryable' => false,
            'show_ui'            => true,
            'show_in_menu'       => true,
            'show_in_rest'       => true,
            'rest_base'          => 'testimonials',
            'menu_icon'          => 'dashicons-testimonial',
            'supports'           => ['title', 'thumbnail', 'custom-fields'],
        ]);

        // D. FAQs CPT
        register_post_type('faqs', [
            'labels' => [
                'name'          => __('FAQs', 'growthic'),
                'singular_name' => __('FAQ', 'growthic'),
                'add_new_item'  => __('Add New FAQ', 'growthic'),
                'edit_item'     => __('Edit FAQ', 'growthic'),
                'all_items'     => __('All FAQs', 'growthic'),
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

        // E. Inquiries / Leads CPT (Internal Native CRM)
        register_post_type('inquiries', [
            'labels' => [
                'name'          => __('Leads & Inquiries', 'growthic'),
                'singular_name' => __('Lead / Inquiry', 'growthic'),
                'add_new'       => __('Add New Lead', 'growthic'),
                'add_new_item'  => __('Add New Lead', 'growthic'),
                'edit_item'     => __('View & Manage Lead', 'growthic'),
                'all_items'     => __('All Leads & Inquiries', 'growthic'),
                'search_items'  => __('Search Leads', 'growthic'),
                'not_found'     => __('No leads found.', 'growthic'),
            ],
            'public'             => false,
            'publicly_queryable' => false,
            'show_ui'            => true,
            'show_in_menu'       => true,
            'menu_position'      => 27,
            'menu_icon'          => 'dashicons-email-alt',
            'supports'           => ['title'],
            'capability_type'    => 'post',
            'map_meta_cap'       => true,
        ]);
    }

    public function register_taxonomies() {
        register_taxonomy(self::TAXONOMY_SERVICE_LINE, ['case-studies', 'services'], [
            'labels' => [
                'name'          => __('Service Lines', 'growthic'),
                'singular_name' => __('Service Line', 'growthic'),
                'search_items'  => __('Search Service Lines', 'growthic'),
                'all_items'     => __('All Service Lines', 'growthic'),
                'edit_item'     => __('Edit Service Line', 'growthic'),
                'update_item'   => __('Update Service Line', 'growthic'),
                'add_new_item'  => __('Add New Service Line', 'growthic'),
                'new_item_name' => __('New Service Line Name', 'growthic'),
                'menu_name'     => __('Service Lines', 'growthic'),
            ],
            'hierarchical'       => true,
            'public'             => true,
            'show_ui'            => true,
            'show_admin_column'  => true,
            'show_in_nav_menus'  => false,
            'show_in_rest'       => true,
            'show_in_quick_edit' => true,
            'rest_base'          => 'service-lines',
            'rewrite'            => ['slug' => 'service-line'],
        ]);

        if (!get_option(self::OPTION_SERVICE_LINES_SEEDED)) {
            foreach ($this->get_default_service_lines() as $slug => $label) {
                if (!term_exists($slug, self::TAXONOMY_SERVICE_LINE)) {
                    wp_insert_term($label, self::TAXONOMY_SERVICE_LINE, ['slug' => $slug]);
                }
            }
            update_option(self::OPTION_SERVICE_LINES_SEEDED, '1', false);
        }
    }
}
