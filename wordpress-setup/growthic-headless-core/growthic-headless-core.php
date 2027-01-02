<?php
/**
 * Plugin Name: Growthic Headless Core
 * Plugin URI:  https://growthic.com
 * Description: Modular WordPress backend for Growthic: CPTs & Service Lines, Case Studies native editor & ACF compatibility, Full-WP source switch, Testimonials editor, Draft Importer, Service Showcase & SEO/AEO controls, Careers gallery/HireZoot bridge, Leads CRM, CORS & Next.js ISR revalidation.
 * Version:     1.7.2
 * Author:      Growthic Engineering
 * Author URI:  https://growthic.com
 * License:     GPL-2.0+
 */

if (!defined('ABSPATH')) {
    exit;
}

define('GROWTHIC_CORE_VERSION', '1.7.2');
define('GROWTHIC_CORE_DIR', plugin_dir_path(__FILE__));

require_once GROWTHIC_CORE_DIR . 'includes/class-headless-infra.php';
require_once GROWTHIC_CORE_DIR . 'includes/class-post-types.php';
require_once GROWTHIC_CORE_DIR . 'includes/class-case-studies.php';
require_once GROWTHIC_CORE_DIR . 'includes/class-testimonials.php';
require_once GROWTHIC_CORE_DIR . 'includes/class-content-importer.php';
require_once GROWTHIC_CORE_DIR . 'includes/class-service-showcase.php';
require_once GROWTHIC_CORE_DIR . 'includes/class-careers.php';
require_once GROWTHIC_CORE_DIR . 'includes/class-leads-crm.php';

if (!class_exists('Growthic_Headless_Core')) {

    class Growthic_Headless_Core {
        public function __construct() {
            new Growthic_Headless_Infra();
            new Growthic_Post_Types();
            new Growthic_Case_Studies();
            new Growthic_Testimonials();
            new Growthic_Content_Importer();
            new Growthic_Service_Showcase();
            new Growthic_Careers();
            new Growthic_Leads_CRM();
        }
    }

    new Growthic_Headless_Core();
}
