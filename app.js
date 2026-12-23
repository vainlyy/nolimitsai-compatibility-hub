/* =====================================================================
   app.js — NoLimitsAI OpenAI-Compatible Provider & Setup Hub
   Classic script (no ES modules) so the page works from file://.
   Reads the dataset from window.NLHUB (data.js) and renders the DOM.
   No network calls, no dependencies, no data storage.
   ===================================================================== */
(function () {
  "use strict";

  var DATA = window.NLHUB;

  /* ---------- tiny DOM + escaping helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, props, children) {
    var node = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      if (k === "class") { node.className = props[k]; }
      else if (k === "text") { node.textContent = props[k]; }
      else if (k === "html") { node.innerHTML = props[k]; }
      else if (k.slice(0, 2) === "on" && typeof props[k] === "function") {
        node.addEventListener(k.slice(2), props[k]);
      } else if (props[k] !== null && props[k] !== undefined && props[k] !== false) {
        node.setAttribute(k, props[k]);
      }
    });
    (children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function clear(node) { while (node.firstChild) { node.removeChild(node.firstChild); } }

  /* ---------- graceful failure if dataset missing ---------- */
  if (!DATA || !DATA.models) {
    var main = document.getElementById("main");
    if (main) {
      main.appendChild(el("p", {
        class: "fallback",
        text: "Dataset (data.js) did not load. Open the official guides at https://nolimitsai.net/guides for authoritative setup steps."
      }));
    }
    return;
  }

  /* =====================================================================
     1. Universal connection facts
     ===================================================================== */
  (function renderFacts() {
    var host = $("#universal-facts");
    if (!host) return;
    clear(host);
    (DATA.universalFacts || []).forEach(function (f) {
      host.appendChild(el("dt", { text: f.label }));
      host.appendChild(el("dd", { text: f.value }));
    });
  })();

  /* =====================================================================
     2. Endpoint overview (captured first-party facts only)
     ===================================================================== */
  (function renderEndpoints() {
    var body = $("#endpoint-body");
    var factsHost = $("#endpoint-facts");
    if (body) {
      clear(body);
      (DATA.endpoints || []).forEach(function (ep) {
        var methodClass = ep.method.toLowerCase();
        var summaryCell = el("td");
        summaryCell.appendChild(el("div", { text: ep.summary }));
        if (ep.notes && ep.notes.length) {
          var ul = el("ul", { class: "ep-notes" });
          ep.notes.forEach(function (n) { ul.appendChild(el("li", { text: n })); });
          summaryCell.appendChild(ul);
        }
        var tr = el("tr", {}, [
          el("td", {}, [el("span", { class: "method " + methodClass, text: ep.method })]),
          el("td", { class: "path-cell", html: "<code>" + esc(ep.path) + "</code>" }),
          summaryCell,
          el("td", { text: ep.auth })
        ]);
        body.appendChild(tr);
      });
    }
    if (factsHost) {
      clear(factsHost);
      (DATA.endpointFacts || []).forEach(function (f) {
        factsHost.appendChild(el("li", { text: f }));
      });
    }
  })();

  /* =====================================================================
     3. Setup cards (steps limited to source)
     ===================================================================== */
  (function renderSetup() {
    var host = $("#setup-cards");
    if (!host) return;
    clear(host);
    var badgeLabel = { source: "Documented in source", partial: "Partially covered", general: "General compatibility only" };

    (DATA.setupGroups || []).forEach(function (g) {
      var card = el("article", { class: "card", "aria-labelledby": "setup-" + g.id });

      var head = el("div", { class: "card-head" }, [
        el("h3", { id: "setup-" + g.id, text: g.title })
      ]);
      if (g.coverage) {
        head.appendChild(el("span", {
          class: "badge " + g.coverage,
          text: badgeLabel[g.coverage] || g.coverage,
          title: g.coverage === "source" ? "Steps come from the captured NoLimitsAI source."
            : g.coverage === "partial" ? "Only part of this card is broken out in the captured source."
            : "Not broken out in the captured source; uses universal OpenAI-compatible facts."
        }));
      }
      card.appendChild(head);
      card.appendChild(el("p", { class: "category", text: g.category || "" }));

      if (g.endpoint) {
        card.appendChild(el("p", { class: "endpoint", html: "<strong>Endpoint:</strong> " + esc(g.endpoint) }));
      }

      if (g.steps && g.steps.length) {
        var ol = el("ol", { class: "steps" });
        g.steps.forEach(function (s) {
          var li = el("li");
          li.appendChild(el("p", { class: "step-title", text: s.title }));
          if (s.body) li.appendChild(el("p", { class: "step-body", text: s.body }));
          if (s.code) li.appendChild(el("pre", {}, [el("code", { text: s.code })]));
          ol.appendChild(li);
        });
        card.appendChild(ol);
      }

      if (g.note) card.appendChild(el("p", { class: "note", text: g.note }));

      if (g.guideUrl) {
        card.appendChild(el("a", {
          class: "guide-link", href: g.guideUrl, rel: "noopener",
          target: "_blank", text: "Open the official guide ↗"
        }));
      }

      host.appendChild(card);
    });
  })();

  /* =====================================================================
     4. Deep links (official resources)
     ===================================================================== */
  (function renderDeepLinks() {
    var host = $("#deep-links");
    if (!host) return;
    clear(host);
    (DATA.deepLinks || []).forEach(function (d) {
      var li = el("li", d.primary ? { class: "primary" } : {});
      li.appendChild(el("a", { href: d.url, rel: "noopener", target: "_blank" }, [
        el("span", { class: "ll-label", text: d.label }),
        el("span", { class: "ll-note", text: d.note || "" }),
        el("span", { class: "ll-url", text: d.url })
      ]));
      host.appendChild(li);
    });
  })();

  /* =====================================================================
     5. Model explorer (filters + results)
     ===================================================================== */
  (function renderModels() {
    var resultsHost = $("#model-results");
    var countHost = $("#model-count");
    var routeHost = $("#route-filters");
    var familySel = $("#family-filter");
    var toolsChk = $("#cap-tools");
    var uncensoredChk = $("#cap-uncensored");
    var zdrChk = $("#cap-zdr");
    var searchInput = $("#model-search");
    var resetBtn = $("#reset-filters");
    if (!resultsHost) return;

    var state = { routes: [], family: "", tools: false, uncensored: false, zdr: false, q: "" };

    /* --- route filter chips (from source route list) --- */
    if (routeHost) {
      clear(routeHost);
      (DATA.routes || []).forEach(function (r) {
        var btn = el("button", {
          type: "button",
          class: "chip route-chip",
          "aria-pressed": "false",
          "data-route": r,
          text: r
        });
        btn.addEventListener("click", function () {
          var pressed = btn.getAttribute("aria-pressed") === "true";
          btn.setAttribute("aria-pressed", pressed ? "false" : "true");
          btn.classList.toggle("is-active", !pressed);
          if (pressed) {
            state.routes = state.routes.filter(function (x) { return x !== r; });
          } else {
            state.routes.push(r);
          }
          render();
        });
        routeHost.appendChild(btn);
      });
    }

    /* --- family select options --- */
    if (familySel) {
      (DATA.families || []).forEach(function (f) {
        var opt = el("option", { value: f.key, text: f.label });
        familySel.appendChild(opt);
      });
      familySel.addEventListener("change", function () {
        state.family = familySel.value;
        render();
      });
    }

    function wireCheck(chk, key) {
      if (!chk) return;
      chk.addEventListener("change", function () { state[key] = chk.checked; render(); });
    }
    wireCheck(toolsChk, "tools");
    wireCheck(uncensoredChk, "uncensored");
    wireCheck(zdrChk, "zdr");

    if (searchInput) {
      searchInput.addEventListener("input", function () { state.q = searchInput.value.trim().toLowerCase(); render(); });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state = { routes: [], family: "", tools: false, uncensored: false, zdr: false, q: "" };
        if (routeHost) {
          routeHost.querySelectorAll(".route-chip").forEach(function (b) {
            b.setAttribute("aria-pressed", "false");
            b.classList.remove("is-active");
          });
        }
        if (familySel) familySel.value = "";
        [toolsChk, uncensoredChk, zdrChk].forEach(function (c) { if (c) c.checked = false; });
        if (searchInput) searchInput.value = "";
        render();
      });
    }

    function capClass(value) {
      if (value === "supported") return "cap-supported";
      if (value === "unverified") return "cap-unverified";
      if (value === "unsupported") return "cap-unsupported";
      return "";
    }

    function matches(m) {
      // Route: model must include every selected route (AND semantics)
      if (state.routes.length) {
        for (var i = 0; i < state.routes.length; i++) {
          if (m.routes.indexOf(state.routes[i]) === -1) return false;
        }
      }
      if (state.family && m.family !== state.family) return false;
      if (state.tools && m.tools !== "supported") return false;
      if (state.uncensored && !m.uncensored) return false;
      if (state.zdr && !m.zdr) return false;
      if (state.q) {
        var hay = (m.id + " " + m.name).toLowerCase();
        if (hay.indexOf(state.q) === -1) return false;
      }
      return true;
    }

    function priceText(m) {
      if (!m.base) return "";
      var b = m.base;
      function fmt(n) { return (n === null || n === undefined) ? "n/a" : n; }
      return "Base tier — input $" + fmt(b.input) + " · cached input $" + fmt(b.cachedInput) +
        " · output $" + fmt(b.output) + " per million " + (b.currency || "USD") +
        ". Higher prompt sizes may raise rates; see the pricing page.";
    }

    function modelCard(m) {
      var card = el("article", { class: "model-card", "aria-labelledby": "mid-" + m.id });
      card.appendChild(el("h3", { id: "mid-" + m.id, text: m.name }));
      card.appendChild(el("p", { class: "model-id", text: m.id }));

      var flags = el("div", { class: "model-flags" });
      (m.routes || []).forEach(function (r) {
        flags.appendChild(el("span", { class: "flag", text: r }));
      });
      if (m.uncensored) flags.appendChild(el("span", { class: "flag uncensored", text: "uncensored" }));
      if (m.zdr) flags.appendChild(el("span", { class: "flag zdr", text: "ZDR" }));
      card.appendChild(flags);

      var caps = el("dl", { class: "caps" });
      function capRow(label, value) {
        caps.appendChild(el("dt", { text: label }));
        caps.appendChild(el("dd", { class: capClass(value), text: value }));
      }
      capRow("Streaming", m.streaming);
      capRow("Tools", m.tools);
      capRow("Vision", m.vision);
      caps.appendChild(el("dt", { text: "Context" }));
      caps.appendChild(el("dd", { text: m.contextTokens == null ? "not published" : m.contextTokens.toLocaleString() + " tokens" }));
      card.appendChild(caps);

      card.appendChild(el("p", { class: "price", html: esc(priceText(m)) }));

      card.appendChild(el("a", {
        class: "model-link", href: "https://nolimitsai.net/models/" + encodeURIComponent(m.id),
        rel: "noopener", target: "_blank", text: "Model directory page ↗"
      }));
      return card;
    }

    function render() {
      var list = (DATA.models || []).filter(matches);
      clear(resultsHost);
      if (!list.length) {
        resultsHost.appendChild(el("p", { class: "empty-state", text: "No models match these filters. Try resetting." }));
      } else {
        var frag = document.createDocumentFragment();
        list.forEach(function (m) { frag.appendChild(modelCard(m)); });
        resultsHost.appendChild(frag);
      }
      if (countHost) {
        countHost.textContent = "Showing " + list.length + " of " + (DATA.models || []).length + " models.";
      }
    }

    render();
  })();

})();