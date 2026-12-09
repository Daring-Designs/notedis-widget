(function(){var je="Send Feedback",Ae="Drop your image here",De="PNG, JPG, GIF or WebP, up to 25 MB",Re="Send feedback",Ye="Show us what you're seeing and tell us what's wrong.",He="Close",_e="Screenshot",Oe="optional, up to 25 MB",We="Capture this page",Xe="Capturing…",Ne="Retake screenshot",Ke="Upload image",Ve="Screenshot captured. Click it to draw on it.",Ge="Remove",Je="What's happening?",Ze="Describe what you see, and what you expected instead.",Qe="Your email",et="so we can reply",tt="you@example.com",nt="Sending as",ot="Change",it="Add details",rt="Title",at="Leave empty to use your first line",st="Type",uo="Bug",lt="Feature",dt="Improve",ct="Question",pt="Urgency",go="Low",ut="Medium",gt="High",ht="Urgent",mt="Cancel",ft="Send feedback",yt="Arrow",vt="Text box: draw the bounds, then type (Ctrl+Enter to finish)",bt="Highlight",xt="Rectangle",wt="Circle",kt="X-Small",St="Small",Ct="Medium",Et="Large",Lt="X-Large",$t="XX-Large",ho="Red",Bt="Green",Mt="Blue",Pt="Yellow",zt="Purple",Ft="Black",It="White",qt="Undo",Tt="Clear All",Ut="Done",jt="Type text...",At="Finalize text (Ctrl+Enter)",Dt="Clear all annotations?",Rt="Unable to submit feedback at this time.",Yt="Email Site Owner",Ht="Learn about pricing",_t="Sending...",Ot="Please enter a valid email address in the form first",Wt="Request Sent",Xt="Your upgrade request has been sent to the site owner.",Nt="Failed to send request. Please try again.",Kt="File size exceeds 25MB limit. Please choose a smaller image.",Vt="Please upload an image file (PNG, JPG, GIF, WebP).",Gt="File uploaded: {name}",Jt="We could not capture this page. Please upload a screenshot instead.",Zt="Screenshot permission denied. Please grant permission or upload a screenshot manually.",Qt="Screen capture is not supported on this device. Please upload a screenshot manually.",en="Screen capture is not supported on this browser. Please upload a screenshot manually.",tn="Screenshot capture cancelled. You can upload a screenshot manually if needed.",nn="Screenshot captured! Click the preview to add annotations.",on="Screenshot cancelled. You can upload a screenshot manually using the file upload option below.",rn="Screenshot failed. Please try again or upload manually.",an="Thank you! Your feedback has been submitted successfully.",sn="Failed to submit feedback. Please try again later.",ln="Failed to submit feedback. Please check your connection and try again.",dn="Beta",cn="Comment on the page",pn="Click the thing you mean",un="Send a screenshot",gn="Draw on a picture of the page",hn="Comments on the page are unavailable right now. You can send a screenshot instead.",mn="Send a screenshot instead",fn="Click anywhere on the page to leave a comment",yn="Pinned comments on this page",vn="Add a comment",bn="Done",xn="What should change here?",wn="Your email",kn="Send",Sn="Sending…",Cn="Cancel",En="Comment sent",Ln="The comment could not be sent. Please try again.",$n="Write a comment first.",Bn="Enter your email so we can reply.",Mn="This page has changed since the comment was left, so the pin may have moved.",Pn="Your comment",zn="Open this ticket in Notedis to read the comment.",Fn="Open ticket",In="Close",qn="That pinned comment is no longer open on this page.",Tn={launcher:je,dropTitle:Ae,dropHint:De,heading:Re,intro:Ye,close:He,screenshotLabel:_e,screenshotHint:Oe,capture:We,capturing:Xe,retake:Ne,upload:Ke,capturedNote:Ve,remove:Ge,messageLabel:Je,messagePlaceholder:Ze,emailLabel:Qe,emailHint:et,emailPlaceholder:tt,sendingAs:nt,change:ot,addDetails:it,titleLabel:rt,titlePlaceholder:at,typeLabel:st,typeBug:"Bug",typeFeature:lt,typeImprovement:dt,typeQuestion:ct,urgencyLabel:pt,urgencyLow:"Low",urgencyMedium:ut,urgencyHigh:gt,urgencyUrgent:ht,cancel:mt,submit:ft,toolArrow:yt,toolText:vt,toolHighlight:bt,toolRectangle:xt,toolCircle:wt,sizeXs:kt,sizeSmall:St,sizeMedium:Ct,sizeLarge:Et,sizeXl:Lt,sizeXxl:$t,colorRed:"Red",colorGreen:Bt,colorBlue:Mt,colorYellow:Pt,colorPurple:zt,colorBlack:Ft,colorWhite:It,undo:qt,clearAll:Tt,done:Ut,textPlaceholder:jt,finalizeText:At,clearConfirm:Dt,errorUnavailable:Rt,emailOwner:Yt,learnPricing:Ht,sending:_t,upgradeNeedsEmail:Ot,requestSent:Wt,upgradeSent:Xt,requestFailed:Nt,fileTooLarge:Kt,fileNotImage:Vt,fileUploaded:Gt,captureFailedPage:Jt,capturePermission:Zt,captureUnsupportedDevice:Qt,captureUnsupportedBrowser:en,captureCancelled:tn,capturedToast:nn,cancelledToast:on,captureFailed:rn,thanks:an,submitFailed:sn,submitFailedConnection:ln,menuBeta:dn,menuPin:cn,menuPinHint:pn,menuScreenshot:un,menuScreenshotHint:gn,menuPinUnavailable:hn,pinScreenshotInstead:mn,pinHint:fn,pinViewing:yn,pinAddComment:vn,pinDone:bn,pinPlaceholder:xn,pinEmailPlaceholder:wn,pinSend:kn,pinSending:Sn,pinCancel:Cn,pinSent:En,pinFailed:Ln,pinNeedMessage:$n,pinNeedEmail:Bn,pinMoved:Mn,pinYours:Pn,pinHidden:zn,pinOpenTicket:Fn,pinClose:In,pinMissing:qn};function ue(y){const L=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(y).trim());if(!L)return"#ffffff";const _=L[1].length===3?L[1].replace(/./g,"$&$&"):L[1],[P,T,a]=[0,2,4].map(o=>parseInt(_.slice(o,o+2),16));return(P*299+T*587+a*114)/1e3>150?"#111827":"#ffffff"}function Un({config:y,debugLog:L}){function _(){return/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768}function P(){return new Promise((a,o)=>{if(window.UAParser){a(window.UAParser);return}const U=document.createElement("script");U.src=y.uaParserUrl||`${y.assetBaseUrl}/js/vendor/ua-parser.min.js`,U.onload=()=>{window.UAParser?a(window.UAParser):o(new Error("UAParser loaded but not available"))},U.onerror=()=>o(new Error("Failed to load UAParser")),document.head.appendChild(U)})}async function T(){try{const a=new(await P())().getResult();return{browser:{name:a.browser.name||null,version:a.browser.version||null,major:a.browser.major||null},device:{model:a.device.model||null,type:a.device.type||null,vendor:a.device.vendor||null},os:{name:a.os.name||null,version:a.os.version||null},engine:{name:a.engine.name||null,version:a.engine.version||null},cpu:{architecture:a.cpu.architecture||null}}}catch(a){return L("UAParser failed, falling back to basic user agent:",a.message),{userAgent:navigator.userAgent}}}return{isMobileDevice:_,getBrowserInfo:T}}function jn(){"use strict";if(!window.notedisConfig||!window.notedisConfig.siteKey){console.error("Notedis: Missing configuration. Please ensure notedisConfig is defined.");return}const y={siteKey:window.notedisConfig.siteKey,apiUrl:window.notedisConfig.apiUrl||"https://notedis.com",position:window.notedisConfig.position||"bottom-right",color:window.notedisConfig.color||"#3B82F6",debug:window.notedisConfig.debug===!0,assetBaseUrl:(window.notedisConfig.assetBaseUrl||window.notedisConfig.apiUrl||"https://notedis.com").replace(/\/+$/,""),uaParserUrl:window.notedisConfig.uaParserUrl||null,captureLibraryUrl:window.notedisConfig.captureLibraryUrl||null,langBaseUrl:window.notedisConfig.langBaseUrl||null,pinsUrl:window.notedisConfig.pinsUrl||null},L={en:Tn},_=["ar","he","fa","ur"];let P="en",T={};function a(e,t){let n=T[e]||L[P]&&L[P][e]||L.en[e]||e;return t&&Object.keys(t).forEach(i=>{n=n.split("{"+i+"}").join(t[i])}),n}function o(e,t){return a(e,t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function U(){return _.indexOf(P)===-1?"ltr":"rtl"}function An(e){return String(e||"").toLowerCase().split("-")[0]}function Dn(e,t,n){const i=e&&e!=="auto"?[e]:[document.documentElement.lang,navigator.language];i.push(t,"en");for(let s=0;s<i.length;s++){const r=An(i[s]);if(r==="en"||n.indexOf(r)!==-1)return r}return"en"}function Rn(e){return e==="en"||L[e]?Promise.resolve(e):new Promise(t=>{const n=document.createElement("script");n.src=y.langBaseUrl?`${y.langBaseUrl.replace(/\/+$/,"")}/${e}.js`:`${y.assetBaseUrl}/js/widget-lang/${e}.js`,n.async=!0,n.onload=()=>{const i=window.notedisLang&&window.notedisLang[e];i&&(L[e]=i),t(i?e:"en")},n.onerror=()=>t("en"),document.head.appendChild(n)})}function te(e){return typeof e!="string"?"":/^(https?:|mailto:)/i.test(e.trim())?e.trim():""}function ne(e){const t=String(e==null?"":e).trim();return/^(#[0-9a-f]{3,8}|rgba?\([0-9.,\s%]+\)|hsla?\([0-9.,\s%]+\)|[a-z]+)$/i.test(t)?t:"#3B82F6"}function ge(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function k(...e){y.debug&&console.log("Notedis:",...e)}const{isMobileDevice:he,getBrowserInfo:me}=Un({config:y,debugLog:k});if(window.notedisWidget)return;let N=!1,j=null,l=null,d=null,K=null,O=[],I=null,C=null;function E(e,t="info"){const n=document.createElement("div");if(n.style.cssText=`
            position: fixed;
            top: 20px;
            right: 20px;
            max-width: 400px;
            padding: 16px 20px;
            background: ${t==="error"?"#ef4444":t==="success"?"#10b981":"#3b82f6"};
            color: white;
            border-radius: 12px;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
            z-index: 10001;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            font-size: 14px;
            line-height: 1.5;
            animation: slideInRight 0.3s ease-out;
            cursor: pointer;
        `,n.textContent=e,!document.getElementById("notedis-toast-styles")){const i=document.createElement("style");i.id="notedis-toast-styles",i.textContent=`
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
            `,document.head.appendChild(i)}document.body.appendChild(n),n.addEventListener("click",()=>{n.style.animation="slideOutRight 0.3s ease-in",setTimeout(()=>n.remove(),300)}),setTimeout(()=>{n.parentElement&&(n.style.animation="slideOutRight 0.3s ease-in",setTimeout(()=>n.remove(),300))},5e3)}function Yn(e){var t,n;const i=document.getElementById("notedis-form"),s=document.getElementById("notedis-error");if(k("Form element:",i),k("Error element:",s),!i||!s){console.error("Missing required elements for error display");return}i.style.display="none";const r=ge(e.message||a("errorUnavailable")),h=(t=e.metadata)===null||t===void 0?void 0:t.owner_email,v=te((n=e.metadata)===null||n===void 0?void 0:n.pricing_url);s.innerHTML=`
            <div style="text-align: center; padding: 20px;">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin: 0 auto 16px;">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <p style="color: #374151; font-size: 16px; margin-bottom: 16px; line-height: 1.5;">
                    ${r}
                </p>
                <div style="display: flex; flex-direction: column; gap: 12px; margin-top: 20px;">
                    ${h?`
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
                            📧 ${o("emailOwner")}
                        </button>
                    `:""}
                    ${v?`
                        <a href="${ge(v)}"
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
                            ${o("learnPricing")} →
                        </a>
                    `:""}
                </div>
            </div>
        `;const b=s.querySelector(".notedis-error-email-btn");b&&(b.addEventListener("mouseenter",function(){this.style.transform="translateY(-2px)",this.style.boxShadow="0 8px 12px -2px rgba(0, 0, 0, 0.15)"}),b.addEventListener("mouseleave",function(){this.style.transform="translateY(0)",this.style.boxShadow="0 4px 6px -1px rgba(0, 0, 0, 0.1)"}),b.addEventListener("click",async function(){const f=this.textContent,x=this.disabled;this.disabled=!0,this.textContent="⏳ "+a("sending"),this.style.opacity="0.7";try{const c=i.querySelector('[name="email"]'),u=c?c.value:"";if(!u||!u.includes("@"))throw new Error(a("upgradeNeedsEmail"));const g=await fetch(`${y.apiUrl}/api/feedback/request-upgrade`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({site_key:y.siteKey,sender_email:u})}),w=await g.json();if(g.ok&&w.success)this.textContent="✓ "+a("requestSent"),this.style.background="linear-gradient(135deg, #10b981 0%, #059669 100%)",this.style.opacity="1",this.disabled=!0,E(w.message||a("upgradeSent"),"success");else throw new Error(w.message||a("requestFailed"))}catch(c){console.error("Failed to send upgrade request:",c),E(c.message||a("requestFailed"),"error"),this.textContent=f,this.disabled=x,this.style.opacity="1"}}));const m=s.querySelector(".notedis-error-pricing-link");m&&(m.addEventListener("mouseenter",function(){this.style.opacity="0.8"}),m.addEventListener("mouseleave",function(){this.style.opacity="1"})),s.style.display="block",E(r,"error")}const oe={pencil:"M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z",chat:"M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",help:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",flag:"M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"},ie={jot:`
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
        `},fe="0 10px 25px -5px rgba(59, 130, 246, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",Hn="0 20px 25px -5px rgba(59, 130, 246, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.1)";function re(){return F==="custom"||Object.prototype.hasOwnProperty.call(ie,F)}function ye(e){const t=re();if(e.dataset.icon=F,e.style.background=t?"transparent":ne(y.color),e.style.borderRadius=t?"0":"50%",e.style.border=t?"none":"1px solid rgba(255, 255, 255, 0.1)",e.style.boxShadow=t?"none":fe,F==="custom"){const n=document.createElement("img");n.alt="",n.width=56,n.height=56,n.style.cssText="width: 56px; height: 56px; object-fit: contain; display: block; filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.25));",n.addEventListener("error",()=>{F="pencil",ye(e)}),n.src=Me,e.replaceChildren(n);return}if(t){e.innerHTML=ie[F];return}e.innerHTML=`
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${oe[F]||oe.pencil}"></path>
            </svg>
        `}function ve(){j=document.createElement("div"),j.id="notedis-widget",j.innerHTML=`
            <div id="notedis-button" style="
                position: fixed;
                ${y.position.includes("bottom")?"bottom: 20px;":"top: 20px;"}
                ${y.position.includes("right")?"right: 20px;":"left: 20px;"}
                width: 56px;
                height: 56px;
                cursor: pointer;
                z-index: 99999999999999;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.2s ease;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Inter', sans-serif;
            " title="${o("launcher")}"></div>
        `,document.body.appendChild(j),ye(j.querySelector("#notedis-button"));const e=j.querySelector("#notedis-button");e.addEventListener("mouseenter",()=>{e.style.transform="scale(1.05) translateY(-2px)",re()||(e.style.boxShadow=Hn)}),e.addEventListener("mouseleave",()=>{e.style.transform="scale(1) translateY(0)",re()||(e.style.boxShadow=fe)}),e.addEventListener("click",Z?_n:A)}function ae(){const e=document.getElementById("notedis-launcher-menu");e&&(e.remove(),document.removeEventListener("click",be,!0))}function be(e){!e.target.closest("#notedis-launcher-menu")&&!e.target.closest("#notedis-button")&&ae()}function _n(){if(document.getElementById("notedis-launcher-menu")){ae();return}window.notedisPins&&window.notedisPins.stop();const e=document.createElement("div");e.id="notedis-launcher-menu",e.setAttribute("role","menu"),e.style.cssText=`
            position: fixed;
            ${y.position.includes("bottom")?"bottom: 88px;":"top: 88px;"}
            ${y.position.includes("right")?"right: 20px;":"left: 20px;"}
            width: 240px;
            padding: 6px;
            border-radius: 14px;
            background: #111827;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
            z-index: 99999999999999;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        `,[{id:"notedis-menu-pin",label:a("menuPin"),hint:a("menuPinHint"),action:ke,beta:!0},{id:"notedis-menu-screenshot",label:a("menuScreenshot"),hint:a("menuScreenshotHint"),action:A}].forEach(t=>{const n=document.createElement("button");n.type="button",n.id=t.id,n.setAttribute("role","menuitem"),n.style.cssText=`
                all: unset;
                display: block;
                box-sizing: border-box;
                width: 100%;
                padding: 10px 12px;
                border-radius: 10px;
                cursor: pointer;
                color: #ffffff;
            `;const i=document.createElement("span");if(i.textContent=t.label,i.style.cssText="display: block; font-size: 14px; font-weight: 600;",t.beta){const r=document.createElement("span");r.textContent=a("menuBeta"),r.style.cssText="margin-left: 8px; padding: 1px 6px; border-radius: 999px; background: rgba(255, 255, 255, 0.16); font-size: 10px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; vertical-align: middle;",i.appendChild(r)}const s=document.createElement("span");s.textContent=t.hint,s.style.cssText="display: block; margin-top: 2px; font-size: 12px; color: #9ca3af;",n.append(i,s),n.addEventListener("mouseenter",()=>{n.style.background="rgba(255, 255, 255, 0.1)"}),n.addEventListener("mouseleave",()=>{n.style.background="transparent"}),n.addEventListener("click",()=>{ae(),t.action()}),e.appendChild(n)}),document.body.appendChild(e),document.addEventListener("click",be,!0)}let V=null;function xe(){return V||(V=new Promise((e,t)=>{if(window.notedisPins){e(window.notedisPins);return}const n=document.createElement("script");n.src=y.pinsUrl||`${y.assetBaseUrl}/js/widget-pins.js`,n.onload=()=>window.notedisPins?e(window.notedisPins):t(new Error("Pinned comments did not load")),n.onerror=()=>t(new Error("Pinned comments could not be loaded")),document.head.appendChild(n)}).catch(e=>{throw V=null,e})),V}function we(){return{config:y,showToast:E,readableInkOn:ue,getBrowserInfo:me,getRememberedEmail:Ie,rememberEmail:qe,openFeedbackModal:A,brandingLink:ze,capturePage:Se,canCapturePage:()=>de==="page",t:a,fields:()=>z}}async function ke(){if(!Z){A();return}N&&D();try{await(await xe()).start(we())}catch(e){k("Pinned comments unavailable:",e),E(a("menuPinUnavailable"),"info"),A()}}async function se(){const e=/notedis-pin=([A-Za-z0-9_-]+)/.exec(window.location.hash);if(!Z||!e)return;const t=/notedis-review=([0-9]+\.[0-9a-f]+)/.exec(window.location.hash);if(t&&window.history&&window.history.replaceState)try{window.history.replaceState(window.history.state,"",window.location.href.replace(/&?notedis-review=[0-9]+\.[0-9a-f]+/,""))}catch(n){k("Could not tidy the address bar:",n)}try{await(await xe()).show(we(),e[1],t?t[1]:null)}catch(n){k("Could not show the linked pin:",n)}}async function A(){if(N)return;N=!0;const e=await me();if(C={url:window.location.href,title:document.title,timestamp:new Date().toISOString(),viewport:{width:window.innerWidth,height:window.innerHeight},browserInfo:e,userAgent:e.userAgent||navigator.userAgent},!document.getElementById("notedis-form-styles")){const p=document.createElement("style");p.id="notedis-form-styles",p.textContent=`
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
            `,document.head.appendChild(p)}l=document.createElement("div"),l.id="notedis-overlay",l.style.cssText=`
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
        `,l.style.setProperty("--ntd-accent",ne(y.color)),l.style.setProperty("--ntd-accent-ink",ue(ne(y.color))),l.innerHTML=`
            <div class="notedis-modal-content ntd-card" dir="${U()}" lang="${P}" role="dialog" aria-modal="true" aria-labelledby="notedis-title">
                <div id="notedis-drag-overlay" class="ntd-drop" style="display: none;">
                    <div>
                        <div>${o("dropTitle")}</div>
                        <div style="margin-top: 6px; font-size: 13px; font-weight: 400; opacity: 0.9;">${o("dropHint")}</div>
                    </div>
                </div>

                <div class="ntd-head">
                    <div>
                        <h3 id="notedis-title" class="ntd-title">${o("heading")}</h3>
                        <p class="ntd-sub">${o("intro")}</p>
                    </div>
                    <button type="button" id="notedis-close" class="ntd-close" aria-label="${o("close")}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
                    </button>
                </div>

                <div class="ntd-body">

                <form id="notedis-form">
                    <div class="ntd-field">
                        <span class="ntd-label">${o("screenshotLabel")} <span class="ntd-hint">${o("screenshotHint")}</span></span>

                        <div class="ntd-capture">
                            <span class="ntd-corner ntd-corner-tl"></span>
                            <span class="ntd-corner ntd-corner-tr"></span>
                            <span class="ntd-corner ntd-corner-bl"></span>
                            <span class="ntd-corner ntd-corner-br"></span>
                            <button type="button" id="notedis-take-screenshot" class="ntd-btn">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2"/><circle cx="12" cy="12" r="3"/></svg>
                                <span class="ntd-btn-label">${o("capture")}</span>
                            </button>
                            <button type="button" id="notedis-upload-file-btn" class="ntd-btn">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></svg>
                                <span class="ntd-btn-label">${o("upload")}</span>
                            </button>
                        </div>

                        <input type="file" id="notedis-file-input" style="display: none;" accept="image/*">

                        <div id="notedis-screenshot-preview" style="display: none;">
                            <p class="ntd-note">${o("capturedNote")}</p>
                            <div id="notedis-screenshot-thumbnail" class="ntd-thumb"></div>
                        </div>

                        <div id="notedis-file-preview" style="display: none;">
                            <div class="ntd-file">
                                <div style="flex: 1; min-width: 0;">
                                    <div id="notedis-file-name" class="ntd-file-name"></div>
                                    <div id="notedis-file-size" class="ntd-file-size"></div>
                                </div>
                                <button type="button" id="notedis-remove-file" class="ntd-link">${o("remove")}</button>
                            </div>
                        </div>
                    </div>

                    <div class="ntd-field">
                        <label class="ntd-label" for="notedis-message">${o("messageLabel")}</label>
                        <div style="position: relative;">
                            <textarea id="notedis-message" name="message" class="ntd-input" required placeholder="${o("messagePlaceholder")}"></textarea>
                            <div id="notedis-char-counter" class="ntd-counter">0/500</div>
                        </div>
                    </div>

                    <div id="notedis-email-field" class="ntd-field">
                        <label class="ntd-label" for="notedis-email">${o("emailLabel")} <span class="ntd-hint">${o("emailHint")}</span></label>
                        <input id="notedis-email" type="email" name="email" class="ntd-input" required placeholder="${o("emailPlaceholder")}">
                    </div>
                    <div id="notedis-email-remembered" class="ntd-remembered" style="display: none;">
                        ${o("sendingAs")} <strong id="notedis-email-remembered-address"></strong>
                        <button type="button" id="notedis-change-email" class="ntd-link">${o("change")}</button>
                    </div>

                    ${z.title||z.category||z.priority?`
                    <details id="notedis-more-details" class="ntd-more">
                        <summary>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
                            ${o("addDetails")}
                        </summary>
                        <div class="ntd-more-body">
                            ${z.title?`
                            <div class="ntd-field">
                                <label class="ntd-label" for="notedis-title-input">${o("titleLabel")}</label>
                                <input id="notedis-title-input" type="text" name="title" class="ntd-input" placeholder="${o("titlePlaceholder")}" minlength="3" maxlength="255">
                            </div>
                            `:""}
                            ${z.category?`
                            <div class="ntd-field">
                                <span class="ntd-label">${o("typeLabel")}</span>
                                <div class="ntd-seg" role="radiogroup" aria-label="${o("typeLabel")}">
                                    <label><input type="radio" name="category" value="bug" required checked><span>${o("typeBug")}</span></label>
                                    <label><input type="radio" name="category" value="feature" required><span>${o("typeFeature")}</span></label>
                                    <label><input type="radio" name="category" value="improvement" required><span>${o("typeImprovement")}</span></label>
                                    <label><input type="radio" name="category" value="question" required><span>${o("typeQuestion")}</span></label>
                                </div>
                            </div>
                            `:""}
                            ${z.priority?`
                            <div class="ntd-field">
                                <span class="ntd-label">${o("urgencyLabel")}</span>
                                <div class="ntd-seg" role="radiogroup" aria-label="${o("urgencyLabel")}">
                                    <label><input type="radio" name="priority" value="low" required checked><span>${o("urgencyLow")}</span></label>
                                    <label><input type="radio" name="priority" value="medium" required><span>${o("urgencyMedium")}</span></label>
                                    <label><input type="radio" name="priority" value="high" required><span>${o("urgencyHigh")}</span></label>
                                    <label><input type="radio" name="priority" value="urgent" required><span>${o("urgencyUrgent")}</span></label>
                                </div>
                            </div>
                            `:""}
                        </div>
                    </details>
                    `:""}

                    <div class="ntd-actions">
                        <button type="button" id="notedis-cancel" class="ntd-btn ntd-btn-quiet">${o("cancel")}</button>
                        <button type="submit" class="ntd-btn ntd-btn-primary">${o("submit")}</button>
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
        `;const t=ze();t&&l.querySelector(".ntd-body").appendChild(t),document.body.appendChild(l),l.querySelector("#notedis-close").addEventListener("click",D),l.querySelector("#notedis-cancel").addEventListener("click",D),l.addEventListener("click",p=>{p.target===l&&D()}),l.querySelector("#notedis-form").addEventListener("submit",eo);const n=l.querySelector("#notedis-take-screenshot");l.querySelector("#notedis-screenshot-preview"),n&&n.addEventListener("click",Vn);const i=l.querySelector("#notedis-screenshot-thumbnail");i&&i.addEventListener("click",()=>{d&&Le()}),I=null;const s=l.querySelector("#notedis-file-input"),r=l.querySelector("#notedis-upload-file-btn"),h=l.querySelector("#notedis-file-preview"),v=l.querySelector("#notedis-file-name"),b=l.querySelector("#notedis-file-size"),m=l.querySelector("#notedis-remove-file"),f=l.querySelector(".notedis-modal-content"),x=l.querySelector("#notedis-drag-overlay");r.addEventListener("click",()=>{s.click()}),s.addEventListener("change",p=>{const S=p.target.files[0];S&&u(S)});let c=0;f.addEventListener("dragenter",p=>{p.preventDefault(),c++,c===1&&(x.style.display="flex")}),f.addEventListener("dragleave",p=>{p.preventDefault(),c--,c===0&&(x.style.display="none")}),f.addEventListener("dragover",p=>{p.preventDefault()}),f.addEventListener("drop",p=>{p.preventDefault(),c=0,x.style.display="none";const S=p.dataTransfer.files[0];S&&u(S)}),m.addEventListener("click",()=>{I=null,s.value="",h.style.display="none"});function u(p){if(p.size>26214400){E(a("fileTooLarge"),"error");return}if(!p.type.startsWith("image/")){E(a("fileNotImage"),"error");return}I=p;const S=(p.size/1048576).toFixed(2),q=(p.size/1024).toFixed(2),R=p.size>1048576?`${S} MB`:`${q} KB`;v.textContent=p.name,b.textContent=R,h.style.display="block",E(a("fileUploaded",{name:p.name}),"success")}to(l),no(l);const g=l.querySelector('textarea[name="message"]'),w=l.querySelector("#notedis-char-counter");g.addEventListener("input",()=>{const p=g.value.length;w.textContent=`${p}/500`,p>500?w.style.color="#ef4444":w.style.color="#9ca3af"}),setTimeout(()=>{g.focus()},100)}function D(){l&&(document.body.removeChild(l),l=null),N=!1,d=null,K=null}let G=null;function On(){return G||(G=new Promise((e,t)=>{if(window.modernScreenshot){e(window.modernScreenshot);return}const n=document.createElement("script");n.src=y.captureLibraryUrl||`${y.assetBaseUrl}/js/vendor/modern-screenshot.js`,n.onload=()=>window.modernScreenshot?e(window.modernScreenshot):t(new Error("Page capture did not load")),n.onerror=()=>t(new Error("Page capture could not be loaded")),document.head.appendChild(n)}).catch(e=>{throw G=null,e})),G}async function Se(){const e=await On(),t=window.scrollX,n=window.scrollY,i=document.body.getBoundingClientRect(),s=[];document.querySelectorAll("body *").forEach(r=>{getComputedStyle(r).position==="fixed"&&(r.setAttribute("data-notedis-fixed",""),s.push(r))});try{return await e.domToCanvas(document.documentElement,{width:window.innerWidth,height:window.innerHeight,scale:Math.min(window.devicePixelRatio||1,2),backgroundColor:getComputedStyle(document.body).backgroundColor==="rgba(0, 0, 0, 0)"?"#ffffff":getComputedStyle(document.body).backgroundColor,timeout:8e3,style:{transform:`translate(${-t}px, ${-n}px)`,transformOrigin:"top left"},filter:r=>!(r.id&&String(r.id).startsWith("notedis")),onCloneNode:r=>{r.querySelectorAll("[data-notedis-fixed]").forEach(h=>{h.style.transform=`translate(${-i.left}px, ${-i.top}px) ${h.style.transform||""}`})}})}finally{s.forEach(r=>r.removeAttribute("data-notedis-fixed"))}}function Wn(){return!he()&&!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia)}function Xn(){return de==="page"||he()}async function Nn(){if(Xn())try{const t=await Se();return K="page",t}catch(t){if(k("Page capture failed:",t&&t.message),!Wn())throw new Error(a("captureFailedPage"))}const e=await Kn();return K="screen",e}async function Kn(){if(k("Starting screenshot capture with native Screen Capture API..."),!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia)throw new Error("Screen Capture API not supported. Please use the file upload option instead.");try{k("Requesting screen capture permission...");const e=await navigator.mediaDevices.getDisplayMedia({preferCurrentTab:!0,selfBrowserSurface:"include",video:{mediaSource:"screen",width:{ideal:4096},height:{ideal:2160}}}),t=document.createElement("video");return t.srcObject=e,t.play(),new Promise((n,i)=>{t.onloadedmetadata=()=>{const s=document.createElement("canvas"),r=s.getContext("2d");s.width=t.videoWidth,s.height=t.videoHeight,r.drawImage(t,0,0),e.getTracks().forEach(h=>h.stop()),k("Screenshot captured successfully"),n(s)},t.onerror=()=>{e.getTracks().forEach(s=>s.stop()),i(new Error("Failed to load video stream"))}})}catch(e){throw k("Screen Capture API failed:",e.message),e.name==="NotAllowedError"?new Error(a("capturePermission")):e.name==="NotSupportedError"?new Error(a("captureUnsupportedDevice")):e.message&&e.message.includes("cancelled")?new Error(a("captureCancelled")):e}}async function Vn(){try{const e=l.querySelector("#notedis-take-screenshot");e.querySelector(".ntd-btn-label").textContent=a("capturing"),e.disabled=!0,l.style.display="none",await new Promise(s=>setTimeout(s,300));const t=await Nn();l.style.display="flex",d={canvas:t,originalDataUrl:t.toDataURL("image/png"),annotations:[],width:t.width,height:t.height},O=[];const n=l.querySelector("#notedis-screenshot-thumbnail"),i=l.querySelector("#notedis-screenshot-preview");n.style.backgroundImage=`url(${d.originalDataUrl})`,i.style.display="block",e.querySelector(".ntd-btn-label").textContent=a("retake"),e.disabled=!1,E(a("capturedToast"),"success"),Le()}catch(e){console.error("Screenshot failed:",e),l.style.display="flex";const t=l.querySelector("#notedis-take-screenshot");if(!t)return;if(e.name==="NotAllowedError"||e.message.includes("denied")||e.message.includes("cancelled")){t.querySelector(".ntd-btn-label").textContent=a("capture"),t.disabled=!1,E(a("cancelledToast"));return}let n=a("captureFailed");e.name==="NotSupportedError"?n=a("captureUnsupportedBrowser"):e.message&&e.message.includes("Screen Capture API not supported")?n=a("captureUnsupportedDevice"):e.message&&e.message.includes("could not capture this page")&&(n=e.message),E(n,"error"),t.querySelector(".ntd-btn-label").textContent=a("capture"),t.disabled=!1}}function Ce(){try{const e=localStorage.getItem("notedis_annotation_sizes");if(e)return JSON.parse(e)}catch(e){k("Could not load annotation sizes from localStorage:",e)}return{arrow:"large",text:"32"}}function Ee(e,t){try{const n=Ce();n[e]=t,localStorage.setItem("notedis_annotation_sizes",JSON.stringify(n))}catch(n){k("Could not save annotation size to localStorage:",n)}}function Le(){if(!d)return;const e=document.createElement("div");e.id="notedis-annotation-editor",e.style.cssText=`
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
        `;const t=window.innerWidth<640?210:120,n=Math.min(window.innerWidth-40,d.canvas.width),i=window.innerHeight-t,s=Math.min(n/d.canvas.width,i/d.canvas.height);e.innerHTML=`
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
                    <button id="notedis-tool-arrow" class="notedis-tool-btn active" data-tool="arrow" title="${o("toolArrow")} (1)" style="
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

                    <button id="notedis-tool-text" class="notedis-tool-btn" data-tool="text" title="${o("toolText")} (2)" style="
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

                    <button id="notedis-tool-highlight" class="notedis-tool-btn" data-tool="highlight" title="${o("toolHighlight")} (3)" style="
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

                    <button id="notedis-tool-rectangle" class="notedis-tool-btn" data-tool="rectangle" title="${o("toolRectangle")} (4)" style="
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

                    <button id="notedis-tool-circle" class="notedis-tool-btn" data-tool="circle" title="${o("toolCircle")} (5)" style="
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
                        <option value="xs" style="background: #333; color: white;">${o("sizeXs")}</option>
                        <option value="small" style="background: #333; color: white;">${o("sizeSmall")}</option>
                        <option value="medium" style="background: #333; color: white;">${o("sizeMedium")}</option>
                        <option value="large" selected style="background: #333; color: white;">${o("sizeLarge")}</option>
                        <option value="xl" style="background: #333; color: white;">${o("sizeXl")}</option>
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
                        <option value="16" style="background: #333; color: white;">${o("sizeSmall")}</option>
                        <option value="24" style="background: #333; color: white;">${o("sizeMedium")}</option>
                        <option value="32" selected style="background: #333; color: white;">${o("sizeLarge")}</option>
                        <option value="48" style="background: #333; color: white;">${o("sizeXl")}</option>
                        <option value="64" style="background: #333; color: white;">${o("sizeXxl")}</option>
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
                        <option value="#ff0000" selected style="background: #333; color: white;">🔴 ${o("colorRed")}</option>
                        <option value="#00ff00" style="background: #333; color: white;">🟢 ${o("colorGreen")}</option>
                        <option value="#0000ff" style="background: #333; color: white;">🔵 ${o("colorBlue")}</option>
                        <option value="#ffff00" style="background: #333; color: white;">🟡 ${o("colorYellow")}</option>
                        <option value="#ff00ff" style="background: #333; color: white;">🟣 ${o("colorPurple")}</option>
                        <option value="#000000" style="background: #333; color: white;">⚫ ${o("colorBlack")}</option>
                        <option value="#ffffff" style="background: #333; color: white;">⚪ ${o("colorWhite")}</option>
                    </select>
                </div>

                <!-- Action Buttons -->
                <div style="display: flex; gap: 4px; padding-left: 12px; border-left: 1px solid rgba(255, 255, 255, 0.2);">
                    <button id="notedis-undo-annotation" title="${o("undo")} (Ctrl+Z)" style="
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

                    <button id="notedis-clear-annotations" title="${o("clearAll")}" style="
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

                    <button id="notedis-close-annotation" title="${o("done")} (Esc)" style="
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
                        width="${d.canvas.width}"
                        height="${d.canvas.height}"
                        style="
                            width: ${d.canvas.width*s}px;
                            height: ${d.canvas.height*s}px;
                            cursor: crosshair;
                            display: block;
                        "
                    ></canvas>
                </div>
            </div>
        `,document.body.appendChild(e),Gn();const r=Ce(),h=e.querySelector("#notedis-arrow-size"),v=e.querySelector("#notedis-text-size");h&&r.arrow&&(h.value=r.arrow),v&&r.text&&(v.value=r.text),h&&h.addEventListener("change",()=>{Ee("arrow",h.value)}),v&&v.addEventListener("change",()=>{Ee("text",v.value)}),e.querySelectorAll(".notedis-tool-btn").forEach(u=>{u.addEventListener("click",g=>{const w=g.currentTarget;e.querySelectorAll(".notedis-tool-btn").forEach(R=>{R.style.background="rgba(255, 255, 255, 0.1)",R.classList.remove("active")}),w.style.background="#007cba",w.classList.add("active");const p=w.dataset.tool,S=e.querySelector("#notedis-arrow-controls"),q=e.querySelector("#notedis-text-controls");p==="arrow"||p==="rectangle"||p==="circle"?(S.style.display="flex",q.style.display="none"):p==="text"?(S.style.display="none",q.style.display="flex"):(S.style.display="none",q.style.display="none")}),u.addEventListener("mouseenter",g=>{g.target.classList.contains("active")||(g.target.style.background="rgba(255, 255, 255, 0.2)",g.target.style.transform="scale(1.05)")}),u.addEventListener("mouseleave",g=>{g.target.classList.contains("active")||(g.target.style.background="rgba(255, 255, 255, 0.1)",g.target.style.transform="scale(1)")})});const b=e.querySelector("#notedis-undo-annotation"),m=e.querySelector("#notedis-clear-annotations"),f=e.querySelector("#notedis-close-annotation");b.addEventListener("click",Be),m.addEventListener("click",Qn),f.addEventListener("click",J),[b,m,f].forEach(u=>{u.addEventListener("mouseenter",g=>{g.target.style.transform="scale(1.1)",g.target.style.filter="brightness(1.1)"}),u.addEventListener("mouseleave",g=>{g.target.style.transform="scale(1)",g.target.style.filter="brightness(1)"})});const x=u=>{if(u.ctrlKey||u.metaKey)switch(u.key.toLowerCase()){case"z":u.preventDefault(),Be();break;case"enter":u.preventDefault(),J()}else switch(u.key){case"1":e.querySelector("#notedis-tool-arrow").click();break;case"2":e.querySelector("#notedis-tool-text").click();break;case"3":e.querySelector("#notedis-tool-highlight").click();break;case"4":e.querySelector("#notedis-tool-rectangle").click();break;case"5":e.querySelector("#notedis-tool-circle").click();break;case"Escape":J()}};document.addEventListener("keydown",x);const c=J;window.closeAnnotationEditor=function(){document.removeEventListener("keydown",x),c()}}function Gn(){const e=document.getElementById("notedis-annotation-canvas"),t=e.getContext("2d");t.drawImage(d.canvas,0,0),W(t);let n=!1,i=0,s=0,r=null;const h=e.getBoundingClientRect(),v=e.width/h.width,b=e.height/h.height;e.addEventListener("mousedown",f=>{n=!0;const x=e.getBoundingClientRect();i=(f.clientX-x.left)*v,s=(f.clientY-x.top)*b;const c=document.querySelector(".notedis-tool-btn.active");if(!c)return;const u=c.dataset.tool;if(u==="text"){const g=document.getElementById("notedis-color-picker");let w=g?g.value:"#dc2626";r={type:"text-box-drawing",startX:i,startY:s,endX:i,endY:s,color:w}}else{const g=document.getElementById("notedis-color-picker"),w=document.getElementById("notedis-arrow-size");let p=g?g.value:"#dc2626";if(u==="highlight"){const S=p.replace("#","");p=`rgba(${parseInt(S.substr(0,2),16)}, ${parseInt(S.substr(2,2),16)}, ${parseInt(S.substr(4,2),16)}, 0.3)`}r={type:u,startX:i,startY:s,endX:i,endY:s,color:p,arrowSize:w?w.value:"medium"}}}),e.addEventListener("mousemove",f=>{if(!n||!r)return;const x=e.getBoundingClientRect();r.endX=(f.clientX-x.left)*v,r.endY=(f.clientY-x.top)*b,m(),le(t,r)}),e.addEventListener("mouseup",f=>{if(n&&r)if(r.type==="text-box-drawing"){const x=e.getBoundingClientRect();Zn(r.startX,r.startY,r.endX,r.endY,r.color,x,v,b),r=null}else d.annotations.push(r),$e(),r=null;n=!1});function m(){t.clearRect(0,0,e.width,e.height),t.drawImage(d.canvas,0,0),W(t)}}function W(e){d.annotations.forEach(t=>{le(e,t)})}function le(e,t){if(e.save(),t.type==="arrow")Jn(e,t.startX,t.startY,t.endX,t.endY,t.color,t.arrowSize);else if(t.type==="text-box-drawing")e.strokeStyle=t.color,e.lineWidth=2,e.setLineDash([5,5]),e.strokeRect(Math.min(t.startX,t.endX),Math.min(t.startY,t.endY),Math.abs(t.endX-t.startX),Math.abs(t.endY-t.startY)),e.setLineDash([]);else if(t.type==="text"){e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.font=`600 ${t.fontSize}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif`,e.textBaseline="top";const n=8,i=t.fontSize*1.3,s=t.width-16,r=t.text.split(`
`),h=[];r.forEach(v=>{if(!v.trim()){h.push("");return}const b=v.split(/\s+/);let m="";for(const f of b){const x=m?m+" "+f:f;e.measureText(x).width>s&&m?(h.push(m),m=f):m=x}m&&h.push(m)}),e.fillStyle=t.color,h.forEach((v,b)=>{const m=t.y+n+b*i;e.fillText(v,t.x+n,m)})}else if(t.type==="highlight")e.fillStyle=t.color,e.fillRect(Math.min(t.startX,t.endX),Math.min(t.startY,t.endY),Math.abs(t.endX-t.startX),Math.abs(t.endY-t.startY));else if(t.type==="rectangle"){e.strokeStyle=t.color;const n={xs:1,small:2,medium:3,large:4,xl:6};e.lineWidth=n[t.arrowSize]||n.large,e.strokeRect(Math.min(t.startX,t.endX),Math.min(t.startY,t.endY),Math.abs(t.endX-t.startX),Math.abs(t.endY-t.startY))}else if(t.type==="circle"){const n=(t.startX+t.endX)/2,i=(t.startY+t.endY)/2,s=Math.sqrt(Math.pow(t.endX-t.startX,2)+Math.pow(t.endY-t.startY,2))/2;e.strokeStyle=t.color;const r={xs:1,small:2,medium:3,large:4,xl:6};e.lineWidth=r[t.arrowSize]||r.large,e.beginPath(),e.arc(n,i,s,0,2*Math.PI),e.stroke()}e.restore()}function Jn(e,t,n,i,s,r,h="large"){const v={xs:{headlen:8,lineWidth:1},small:{headlen:12,lineWidth:2},medium:{headlen:18,lineWidth:4},large:{headlen:25,lineWidth:6},xl:{headlen:35,lineWidth:8}},b=v[h]||v.large,m=b.headlen,f=Math.atan2(s-n,i-t);e.strokeStyle=r,e.lineWidth=b.lineWidth,e.lineCap="round",e.beginPath(),e.moveTo(t,n),e.lineTo(i,s),e.stroke(),e.beginPath(),e.moveTo(i,s),e.lineTo(i-m*Math.cos(f-Math.PI/6),s-m*Math.sin(f-Math.PI/6)),e.moveTo(i,s),e.lineTo(i-m*Math.cos(f+Math.PI/6),s-m*Math.sin(f+Math.PI/6)),e.stroke()}function Zn(e,t,n,i,s,r,h,v){const b=document.getElementById("notedis-text-size"),m=b?parseInt(b.value):24,f=Math.min(e,n),x=Math.min(t,i),c=Math.abs(n-e),u=Math.abs(i-t);if(c<30||u<20)return;const g=document.getElementById("notedis-text-input");g&&g.remove();const w=document.getElementById("notedis-text-checkmark");w&&w.remove();const p=f/h+r.left,S=x/v+r.top,q=c/h,R=u/v,B=document.createElement("div");B.id="notedis-text-input",B.contentEditable=!0,B.style.cssText=`
            position: fixed;
            left: ${p}px;
            top: ${S}px;
            width: ${q}px;
            min-height: ${R}px;
            max-height: none;
            padding: 8px;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
            font-size: ${m/h}px;
            font-weight: 600;
            line-height: 1.3;
            color: ${s};
            background: transparent;
            border: 2px dashed ${s};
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
        `,B.setAttribute("placeholder",a("textPlaceholder"));const $=document.createElement("button");$.id="notedis-text-checkmark",$.innerHTML=`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        `,$.style.cssText=`
            position: fixed;
            left: ${p+q-18}px;
            top: ${S-18}px;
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
        `,$.title=a("finalizeText"),$.addEventListener("mouseenter",()=>{$.style.transform="scale(1.1)"}),$.addEventListener("mouseleave",()=>{$.style.transform="scale(1)"}),document.body.appendChild(B),document.body.appendChild($);let X=!1;setTimeout(()=>{X=!0,B.focus()},100);const ce=()=>{if(!X)return;const M=B.innerText.trim();if(M){const ro=m*1.3,Te=document.createElement("canvas").getContext("2d");Te.font=`600 ${m}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif`;const ao=c-16,so=M.split(`
`);let Q=0;so.forEach(Y=>{if(!Y.trim()){Q++;return}const po=Y.split(/\s+/);let H="";for(const pe of po){const Ue=H?H+" "+pe:pe;Te.measureText(Ue).width>ao&&H?(Q++,H=pe):H=Ue}H&&Q++});const lo=Math.max(u,Q*ro+16),co={type:"text",x:f,y:x,width:c,height:lo,text:M,color:s,fontSize:m};d.annotations.push(co),$e();const ee=document.getElementById("notedis-annotation-canvas");if(ee){const Y=ee.getContext("2d");Y.clearRect(0,0,ee.width,ee.height),Y.drawImage(d.canvas,0,0),W(Y)}}B.remove(),$.remove()};$.addEventListener("click",M=>{M.stopPropagation(),X=!0,ce()}),B.addEventListener("keydown",M=>{M.key==="Enter"&&(M.ctrlKey||M.metaKey)?(M.preventDefault(),X=!0,ce()):M.key==="Escape"&&(B.remove(),$.remove())}),B.addEventListener("blur",()=>{X&&setTimeout(ce,100)})}function Qn(){if(confirm(a("clearConfirm"))){d.annotations=[],O=[];const e=document.getElementById("notedis-annotation-canvas"),t=e.getContext("2d");t.clearRect(0,0,e.width,e.height),t.drawImage(d.canvas,0,0)}}function $e(){O.push([...d.annotations]),O.length>20&&O.shift()}function Be(){if(d.annotations.length>0){d.annotations.pop();const e=document.getElementById("notedis-annotation-canvas"),t=e.getContext("2d");t.clearRect(0,0,e.width,e.height),t.drawImage(d.canvas,0,0),W(t)}}function J(){const e=document.getElementById("notedis-annotation-editor"),t=document.getElementById("notedis-annotation-canvas");if(t&&d){const n=t.getContext("2d");n.clearRect(0,0,t.width,t.height),n.drawImage(d.canvas,0,0),W(n),d.annotatedDataUrl=t.toDataURL("image/png");const i=l.querySelector("#notedis-screenshot-thumbnail");i&&(i.style.backgroundImage=`url(${d.annotatedDataUrl})`)}e&&document.body.removeChild(e)}async function eo(e){e.preventDefault();const t=e.target,n=new FormData(t),i=l.querySelector("#notedis-loading"),s=l.querySelector("#notedis-success"),r=l.querySelector("#notedis-error");t.style.display="none",i.style.display="block",s.style.display="none",r.style.display="none";try{let h=null;if(d)try{let c=d.originalDataUrl;if(d.annotations&&d.annotations.length>0)if(d.annotatedDataUrl)c=d.annotatedDataUrl;else{const u=document.createElement("canvas");u.width=d.width,u.height=d.height;const g=u.getContext("2d");g.drawImage(d.canvas,0,0),d.annotations.forEach(w=>{le(g,w)}),c=u.toDataURL("image/png")}h=c.split(",")[1]}catch(c){k("Screenshot processing failed:",c)}let v=null,b=null,m=null;if(I)try{const c=new FileReader;v=(await new Promise((u,g)=>{c.onload=w=>u(w.target.result),c.onerror=g,c.readAsDataURL(I)})).split(",")[1],b=I.name,m=I.type}catch(c){k("File upload processing failed:",c)}const f={site_key:y.siteKey,title:(n.get("title")||"").trim()||null,category:n.get("category")||"bug",priority:n.get("priority")||"low",message:n.get("message"),email:n.get("email")||null,url:C?C.url:window.location.href,page_title:C?C.title:document.title,viewport_width:C?C.viewport.width:window.innerWidth,viewport_height:C?C.viewport.height:window.innerHeight,user_agent:C?C.userAgent:navigator.userAgent,browser_info:C?C.browserInfo:null,timestamp:C?C.timestamp:new Date().toISOString(),screenshot_requested:!!d,capture_method:d?K:I?"upload":null,screenshot_base64:h,uploaded_file_base64:v,uploaded_file_name:b,uploaded_file_type:m},x=await fetch(`${y.apiUrl}/api/feedback`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(f)});if(x.ok)i.style.display="none",s.style.display="block",f.email&&qe(f.email),E(a("thanks"),"success"),setTimeout(()=>{D()},2e3);else{let c;try{c=await x.json(),k("Error response data:",c)}catch(u){throw console.error("Failed to parse error response:",u),new Error(a("submitFailed"))}if(c.error_type==="trial_expired"||c.error_type==="limit_exceeded"){k("Showing expired trial error UI"),i.style.display="none",Yn(c);return}throw new Error(c.message||a("submitFailed"))}}catch(h){console.error("Feedback submission error:",h),i.style.display="none",r.style.display="block",E(h.message||a("submitFailedConnection"),"error"),setTimeout(()=>{t.style.display="block",r.style.display="none"},3e3)}}let z={title:!0,category:!0,priority:!0},de="screen",F="pencil",Me=null,Z=!1,Pe=!1;function ze(){if(!Pe)return null;const e=document.createElement("a");return e.href="https://notedis.com/?utm_source=widget&utm_medium=referral",e.target="_blank",e.rel="noopener",e.setAttribute("data-notedis-branding",""),e.textContent="Powered by Notedis",e.style.cssText=`display:block;margin-top:12px;text-align:center;color:#6b7280;
            text-decoration:none;font:400 12px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;`,e}const Fe="notedis_email";function Ie(){try{return window.localStorage.getItem(Fe)||""}catch{return""}}function qe(e){try{window.localStorage.setItem(Fe,e)}catch{}}function to(e){const t=Ie(),n=e.querySelector("#notedis-email-field"),i=e.querySelector("#notedis-email-remembered");!t||!n||!i||(n.querySelector('input[name="email"]').value=t,n.style.display="none",i.style.display="block",e.querySelector("#notedis-email-remembered-address").textContent=t,e.querySelector("#notedis-change-email").addEventListener("click",()=>{i.style.display="none",n.style.display="block",n.querySelector('input[name="email"]').focus()}))}function no(e){const t=e.querySelector("#notedis-more-details");t&&t.addEventListener("invalid",()=>{t.open=!0},!0)}async function oo(){try{const e=await fetch(`${y.apiUrl}/api/site/status?site_key=${y.siteKey}`,{method:"GET",headers:{Accept:"application/json"}});if(e.ok){const t=await e.json();return t.fields&&(z={...z,...t.fields}),t.capture==="page"&&(de="page"),Object.prototype.hasOwnProperty.call(oe,t.icon)||Object.prototype.hasOwnProperty.call(ie,t.icon)?F=t.icon:t.icon==="custom"&&te(t.icon_url)&&(F="custom",Me=te(t.icon_url)),Z=t.pins===!0,Pe=t.branding===!0,t.labels&&typeof t.labels=="object"&&(T=t.labels),P=await Rn(Dn(t.language,t.fallback_language,Array.isArray(t.languages)?t.languages:[])),t.active===!0}return!1}catch(e){return console.error("Notedis: Failed to check site status:",e),!1}}async function io(){if(!await oo()){k("Widget disabled - site is inactive");return}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{ve(),se()}):(ve(),se()),window.addEventListener("hashchange",se)}window.notedisWidget={version:"1.0.0",config:y,open:A,close:D,pin:ke},io()}jn()})();
