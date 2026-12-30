/* Wrap the existing analytics and AdSense notices into one bottom sheet.
   The original buttons and ids stay in place. analytics.js and ads.js are unchanged. */
(function () {
  function sheet() {
    var node = document.querySelector(".consent-sheet");
    if (node) return node;
    node = document.createElement("div");
    node.className = "consent-sheet";
    node.setAttribute("role", "region");
    node.setAttribute("aria-label", "Privacy choices");
    document.body.appendChild(node);
    return node;
  }

  function shorten(root) {
    if (!root || root.getAttribute("data-compact") === "1") return;
    root.setAttribute("data-compact", "1");
    if (root.classList.contains("ads-notice")) {
      var adsText = root.querySelector("p");
      if (adsText) adsText.innerHTML = 'Google AdSense may use cookies. <a href="/privacy.html">Privacy</a> · <a href="https://adssettings.google.com/">Ad settings</a>';
    }
    if (root.classList.contains("analytics-choice")) {
      var title = root.querySelector("#analytics-choice-title");
      var text = root.querySelector("#analytics-choice-text");
      var allow = root.querySelector("#analytics-allow");
      var reject = root.querySelector("#analytics-reject");
      if (title) title.textContent = "Analytics";
      if (text) text.innerHTML = 'Optional. Loads only if you allow it. <a href="/privacy.html">Privacy</a>';
      if (allow) allow.textContent = "Allow";
      if (reject) reject.textContent = "Reject";
    }
  }

  function sync() {
    var analytics = document.querySelector(".analytics-choice");
    var ads = document.querySelector(".ads-notice");
    var node = document.querySelector(".consent-sheet");
    if (!analytics && !ads) {
      if (node) node.remove();
      document.body.classList.remove("has-consent-sheet");
      return;
    }
    node = sheet();
    document.body.classList.add("has-consent-sheet");
    if (ads) {
      shorten(ads);
      if (ads.parentNode !== node) node.appendChild(ads);
    }
    if (analytics) {
      shorten(analytics);
      if (analytics.parentNode !== node) node.appendChild(analytics);
    }
  }

  var observer = new MutationObserver(sync);
  function start() {
    observer.observe(document.body, { childList: true, subtree: true });
    sync();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
