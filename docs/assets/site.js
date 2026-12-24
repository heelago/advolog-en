/* Advolog — shared site behavior: the "Aa" larger-text toggle (landing-notes
   accessibility item), copy buttons, mail and repository links.
   No theme toggle: the design brief's dark sections are locked, one look for everyone.
   No network requests; localStorage only for the larger-text toggle. */
(function(){
  // ---- Launch wiring (single place to flip at publish) ----
  // REPO_URL: the public GitHub repository URL, set at Phase 6 launch (null = pre-launch).
  // CONTACT_EMAIL: the shared h2eapps.com contact mailbox (Heela's choice,
  //   2026-12-23: one address on all her sites). It replaces the
  //   advolog@ alias of the same mailbox. If delivery breaks, set back to
  //   null so the honest placeholder tag returns.
  // COFFEE_URL: quiet footer support link; null keeps the line hidden until confirmed.
  window.ADV = { REPO_URL: "https://github.com/heelago/advolog-en", CONTACT_EMAIL: "contact@h2eapps.com", COFFEE_URL: "https://buymeacoffee.com/h2eapps" };

  var doc = document.documentElement;

  var scale = null;
  try { scale = localStorage.getItem("adv-scale"); } catch(e){}
  if (scale === "big") doc.setAttribute("data-scale","big");

  window.addEventListener("DOMContentLoaded", function(){
    var sb = document.getElementById("scaleBtn");
    if (sb){
      syncScale();
      sb.addEventListener("click", function(){
        var big = doc.getAttribute("data-scale") === "big";
        if (big) doc.removeAttribute("data-scale"); else doc.setAttribute("data-scale","big");
        try { localStorage.setItem("adv-scale", big ? "normal" : "big"); } catch(e){}
        syncScale();
      });
    }
    function syncScale(){
      var big = doc.getAttribute("data-scale") === "big";
      sb.setAttribute("aria-pressed", big ? "true" : "false");
      sb.title = big ? "Regular text" : "Larger text";
    }

    document.querySelectorAll("[data-copy]").forEach(function(btn){
      btn.addEventListener("click", function(){
        var src = document.querySelector(btn.getAttribute("data-copy"));
        if (!src) return;
        var text = src.value !== undefined && src.tagName === "TEXTAREA" ? src.value : src.textContent.trim();
        copyText(text, btn);
      });
    });

    // Start buttons: the launcher text rides in ?q=, read at click time.
    // With scripts off the link opens an empty new chat and the visible prompt is still there to copy.
    document.querySelectorAll("[data-launch]").forEach(function(a){
      var base = a.getAttribute("href");
      function prime(){
        var src = document.getElementById("launchEn");
        if (src) a.href = base + "?q=" + encodeURIComponent(src.textContent.trim());
      }
      ["click", "auxclick", "contextmenu"].forEach(function(ev){ a.addEventListener(ev, prime); });
    });

    // Email routes: real mailto once ADV.CONTACT_EMAIL is set; honest pending tag until then.
    function pendingize(a, note){
      var wrap = document.createElement("span");
      var label = document.createElement("span");
      while (a.firstChild) label.appendChild(a.firstChild);
      var s = document.createElement("span");
      s.className = "tag";
      s.style.marginInlineStart = "6px";
      s.textContent = note;
      wrap.appendChild(label); wrap.appendChild(s);
      a.replaceWith(wrap);
    }
    document.querySelectorAll("[data-mailto]").forEach(function(a){
      if (window.ADV.CONTACT_EMAIL){
        a.href = "mailto:" + window.ADV.CONTACT_EMAIL + "?subject=" + encodeURIComponent(a.getAttribute("data-mailto"));
      } else pendingize(a, "address arrives at launch");
    });
    // GitHub links: pre-launch tag until ADV.REPO_URL is set.
    document.querySelectorAll("[data-repo]").forEach(function(a){
      if (window.ADV.REPO_URL){ a.href = window.ADV.REPO_URL + (a.getAttribute("data-repo") || ""); }
      else pendingize(a, "arrives when the repo opens");
    });
    // Coffee link: hidden until confirmed.
    document.querySelectorAll("[data-coffee]").forEach(function(a){
      if (window.ADV.COFFEE_URL){ a.href = window.ADV.COFFEE_URL; a.target = "_blank"; a.rel = "noopener"; }
      else (a.closest("p") || a).style.display = "none";
    });
  });

  function copyText(text, btn){
    function done(ok){
      toast(ok);
      if (btn){
        var prev = btn.innerHTML;
        btn.textContent = ok ? "Copied" : "Select and copy manually";
        setTimeout(function(){ btn.innerHTML = prev; }, 2200);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){done(true);}, function(){ fallback(); });
    } else fallback();
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position="fixed"; ta.style.opacity="0";
      document.body.appendChild(ta); ta.focus(); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch(e){}
      document.body.removeChild(ta);
      done(ok);
    }
  }
  window.advCopy = copyText;

  var toastTimer;
  function toast(ok){
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = ok ? "Copied to clipboard" : "Copy blocked — select and copy manually";
    t.style.opacity = "1";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ t.style.opacity = "0"; }, 2400);
  }
})();
