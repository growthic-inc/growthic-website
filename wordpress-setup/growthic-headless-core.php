<?php
/**
 * Plugin Name: Growthic Headless Core
 * Plugin URI:  https://growthic.com
 * Description: Modular WordPress backend for Growthic (loads modular core from growthic-headless-core/includes/).
 * Version:     1.4.0
 * Author:      Growthic Engineering
 * Author URI:  https://growthic.com
 * License:     GPL-2.0+
 */

if (!defined('ABSPATH')) {
    exit;
}

require_once __DIR__ . '/growthic-headless-core/growthic-headless-core.php';
