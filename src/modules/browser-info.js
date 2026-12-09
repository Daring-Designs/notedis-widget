// Browser/device details for a ticket, enriched by ua-parser-js (MIT). A host
// that bundles the widget pre-loads ua-parser, so window.UAParser is already set
// and nothing is fetched; otherwise it loads from the host's own asset path,
// never a third-party CDN. getBrowserInfo() falls back to the raw user-agent
// string if it cannot load, so a host that ships neither still works.
//
// Built as a factory over the widget's config and logger so it holds no module
// state of its own.
export function createBrowserInfo({ config, debugLog }) {
  function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
      || window.innerWidth <= 768;
  }

  function loadUAParser() {
    return new Promise((resolve, reject) => {
      if (window.UAParser) {
        resolve(window.UAParser);
        return;
      }

      const script = document.createElement('script');
      script.src = config.uaParserUrl || `${config.assetBaseUrl}/js/vendor/ua-parser.min.js`;
      script.onload = () => {
        if (window.UAParser) {
          resolve(window.UAParser);
        } else {
          reject(new Error('UAParser loaded but not available'));
        }
      };
      script.onerror = () => reject(new Error('Failed to load UAParser'));
      document.head.appendChild(script);
    });
  }

  async function getBrowserInfo() {
    try {
      const UAParser = await loadUAParser();
      const parser = new UAParser();
      const result = parser.getResult();

      return {
        browser: {
          name: result.browser.name || null,
          version: result.browser.version || null,
          major: result.browser.major || null,
        },
        device: {
          model: result.device.model || null,
          type: result.device.type || null,
          vendor: result.device.vendor || null,
        },
        os: {
          name: result.os.name || null,
          version: result.os.version || null,
        },
        engine: {
          name: result.engine.name || null,
          version: result.engine.version || null,
        },
        cpu: {
          architecture: result.cpu.architecture || null,
        },
      };
    } catch (error) {
      debugLog('UAParser failed, falling back to basic user agent:', error.message);
      return {
        userAgent: navigator.userAgent,
      };
    }
  }

  return { isMobileDevice, getBrowserInfo };
}
