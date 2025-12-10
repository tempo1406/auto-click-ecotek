// ============================================
// CONFIGURATION - EDIT THESE SELECTORS
// ============================================

// CSS selector for the button to click when timer reaches 0
// HOW TO FIND: Right-click button → Inspect → Copy → Copy selector
const NEXT_BUTTON_SELECTOR = "#next-slide-button";

// Delay before clicking button (milliseconds)
const CLICK_DELAY = 5000; // 5 seconds

// ============================================
// MAIN LOGIC - DO NOT EDIT BELOW
// ============================================

console.log("[Auto Click] Extension initialized");
console.log("[Auto Click] Button selector:", NEXT_BUTTON_SELECTOR);
console.log("[Auto Click] Click delay:", CLICK_DELAY, "ms");

// Pass config to page context via custom event
window.addEventListener("__AUTO_CLICK_REQUEST_CONFIG__", () => {
  window.dispatchEvent(
    new CustomEvent("__AUTO_CLICK_CONFIG__", {
      detail: {
        buttonSelector: NEXT_BUTTON_SELECTOR,
        clickDelay: CLICK_DELAY,
      },
    })
  );
});

// Inject the main script file
const mainScript = document.createElement("script");
mainScript.src = chrome.runtime.getURL("inject.js");
(document.head || document.documentElement).appendChild(mainScript);

console.log("[Auto Click] Injecting script into page context...");
