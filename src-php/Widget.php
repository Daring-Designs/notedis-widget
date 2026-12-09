<?php

declare(strict_types=1);

namespace Notedis\Widget;

/**
 * Locates the built widget assets inside this installed package so a host
 * (a Craft or Statamic addon, or any PHP app) can publish them to its own
 * public directory and point the widget's assetBaseUrl there. Nothing here
 * emits markup or fetches anything; it only resolves paths.
 */
final class Widget
{
    /**
     * Absolute path to the built dist directory: it contains a js/ subtree
     * (js/widget.js, js/widget-lang, js/vendor, ...). Publish this whole
     * directory to a public location.
     */
    public static function distPath(): string
    {
        return \dirname(__DIR__).'/dist';
    }

    /**
     * Absolute path a host publishes and then names in the widget's
     * assetBaseUrl option. The widget resolves companion files as
     * "{assetBaseUrl}/js/...", so this is the directory that contains js/,
     * i.e. dist itself.
     */
    public static function assetPath(): string
    {
        return self::distPath();
    }

    /**
     * Path of the widget entry script relative to assetBaseUrl.
     */
    public static function scriptName(): string
    {
        return 'js/widget.js';
    }
}
