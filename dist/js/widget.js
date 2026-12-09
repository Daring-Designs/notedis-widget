(function(){var e={launcher:`Send Feedback`,dropTitle:`Drop your image here`,dropHint:`PNG, JPG, GIF or WebP, up to 25 MB`,heading:`Send feedback`,intro:`Show us what you're seeing and tell us what's wrong.`,close:`Close`,screenshotLabel:`Screenshot`,screenshotHint:`optional, up to 25 MB`,capture:`Capture this page`,capturing:`Capturing…`,retake:`Retake screenshot`,upload:`Upload image`,capturedNote:`Screenshot captured. Click it to draw on it.`,remove:`Remove`,messageLabel:`What's happening?`,messagePlaceholder:`Describe what you see, and what you expected instead.`,emailLabel:`Your email`,emailHint:`so we can reply`,emailPlaceholder:`you@example.com`,sendingAs:`Sending as`,change:`Change`,addDetails:`Add details`,titleLabel:`Title`,titlePlaceholder:`Leave empty to use your first line`,typeLabel:`Type`,typeBug:`Bug`,typeFeature:`Feature`,typeImprovement:`Improve`,typeQuestion:`Question`,urgencyLabel:`Urgency`,urgencyLow:`Low`,urgencyMedium:`Medium`,urgencyHigh:`High`,urgencyUrgent:`Urgent`,cancel:`Cancel`,submit:`Send feedback`,toolArrow:`Arrow`,toolText:`Text box: draw the bounds, then type (Ctrl+Enter to finish)`,toolHighlight:`Highlight`,toolRectangle:`Rectangle`,toolCircle:`Circle`,sizeXs:`X-Small`,sizeSmall:`Small`,sizeMedium:`Medium`,sizeLarge:`Large`,sizeXl:`X-Large`,sizeXxl:`XX-Large`,colorRed:`Red`,colorGreen:`Green`,colorBlue:`Blue`,colorYellow:`Yellow`,colorPurple:`Purple`,colorBlack:`Black`,colorWhite:`White`,undo:`Undo`,clearAll:`Clear All`,done:`Done`,textPlaceholder:`Type text...`,finalizeText:`Finalize text (Ctrl+Enter)`,clearConfirm:`Clear all annotations?`,errorUnavailable:`Unable to submit feedback at this time.`,emailOwner:`Email Site Owner`,learnPricing:`Learn about pricing`,sending:`Sending...`,upgradeNeedsEmail:`Please enter a valid email address in the form first`,requestSent:`Request Sent`,upgradeSent:`Your upgrade request has been sent to the site owner.`,requestFailed:`Failed to send request. Please try again.`,fileTooLarge:`File size exceeds 25MB limit. Please choose a smaller image.`,fileNotImage:`Please upload an image file (PNG, JPG, GIF, WebP).`,fileUploaded:`File uploaded: {name}`,captureFailedPage:`We could not capture this page. Please upload a screenshot instead.`,capturePermission:`Screenshot permission denied. Please grant permission or upload a screenshot manually.`,captureUnsupportedDevice:`Screen capture is not supported on this device. Please upload a screenshot manually.`,captureUnsupportedBrowser:`Screen capture is not supported on this browser. Please upload a screenshot manually.`,captureCancelled:`Screenshot capture cancelled. You can upload a screenshot manually if needed.`,capturedToast:`Screenshot captured! Click the preview to add annotations.`,cancelledToast:`Screenshot cancelled. You can upload a screenshot manually using the file upload option below.`,captureFailed:`Screenshot failed. Please try again or upload manually.`,thanks:`Thank you! Your feedback has been submitted successfully.`,submitFailed:`Failed to submit feedback. Please try again later.`,submitFailedConnection:`Failed to submit feedback. Please check your connection and try again.`,menuBeta:`Beta`,menuPin:`Comment on the page`,menuPinHint:`Click the thing you mean`,menuScreenshot:`Send a screenshot`,menuScreenshotHint:`Draw on a picture of the page`,menuPinUnavailable:`Comments on the page are unavailable right now. You can send a screenshot instead.`,pinScreenshotInstead:`Send a screenshot instead`,pinHint:`Click anywhere on the page to leave a comment`,pinViewing:`Pinned comments on this page`,pinAddComment:`Add a comment`,pinDone:`Done`,pinPlaceholder:`What should change here?`,pinEmailPlaceholder:`Your email`,pinSend:`Send`,pinSending:`Sending…`,pinCancel:`Cancel`,pinSent:`Comment sent`,pinFailed:`The comment could not be sent. Please try again.`,pinNeedMessage:`Write a comment first.`,pinNeedEmail:`Enter your email so we can reply.`,pinMoved:`This page has changed since the comment was left, so the pin may have moved.`,pinYours:`Your comment`,pinHidden:`Open this ticket in Notedis to read the comment.`,pinOpenTicket:`Open ticket`,pinClose:`Close`,pinMissing:`That pinned comment is no longer open on this page.`};function t(e){let t=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(e).trim());if(!t)return`#ffffff`;let n=t[1].length===3?t[1].replace(/./g,`$&$&`):t[1],[r,i,a]=[0,2,4].map(e=>parseInt(n.slice(e,e+2),16));return(r*299+i*587+a*114)/1e3>150?`#111827`:`#ffffff`}function n({config:e,debugLog:t}){function n(){return/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768}function r(){return new Promise((t,n)=>{if(window.UAParser){t(window.UAParser);return}let r=document.createElement(`script`);r.src=e.uaParserUrl||`${e.assetBaseUrl}/js/vendor/ua-parser.min.js`,r.onload=()=>{window.UAParser?t(window.UAParser):n(Error(`UAParser loaded but not available`))},r.onerror=()=>n(Error(`Failed to load UAParser`)),document.head.appendChild(r)})}async function i(){try{let e=new(await(r()))().getResult();return{browser:{name:e.browser.name||null,version:e.browser.version||null,major:e.browser.major||null},device:{model:e.device.model||null,type:e.device.type||null,vendor:e.device.vendor||null},os:{name:e.os.name||null,version:e.os.version||null},engine:{name:e.engine.name||null,version:e.engine.version||null},cpu:{architecture:e.cpu.architecture||null}}}catch(e){return t(`UAParser failed, falling back to basic user agent:`,e.message),{userAgent:navigator.userAgent}}}return{isMobileDevice:n,getBrowserInfo:i}}function r(){"use strict";if(!window.notedisConfig||!window.notedisConfig.siteKey){console.error(`Notedis: Missing configuration. Please ensure notedisConfig is defined.`);return}let r={siteKey:window.notedisConfig.siteKey,apiUrl:window.notedisConfig.apiUrl||`https://notedis.com`,position:window.notedisConfig.position||`bottom-right`,color:window.notedisConfig.color||`#3B82F6`,debug:window.notedisConfig.debug===!0,assetBaseUrl:(window.notedisConfig.assetBaseUrl||window.notedisConfig.apiUrl||`https://notedis.com`).replace(/\/+$/,``),uaParserUrl:window.notedisConfig.uaParserUrl||null,captureLibraryUrl:window.notedisConfig.captureLibraryUrl||null,langBaseUrl:window.notedisConfig.langBaseUrl||null,pinsUrl:window.notedisConfig.pinsUrl||null},i={en:e},a=[`ar`,`he`,`fa`,`ur`],o=`en`,s={};function c(e,t){let n=s[e]||i[o]&&i[o][e]||i.en[e]||e;return t&&Object.keys(t).forEach(e=>{n=n.split(`{`+e+`}`).join(t[e])}),n}function l(e,t){return c(e,t).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function u(){return a.indexOf(o)===-1?`ltr`:`rtl`}function d(e){return String(e||``).toLowerCase().split(`-`)[0]}function f(e,t,n){let r=e&&e!==`auto`?[e]:[document.documentElement.lang,navigator.language];r.push(t,`en`);for(let e=0;e<r.length;e++){let t=d(r[e]);if(t===`en`||n.indexOf(t)!==-1)return t}return`en`}function p(e){return e===`en`||i[e]?Promise.resolve(e):new Promise(t=>{let n=document.createElement(`script`);n.src=r.langBaseUrl?`${r.langBaseUrl.replace(/\/+$/,``)}/${e}.js`:`${r.assetBaseUrl}/js/widget-lang/${e}.js`,n.async=!0,n.onload=()=>{let n=window.notedisLang&&window.notedisLang[e];n&&(i[e]=n),t(n?e:`en`)},n.onerror=()=>t(`en`),document.head.appendChild(n)})}function m(e){return typeof e==`string`&&/^(https?:|mailto:)/i.test(e.trim())?e.trim():``}function h(e){let t=String(e==null?``:e).trim();return/^(#[0-9a-f]{3,8}|rgba?\([0-9.,\s%]+\)|hsla?\([0-9.,\s%]+\)|[a-z]+)$/i.test(t)?t:`#3B82F6`}function g(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function _(...e){r.debug&&console.log(`Notedis:`,...e)}let{isMobileDevice:v,getBrowserInfo:y}=n({config:r,debugLog:_});if(window.notedisWidget)return;let b=!1,x=null,S=null,C=null,w=null,T=[],E=null,D=null;function O(e,t=`info`){let n=document.createElement(`div`);if(n.style.cssText=`
            position: fixed;
            top: 20px;
            right: 20px;
            max-width: 400px;
            padding: 16px 20px;
            background: ${t===`error`?`#ef4444`:t===`success`?`#10b981`:`#3b82f6`};
            color: white;
            border-radius: 12px;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
            z-index: 10001;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            font-size: 14px;
            line-height: 1.5;
            animation: slideInRight 0.3s ease-out;
            cursor: pointer;
        `,n.textContent=e,!document.getElementById(`notedis-toast-styles`)){let e=document.createElement(`style`);e.id=`notedis-toast-styles`,e.textContent=`
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes slideOutRight {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
            `,document.head.appendChild(e)}document.body.appendChild(n),n.addEventListener(`click`,()=>{n.style.animation=`slideOutRight 0.3s ease-in`,setTimeout(()=>n.remove(),300)}),setTimeout(()=>{n.parentElement&&(n.style.animation=`slideOutRight 0.3s ease-in`,setTimeout(()=>n.remove(),300))},5e3)}function k(e){var t,n;let i=document.getElementById(`notedis-form`),a=document.getElementById(`notedis-error`);if(_(`Form element:`,i),_(`Error element:`,a),!i||!a){console.error(`Missing required elements for error display`);return}i.style.display=`none`;let o=g(e.message||c(`errorUnavailable`)),s=(t=e.metadata)==null?void 0:t.owner_email,u=m((n=e.metadata)==null?void 0:n.pricing_url);a.innerHTML=`
            <div style="text-align: center; padding: 20px;">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin: 0 auto 16px;">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <p style="color: #374151; font-size: 16px; margin-bottom: 16px; line-height: 1.5;">
                    ${o}
                </p>
                <div style="display: flex; flex-direction: column; gap: 12px; margin-top: 20px;">
                    ${s?`
                        <button type="button"
                           class="notedis-error-email-btn"
                           style="
                               display: inline-block;
                               padding: 12px 24px;
                               background: #3b82f6;
                               color: white;
                               text-decoration: none;
                               border-radius: 8px;
                               font-weight: 500;
                               font-size: 14px;
                               transition: all 0.2s ease;
                               box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                               border: none;
                               cursor: pointer;
                               width: 100%;
                               box-sizing: border-box;
                               font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                           ">
                            📧 ${l(`emailOwner`)}
                        </button>
                    `:``}
                    ${u?`
                        <a href="${g(u)}"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="notedis-error-pricing-link"
                           style="
                               color: #3b82f6;
                               text-decoration: none;
                               font-size: 14px;
                               font-weight: 500;
                               transition: opacity 0.2s ease;
                           ">
                            ${l(`learnPricing`)} →
                        </a>
                    `:``}
                </div>
            </div>
        `;let d=a.querySelector(`.notedis-error-email-btn`);d&&(d.addEventListener(`mouseenter`,function(){this.style.transform=`translateY(-2px)`,this.style.boxShadow=`0 8px 12px -2px rgba(0, 0, 0, 0.15)`}),d.addEventListener(`mouseleave`,function(){this.style.transform=`translateY(0)`,this.style.boxShadow=`0 4px 6px -1px rgba(0, 0, 0, 0.1)`}),d.addEventListener(`click`,async function(){let e=this.textContent,t=this.disabled;this.disabled=!0,this.textContent=`⏳ `+c(`sending`),this.style.opacity=`0.7`;try{let e=i.querySelector(`[name="email"]`),t=e?e.value:``;if(!t||!t.includes(`@`))throw Error(c(`upgradeNeedsEmail`));let n=await fetch(`${r.apiUrl}/api/feedback/request-upgrade`,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify({site_key:r.siteKey,sender_email:t})}),a=await n.json();if(n.ok&&a.success)this.textContent=`✓ `+c(`requestSent`),this.style.background=`linear-gradient(135deg, #10b981 0%, #059669 100%)`,this.style.opacity=`1`,this.disabled=!0,O(a.message||c(`upgradeSent`),`success`);else throw Error(a.message||c(`requestFailed`))}catch(n){console.error(`Failed to send upgrade request:`,n),O(n.message||c(`requestFailed`),`error`),this.textContent=e,this.disabled=t,this.style.opacity=`1`}}));let f=a.querySelector(`.notedis-error-pricing-link`);f&&(f.addEventListener(`mouseenter`,function(){this.style.opacity=`0.8`}),f.addEventListener(`mouseleave`,function(){this.style.opacity=`1`})),a.style.display=`block`,O(o,`error`)}let A={pencil:`M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z`,chat:`M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z`,help:`M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z`,flag:`M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9`},j={jot:`
            <style>
                @keyframes notedis-jot-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1.5px); } }
                @keyframes notedis-jot-blink { 0%, 92%, 100% { transform: scaleY(1); } 96% { transform: scaleY(0.1); } }
                @keyframes notedis-jot-hop { 0%, 100% { transform: translateY(0) scale(1, 1); } 20% { transform: translateY(1.5px) scale(1.06, 0.92); } 55% { transform: translateY(-6px) scale(0.97, 1.04); } 80% { transform: translateY(0) scale(1.03, 0.97); } }
                @keyframes notedis-jot-step { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
                #notedis-button .notedis-jot-figure { transform-box: fill-box; transform-origin: 50% 100%; animation: notedis-jot-bob 3.2s ease-in-out infinite; }
                #notedis-button .notedis-jot-eyes { transform-box: fill-box; transform-origin: 50% 50%; animation: notedis-jot-blink 5s ease-in-out infinite; }
                #notedis-button .notedis-jot-leg { transform-box: fill-box; }
                #notedis-button:hover .notedis-jot-figure { animation: notedis-jot-hop 0.6s ease-in-out infinite; }
                #notedis-button:hover .notedis-jot-leg { animation: notedis-jot-step 0.3s ease-in-out infinite; }
                #notedis-button:hover .notedis-jot-leg + .notedis-jot-leg { animation-delay: 0.15s; }
                @media (prefers-reduced-motion: reduce) {
                    #notedis-button .notedis-jot-figure, #notedis-button .notedis-jot-eyes, #notedis-button .notedis-jot-leg { animation: none !important; }
                }
            </style>
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true" style="overflow: visible; filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.25));">
                <g class="notedis-jot-figure">
                    <g stroke-linecap="round" stroke-linejoin="round">
                        <g class="notedis-jot-leg">
                            <path d="M21 43v7h-3.5" stroke="#14140F" stroke-width="4.4"></path>
                            <path d="M21 43v7h-3.5" stroke="#FFFFFF" stroke-width="2.4"></path>
                        </g>
                        <g class="notedis-jot-leg">
                            <path d="M35 43v7h3.5" stroke="#14140F" stroke-width="4.4"></path>
                            <path d="M35 43v7h3.5" stroke="#FFFFFF" stroke-width="2.4"></path>
                        </g>
                    </g>
                    <path d="M14 5h23l10 10v24a5 5 0 0 1-5 5H14a5 5 0 0 1-5-5V10a5 5 0 0 1 5-5z" fill="#FAF18C" stroke="#14140F" stroke-width="1.4" stroke-linejoin="round"></path>
                    <path d="M37 5v6a4 4 0 0 0 4 4h6z" fill="#D9CF4F" stroke="#14140F" stroke-width="1.4" stroke-linejoin="round"></path>
                    <g class="notedis-jot-eyes">
                        <ellipse cx="21.5" cy="25.5" rx="2.2" ry="3" fill="#14140F"></ellipse>
                        <ellipse cx="34.5" cy="25.5" rx="2.2" ry="3" fill="#14140F"></ellipse>
                        <circle cx="22.3" cy="24.3" r="0.8" fill="#FFFFFF"></circle>
                        <circle cx="35.3" cy="24.3" r="0.8" fill="#FFFFFF"></circle>
                    </g>
                    <path d="M24.5 32.5q3.5 3 7 0" stroke="#14140F" stroke-width="1.8" stroke-linecap="round"></path>
                </g>
            </svg>
        `},ee=`0 10px 25px -5px rgba(59, 130, 246, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.05)`;function M(){return Z===`custom`||Object.prototype.hasOwnProperty.call(j,Z)}function N(e){let t=M();if(e.dataset.icon=Z,e.style.background=t?`transparent`:h(r.color),e.style.borderRadius=t?`0`:`50%`,e.style.border=t?`none`:`1px solid rgba(255, 255, 255, 0.1)`,e.style.boxShadow=t?`none`:ee,Z===`custom`){let t=document.createElement(`img`);t.alt=``,t.width=56,t.height=56,t.style.cssText=`width: 56px; height: 56px; object-fit: contain; display: block; filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.25));`,t.addEventListener(`error`,()=>{Z=`pencil`,N(e)}),t.src=Q,e.replaceChildren(t)}else e.innerHTML=t?j[Z]:`
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${A[Z]||A.pencil}"></path>
            </svg>
        `}function te(){x=document.createElement(`div`),x.id=`notedis-widget`,x.innerHTML=`
            <div id="notedis-button" style="
                position: fixed;
                ${r.position.includes(`bottom`)?`bottom: 20px;`:`top: 20px;`}
                ${r.position.includes(`right`)?`right: 20px;`:`left: 20px;`}
                width: 56px;
                height: 56px;
                cursor: pointer;
                z-index: 99999999999999;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.2s ease;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Inter', sans-serif;
            " title="${l(`launcher`)}"></div>
        `,document.body.appendChild(x),N(x.querySelector(`#notedis-button`));let e=x.querySelector(`#notedis-button`);e.addEventListener(`mouseenter`,()=>{e.style.transform=`scale(1.05) translateY(-2px)`,M()||(e.style.boxShadow=`0 20px 25px -5px rgba(59, 130, 246, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.1)`)}),e.addEventListener(`mouseleave`,()=>{e.style.transform=`scale(1) translateY(0)`,M()||(e.style.boxShadow=ee)}),e.addEventListener(`click`,$?re:R)}function P(){let e=document.getElementById(`notedis-launcher-menu`);e&&(e.remove(),document.removeEventListener(`click`,ne,!0))}function ne(e){!e.target.closest(`#notedis-launcher-menu`)&&!e.target.closest(`#notedis-button`)&&P()}function re(){if(document.getElementById(`notedis-launcher-menu`)){P();return}window.notedisPins&&window.notedisPins.stop();let e=document.createElement(`div`);e.id=`notedis-launcher-menu`,e.setAttribute(`role`,`menu`),e.style.cssText=`
            position: fixed;
            ${r.position.includes(`bottom`)?`bottom: 88px;`:`top: 88px;`}
            ${r.position.includes(`right`)?`right: 20px;`:`left: 20px;`}
            width: 240px;
            padding: 6px;
            border-radius: 14px;
            background: #111827;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
            z-index: 99999999999999;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        `,[{id:`notedis-menu-pin`,label:c(`menuPin`),hint:c(`menuPinHint`),action:ae,beta:!0},{id:`notedis-menu-screenshot`,label:c(`menuScreenshot`),hint:c(`menuScreenshotHint`),action:R}].forEach(t=>{let n=document.createElement(`button`);n.type=`button`,n.id=t.id,n.setAttribute(`role`,`menuitem`),n.style.cssText=`
                all: unset;
                display: block;
                box-sizing: border-box;
                width: 100%;
                padding: 10px 12px;
                border-radius: 10px;
                cursor: pointer;
                color: #ffffff;
            `;let r=document.createElement(`span`);if(r.textContent=t.label,r.style.cssText=`display: block; font-size: 14px; font-weight: 600;`,t.beta){let e=document.createElement(`span`);e.textContent=c(`menuBeta`),e.style.cssText=`margin-left: 8px; padding: 1px 6px; border-radius: 999px; background: rgba(255, 255, 255, 0.16); font-size: 10px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; vertical-align: middle;`,r.appendChild(e)}let i=document.createElement(`span`);i.textContent=t.hint,i.style.cssText=`display: block; margin-top: 2px; font-size: 12px; color: #9ca3af;`,n.append(r,i),n.addEventListener(`mouseenter`,()=>{n.style.background=`rgba(255, 255, 255, 0.1)`}),n.addEventListener(`mouseleave`,()=>{n.style.background=`transparent`}),n.addEventListener(`click`,()=>{P(),t.action()}),e.appendChild(n)}),document.body.appendChild(e),document.addEventListener(`click`,ne,!0)}let F=null;function I(){return F||(F=new Promise((e,t)=>{if(window.notedisPins){e(window.notedisPins);return}let n=document.createElement(`script`);n.src=r.pinsUrl||`${r.assetBaseUrl}/js/widget-pins.js`,n.onload=()=>window.notedisPins?e(window.notedisPins):t(Error(`Pinned comments did not load`)),n.onerror=()=>t(Error(`Pinned comments could not be loaded`)),document.head.appendChild(n)}).catch(e=>{throw F=null,e})),F}function ie(){return{config:r,showToast:O,readableInkOn:t,getBrowserInfo:y,getRememberedEmail:xe,rememberEmail:Se,openFeedbackModal:R,brandingLink:ye,capturePage:V,canCapturePage:()=>X===`page`,t:c,fields:()=>Y}}async function ae(){if(!$)R();else{b&&z();try{await(await I()).start(ie())}catch(e){_(`Pinned comments unavailable:`,e),O(c(`menuPinUnavailable`),`info`),R()}}}async function L(){let e=/notedis-pin=([A-Za-z0-9_-]+)/.exec(window.location.hash);if(!$||!e)return;let t=/notedis-review=([0-9]+\.[0-9a-f]+)/.exec(window.location.hash);if(t&&window.history&&window.history.replaceState)try{window.history.replaceState(window.history.state,``,window.location.href.replace(/&?notedis-review=[0-9]+\.[0-9a-f]+/,``))}catch(e){_(`Could not tidy the address bar:`,e)}try{await(await I()).show(ie(),e[1],t?t[1]:null)}catch(e){_(`Could not show the linked pin:`,e)}}async function R(){if(b)return;b=!0;let e=await y();if(D={url:window.location.href,title:document.title,timestamp:new Date().toISOString(),viewport:{width:window.innerWidth,height:window.innerHeight},browserInfo:e,userAgent:e.userAgent||navigator.userAgent},!document.getElementById(`notedis-form-styles`)){let e=document.createElement(`style`);e.id=`notedis-form-styles`,e.textContent=`
                #notedis-overlay input[type="text"],
                #notedis-overlay input[type="email"],
                #notedis-overlay textarea {
                    background: white !important;
                    color: #111827 !important;
                    -webkit-text-fill-color: #111827 !important;
                    caret-color: #111827 !important;
                }
                #notedis-overlay input::placeholder,
                #notedis-overlay textarea::placeholder {
                    color: #9ca3af !important;
                    -webkit-text-fill-color: #9ca3af !important;
                    opacity: 1 !important;
                }
                #notedis-overlay {
                    --ntd-ink: #111827;
                    --ntd-muted: #6b7280;
                    --ntd-line: #d5d9e0;
                    --ntd-soft: #f4f5f7;
                }
                #notedis-overlay *,
                #notedis-overlay *::before,
                #notedis-overlay *::after {
                    box-sizing: border-box;
                }
                #notedis-overlay .ntd-card {
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    width: min(92vw, 460px);
                    max-height: 90vh;
                    overflow: hidden;
                    background: #fff;
                    color: var(--ntd-ink);
                    color-scheme: light;
                    border-radius: 16px;
                    box-shadow: 0 24px 64px -16px rgba(17, 24, 39, 0.4), 0 0 0 1px rgba(17, 24, 39, 0.06);
                    font-size: 15px;
                    line-height: 1.45;
                    text-align: left;
                    animation: ntd-rise 0.18s ease-out;
                }
                @keyframes ntd-rise {
                    from { opacity: 0; transform: translateY(8px); }
                    to { opacity: 1; transform: none; }
                }
                #notedis-overlay .ntd-head {
                    display: flex;
                    align-items: flex-start;
                    justify-content: space-between;
                    gap: 16px;
                    padding: 20px 16px 0 24px;
                }
                #notedis-overlay .ntd-title {
                    margin: 0;
                    padding: 0;
                    color: var(--ntd-ink);
                    font-size: 18px;
                    font-weight: 650;
                    line-height: 1.3;
                    letter-spacing: -0.01em;
                }
                #notedis-overlay .ntd-sub {
                    margin: 2px 0 0;
                    padding: 0;
                    color: var(--ntd-muted);
                    font-size: 14px;
                }
                #notedis-overlay .ntd-close {
                    flex: none;
                    display: grid;
                    place-items: center;
                    width: 32px;
                    height: 32px;
                    margin: 0;
                    padding: 0;
                    border: 0;
                    border-radius: 8px;
                    background: transparent;
                    color: var(--ntd-muted);
                    cursor: pointer;
                }
                #notedis-overlay .ntd-close:hover {
                    background: var(--ntd-soft);
                    color: var(--ntd-ink);
                }
                #notedis-overlay .ntd-body {
                    padding: 20px 24px 24px;
                    overflow-y: auto;
                }
                #notedis-overlay .ntd-field {
                    margin: 0 0 16px;
                }
                #notedis-overlay .ntd-label {
                    display: block;
                    margin: 0 0 6px;
                    padding: 0;
                    color: var(--ntd-ink);
                    font-size: 13px;
                    font-weight: 600;
                }
                #notedis-overlay .ntd-hint {
                    color: var(--ntd-muted);
                    font-weight: 400;
                }
                #notedis-overlay .ntd-input {
                    display: block;
                    width: 100%;
                    margin: 0;
                    padding: 10px 12px;
                    border: 1px solid var(--ntd-line);
                    border-radius: 10px;
                    outline: none;
                    box-shadow: none;
                    font: inherit;
                    font-size: 15px;
                    line-height: 1.5;
                    transition: border-color 0.15s, box-shadow 0.15s;
                }
                #notedis-overlay .ntd-input:focus {
                    border-color: var(--ntd-accent);
                    box-shadow: 0 0 0 3px color-mix(in srgb, var(--ntd-accent) 22%, transparent);
                }
                #notedis-overlay textarea.ntd-input {
                    min-height: 104px;
                    padding-bottom: 24px;
                    resize: vertical;
                }
                #notedis-overlay .ntd-counter {
                    position: absolute;
                    right: 12px;
                    bottom: 8px;
                    color: #9ca3af;
                    font-size: 11px;
                    pointer-events: none;
                }
                #notedis-overlay .ntd-capture {
                    position: relative;
                    display: flex;
                    gap: 8px;
                    padding: 16px;
                    border-radius: 12px;
                    background: var(--ntd-soft);
                }
                #notedis-overlay .ntd-corner {
                    position: absolute;
                    width: 14px;
                    height: 14px;
                    border: 0 solid var(--ntd-accent);
                    pointer-events: none;
                }
                #notedis-overlay .ntd-corner-tl { top: 6px; left: 6px; border-top-width: 2px; border-left-width: 2px; border-top-left-radius: 6px; }
                #notedis-overlay .ntd-corner-tr { top: 6px; right: 6px; border-top-width: 2px; border-right-width: 2px; border-top-right-radius: 6px; }
                #notedis-overlay .ntd-corner-bl { bottom: 6px; left: 6px; border-bottom-width: 2px; border-left-width: 2px; border-bottom-left-radius: 6px; }
                #notedis-overlay .ntd-corner-br { bottom: 6px; right: 6px; border-bottom-width: 2px; border-right-width: 2px; border-bottom-right-radius: 6px; }
                #notedis-overlay .ntd-btn {
                    flex: 1;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    min-height: 44px;
                    margin: 0;
                    padding: 0 16px;
                    border: 1px solid var(--ntd-line);
                    border-radius: 10px;
                    background: #fff;
                    color: var(--ntd-ink);
                    font: inherit;
                    font-size: 14px;
                    font-weight: 600;
                    line-height: 1;
                    text-transform: none;
                    letter-spacing: normal;
                    cursor: pointer;
                    transition: background 0.15s, border-color 0.15s, filter 0.15s;
                }
                #notedis-overlay .ntd-btn:hover {
                    border-color: #b6bcc7;
                    background: #fafbfc;
                }
                #notedis-overlay .ntd-btn:disabled {
                    opacity: 0.6;
                    cursor: default;
                }
                #notedis-overlay .ntd-btn-primary {
                    border-color: transparent;
                    background: var(--ntd-accent);
                    color: var(--ntd-accent-ink);
                }
                #notedis-overlay .ntd-btn-primary:hover {
                    border-color: transparent;
                    background: var(--ntd-accent);
                    filter: brightness(0.93);
                }
                #notedis-overlay .ntd-btn-quiet {
                    flex: none;
                    border-color: transparent;
                    background: transparent;
                    color: var(--ntd-muted);
                }
                #notedis-overlay .ntd-btn-quiet:hover {
                    border-color: transparent;
                    background: var(--ntd-soft);
                    color: var(--ntd-ink);
                }
                #notedis-overlay .ntd-btn:focus-visible,
                #notedis-overlay .ntd-close:focus-visible,
                #notedis-overlay .ntd-link:focus-visible,
                #notedis-overlay .ntd-more > summary:focus-visible,
                #notedis-overlay .ntd-seg input:focus-visible + span {
                    outline: 2px solid var(--ntd-accent);
                    outline-offset: 2px;
                }
                #notedis-overlay .ntd-note {
                    margin: 10px 0 6px;
                    color: var(--ntd-muted);
                    font-size: 13px;
                }
                #notedis-overlay .ntd-thumb {
                    width: 100%;
                    aspect-ratio: 16 / 9;
                    border: 1px solid var(--ntd-line);
                    border-radius: 10px;
                    background-color: var(--ntd-soft);
                    background-size: cover;
                    background-position: center top;
                    cursor: pointer;
                }
                #notedis-overlay .ntd-file {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-top: 10px;
                    padding: 10px 12px;
                    border: 1px solid var(--ntd-line);
                    border-radius: 10px;
                }
                #notedis-overlay .ntd-file-name {
                    color: var(--ntd-ink);
                    font-size: 13px;
                    font-weight: 600;
                    word-break: break-all;
                }
                #notedis-overlay .ntd-file-size {
                    color: var(--ntd-muted);
                    font-size: 12px;
                }
                #notedis-overlay .ntd-link {
                    margin: 0 0 0 8px;
                    padding: 0;
                    border: 0;
                    background: none;
                    color: var(--ntd-ink);
                    font: inherit;
                    font-size: 14px;
                    font-weight: 600;
                    text-decoration: underline;
                    text-underline-offset: 3px;
                    cursor: pointer;
                }
                #notedis-overlay .ntd-remembered {
                    margin: 0 0 16px;
                    color: var(--ntd-muted);
                    font-size: 14px;
                }
                #notedis-overlay .ntd-remembered strong {
                    color: var(--ntd-ink);
                    font-weight: 600;
                }
                #notedis-overlay .ntd-more {
                    margin: 0 0 4px;
                }
                #notedis-overlay .ntd-more > summary {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    border-radius: 6px;
                    color: var(--ntd-ink);
                    font-size: 14px;
                    font-weight: 600;
                    list-style: none;
                    cursor: pointer;
                }
                #notedis-overlay .ntd-more > summary::-webkit-details-marker {
                    display: none;
                }
                #notedis-overlay .ntd-more > summary svg {
                    transition: transform 0.15s;
                }
                #notedis-overlay .ntd-more[open] > summary svg {
                    transform: rotate(90deg);
                }
                #notedis-overlay .ntd-more-body {
                    padding-top: 16px;
                }
                #notedis-overlay .ntd-seg {
                    display: grid;
                    grid-auto-flow: column;
                    grid-auto-columns: 1fr;
                    gap: 4px;
                    padding: 4px;
                    border-radius: 10px;
                    background: var(--ntd-soft);
                }
                #notedis-overlay .ntd-seg label {
                    position: relative;
                    margin: 0;
                    cursor: pointer;
                }
                #notedis-overlay .ntd-seg input {
                    position: absolute;
                    width: 1px;
                    height: 1px;
                    margin: 0;
                    opacity: 0;
                }
                #notedis-overlay .ntd-seg span {
                    display: block;
                    padding: 8px 4px;
                    border-radius: 7px;
                    color: var(--ntd-muted);
                    font-size: 13px;
                    font-weight: 500;
                    text-align: center;
                    transition: background 0.15s, color 0.15s;
                }
                #notedis-overlay .ntd-seg span:hover {
                    color: var(--ntd-ink);
                }
                #notedis-overlay .ntd-seg input:checked + span {
                    background: #fff;
                    box-shadow: 0 1px 2px rgba(17, 24, 39, 0.14);
                    color: var(--ntd-ink);
                    font-weight: 600;
                }
                #notedis-overlay .ntd-actions {
                    display: flex;
                    justify-content: flex-end;
                    gap: 8px;
                    margin-top: 20px;
                }
                #notedis-overlay .ntd-actions .ntd-btn {
                    flex: none;
                    padding: 0 20px;
                }
                #notedis-overlay .ntd-status {
                    padding: 32px 0;
                    font-weight: 600;
                    text-align: center;
                }
                #notedis-overlay .ntd-drop {
                    position: absolute;
                    inset: 0;
                    z-index: 1000;
                    align-items: center;
                    justify-content: center;
                    border-radius: 16px;
                    background: color-mix(in srgb, var(--ntd-accent) 94%, transparent);
                    color: var(--ntd-accent-ink);
                    font-size: 18px;
                    font-weight: 600;
                    text-align: center;
                    pointer-events: none;
                }
                @media (max-width: 520px) {
                    #notedis-overlay {
                        align-items: flex-end !important;
                    }
                    body:has(#notedis-overlay) #notedis-button {
                        visibility: hidden;
                    }
                    #notedis-overlay .ntd-card {
                        width: 100%;
                        max-height: 92vh;
                        border-radius: 16px 16px 0 0;
                    }
                    #notedis-overlay .ntd-actions .ntd-btn-primary {
                        flex: 1;
                    }
                }
                @media (prefers-reduced-motion: reduce) {
                    #notedis-overlay .ntd-card {
                        animation: none;
                    }
                    #notedis-overlay .ntd-more > summary svg,
                    #notedis-overlay .ntd-input,
                    #notedis-overlay .ntd-btn,
                    #notedis-overlay .ntd-seg span {
                        transition: none;
                    }
                }
            `,document.head.appendChild(e)}S=document.createElement(`div`),S.id=`notedis-overlay`,S.style.cssText=`
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        `,S.style.setProperty(`--ntd-accent`,h(r.color)),S.style.setProperty(`--ntd-accent-ink`,t(h(r.color))),S.innerHTML=`
            <div class="notedis-modal-content ntd-card" dir="${u()}" lang="${o}" role="dialog" aria-modal="true" aria-labelledby="notedis-title">
                <div id="notedis-drag-overlay" class="ntd-drop" style="display: none;">
                    <div>
                        <div>${l(`dropTitle`)}</div>
                        <div style="margin-top: 6px; font-size: 13px; font-weight: 400; opacity: 0.9;">${l(`dropHint`)}</div>
                    </div>
                </div>

                <div class="ntd-head">
                    <div>
                        <h3 id="notedis-title" class="ntd-title">${l(`heading`)}</h3>
                        <p class="ntd-sub">${l(`intro`)}</p>
                    </div>
                    <button type="button" id="notedis-close" class="ntd-close" aria-label="${l(`close`)}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
                    </button>
                </div>

                <div class="ntd-body">

                <form id="notedis-form">
                    <div class="ntd-field">
                        <span class="ntd-label">${l(`screenshotLabel`)} <span class="ntd-hint">${l(`screenshotHint`)}</span></span>

                        <div class="ntd-capture">
                            <span class="ntd-corner ntd-corner-tl"></span>
                            <span class="ntd-corner ntd-corner-tr"></span>
                            <span class="ntd-corner ntd-corner-bl"></span>
                            <span class="ntd-corner ntd-corner-br"></span>
                            <button type="button" id="notedis-take-screenshot" class="ntd-btn">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2"/><circle cx="12" cy="12" r="3"/></svg>
                                <span class="ntd-btn-label">${l(`capture`)}</span>
                            </button>
                            <button type="button" id="notedis-upload-file-btn" class="ntd-btn">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></svg>
                                <span class="ntd-btn-label">${l(`upload`)}</span>
                            </button>
                        </div>

                        <input type="file" id="notedis-file-input" style="display: none;" accept="image/*">

                        <div id="notedis-screenshot-preview" style="display: none;">
                            <p class="ntd-note">${l(`capturedNote`)}</p>
                            <div id="notedis-screenshot-thumbnail" class="ntd-thumb"></div>
                        </div>

                        <div id="notedis-file-preview" style="display: none;">
                            <div class="ntd-file">
                                <div style="flex: 1; min-width: 0;">
                                    <div id="notedis-file-name" class="ntd-file-name"></div>
                                    <div id="notedis-file-size" class="ntd-file-size"></div>
                                </div>
                                <button type="button" id="notedis-remove-file" class="ntd-link">${l(`remove`)}</button>
                            </div>
                        </div>
                    </div>

                    <div class="ntd-field">
                        <label class="ntd-label" for="notedis-message">${l(`messageLabel`)}</label>
                        <div style="position: relative;">
                            <textarea id="notedis-message" name="message" class="ntd-input" required placeholder="${l(`messagePlaceholder`)}"></textarea>
                            <div id="notedis-char-counter" class="ntd-counter">0/500</div>
                        </div>
                    </div>

                    <div id="notedis-email-field" class="ntd-field">
                        <label class="ntd-label" for="notedis-email">${l(`emailLabel`)} <span class="ntd-hint">${l(`emailHint`)}</span></label>
                        <input id="notedis-email" type="email" name="email" class="ntd-input" required placeholder="${l(`emailPlaceholder`)}">
                    </div>
                    <div id="notedis-email-remembered" class="ntd-remembered" style="display: none;">
                        ${l(`sendingAs`)} <strong id="notedis-email-remembered-address"></strong>
                        <button type="button" id="notedis-change-email" class="ntd-link">${l(`change`)}</button>
                    </div>

                    ${Y.title||Y.category||Y.priority?`
                    <details id="notedis-more-details" class="ntd-more">
                        <summary>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
                            ${l(`addDetails`)}
                        </summary>
                        <div class="ntd-more-body">
                            ${Y.title?`
                            <div class="ntd-field">
                                <label class="ntd-label" for="notedis-title-input">${l(`titleLabel`)}</label>
                                <input id="notedis-title-input" type="text" name="title" class="ntd-input" placeholder="${l(`titlePlaceholder`)}" minlength="3" maxlength="255">
                            </div>
                            `:``}
                            ${Y.category?`
                            <div class="ntd-field">
                                <span class="ntd-label">${l(`typeLabel`)}</span>
                                <div class="ntd-seg" role="radiogroup" aria-label="${l(`typeLabel`)}">
                                    <label><input type="radio" name="category" value="bug" required checked><span>${l(`typeBug`)}</span></label>
                                    <label><input type="radio" name="category" value="feature" required><span>${l(`typeFeature`)}</span></label>
                                    <label><input type="radio" name="category" value="improvement" required><span>${l(`typeImprovement`)}</span></label>
                                    <label><input type="radio" name="category" value="question" required><span>${l(`typeQuestion`)}</span></label>
                                </div>
                            </div>
                            `:``}
                            ${Y.priority?`
                            <div class="ntd-field">
                                <span class="ntd-label">${l(`urgencyLabel`)}</span>
                                <div class="ntd-seg" role="radiogroup" aria-label="${l(`urgencyLabel`)}">
                                    <label><input type="radio" name="priority" value="low" required checked><span>${l(`urgencyLow`)}</span></label>
                                    <label><input type="radio" name="priority" value="medium" required><span>${l(`urgencyMedium`)}</span></label>
                                    <label><input type="radio" name="priority" value="high" required><span>${l(`urgencyHigh`)}</span></label>
                                    <label><input type="radio" name="priority" value="urgent" required><span>${l(`urgencyUrgent`)}</span></label>
                                </div>
                            </div>
                            `:``}
                        </div>
                    </details>
                    `:``}

                    <div class="ntd-actions">
                        <button type="button" id="notedis-cancel" class="ntd-btn ntd-btn-quiet">${l(`cancel`)}</button>
                        <button type="submit" class="ntd-btn ntd-btn-primary">${l(`submit`)}</button>
                    </div>
                </form>

                <div id="notedis-loading" class="ntd-status" style="display: none; color: #6b7280;">
                    Sending feedback…
                </div>

                <div id="notedis-success" class="ntd-status" style="display: none; color: #047857;">
                    Feedback sent. Thank you!
                </div>

                <div id="notedis-error" class="ntd-status" style="display: none; color: #b91c1c;">
                    Your feedback could not be sent. Please try again.
                </div>
                </div>
            </div>
        `;let n=ye();n&&S.querySelector(`.ntd-body`).appendChild(n),document.body.appendChild(S),S.querySelector(`#notedis-close`).addEventListener(`click`,z),S.querySelector(`#notedis-cancel`).addEventListener(`click`,z),S.addEventListener(`click`,e=>{e.target===S&&z()}),S.querySelector(`#notedis-form`).addEventListener(`submit`,_e);let i=S.querySelector(`#notedis-take-screenshot`);S.querySelector(`#notedis-screenshot-preview`),i&&i.addEventListener(`click`,de);let a=S.querySelector(`#notedis-screenshot-thumbnail`);a&&a.addEventListener(`click`,()=>{C&&W()}),E=null;let s=S.querySelector(`#notedis-file-input`),d=S.querySelector(`#notedis-upload-file-btn`),f=S.querySelector(`#notedis-file-preview`),p=S.querySelector(`#notedis-file-name`),m=S.querySelector(`#notedis-file-size`),g=S.querySelector(`#notedis-remove-file`),_=S.querySelector(`.notedis-modal-content`),v=S.querySelector(`#notedis-drag-overlay`);d.addEventListener(`click`,()=>{s.click()}),s.addEventListener(`change`,e=>{let t=e.target.files[0];t&&w(t)});let x=0;_.addEventListener(`dragenter`,e=>{e.preventDefault(),x++,x===1&&(v.style.display=`flex`)}),_.addEventListener(`dragleave`,e=>{e.preventDefault(),x--,x===0&&(v.style.display=`none`)}),_.addEventListener(`dragover`,e=>{e.preventDefault()}),_.addEventListener(`drop`,e=>{e.preventDefault(),x=0,v.style.display=`none`;let t=e.dataTransfer.files[0];t&&w(t)}),g.addEventListener(`click`,()=>{E=null,s.value=``,f.style.display=`none`});function w(e){if(e.size>26214400){O(c(`fileTooLarge`),`error`);return}if(!e.type.startsWith(`image/`)){O(c(`fileNotImage`),`error`);return}E=e;let t=(e.size/1048576).toFixed(2),n=(e.size/1024).toFixed(2),r=e.size>1048576?`${t} MB`:`${n} KB`;p.textContent=e.name,m.textContent=r,f.style.display=`block`,O(c(`fileUploaded`,{name:e.name}),`success`)}Ce(S),we(S);let T=S.querySelector(`textarea[name="message"]`),k=S.querySelector(`#notedis-char-counter`);T.addEventListener(`input`,()=>{let e=T.value.length;k.textContent=`${e}/500`,e>500?k.style.color=`#ef4444`:k.style.color=`#9ca3af`}),setTimeout(()=>{T.focus()},100)}function z(){S&&(document.body.removeChild(S),S=null),b=!1,C=null,w=null}let B=null;function oe(){return B||(B=new Promise((e,t)=>{if(window.modernScreenshot){e(window.modernScreenshot);return}let n=document.createElement(`script`);n.src=r.captureLibraryUrl||`${r.assetBaseUrl}/js/vendor/modern-screenshot.js`,n.onload=()=>window.modernScreenshot?e(window.modernScreenshot):t(Error(`Page capture did not load`)),n.onerror=()=>t(Error(`Page capture could not be loaded`)),document.head.appendChild(n)}).catch(e=>{throw B=null,e})),B}async function V(){let e=await oe(),t=window.scrollX,n=window.scrollY,r=document.body.getBoundingClientRect(),i=[];document.querySelectorAll(`body *`).forEach(e=>{getComputedStyle(e).position===`fixed`&&(e.setAttribute(`data-notedis-fixed`,``),i.push(e))});try{return await e.domToCanvas(document.documentElement,{width:window.innerWidth,height:window.innerHeight,scale:Math.min(window.devicePixelRatio||1,2),backgroundColor:getComputedStyle(document.body).backgroundColor===`rgba(0, 0, 0, 0)`?`#ffffff`:getComputedStyle(document.body).backgroundColor,timeout:8e3,style:{transform:`translate(${-t}px, ${-n}px)`,transformOrigin:`top left`},filter:e=>!(e.id&&String(e.id).startsWith(`notedis`)),onCloneNode:e=>{e.querySelectorAll(`[data-notedis-fixed]`).forEach(e=>{e.style.transform=`translate(${-r.left}px, ${-r.top}px) ${e.style.transform||``}`})}})}finally{i.forEach(e=>e.removeAttribute(`data-notedis-fixed`))}}function se(){return!v()&&!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia)}function ce(){return X===`page`||v()}async function le(){if(ce())try{let e=await V();return w=`page`,e}catch(e){if(_(`Page capture failed:`,e&&e.message),!se())throw Error(c(`captureFailedPage`))}let e=await ue();return w=`screen`,e}async function ue(){if(_(`Starting screenshot capture with native Screen Capture API...`),!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia)throw Error(`Screen Capture API not supported. Please use the file upload option instead.`);try{_(`Requesting screen capture permission...`);let e=await navigator.mediaDevices.getDisplayMedia({preferCurrentTab:!0,selfBrowserSurface:`include`,video:{mediaSource:`screen`,width:{ideal:4096},height:{ideal:2160}}}),t=document.createElement(`video`);return t.srcObject=e,t.play(),new Promise((n,r)=>{t.onloadedmetadata=()=>{let r=document.createElement(`canvas`),i=r.getContext(`2d`);r.width=t.videoWidth,r.height=t.videoHeight,i.drawImage(t,0,0),e.getTracks().forEach(e=>e.stop()),_(`Screenshot captured successfully`),n(r)},t.onerror=()=>{e.getTracks().forEach(e=>e.stop()),r(Error(`Failed to load video stream`))}})}catch(e){throw _(`Screen Capture API failed:`,e.message),e.name===`NotAllowedError`?Error(c(`capturePermission`)):e.name===`NotSupportedError`?Error(c(`captureUnsupportedDevice`)):e.message&&e.message.includes(`cancelled`)?Error(c(`captureCancelled`)):e}}async function de(){try{let e=S.querySelector(`#notedis-take-screenshot`);e.querySelector(`.ntd-btn-label`).textContent=c(`capturing`),e.disabled=!0,S.style.display=`none`,await new Promise(e=>setTimeout(e,300));let t=await le();S.style.display=`flex`,C={canvas:t,originalDataUrl:t.toDataURL(`image/png`),annotations:[],width:t.width,height:t.height},T=[];let n=S.querySelector(`#notedis-screenshot-thumbnail`),r=S.querySelector(`#notedis-screenshot-preview`);n.style.backgroundImage=`url(${C.originalDataUrl})`,r.style.display=`block`,e.querySelector(`.ntd-btn-label`).textContent=c(`retake`),e.disabled=!1,O(c(`capturedToast`),`success`),W()}catch(e){console.error(`Screenshot failed:`,e),S.style.display=`flex`;let t=S.querySelector(`#notedis-take-screenshot`);if(!t)return;if(e.name===`NotAllowedError`||e.message.includes(`denied`)||e.message.includes(`cancelled`)){t.querySelector(`.ntd-btn-label`).textContent=c(`capture`),t.disabled=!1,O(c(`cancelledToast`));return}let n=c(`captureFailed`);e.name===`NotSupportedError`?n=c(`captureUnsupportedBrowser`):e.message&&e.message.includes(`Screen Capture API not supported`)?n=c(`captureUnsupportedDevice`):e.message&&e.message.includes(`could not capture this page`)&&(n=e.message),O(n,`error`),t.querySelector(`.ntd-btn-label`).textContent=c(`capture`),t.disabled=!1}}function H(){try{let e=localStorage.getItem(`notedis_annotation_sizes`);if(e)return JSON.parse(e)}catch(e){_(`Could not load annotation sizes from localStorage:`,e)}return{arrow:`large`,text:`32`}}function U(e,t){try{let n=H();n[e]=t,localStorage.setItem(`notedis_annotation_sizes`,JSON.stringify(n))}catch(e){_(`Could not save annotation size to localStorage:`,e)}}function W(){if(!C)return;let e=document.createElement(`div`);e.id=`notedis-annotation-editor`,e.style.cssText=`
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            z-index: 10001;
            display: flex;
            flex-direction: column;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        `;let t=window.innerWidth<640?210:120,n=Math.min(window.innerWidth-40,C.canvas.width),r=window.innerHeight-t,i=Math.min(n/C.canvas.width,r/C.canvas.height);e.innerHTML=`
            <!-- Floating Widget Bar -->
            <div id="notedis-floating-toolbar" style="
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%);
                max-width: calc(100vw - 24px);
                background: rgba(0, 0, 0, 0.9);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.2);
                border-radius: 25px;
                padding: 12px 20px;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: center;
                gap: 8px;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
                z-index: 10002;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            ">
                <!-- Tool Buttons with SVG Icons -->
                <div style="display: flex; gap: 4px; padding-right: 12px; border-right: 1px solid rgba(255, 255, 255, 0.2);">
                    <button id="notedis-tool-arrow" class="notedis-tool-btn active" data-tool="arrow" title="${l(`toolArrow`)} (1)" style="
                        background: #007cba;
                        border: none;
                        border-radius: 12px;
                        width: 40px;
                        height: 40px;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transition: all 0.2s ease;
                    ">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7,7 17,7 17,17"></polyline>
                        </svg>
                    </button>

                    <button id="notedis-tool-text" class="notedis-tool-btn" data-tool="text" title="${l(`toolText`)} (2)" style="
                        background: rgba(255, 255, 255, 0.1);
                        border: none;
                        border-radius: 12px;
                        width: 40px;
                        height: 40px;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transition: all 0.2s ease;
                    ">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <polyline points="4,7 4,4 20,4 20,7"></polyline>
                            <line x1="9" y1="20" x2="15" y2="20"></line>
                            <line x1="12" y1="4" x2="12" y2="20"></line>
                        </svg>
                    </button>

                    <button id="notedis-tool-highlight" class="notedis-tool-btn" data-tool="highlight" title="${l(`toolHighlight`)} (3)" style="
                        background: rgba(255, 255, 255, 0.1);
                        border: none;
                        border-radius: 12px;
                        width: 40px;
                        height: 40px;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transition: all 0.2s ease;
                    ">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <path d="m9 11-6 6v3h3l6-6"></path>
                            <path d="m22 12-4.5 4.5a2.5 2.5 0 0 1-3.5 0l-.5-.5a2.5 2.5 0 0 1 0-3.5L18 8"></path>
                            <path d="m15 5 4 4"></path>
                        </svg>
                    </button>

                    <button id="notedis-tool-rectangle" class="notedis-tool-btn" data-tool="rectangle" title="${l(`toolRectangle`)} (4)" style="
                        background: rgba(255, 255, 255, 0.1);
                        border: none;
                        border-radius: 12px;
                        width: 40px;
                        height: 40px;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transition: all 0.2s ease;
                    ">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        </svg>
                    </button>

                    <button id="notedis-tool-circle" class="notedis-tool-btn" data-tool="circle" title="${l(`toolCircle`)} (5)" style="
                        background: rgba(255, 255, 255, 0.1);
                        border: none;
                        border-radius: 12px;
                        width: 40px;
                        height: 40px;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transition: all 0.2s ease;
                    ">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                        </svg>
                    </button>
                </div>

                <!-- Size Controls -->
                <div id="notedis-arrow-controls" style="display: flex; align-items: center; gap: 8px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="2">
                        <path d="M12 19.5v-15M5.5 12l6.5 6.5L18.5 12"></path>
                    </svg>
                    <select id="notedis-arrow-size" style="
                        background: rgba(255, 255, 255, 0.1);
                        color: white;
                        border: 1px solid rgba(255, 255, 255, 0.2);
                        border-radius: 8px;
                        padding: 6px 10px;
                        font-size: 12px;
                        min-width: 80px;
                        cursor: pointer;
                    ">
                        <option value="xs" style="background: #333; color: white;">${l(`sizeXs`)}</option>
                        <option value="small" style="background: #333; color: white;">${l(`sizeSmall`)}</option>
                        <option value="medium" style="background: #333; color: white;">${l(`sizeMedium`)}</option>
                        <option value="large" selected style="background: #333; color: white;">${l(`sizeLarge`)}</option>
                        <option value="xl" style="background: #333; color: white;">${l(`sizeXl`)}</option>
                    </select>
                </div>

                <div id="notedis-text-controls" style="display: none; align-items: center; gap: 8px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="2">
                        <polyline points="4,7 4,4 20,4 20,7"></polyline>
                        <line x1="9" y1="20" x2="15" y2="20"></line>
                        <line x1="12" y1="4" x2="12" y2="20"></line>
                    </svg>
                    <select id="notedis-text-size" style="
                        background: rgba(255, 255, 255, 0.1);
                        color: white;
                        border: 1px solid rgba(255, 255, 255, 0.2);
                        border-radius: 8px;
                        padding: 6px 10px;
                        font-size: 12px;
                        min-width: 80px;
                        cursor: pointer;
                    ">
                        <option value="16" style="background: #333; color: white;">${l(`sizeSmall`)}</option>
                        <option value="24" style="background: #333; color: white;">${l(`sizeMedium`)}</option>
                        <option value="32" selected style="background: #333; color: white;">${l(`sizeLarge`)}</option>
                        <option value="48" style="background: #333; color: white;">${l(`sizeXl`)}</option>
                        <option value="64" style="background: #333; color: white;">${l(`sizeXxl`)}</option>
                    </select>
                </div>

                <!-- Color Picker -->
                <div style="display: flex; align-items: center; gap: 8px; padding-left: 12px; border-left: 1px solid rgba(255, 255, 255, 0.2);">
                    <svg width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M14.4493 4.61314C14.3802 4.49843 14.3098 4.38324 14.2325 4.26754C13.8572 3.70439 13.3904 3.13357 12.8397 2.58308C12.109 1.85246 11.3353 1.26132 10.597 0.847524C10.2266 0.642176 9.86386 0.47715 9.51629 0.363186C9.16869 0.251416 8.83125 0.185547 8.50916 0.185547C8.29856 0.185547 8.09295 0.213288 7.89522 0.281898C7.69974 0.347799 7.51194 0.459537 7.35982 0.611661L6.56055 1.41092L6.13841 1.8331L5.50091 2.47079L5.07154 2.90013L3.57707 4.39434L2.25528 5.71616L1.52466 6.44678C1.3267 6.64474 1.18722 6.8858 1.09851 7.14695C1.00955 7.40836 0.97168 7.68484 0.97168 7.9767C0.97168 8.64884 1.17706 9.38717 1.54498 10.1381C1.91291 10.8891 2.44805 11.6477 3.13828 12.3377C3.82058 13.0203 4.5641 13.5455 5.29969 13.9057C6.03554 14.266 6.76096 14.4612 7.42317 14.4639C7.71751 14.4639 8.0017 14.4233 8.26553 14.3318C8.52939 14.2431 8.77541 14.0985 8.97582 13.898L13.5232 9.36333C13.5212 9.47087 13.5202 9.56055 13.5202 9.63413C13.5202 9.67093 13.52 9.70969 13.5197 9.75001C13.5157 10.34 13.5095 11.2638 14.2873 11.2638C14.514 11.2638 14.8626 11.1041 14.8626 10.3053C14.8626 9.81399 15.3739 9.9815 15.3739 10.2731V11.1358C15.3739 12.0307 15.6616 12.3505 16.141 12.3505C16.6204 12.3505 16.9717 11.9989 16.9717 11.168V7.42885C16.9717 6.41556 15.8893 5.08041 14.4493 4.61314ZM3.22202 6.18541L2.24267 7.16476C2.16661 7.24082 2.10567 7.33995 2.06009 7.4742C2.01422 7.60874 1.98648 7.77622 1.98648 7.97667C1.98403 8.43849 2.13861 9.04969 2.45573 9.69164C2.77039 10.3336 3.24238 11.0085 3.85358 11.6199C4.46008 12.2237 5.1196 12.688 5.74619 12.9949C6.37301 13.3019 6.96912 13.4515 7.42323 13.4491C7.62613 13.4491 7.79883 13.4211 7.93583 13.3727C8.07534 13.3247 8.1794 13.2613 8.25795 13.18L8.22995 13.2105L13.1456 8.30759C12.6739 8.21543 12.1677 8.01054 11.6385 7.71597C10.9113 7.3084 10.1465 6.72616 9.42207 6.00199C8.6979 5.27753 8.1154 4.51275 7.70813 3.78558C7.41578 3.26012 7.21211 2.75717 7.11895 2.28841L4.57923 4.82816L3.22202 6.18541ZM10.5019 5.96983C10.32 5.81103 10.1387 5.64255 9.96027 5.46391C9.28169 4.78529 8.73909 4.06954 8.37243 3.41376C8.00376 2.75991 7.81922 2.16087 7.82219 1.75998C7.82219 1.68937 7.82838 1.62695 7.8378 1.56973L8.07789 1.32964C8.11605 1.29422 8.15914 1.26377 8.2275 1.24093C8.29614 1.21541 8.39004 1.20032 8.50923 1.20032C8.6918 1.20032 8.93037 1.23822 9.20169 1.32964C9.61022 1.4617 10.0924 1.70249 10.5945 2.035C11.097 2.3697 11.6195 2.79859 12.1219 3.30102C12.5023 3.6801 12.8372 4.07106 13.1229 4.45608C12.2537 4.53114 11.3407 4.97038 10.5019 5.96983Z" fill="white" fill-opacity="0.7"/>
                    </svg>

                    <select id="notedis-color-picker" style="
                        background: rgba(255, 255, 255, 0.1);
                        color: white;
                        border: 1px solid rgba(255, 255, 255, 0.2);
                        border-radius: 8px;
                        padding: 6px 10px;
                        font-size: 12px;
                        min-width: 70px;
                        cursor: pointer;
                    ">
                        <option value="#ff0000" selected style="background: #333; color: white;">🔴 ${l(`colorRed`)}</option>
                        <option value="#00ff00" style="background: #333; color: white;">🟢 ${l(`colorGreen`)}</option>
                        <option value="#0000ff" style="background: #333; color: white;">🔵 ${l(`colorBlue`)}</option>
                        <option value="#ffff00" style="background: #333; color: white;">🟡 ${l(`colorYellow`)}</option>
                        <option value="#ff00ff" style="background: #333; color: white;">🟣 ${l(`colorPurple`)}</option>
                        <option value="#000000" style="background: #333; color: white;">⚫ ${l(`colorBlack`)}</option>
                        <option value="#ffffff" style="background: #333; color: white;">⚪ ${l(`colorWhite`)}</option>
                    </select>
                </div>

                <!-- Action Buttons -->
                <div style="display: flex; gap: 4px; padding-left: 12px; border-left: 1px solid rgba(255, 255, 255, 0.2);">
                    <button id="notedis-undo-annotation" title="${l(`undo`)} (Ctrl+Z)" style="
                        background: rgba(255, 152, 0, 0.8);
                        border: none;
                        border-radius: 10px;
                        width: 36px;
                        height: 36px;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transition: all 0.2s ease;
                    ">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <polyline points="1,4 1,10 7,10"></polyline>
                            <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
                        </svg>
                    </button>

                    <button id="notedis-clear-annotations" title="${l(`clearAll`)}" style="
                        background: rgba(244, 67, 54, 0.8);
                        border: none;
                        border-radius: 10px;
                        width: 36px;
                        height: 36px;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transition: all 0.2s ease;
                    ">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <polyline points="3,6 5,6 21,6"></polyline>
                            <path d="m19,6v14a2,2 0 0,1-2,2H7a2,2 0 0,1-2-2V6m3,0V4a2,2 0 0,1 2-2h4a2,2 0 0,1 2,2v2"></path>
                        </svg>
                    </button>

                    <button id="notedis-close-annotation" title="${l(`done`)} (Esc)" style="
                        background: rgba(76, 175, 80, 0.8);
                        border: none;
                        border-radius: 10px;
                        width: 36px;
                        height: 36px;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transition: all 0.2s ease;
                    ">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <polyline points="20,6 9,17 4,12"></polyline>
                        </svg>
                    </button>
                </div>
            </div>
            <div id="notedis-canvas-area" style="
                flex: 1;
                display: flex;
                justify-content: center;
                align-items: center;
                padding: ${t}px 20px 20px;
                overflow: auto;
            ">
                <div id="notedis-canvas-container" style="
                    position: relative;
                    border: 2px solid #374151;
                ">
                    <canvas id="notedis-annotation-canvas"
                        width="${C.canvas.width}"
                        height="${C.canvas.height}"
                        style="
                            width: ${C.canvas.width*i}px;
                            height: ${C.canvas.height*i}px;
                            cursor: crosshair;
                            display: block;
                        "
                    ></canvas>
                </div>
            </div>
        `,document.body.appendChild(e),fe();let a=H(),o=e.querySelector(`#notedis-arrow-size`),s=e.querySelector(`#notedis-text-size`);o&&a.arrow&&(o.value=a.arrow),s&&a.text&&(s.value=a.text),o&&o.addEventListener(`change`,()=>{U(`arrow`,o.value)}),s&&s.addEventListener(`change`,()=>{U(`text`,s.value)}),e.querySelectorAll(`.notedis-tool-btn`).forEach(t=>{t.addEventListener(`click`,t=>{let n=t.currentTarget;e.querySelectorAll(`.notedis-tool-btn`).forEach(e=>{e.style.background=`rgba(255, 255, 255, 0.1)`,e.classList.remove(`active`)}),n.style.background=`#007cba`,n.classList.add(`active`);let r=n.dataset.tool,i=e.querySelector(`#notedis-arrow-controls`),a=e.querySelector(`#notedis-text-controls`);r===`arrow`||r===`rectangle`||r===`circle`?(i.style.display=`flex`,a.style.display=`none`):r===`text`?(i.style.display=`none`,a.style.display=`flex`):(i.style.display=`none`,a.style.display=`none`)}),t.addEventListener(`mouseenter`,e=>{e.target.classList.contains(`active`)||(e.target.style.background=`rgba(255, 255, 255, 0.2)`,e.target.style.transform=`scale(1.05)`)}),t.addEventListener(`mouseleave`,e=>{e.target.classList.contains(`active`)||(e.target.style.background=`rgba(255, 255, 255, 0.1)`,e.target.style.transform=`scale(1)`)})});let c=e.querySelector(`#notedis-undo-annotation`),u=e.querySelector(`#notedis-clear-annotations`),d=e.querySelector(`#notedis-close-annotation`);c.addEventListener(`click`,q),u.addEventListener(`click`,he),d.addEventListener(`click`,J),[c,u,d].forEach(e=>{e.addEventListener(`mouseenter`,e=>{e.target.style.transform=`scale(1.1)`,e.target.style.filter=`brightness(1.1)`}),e.addEventListener(`mouseleave`,e=>{e.target.style.transform=`scale(1)`,e.target.style.filter=`brightness(1)`})});let f=t=>{if(t.ctrlKey||t.metaKey)switch(t.key.toLowerCase()){case`z`:t.preventDefault(),q();break;case`enter`:t.preventDefault(),J()}else switch(t.key){case`1`:e.querySelector(`#notedis-tool-arrow`).click();break;case`2`:e.querySelector(`#notedis-tool-text`).click();break;case`3`:e.querySelector(`#notedis-tool-highlight`).click();break;case`4`:e.querySelector(`#notedis-tool-rectangle`).click();break;case`5`:e.querySelector(`#notedis-tool-circle`).click();break;case`Escape`:J()}};document.addEventListener(`keydown`,f);let p=J;window.closeAnnotationEditor=function(){document.removeEventListener(`keydown`,f),p()}}function fe(){let e=document.getElementById(`notedis-annotation-canvas`),t=e.getContext(`2d`);t.drawImage(C.canvas,0,0),G(t);let n=!1,r=0,i=0,a=null,o=e.getBoundingClientRect(),s=e.width/o.width,c=e.height/o.height;e.addEventListener(`mousedown`,t=>{n=!0;let o=e.getBoundingClientRect();r=(t.clientX-o.left)*s,i=(t.clientY-o.top)*c;let l=document.querySelector(`.notedis-tool-btn.active`);if(!l)return;let u=l.dataset.tool;if(u===`text`){let e=document.getElementById(`notedis-color-picker`),t=e?e.value:`#dc2626`;a={type:`text-box-drawing`,startX:r,startY:i,endX:r,endY:i,color:t}}else{let e=document.getElementById(`notedis-color-picker`),t=document.getElementById(`notedis-arrow-size`),n=e?e.value:`#dc2626`;if(u===`highlight`){let e=n.replace(`#`,``);n=`rgba(${parseInt(e.substr(0,2),16)}, ${parseInt(e.substr(2,2),16)}, ${parseInt(e.substr(4,2),16)}, 0.3)`}a={type:u,startX:r,startY:i,endX:r,endY:i,color:n,arrowSize:t?t.value:`medium`}}}),e.addEventListener(`mousemove`,r=>{if(!n||!a)return;let i=e.getBoundingClientRect();a.endX=(r.clientX-i.left)*s,a.endY=(r.clientY-i.top)*c,l(),K(t,a)}),e.addEventListener(`mouseup`,t=>{if(n&&a){if(a.type===`text-box-drawing`){let t=e.getBoundingClientRect();me(a.startX,a.startY,a.endX,a.endY,a.color,t,s,c),a=null}else C.annotations.push(a),ge(),a=null}n=!1});function l(){t.clearRect(0,0,e.width,e.height),t.drawImage(C.canvas,0,0),G(t)}}function G(e){C.annotations.forEach(t=>{K(e,t)})}function K(e,t){if(e.save(),t.type===`arrow`)pe(e,t.startX,t.startY,t.endX,t.endY,t.color,t.arrowSize);else if(t.type===`text-box-drawing`)e.strokeStyle=t.color,e.lineWidth=2,e.setLineDash([5,5]),e.strokeRect(Math.min(t.startX,t.endX),Math.min(t.startY,t.endY),Math.abs(t.endX-t.startX),Math.abs(t.endY-t.startY)),e.setLineDash([]);else if(t.type===`text`){e.imageSmoothingEnabled=!0,e.imageSmoothingQuality=`high`,e.font=`600 ${t.fontSize}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif`,e.textBaseline=`top`;let n=t.fontSize*1.3,r=t.width-16,i=t.text.split(`
`),a=[];i.forEach(t=>{if(!t.trim()){a.push(``);return}let n=t.split(/\s+/),i=``;for(let t of n){let n=i?i+` `+t:t;e.measureText(n).width>r&&i?(a.push(i),i=t):i=n}i&&a.push(i)}),e.fillStyle=t.color,a.forEach((r,i)=>{let a=t.y+8+i*n;e.fillText(r,t.x+8,a)})}else if(t.type===`highlight`)e.fillStyle=t.color,e.fillRect(Math.min(t.startX,t.endX),Math.min(t.startY,t.endY),Math.abs(t.endX-t.startX),Math.abs(t.endY-t.startY));else if(t.type===`rectangle`){e.strokeStyle=t.color;let n={xs:1,small:2,medium:3,large:4,xl:6};e.lineWidth=n[t.arrowSize]||n.large,e.strokeRect(Math.min(t.startX,t.endX),Math.min(t.startY,t.endY),Math.abs(t.endX-t.startX),Math.abs(t.endY-t.startY))}else if(t.type===`circle`){let n=(t.startX+t.endX)/2,r=(t.startY+t.endY)/2,i=Math.sqrt((t.endX-t.startX)**2+(t.endY-t.startY)**2)/2;e.strokeStyle=t.color;let a={xs:1,small:2,medium:3,large:4,xl:6};e.lineWidth=a[t.arrowSize]||a.large,e.beginPath(),e.arc(n,r,i,0,2*Math.PI),e.stroke()}e.restore()}function pe(e,t,n,r,i,a,o=`large`){let s={xs:{headlen:8,lineWidth:1},small:{headlen:12,lineWidth:2},medium:{headlen:18,lineWidth:4},large:{headlen:25,lineWidth:6},xl:{headlen:35,lineWidth:8}},c=s[o]||s.large,l=c.headlen,u=Math.atan2(i-n,r-t);e.strokeStyle=a,e.lineWidth=c.lineWidth,e.lineCap=`round`,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke(),e.beginPath(),e.moveTo(r,i),e.lineTo(r-l*Math.cos(u-Math.PI/6),i-l*Math.sin(u-Math.PI/6)),e.moveTo(r,i),e.lineTo(r-l*Math.cos(u+Math.PI/6),i-l*Math.sin(u+Math.PI/6)),e.stroke()}function me(e,t,n,r,i,a,o,s){let l=document.getElementById(`notedis-text-size`),u=l?parseInt(l.value):24,d=Math.min(e,n),f=Math.min(t,r),p=Math.abs(n-e),m=Math.abs(r-t);if(p<30||m<20)return;let h=document.getElementById(`notedis-text-input`);h&&h.remove();let g=document.getElementById(`notedis-text-checkmark`);g&&g.remove();let _=d/o+a.left,v=f/s+a.top,y=p/o,b=m/s,x=document.createElement(`div`);x.id=`notedis-text-input`,x.contentEditable=!0,x.style.cssText=`
            position: fixed;
            left: ${_}px;
            top: ${v}px;
            width: ${y}px;
            min-height: ${b}px;
            max-height: none;
            padding: 8px;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
            font-size: ${u/o}px;
            font-weight: 600;
            line-height: 1.3;
            color: ${i};
            background: transparent;
            border: 2px dashed ${i};
            border-radius: 4px;
            outline: none;
            z-index: 2147483648;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            white-space: pre-wrap;
            word-wrap: break-word;
            overflow-wrap: break-word;
            overflow-y: auto;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            text-rendering: optimizeLegibility;
            box-sizing: border-box;
        `,x.setAttribute(`placeholder`,c(`textPlaceholder`));let S=document.createElement(`button`);S.id=`notedis-text-checkmark`,S.innerHTML=`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        `,S.style.cssText=`
            position: fixed;
            left: ${_+y-18}px;
            top: ${v-18}px;
            width: 36px;
            height: 36px;
            padding: 0;
            background: #10B981;
            border: 2px solid white;
            border-radius: 50%;
            cursor: pointer;
            z-index: 2147483649;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.1s ease;
        `,S.title=c(`finalizeText`),S.addEventListener(`mouseenter`,()=>{S.style.transform=`scale(1.1)`}),S.addEventListener(`mouseleave`,()=>{S.style.transform=`scale(1)`}),document.body.appendChild(x),document.body.appendChild(S);let w=!1;setTimeout(()=>{w=!0,x.focus()},100);let T=()=>{if(!w)return;let e=x.innerText.trim();if(e){let t=u*1.3,n=document.createElement(`canvas`).getContext(`2d`);n.font=`600 ${u}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif`;let r=p-16,a=e.split(`
`),o=0;a.forEach(e=>{if(!e.trim()){o++;return}let t=e.split(/\s+/),i=``;for(let e of t){let t=i?i+` `+e:e;n.measureText(t).width>r&&i?(o++,i=e):i=t}i&&o++});let s=Math.max(m,o*t+16),c={type:`text`,x:d,y:f,width:p,height:s,text:e,color:i,fontSize:u};C.annotations.push(c),ge();let l=document.getElementById(`notedis-annotation-canvas`);if(l){let e=l.getContext(`2d`);e.clearRect(0,0,l.width,l.height),e.drawImage(C.canvas,0,0),G(e)}}x.remove(),S.remove()};S.addEventListener(`click`,e=>{e.stopPropagation(),w=!0,T()}),x.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)?(e.preventDefault(),w=!0,T()):e.key===`Escape`&&(x.remove(),S.remove())}),x.addEventListener(`blur`,()=>{w&&setTimeout(T,100)})}function he(){if(confirm(c(`clearConfirm`))){C.annotations=[],T=[];let e=document.getElementById(`notedis-annotation-canvas`),t=e.getContext(`2d`);t.clearRect(0,0,e.width,e.height),t.drawImage(C.canvas,0,0)}}function ge(){T.push([...C.annotations]),T.length>20&&T.shift()}function q(){if(C.annotations.length>0){C.annotations.pop();let e=document.getElementById(`notedis-annotation-canvas`),t=e.getContext(`2d`);t.clearRect(0,0,e.width,e.height),t.drawImage(C.canvas,0,0),G(t)}}function J(){let e=document.getElementById(`notedis-annotation-editor`),t=document.getElementById(`notedis-annotation-canvas`);if(t&&C){let e=t.getContext(`2d`);e.clearRect(0,0,t.width,t.height),e.drawImage(C.canvas,0,0),G(e),C.annotatedDataUrl=t.toDataURL(`image/png`);let n=S.querySelector(`#notedis-screenshot-thumbnail`);n&&(n.style.backgroundImage=`url(${C.annotatedDataUrl})`)}e&&document.body.removeChild(e)}async function _e(e){e.preventDefault();let t=e.target,n=new FormData(t),i=S.querySelector(`#notedis-loading`),a=S.querySelector(`#notedis-success`),o=S.querySelector(`#notedis-error`);t.style.display=`none`,i.style.display=`block`,a.style.display=`none`,o.style.display=`none`;try{let e=null;if(C)try{let t=C.originalDataUrl;if(C.annotations&&C.annotations.length>0){if(C.annotatedDataUrl)t=C.annotatedDataUrl;else{let e=document.createElement(`canvas`);e.width=C.width,e.height=C.height;let n=e.getContext(`2d`);n.drawImage(C.canvas,0,0),C.annotations.forEach(e=>{K(n,e)}),t=e.toDataURL(`image/png`)}}e=t.split(`,`)[1]}catch(e){_(`Screenshot processing failed:`,e)}let t=null,o=null,s=null;if(E)try{let e=new FileReader;t=(await new Promise((t,n)=>{e.onload=e=>t(e.target.result),e.onerror=n,e.readAsDataURL(E)})).split(`,`)[1],o=E.name,s=E.type}catch(e){_(`File upload processing failed:`,e)}let l={site_key:r.siteKey,title:(n.get(`title`)||``).trim()||null,category:n.get(`category`)||`bug`,priority:n.get(`priority`)||`low`,message:n.get(`message`),email:n.get(`email`)||null,url:D?D.url:window.location.href,page_title:D?D.title:document.title,viewport_width:D?D.viewport.width:window.innerWidth,viewport_height:D?D.viewport.height:window.innerHeight,user_agent:D?D.userAgent:navigator.userAgent,browser_info:D?D.browserInfo:null,timestamp:D?D.timestamp:new Date().toISOString(),screenshot_requested:!!C,capture_method:C?w:E?`upload`:null,screenshot_base64:e,uploaded_file_base64:t,uploaded_file_name:o,uploaded_file_type:s},u=await fetch(`${r.apiUrl}/api/feedback`,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify(l)});if(u.ok)i.style.display=`none`,a.style.display=`block`,l.email&&Se(l.email),O(c(`thanks`),`success`),setTimeout(()=>{z()},2e3);else{let e;try{e=await u.json(),_(`Error response data:`,e)}catch(e){throw console.error(`Failed to parse error response:`,e),Error(c(`submitFailed`))}if(e.error_type===`trial_expired`||e.error_type===`limit_exceeded`){_(`Showing expired trial error UI`),i.style.display=`none`,k(e);return}throw Error(e.message||c(`submitFailed`))}}catch(e){console.error(`Feedback submission error:`,e),i.style.display=`none`,o.style.display=`block`,O(e.message||c(`submitFailedConnection`),`error`),setTimeout(()=>{t.style.display=`block`,o.style.display=`none`},3e3)}}let Y={title:!0,category:!0,priority:!0},X=`screen`,Z=`pencil`,Q=null,$=!1,ve=!1;function ye(){if(!ve)return null;let e=document.createElement(`a`);return e.href=`https://notedis.com/?utm_source=widget&utm_medium=referral`,e.target=`_blank`,e.rel=`noopener`,e.setAttribute(`data-notedis-branding`,``),e.textContent=`Powered by Notedis`,e.style.cssText=`display:block;margin-top:12px;text-align:center;color:#6b7280;
            text-decoration:none;font:400 12px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;`,e}let be=`notedis_email`;function xe(){try{return window.localStorage.getItem(be)||``}catch{return``}}function Se(e){try{window.localStorage.setItem(be,e)}catch{}}function Ce(e){let t=xe(),n=e.querySelector(`#notedis-email-field`),r=e.querySelector(`#notedis-email-remembered`);t&&n&&r&&(n.querySelector(`input[name="email"]`).value=t,n.style.display=`none`,r.style.display=`block`,e.querySelector(`#notedis-email-remembered-address`).textContent=t,e.querySelector(`#notedis-change-email`).addEventListener(`click`,()=>{r.style.display=`none`,n.style.display=`block`,n.querySelector(`input[name="email"]`).focus()}))}function we(e){let t=e.querySelector(`#notedis-more-details`);t&&t.addEventListener(`invalid`,()=>{t.open=!0},!0)}async function Te(){try{let e=await fetch(`${r.apiUrl}/api/site/status?site_key=${r.siteKey}`,{method:`GET`,headers:{Accept:`application/json`}});if(e.ok){let t=await e.json();return t.fields&&(Y={...Y,...t.fields}),t.capture===`page`&&(X=`page`),Object.prototype.hasOwnProperty.call(A,t.icon)||Object.prototype.hasOwnProperty.call(j,t.icon)?Z=t.icon:t.icon===`custom`&&m(t.icon_url)&&(Z=`custom`,Q=m(t.icon_url)),$=t.pins===!0,ve=t.branding===!0,t.labels&&typeof t.labels==`object`&&(s=t.labels),o=await p(f(t.language,t.fallback_language,Array.isArray(t.languages)?t.languages:[])),t.active===!0}return!1}catch(e){return console.error(`Notedis: Failed to check site status:`,e),!1}}async function Ee(){await Te()?(document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>{te(),L()}):(te(),L()),window.addEventListener(`hashchange`,L)):_(`Widget disabled - site is inactive`)}window.notedisWidget={version:`1.0.0`,config:r,open:R,close:z,pin:ae},Ee()}r()})();