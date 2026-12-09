// Widget entry. Bundled by Vite into dist/js/widget.js as an IIFE. The guard
// inside boot() returns early when notedisConfig is missing or the widget is
// already running, so importing this file and calling boot() is safe to run
// more than once.
import { boot } from './widget-core.js';

boot();
