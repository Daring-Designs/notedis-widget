/*
 * Pinned comments for the Notedis widget.
 *
 * widget.js fetches this file only when someone starts leaving a pinned
 * comment, or opens a link to one. It runs on customers' sites: no
 * dependencies, nothing in the console, and every element it adds has an id
 * starting with "notedis" so page capture leaves it out.
 */
(function () {
    'use strict';

    if (window.notedisPins) {
        return;
    }

    // Visitor-facing strings come from the widget's translations through
    // api.t(), so pinned-comment mode localizes with the rest of the UI. The
    // pin* keys are carried here as an English fallback too: if an older cached
    // widget.js is paired with this file, its t() returns the key unchanged, and
    // translate() then uses the English text below instead of showing a raw key.
    const englishFallback = {
        pinScreenshotInstead: 'Send a screenshot instead',
        pinHint: 'Click anywhere on the page to leave a comment',
        pinViewing: 'Pinned comments on this page',
        pinAddComment: 'Add a comment',
        pinDone: 'Done',
        pinPlaceholder: 'What should change here?',
        pinEmailPlaceholder: 'Your email',
        pinSend: 'Send',
        pinSending: 'Sending…',
        pinCancel: 'Cancel',
        pinSent: 'Comment sent',
        pinFailed: 'The comment could not be sent. Please try again.',
        pinNeedMessage: 'Write a comment first.',
        pinNeedEmail: 'Enter your email so we can reply.',
        pinMoved: 'This page has changed since the comment was left, so the pin may have moved.',
        pinYours: 'Your comment',
        pinHidden: 'Open this ticket in Notedis to read the comment.',
        pinOpenTicket: 'Open ticket',
        pinClose: 'Close',
        pinMissing: 'That pinned comment is no longer open on this page.',
    };

    let api = null;

    // Translate through the widget, falling back to the English above when the
    // widget does not know a key (an older cached widget.js paired with this
    // file). api.t() returns the key itself on a miss.
    function translate(key) {
        const text = api.t(key);
        return text === key && key in englishFallback ? englishFallback[key] : text;
    }

    let mode = null; // 'comment' while placing pins, 'view' while only showing them
    let pins = [];
    let draft = null;
    let highlightedId = null;
    let layer = null;
    let bar = null;
    let outline = null;
    let popover = null;
    let info = null;
    let infoId = null;
    let ring = null;
    let sending = false;
    let loads = 0;
    let watchedPath = null;
    let frame = null;
    let timer = null;

    const isOurs = (node) => !!(node && node.closest && node.closest('[id^="notedis"]'));

    /* ---------- What this browser may read ---------- */

    const reviewKey = 'notedis_pin_review';
    const ownPinsKey = 'notedis_my_pins';

    /** The staff key from a ticket link, kept for this tab so it survives moving between pages. */
    function reviewToken() {
        try {
            return window.sessionStorage.getItem(reviewKey) || '';
        } catch (error) {
            return '';
        }
    }

    function keepReviewToken(token) {
        try {
            window.sessionStorage.setItem(reviewKey, token);
        } catch (error) {
            // Without storage the key simply is not carried to the next page.
        }
    }

    /** The comments this visitor left from this browser, so they can read their own pins back. */
    function ownPins() {
        try {
            return JSON.parse(window.localStorage.getItem(ownPinsKey) || '{}') || {};
        } catch (error) {
            return {};
        }
    }

    function rememberOwnPin(id, message) {
        try {
            const mine = ownPins();

            mine[id] = { message, at: new Date().toISOString() };
            window.localStorage.setItem(ownPinsKey, JSON.stringify(mine));
        } catch (error) {
            // The pin still shows; it just cannot be read back here.
        }
    }

    /* ---------- Anchoring ---------- */

    /*
     * A form exposes its fields as properties, so <input name="id"> makes
     * form.id that input and <input name="tagName"> does the same to tagName.
     * These read the real values whatever the page's fields are called.
     */
    const readLocalName = Object.getOwnPropertyDescriptor(Element.prototype, 'localName').get;

    function idOf(node) {
        return Element.prototype.getAttribute.call(node, 'id') || '';
    }

    function tagOf(node) {
        return readLocalName.call(node);
    }

    /*
     * The only selectors this file writes: an id or body, then steps by
     * position. A saved pin that looks like anything else is not run, since
     * pins come from the public and are drawn in every visitor's browser.
     * The server checks the same shape (Feedback::PIN_SELECTOR).
     */
    const selectorShape = /^(?:#(?:\\[0-9a-fA-F]{1,6} ?|\\[^\n]|[\w-]|[^\x00-\x7F])+|body|[a-zA-Z][a-zA-Z0-9-]*:nth-of-type\(\d+\))(?: > [a-zA-Z][a-zA-Z0-9-]*:nth-of-type\(\d+\))*$/;

    /**
     * A selector that finds this element and nothing else, or null. Built from
     * ids and position among siblings, since class names change far more often.
     */
    function selectorFor(element) {
        const parts = [];
        let node = element;

        while (node && node.nodeType === 1 && node !== document.documentElement) {
            const id = idOf(node);

            if (id && !id.startsWith('notedis')) {
                const byId = `#${CSS.escape(id)}`;

                if (document.querySelectorAll(byId).length === 1) {
                    parts.unshift(byId);
                    break;
                }
            }

            if (node === document.body) {
                parts.unshift('body');
                break;
            }

            const tag = tagOf(node);
            let position = 1;
            let sibling = node.previousElementSibling;

            while (sibling) {
                if (tagOf(sibling) === tag) {
                    position += 1;
                }
                sibling = sibling.previousElementSibling;
            }

            parts.unshift(`${tag}:nth-of-type(${position})`);
            node = node.parentElement;
        }

        const selector = parts.join(' > ');

        if (selector.length > 1000 || !selectorShape.test(selector)) {
            return null;
        }

        try {
            const found = document.querySelectorAll(selector);

            return found.length === 1 && found[0] === element ? selector : null;
        } catch (error) {
            return null;
        }
    }

    function pageWidth() {
        return Math.max(document.documentElement.scrollWidth, window.innerWidth);
    }

    /**
     * getBoundingClientRect() and position:fixed can disagree while a soft
     * keyboard pans the visual viewport (notably iOS Safari): a rect read is
     * relative to one origin and a fixed element is placed against the other,
     * so a marker drawn at a rect's coordinates drifts by the pan amount. The
     * fixed, full-screen pin layer is subject to the same shift, so its own
     * rect origin measures the disagreement. Subtracting it turns a viewport
     * rect coordinate into the matching fixed coordinate, and reads 0 (a no-op)
     * on browsers and states where the two already agree.
     */
    function layerOrigin() {
        if (!layer) {
            return { left: 0, top: 0 };
        }

        const box = layer.getBoundingClientRect();

        return { left: box.left, top: box.top };
    }

    /** Everything needed to find this spot again, on any screen size. */
    function anchorAt(element, clientX, clientY) {
        const box = element.getBoundingClientRect();
        const clamp = (value) => Math.min(1, Math.max(0, value));

        return {
            path: window.location.pathname,
            selector: selectorFor(element),
            offset_x: box.width ? Number(clamp((clientX - box.left) / box.width).toFixed(4)) : 0.5,
            offset_y: box.height ? Number(clamp((clientY - box.top) / box.height).toFixed(4)) : 0.5,
            page_x: Math.max(0, Math.round(clientX + window.scrollX)),
            page_y: Math.max(0, Math.round(clientY + window.scrollY)),
            page_width: pageWidth(),
            // Cut by whole characters: slicing a string can split an emoji in two, and the server rejects half of one.
            text: Array.from((element.innerText || element.getAttribute('aria-label') || element.getAttribute('alt') || '')
                .trim().replace(/\s+/g, ' ')).slice(0, 120).join('') || null,
        };
    }

    /**
     * Where a pin belongs in the window right now. The element is looked up
     * again every time, because single-page apps replace their nodes. When it
     * cannot be found, the saved page position is used and the pin is flagged.
     */
    function locate(pin) {
        const origin = layerOrigin();

        if (pin.selector && selectorShape.test(pin.selector)) {
            try {
                const found = document.querySelectorAll(pin.selector);

                if (found.length === 1) {
                    const box = found[0].getBoundingClientRect();

                    if (box.width > 0 || box.height > 0) {
                        return {
                            x: box.left + box.width * pin.offset_x - origin.left,
                            y: box.top + box.height * pin.offset_y - origin.top,
                            anchored: true,
                            element: found[0],
                        };
                    }
                }
            } catch (error) {
                // A selector this browser cannot read falls through to the page position.
            }
        }

        const scale = pin.page_width ? pageWidth() / pin.page_width : 1;

        return {
            x: pin.page_x * scale - window.scrollX - origin.left,
            y: pin.page_y - window.scrollY - origin.top,
            anchored: false,
            element: null,
        };
    }

    /* ---------- Drawing ---------- */

    function ink() {
        return api.readableInkOn(api.config.color);
    }

    function ensureLayer() {
        if (layer) {
            return;
        }

        layer = document.createElement('div');
        layer.id = 'notedis-pin-layer';
        layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483000;';
        document.body.appendChild(layer);

        if (!document.getElementById('notedis-pin-styles')) {
            const styles = document.createElement('style');

            styles.id = 'notedis-pin-styles';
            styles.textContent = `@keyframes notedis-pin-pulse {
                from { transform: scale(.35); opacity: 1; }
                to { transform: scale(1.3); opacity: 0; }
            }
            @media (prefers-reduced-motion: reduce) {
                #notedis-pin-pulse { animation: none !important; }
            }`;
            document.head.appendChild(styles);
        }

        outline = document.createElement('div');
        outline.id = 'notedis-pin-outline';
        outline.style.cssText = `position:fixed;display:none;pointer-events:none;z-index:2147482999;
            border:2px solid ${api.config.color};border-radius:4px;background:${api.config.color}14;
            transition:all 60ms ease-out;`;
        document.body.appendChild(outline);
    }

    function markerFor(pin, label, isDraft) {
        const marker = document.createElement('div');
        const spot = locate(pin);
        const highlighted = pin.id && pin.id === highlightedId;

        marker.id = `notedis-pin-${pin.id || 'draft'}`;
        marker.setAttribute('data-notedis-pin', pin.id || 'draft');
        marker.setAttribute('data-anchored', spot.anchored ? 'true' : 'false');
        marker.title = spot.anchored ? '' : translate('pinMoved');
        marker.textContent = label;

        if (!isDraft) {
            marker.setAttribute('role', 'button');
            // The markers are redrawn several times a second, so a click could
            // start on one copy and end on the next. The press itself opens it.
            marker.addEventListener('pointerdown', (event) => {
                event.preventDefault();
                event.stopPropagation();
                toggleInfo(pin.id);
            });
        }

        marker.style.cssText = `position:fixed;left:${spot.x}px;top:${spot.y}px;
            width:${highlighted ? 40 : 28}px;height:${highlighted ? 40 : 28}px;margin:-${highlighted ? 40 : 28}px 0 0 0;
            border-radius:50% 50% 50% 0;
            background:${api.config.color};color:${ink()};
            border:2px ${spot.anchored ? 'solid' : 'dashed'} ${ink()};
            box-shadow:0 4px 12px rgba(0,0,0,.35)${highlighted ? `,0 0 0 6px ${api.config.color}55` : ''};
            display:flex;align-items:center;justify-content:center;
            font:600 ${highlighted ? 16 : 12}px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;
            opacity:${isDraft ? '.85' : '1'};box-sizing:border-box;
            pointer-events:${isDraft ? 'none' : 'auto'};cursor:pointer;`;

        return marker;
    }

    function draw() {
        if (!layer) {
            return;
        }

        layer.replaceChildren();
        pins.forEach((pin) => layer.appendChild(markerFor(pin, String(pin.number), false)));
        spotlight();

        if (draft) {
            layer.appendChild(markerFor(draft, '+', true));
            placePopover();
        }

        placeInfo();
    }

    /* ---------- Reading a pin ---------- */

    function closeInfo() {
        if (info) {
            info.remove();
            info = null;
            infoId = null;
        }
    }

    function placeInfo() {
        const pin = info && pins.find((candidate) => candidate.id === infoId);

        if (!pin) {
            closeInfo();
            return;
        }

        const spot = locate(pin);
        const width = Math.min(300, window.innerWidth - 24);
        const height = info.offsetHeight || 140;
        const left = Math.min(Math.max(12, spot.x + 14), window.innerWidth - width - 12);
        const below = spot.y + 10;
        const top = below + height > window.innerHeight - 12 ? Math.max(12, spot.y - height - 48) : below;

        info.style.width = `${width}px`;
        info.style.left = `${left}px`;
        info.style.top = `${top}px`;
    }

    function line(content, style) {
        const element = document.createElement('p');

        element.textContent = content;
        element.style.cssText = `margin:0;${style}`;

        return element;
    }

    /**
     * Show what a pin says. Staff who came from a ticket see everything, a
     * visitor sees the comments they left themselves, and anyone else is told
     * where to read it: the site's key is public, so the text is not.
     */
    function toggleInfo(id) {
        if (infoId === id) {
            closeInfo();
            return;
        }

        closeInfo();

        const pin = pins.find((candidate) => candidate.id === id);

        if (!pin) {
            return;
        }

        const mine = ownPins()[id];
        const message = pin.message || (mine && mine.message) || null;

        infoId = id;
        info = document.createElement('div');
        info.id = 'notedis-pin-info';
        info.setAttribute('role', 'dialog');
        info.setAttribute('data-pin', id);
        info.style.cssText = `position:fixed;z-index:2147483002;box-sizing:border-box;padding:12px 14px;
            border-radius:12px;background:#fff;color:#111827;border:1px solid #e5e7eb;
            box-shadow:0 20px 40px rgba(0,0,0,.3);
            font:400 14px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;`;

        const meta = [
            pin.author || (mine ? translate('pinYours') : null),
            pin.created_at || (mine && mine.at) ? new Date(pin.created_at || mine.at).toLocaleDateString() : null,
            pin.category && pin.category !== 'general' ? pin.category : null,
            pin.priority ? pin.priority : null,
        ].filter(Boolean).join(' · ');

        info.appendChild(line(`#${pin.number}${meta ? ` · ${meta}` : ''}`, 'font-size:12px;font-weight:600;color:#6b7280;margin-bottom:6px;'));

        if (pin.title && pin.title !== message) {
            info.appendChild(line(pin.title, 'font-weight:600;margin-bottom:4px;'));
        }

        info.appendChild(message
            ? line(message, 'white-space:pre-wrap;overflow-wrap:anywhere;max-height:180px;overflow:auto;')
            : line(translate('pinHidden'), 'color:#6b7280;'));

        const actions = document.createElement('div');
        actions.style.cssText = 'display:flex;justify-content:flex-end;align-items:center;gap:8px;margin-top:10px;';

        // The ticket URL comes from the API; only follow an http(s) link so a
        // javascript: or data: value can never become a clickable link.
        const ticketUrl = typeof pin.ticket_url === 'string' && /^https?:/i.test(pin.ticket_url.trim())
            ? pin.ticket_url.trim()
            : '';
        if (ticketUrl) {
            const link = document.createElement('a');

            link.id = 'notedis-pin-info-ticket';
            link.href = ticketUrl;
            link.target = '_blank';
            link.rel = 'noopener';
            link.textContent = `${translate('pinOpenTicket')} ↗`;
            link.style.cssText = 'color:#111827;font-size:13px;font-weight:500;text-decoration:underline;text-underline-offset:3px;';
            actions.appendChild(link);
        }

        const close = button(translate('pinClose'), 'notedis-pin-info-close', false);
        close.style.background = '#f3f4f6';
        close.style.color = '#111827';
        close.addEventListener('click', closeInfo);
        actions.appendChild(close);

        info.appendChild(actions);
        document.body.appendChild(info);
        placeInfo();
    }

    /**
     * Make the pin someone followed a link to impossible to miss: a pulsing
     * ring where it sits and a box around the element it is attached to.
     */
    function spotlight() {
        const pin = highlightedId && pins.find((candidate) => candidate.id === highlightedId);

        if (!pin || mode !== 'view') {
            removeRing();
            return;
        }

        const spot = locate(pin);

        // The ring is made once and only moved afterwards. Making a new one
        // on every redraw would restart its animation several times a second.
        if (!ring) {
            ring = document.createElement('div');
            ring.id = 'notedis-pin-pulse';
            ring.style.cssText = `position:fixed;width:72px;height:72px;margin:-36px 0 0 -36px;
                border-radius:50%;border:3px solid ${api.config.color};pointer-events:none;z-index:2147482999;
                animation:notedis-pin-pulse 1.4s ease-out infinite;box-sizing:border-box;`;
            document.body.appendChild(ring);
        }

        ring.style.left = `${spot.x}px`;
        ring.style.top = `${spot.y}px`;

        if (spot.element) {
            const box = spot.element.getBoundingClientRect();
            const origin = layerOrigin();

            outline.style.display = 'block';
            outline.style.left = `${box.left - origin.left - 4}px`;
            outline.style.top = `${box.top - origin.top - 4}px`;
            outline.style.width = `${box.width + 8}px`;
            outline.style.height = `${box.height + 8}px`;
        } else {
            outline.style.display = 'none';
        }
    }

    function removeRing() {
        if (ring) {
            ring.remove();
            ring = null;
        }
    }

    function scheduleDraw() {
        if (frame) {
            return;
        }

        frame = window.requestAnimationFrame(() => {
            frame = null;
            draw();
        });
    }

    /* ---------- Loading pins ---------- */

    async function loadPins() {
        const load = ++loads;
        let loaded = [];

        watchedPath = window.location.pathname;

        try {
            const response = await fetch(
                `${api.config.apiUrl}/api/site/pins?site_key=${encodeURIComponent(api.config.siteKey)}&path=${encodeURIComponent(watchedPath)}`
                    + (reviewToken() ? `&review=${encodeURIComponent(reviewToken())}` : ''),
                { headers: { Accept: 'application/json' } },
            );

            loaded = response.ok ? ((await response.json()).pins || []) : [];
        } catch (error) {
            loaded = [];
        }

        // A slower answer for an earlier page, or one that arrives after
        // pins were switched off, must not replace what is showing now.
        if (load !== loads || !mode) {
            return false;
        }

        pins = loaded;
        scheduleDraw();

        return true;
    }

    /* ---------- The bar along the bottom, clear of most sites' navigation ---------- */

    function button(label, id, primary) {
        const element = document.createElement('button');

        element.type = 'button';
        element.id = id;
        element.textContent = label;
        element.style.cssText = `all:unset;cursor:pointer;padding:6px 12px;border-radius:999px;
            font:500 13px/1.2 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;
            ${primary ? `background:${api.config.color};color:${ink()};` : 'background:rgba(255,255,255,.12);color:#fff;'}`;

        return element;
    }

    function showBar() {
        if (bar) {
            bar.remove();
        }

        bar = document.createElement('div');
        bar.id = 'notedis-pin-bar';
        bar.setAttribute('role', 'status');
        // Pinned to both edges and centred by its margins, so on a phone it can
        // use the whole width before it wraps. Centring with a transform would
        // cap it at half the screen.
        bar.style.cssText = `position:fixed;bottom:16px;left:12px;right:12px;margin:0 auto;width:fit-content;z-index:2147483001;
            display:flex;align-items:center;gap:8px 10px;flex-wrap:wrap;justify-content:center;
            max-width:calc(100vw - 24px);box-sizing:border-box;
            padding:8px 10px 8px 16px;border-radius:22px;background:#111827;color:#fff;
            box-shadow:0 10px 30px rgba(0,0,0,.35);
            font:500 13px/1.3 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;`;

        const label = document.createElement('span');
        label.id = 'notedis-pin-bar-label';
        label.textContent = mode === 'comment' ? translate('pinHint') : translate('pinViewing');
        label.setAttribute('data-highlighted', highlightedId || '');
        bar.appendChild(label);

        if (mode === 'comment') {
            const screenshot = button(translate('pinScreenshotInstead'), 'notedis-pin-screenshot', false);
            screenshot.addEventListener('click', () => {
                stop();
                api.openFeedbackModal();
            });
            bar.appendChild(screenshot);
        } else {
            const add = button(translate('pinAddComment'), 'notedis-pin-add', false);
            add.addEventListener('click', () => {
                highlightedId = null;
                outline.style.display = 'none';
                start(api);
            });
            bar.appendChild(add);
        }

        const done = button(translate('pinDone'), 'notedis-pin-done', true);
        done.addEventListener('click', stop);
        bar.appendChild(done);

        document.body.appendChild(bar);
    }

    /* ---------- The comment box ---------- */

    function closePopover() {
        // A comment that is on its way cannot be called back, so the box stays until it lands.
        if (sending) {
            return;
        }

        if (popover) {
            popover.remove();
            popover = null;
        }

        draft = null;
        scheduleDraw();
    }

    function placePopover() {
        if (!popover || !draft) {
            return;
        }

        const spot = locate(draft);
        const width = Math.min(300, window.innerWidth - 24);
        const height = popover.offsetHeight || 170;
        const left = Math.min(Math.max(12, spot.x + 14), window.innerWidth - width - 12);
        const below = spot.y + 10;
        const top = below + height > window.innerHeight - 12 ? Math.max(12, spot.y - height - 40) : below;

        popover.style.width = `${width}px`;
        popover.style.left = `${left}px`;
        popover.style.top = `${top}px`;
    }

    function field(tag, id, placeholder) {
        const element = document.createElement(tag);

        element.id = id;
        element.placeholder = placeholder;
        element.style.cssText = `display:block;width:100%;box-sizing:border-box;margin:0 0 8px;padding:8px 10px;
            border:1px solid #d1d5db;border-radius:8px;background:#fff;color:#111827;resize:vertical;
            font:400 14px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;`;

        return element;
    }

    function openPopover(anchor, clientX, clientY) {
        closePopover();
        closeInfo();
        draft = anchor;
        draft.clientX = clientX;
        draft.clientY = clientY;

        popover = document.createElement('form');
        popover.id = 'notedis-pin-popover';
        popover.noValidate = true;
        popover.style.cssText = `position:fixed;z-index:2147483002;box-sizing:border-box;padding:12px;
            border-radius:12px;background:#fff;color:#111827;border:1px solid #e5e7eb;
            box-shadow:0 20px 40px rgba(0,0,0,.3);
            font:400 14px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;`;

        const message = field('textarea', 'notedis-pin-message', translate('pinPlaceholder'));
        message.rows = 3;
        message.maxLength = 2000;
        popover.appendChild(message);

        let email = null;

        if (!api.getRememberedEmail()) {
            email = field('input', 'notedis-pin-email', translate('pinEmailPlaceholder'));
            email.type = 'email';
            email.autocomplete = 'email';
            popover.appendChild(email);
        }

        const details = detailsFor(popover);

        const error = document.createElement('p');
        error.id = 'notedis-pin-error';
        error.setAttribute('role', 'alert');
        error.style.cssText = 'display:none;margin:0 0 8px;color:#b91c1c;font-size:13px;';
        popover.appendChild(error);

        const actions = document.createElement('div');
        actions.style.cssText = 'display:flex;justify-content:flex-end;gap:8px;';

        const cancel = button(translate('pinCancel'), 'notedis-pin-cancel', false);
        cancel.style.background = '#f3f4f6';
        cancel.style.color = '#111827';
        cancel.addEventListener('click', closePopover);

        const send = button(translate('pinSend'), 'notedis-pin-send', true);
        // requestSubmit is missing from Safari before 16; a submit event does the same job here.
        send.addEventListener('click', () => (popover.requestSubmit
            ? popover.requestSubmit()
            : popover.dispatchEvent(new Event('submit', { cancelable: true }))));

        actions.append(cancel, send);
        popover.appendChild(actions);

        // An older cached widget.js may be paired with this file and lack the link.
        const branding = api.brandingLink ? api.brandingLink() : null;

        if (branding) {
            popover.appendChild(branding);
        }

        const fail = (reason) => {
            error.textContent = reason;
            error.style.display = 'block';
            send.textContent = translate('pinSend');
            send.style.pointerEvents = '';
        };

        popover.addEventListener('submit', async (event) => {
            event.preventDefault();

            // Enter in a field, or the keyboard on the Send button, can submit again while the first is on its way.
            if (sending) {
                return;
            }

            const body = message.value.trim();
            const address = email ? email.value.trim() : api.getRememberedEmail();

            if (!body) {
                return fail(translate('pinNeedMessage'));
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
                return fail(translate('pinNeedEmail'));
            }

            error.style.display = 'none';
            send.textContent = translate('pinSending');
            send.style.pointerEvents = 'none';
            sending = true;

            try {
                await submit(body, address, details());
                sending = false;
                api.rememberEmail(address);
                closePopover();
                api.showToast(translate('pinSent'), 'success');
                await loadPins();
            } catch (problem) {
                sending = false;
                fail(problem.message || translate('pinFailed'));
            }
        });

        document.body.appendChild(popover);
        scheduleDraw();
        message.focus({ preventScroll: true });
    }

    /* ---------- Optional details ---------- */

    const typeChoices = [['bug', 'typeBug'], ['feature', 'typeFeature'], ['improvement', 'typeImprovement'], ['question', 'typeQuestion']];
    const urgencyChoices = [['low', 'urgencyLow'], ['medium', 'urgencyMedium'], ['high', 'urgencyHigh'], ['urgent', 'urgencyUrgent']];

    /** A row of choices where at most one is picked. Returns a reader for the pick. */
    function choiceRow(parent, name, label, choices) {
        const group = document.createElement('div');
        group.setAttribute('role', 'radiogroup');
        group.setAttribute('aria-label', label);
        group.style.cssText = 'margin:0 0 8px;';

        const heading = document.createElement('div');
        heading.textContent = label;
        heading.style.cssText = 'margin:0 0 4px;font-size:12px;font-weight:600;color:#6b7280;';
        group.appendChild(heading);

        const row = document.createElement('div');
        row.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px;';
        group.appendChild(row);

        let picked = null;

        const paint = () => row.querySelectorAll('button').forEach((chip) => {
            const on = chip.dataset.value === picked;

            chip.setAttribute('aria-checked', on ? 'true' : 'false');
            chip.style.background = on ? api.config.color : '#f3f4f6';
            chip.style.color = on ? ink() : '#111827';
        });

        choices.forEach(([value, key]) => {
            const chip = document.createElement('button');

            chip.type = 'button';
            chip.id = `notedis-pin-${name}-${value}`;
            chip.dataset.value = value;
            chip.setAttribute('role', 'radio');
            chip.textContent = api.t(key);
            chip.style.cssText = `all:unset;cursor:pointer;padding:4px 10px;border-radius:999px;
                font:500 12px/1.3 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;`;
            chip.addEventListener('click', () => {
                picked = picked === value ? null : value;
                paint();
            });
            row.appendChild(chip);
        });

        paint();
        parent.appendChild(group);

        return () => picked;
    }

    /**
     * The same optional fields the screenshot form offers (title, type and
     * urgency), tucked behind "Add details" and limited to the ones this site
     * shows. Returns a reader for whatever was filled in.
     */
    function detailsFor(form) {
        const shown = api.fields();

        if (!shown.title && !shown.category && !shown.priority) {
            return () => ({});
        }

        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.id = 'notedis-pin-details-toggle';
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = `+ ${api.t('addDetails')}`;
        toggle.style.cssText = `all:unset;cursor:pointer;display:block;margin:0 0 8px;color:#4b5563;
            font:500 13px/1.3 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;`;

        const panel = document.createElement('div');
        panel.id = 'notedis-pin-details';
        panel.style.display = 'none';

        toggle.addEventListener('click', () => {
            const open = panel.style.display === 'none';

            panel.style.display = open ? 'block' : 'none';
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            toggle.textContent = `${open ? '−' : '+'} ${api.t('addDetails')}`;
            placePopover();
        });

        let title = null;

        if (shown.title) {
            title = field('input', 'notedis-pin-title', api.t('titleLabel'));
            title.type = 'text';
            title.maxLength = 255;
            panel.appendChild(title);
        }

        const type = shown.category ? choiceRow(panel, 'type', api.t('typeLabel'), typeChoices) : () => null;
        const urgency = shown.priority ? choiceRow(panel, 'urgency', api.t('urgencyLabel'), urgencyChoices) : () => null;

        form.append(toggle, panel);

        return () => ({
            title: title && title.value.trim().length >= 3 ? title.value.trim() : null,
            category: type(),
            priority: urgency(),
        });
    }

    /* ---------- Sending ---------- */

    /**
     * A picture of the page with a marker where the pin was dropped, on sites
     * that draw screenshots from the page. Null anywhere else, or if it fails:
     * the comment is still worth sending without one.
     */
    async function pictureOf(pin) {
        if (!api.canCapturePage()) {
            return null;
        }

        try {
            const canvas = await api.capturePage();
            const scale = canvas.width / window.innerWidth;
            const context = canvas.getContext('2d');
            const spot = locate(pin);

            context.beginPath();
            context.arc(spot.x * scale, spot.y * scale, 14 * scale, 0, Math.PI * 2);
            context.fillStyle = 'rgba(239, 68, 68, 0.25)';
            context.fill();
            context.lineWidth = 3 * scale;
            context.strokeStyle = '#ef4444';
            context.stroke();

            return canvas.toDataURL('image/png').split(',')[1];
        } catch (error) {
            return null;
        }
    }

    async function submit(message, email, details) {
        const { clientX, clientY, ...pin } = draft;
        const [browserInfo, screenshot] = await Promise.all([
            api.getBrowserInfo().catch(() => null),
            pictureOf(draft),
        ]);

        const response = await fetch(`${api.config.apiUrl}/api/feedback`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                site_key: api.config.siteKey,
                message,
                email,
                ...details,
                url: window.location.href.split('#')[0],
                page_title: document.title,
                viewport_width: window.innerWidth,
                viewport_height: window.innerHeight,
                user_agent: navigator.userAgent,
                browser_info: browserInfo,
                timestamp: new Date().toISOString(),
                screenshot_requested: !!screenshot,
                capture_method: screenshot ? 'page' : null,
                screenshot_base64: screenshot,
                pin,
            }),
        });

        if (!response.ok) {
            let reason = translate('pinFailed');

            try {
                reason = (await response.json()).message || reason;
            } catch (error) {
                // Keep the general message.
            }

            throw new Error(reason);
        }

        try {
            const saved = await response.json();

            if (saved.id) {
                rememberOwnPin(saved.id, message);
            }
        } catch (error) {
            // The comment was sent; it just cannot be read back from this browser.
        }
    }

    /* ---------- Listening to the page ---------- */

    function targetAt(event) {
        const element = document.elementFromPoint(event.clientX, event.clientY);

        return element && !isOurs(element) ? element : null;
    }

    function onMove(event) {
        if (mode !== 'comment' || draft || event.pointerType === 'touch') {
            return;
        }

        const element = targetAt(event);

        if (!element) {
            outline.style.display = 'none';
            return;
        }

        const box = element.getBoundingClientRect();
        const origin = layerOrigin();

        outline.style.display = 'block';
        outline.style.left = `${box.left - origin.left}px`;
        outline.style.top = `${box.top - origin.top}px`;
        outline.style.width = `${box.width}px`;
        outline.style.height = `${box.height}px`;
    }

    /**
     * While placing pins, a click on the page drops a pin instead of following
     * the link or pressing the button underneath it.
     */
    function onPress(event) {
        // A click the page made for itself, such as a carousel pressing its
        // own "next" button, is not the visitor pointing at anything.
        if (mode !== 'comment' || isOurs(event.target) || !event.isTrusted) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        // Enter or Space on a focused link also arrives as a click, with no
        // position. It is stopped from following the link but pins nothing.
        if (event.type !== 'click' || event.detail === 0 || sending) {
            return;
        }

        const element = targetAt(event);

        if (element) {
            // Clicking somewhere else moves the pin; what was typed so far moves with it.
            const typed = popover ? {
                message: popover.querySelector('#notedis-pin-message').value,
                email: (popover.querySelector('#notedis-pin-email') || {}).value,
            } : null;

            outline.style.display = 'none';
            openPopover(anchorAt(element, event.clientX, event.clientY), event.clientX, event.clientY);

            if (typed) {
                popover.querySelector('#notedis-pin-message').value = typed.message;

                if (typed.email && popover.querySelector('#notedis-pin-email')) {
                    popover.querySelector('#notedis-pin-email').value = typed.email;
                }
            }
        }
    }

    function onKey(event) {
        if (event.key !== 'Escape' || !mode) {
            return;
        }

        if (info) {
            closeInfo();
        } else if (popover) {
            closePopover();
        } else {
            stop();
        }
    }

    const pressEvents = ['pointerdown', 'mousedown', 'mouseup', 'pointerup', 'click', 'auxclick', 'contextmenu'];

    function listen() {
        pressEvents.forEach((name) => document.addEventListener(name, onPress, true));
        document.addEventListener('pointermove', onMove, true);
        document.addEventListener('keydown', onKey, true);
        window.addEventListener('scroll', scheduleDraw, true);
        window.addEventListener('resize', scheduleDraw);

        // A soft keyboard pans the visual viewport without a window scroll or
        // resize, so follow it directly to keep pins on their elements.
        if (window.visualViewport) {
            window.visualViewport.addEventListener('scroll', scheduleDraw);
            window.visualViewport.addEventListener('resize', scheduleDraw);
        }

        // Single-page apps change the address and swap elements without a
        // reload, so check for both a few times a second while pins are showing.
        timer = window.setInterval(() => {
            if (window.location.pathname !== watchedPath) {
                closePopover();
                loadPins();
            } else {
                scheduleDraw();
            }
        }, 400);
    }

    function unlisten() {
        pressEvents.forEach((name) => document.removeEventListener(name, onPress, true));
        document.removeEventListener('pointermove', onMove, true);
        document.removeEventListener('keydown', onKey, true);
        window.removeEventListener('scroll', scheduleDraw, true);
        window.removeEventListener('resize', scheduleDraw);

        if (window.visualViewport) {
            window.visualViewport.removeEventListener('scroll', scheduleDraw);
            window.visualViewport.removeEventListener('resize', scheduleDraw);
        }

        window.clearInterval(timer);
    }

    /* ---------- Starting and stopping ---------- */

    function enter(nextMode, widgetApi) {
        const wasRunning = !!mode;

        api = widgetApi;
        mode = nextMode;
        ensureLayer();
        document.documentElement.style.cursor = mode === 'comment' ? 'crosshair' : '';
        showBar();

        if (!wasRunning) {
            listen();
        }
    }

    /** Let the visitor drop pins on the page. */
    function start(widgetApi) {
        enter('comment', widgetApi);

        return loadPins();
    }

    /** Show the page's pins and bring one of them into view. */
    async function show(widgetApi, id, review) {
        if (review) {
            keepReviewToken(review);
        }

        highlightedId = id;
        enter('view', widgetApi);

        if (!await loadPins() || mode !== 'view') {
            return;
        }

        const pin = pins.find((candidate) => candidate.id === id);

        if (!pin) {
            api.showToast(translate('pinMissing'), 'error');
            return;
        }

        const spot = locate(pin);

        if (spot.element) {
            spot.element.scrollIntoView({ block: 'center', inline: 'nearest' });
        } else {
            window.scrollTo({ top: Math.max(0, pin.page_y - window.innerHeight / 2) });
            api.showToast(translate('pinMoved'), 'info');
        }

        draw();
        toggleInfo(id);
    }

    function stop() {
        if (!mode) {
            return;
        }

        unlisten();
        closePopover();
        closeInfo();
        removeRing();
        mode = null;
        highlightedId = null;
        pins = [];
        loads += 1;
        sending = false;
        document.documentElement.style.cursor = '';

        [layer, outline, bar].forEach((element) => element && element.remove());
        layer = outline = bar = null;
    }

    window.notedisPins = { start, show, stop, selectorFor };
})();
