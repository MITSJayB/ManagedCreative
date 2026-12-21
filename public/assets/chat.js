// Live chat (Zoho SalesIQ), loaded only after the visitor accepts cookies.
window.SITE_CONSENT={key:"mcreative-cookie-consent",policy:"https://managedtech.group/cookie-policy/",accent:"#6C4BFF",accentHover:"#5a3be6",accentText:"#ffffff",load:function(){
  window.$zoho=window.$zoho||{};$zoho.salesiq=$zoho.salesiq||{};
  $zoho.salesiq.ready=function(){try{$zoho.salesiq.visitor.info({"Website":"Managed Creative"})}catch(e){}};
  var s=document.createElement("script");s.id="zsiqscript";s.defer=true;s.src="https://salesiq.zohopublic.uk/widget?wc=47804114c42f5a3db99274885cbc3e354e06ae3738ca0c7ea6121cf440b60264ace7de4feff923b48fc1ca1f5f21e538";document.body.appendChild(s);
}};
// One cookie banner for the site. Live chat (Zoho SalesIQ), analytics (Google, Zoho PageSense)
// only load after the visitor clicks Accept. The choice is remembered in localStorage.
// Same look as the banner on managedtech.group. Configure with window.SITE_CONSENT before this script:
//   { key, policy, accent, accentHover, accentText, load: function () {...} }
(function () {
  var C = window.SITE_CONSENT || {};
  var KEY = C.key || "site-cookie-consent";
  var loaded = false;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function load() { if (loaded || typeof C.load !== "function") return; loaded = true; try { C.load(); } catch (e) {} }

  var css =
    ".ck-banner{position:fixed;left:16px;bottom:16px;z-index:2147483001;max-width:440px;background:#fff;color:#1f2628;" +
    "border:1px solid rgba(0,0,31,.1);border-radius:16px;box-shadow:0 12px 40px rgba(0,0,31,.18);padding:20px 22px;" +
    "font:400 15px/1.55 system-ui,-apple-system,'Segoe UI',sans-serif}" +
    ".ck-banner[hidden]{display:none}" +
    ".ck-banner p{margin:0 0 14px;color:#4d5866}" +
    ".ck-banner a{color:inherit;text-decoration:underline}" +
    ".ck-actions{display:flex;gap:10px}" +
    ".ck-actions button{flex:1;min-height:46px;padding:10px 18px;border-radius:999px;font:600 15px/1.2 system-ui,-apple-system,'Segoe UI',sans-serif;cursor:pointer;border:2px solid var(--ck-accent);transition:background .15s,border-color .15s}" +
    ".ck-accept{background:var(--ck-accent);color:var(--ck-accent-text)}" +
    ".ck-accept:hover{background:var(--ck-accent-hover);border-color:var(--ck-accent-hover)}" +
    ".ck-reject{background:#fff;color:#1f2628;border-color:rgba(0,0,31,.16)!important}" +
    ".ck-reject:hover{background:#f3f6f8;border-color:#1f2628!important}" +
    ".ck-actions button:focus-visible{outline:3px solid var(--ck-accent);outline-offset:3px}" +
    "@media (max-width:480px){.ck-banner{left:8px;right:8px;bottom:8px;max-width:none}}";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var b = document.createElement("div");
  b.className = "ck-banner";
  b.setAttribute("role", "region");
  b.setAttribute("aria-label", "Cookie choices");
  b.hidden = true;
  b.style.setProperty("--ck-accent", C.accent || "#1f6fb2");
  b.style.setProperty("--ck-accent-hover", C.accentHover || C.accent || "#155690");
  b.style.setProperty("--ck-accent-text", C.accentText || "#fff");
  b.innerHTML =
    "<p>We\u2019d like to use cookies for our live chat and to understand how visitors use this site. Read our " +
    '<a href="' + (C.policy || "https://managedtech.group/cookie-policy/") + '">Cookie Policy</a>.</p>' +
    '<div class="ck-actions"><button type="button" class="ck-accept">Accept</button>' +
    '<button type="button" class="ck-reject">Reject</button></div>';

  function show() { b.hidden = false; b.querySelector("button").focus(); }
  function init() {
    document.body.appendChild(b);
    b.querySelector(".ck-accept").addEventListener("click", function () { set("accepted"); b.hidden = true; load(); });
    b.querySelector(".ck-reject").addEventListener("click", function () {
      var had = get() === "accepted";
      set("rejected"); b.hidden = true;
      if (had) location.reload(); // stop anything that was already running
    });
    document.querySelectorAll("[data-cookie-settings]").forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); show(); });
    });
    var choice = get();
    if (choice === "accepted") load();
    else if (!choice) b.hidden = false;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
