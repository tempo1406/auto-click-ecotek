// This script runs in the page context (main world)
// It hooks console.log to detect auto_next_slide = false

(function () {
  let NEXT_BUTTON_SELECTOR = "#next-slide-button";
  let CLICK_DELAY = 5000;
  let hasClicked = false;
  const originalLog = console.log;

  // Request config from content script
  window.addEventListener("__AUTO_CLICK_CONFIG__", (event) => {
    NEXT_BUTTON_SELECTOR = event.detail.buttonSelector;
    CLICK_DELAY = event.detail.clickDelay;
    originalLog("[Auto Click] Config received:", event.detail);
  });

  // Trigger config request
  window.dispatchEvent(new Event("__AUTO_CLICK_REQUEST_CONFIG__"));

  console.log(
    "[Auto Click] Console.log hook installed in page context - waiting for auto_next_slide message..."
  );

  console.log = function (...args) {
    try {
      const hasDisableMsg = args.some((arg) => {
        if (typeof arg !== "string") return false;
        const text = arg.toLowerCase();
        return (
          text.includes("auto_next_slide = false") ||
          text.includes("auto next is disabled by company setting") ||
          text.includes("auto_next_slide=false")
        );
      });

      if (hasDisableMsg && !hasClicked) {
        originalLog(
          "[Auto Click] Detected auto_next_slide = false → Will click button after",
          CLICK_DELAY,
          "ms"
        );

        setTimeout(() => {
          if (hasClicked) {
            originalLog("[Auto Click] Already clicked, skipping");
            return;
          }

          const btn = document.querySelector(NEXT_BUTTON_SELECTOR);
          if (btn && !btn.classList.contains("disabled")) {
            originalLog("[Auto Click] Clicking button:", btn);
            btn.click();
            hasClicked = true;
            originalLog("[Auto Click] Button clicked successfully!");
          } else {
            originalLog("[Auto Click] Button not found or disabled");
          }
        }, CLICK_DELAY);
      }
    } catch (e) {
      originalLog("[Auto Click] Error in console.log hook:", e);
    }

    return originalLog.apply(this, args);
  };
})();
