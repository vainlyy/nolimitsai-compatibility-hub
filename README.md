# NoLimitsAI — OpenAI-Compatible Provider & Setup Hub

A **standalone, static** compatibility hub for the NoLimitsAI OpenAI-compatible API.
It has **no dependencies**, needs **no build step**, and runs directly from the local
filesystem (`file://`). It does not deploy, post, phone home, or store any data.

> **Operated by NoLimitsAI** (the commercial provider of the API described here).
> This is an **independent, unofficial** hub. OpenCode, Codex, Claude Code, Cursor,
> Cline, Roo Code, Continue, Open WebUI, LibreChat and SillyTavern are trademarks of
> their respective owners; this hub is not affiliated with, endorsed by, or official
> property of any of them. Product names are used only to describe compatibility.
> Inclusion of NoLimitsAI in this data reflects a commercial interest, not independent
> endorsement.

---

## What's inside

| File | Purpose |
|---|---|
| `index.html` | Semantic, accessible page. Holds the static compliance-critical content (header, operated-by disclosure, safety callout, the four primary deep links) and containers that `app.js` fills. |
| `styles.css` | Dependency-free, responsive, high-contrast styling with focus styles and `prefers-reduced-motion` support. |
| `app.js` | Classic-script IIFE (no ES modules) that reads `window.NLHUB` and renders every data-driven section, plus the interactive model explorer. |
| `data.js` | The dataset, generated deterministically from the captured sources. Sets `window.NLHUB`. |
| `README.md` | This file. |

Open `index.html` in any modern browser. Because the scripts are **classic** (not
`type="module"`) and there are **no `fetch`/XHR calls**, the page works from `file://`
without a local server.

---

## Data sources & provenance

The hub is built **only** from captured first-party NoLimitsAI sources. Nothing is
inferred beyond them.

- `../../data/graph.json` — normalized model catalog (derived from `models.json`)
- `../../data/sources/llms-full.txt` — full first-party reference
- `../../data/sources/openapi.json` — inference API specification

Source catalog SHA-256 (from `graph.json`): `ce7e7c24e98435c81dc1893b51f333f695b14adb3b6b95f84e24fada59df6944`.
Generated: 2026-12-23.

**Fidelity rules honored:**
- Capability labels (**streaming / tools / vision**) are preserved **verbatim** from source:
  `tools` is `supported` or `unverified`; `vision` is `unsupported`; `streaming` is `supported`.
- Unknown values remain `null` (e.g. `kimi-k3.1-pro-abliterated` has no published context window;
  it renders as "not published").
- Every model carries the routes `api`, `cli`, `web_chat` exactly as the source records them.
- Endpoint overview is limited to **captured first-party facts** from `openapi.json` and
  `llms-full.txt` — no speculative endpoints.
- Setup-card steps come **only** from the captured source. Where a tool is not broken out
  in the source (Roo, Continue, Open WebUI, LibreChat, SillyTavern), the card says so and
  points to the official guides instead of inventing steps. Each card is badged
  *Documented in source* / *Partially covered* / *General compatibility only*.

---

## Safety callout (on the page)

**Never publish or commit your API key.** Create the key yourself in the dashboard API
tab; keep it out of code, git commits, screenshots, public channels and shared config
files; set it in your local shell or secret manager (e.g. `NOLIMITSAI_API_KEY`) and
reference it via an environment variable; revoke and rotate it if it leaks.

---

## Deep links

Primary links (also present statically in the page header):

- Docs — https://nolimitsai.net/docs
- Guides — https://nolimitsai.net/guides
- Academy — https://nolimitsai.net/academy
- llms.txt — https://nolimitsai.net/llms.txt

Additional first-party resources (models directory, machine catalog, inference spec,
full reference, live health, pricing, sign up, privacy, terms) are listed in the
"Official resources" section.

`/guides` and `/llms.txt` appear in the captured sources. `/docs` and `/academy` were
confirmed to exist by a passive GET against the live first-party site during the build;
they are linked as instructed.

---

## Accessibility & responsiveness

- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1`, logical heading order.
- Skip link, visible `:focus-visible` outlines, `aria-live` result count, `aria-pressed`
  route toggles, labelled form controls, `aria-labelledby` on dynamic regions.
- Responsive grid layouts down to small screens; horizontally scrollable endpoint table
  with a focusable scroll region.
- `prefers-reduced-motion` disables smooth scrolling and transitions.
- `<noscript>` fallbacks keep the essentials (base URL, key-safety reminder, primary
  links) available without JavaScript.

---

## Self-check

These checks were run during the build and can be re-run. They are deterministic and
need no network.

### 1. Dataset integrity (`data.js`)

The object assigned to `window.NLHUB` is valid and faithful to the source:

```sh
cd satellites/compatibility-hub
python3 - <<'PY'
import json
t=open('data.js').read()
d=json.loads(t[t.index('window.NLHUB =')+len('window.NLHUB ='):t.rindex(';')])
assert len(d['models'])==49
assert all(set(m['routes'])=={'api','cli','web_chat'} for m in d['models'])
assert all(m['streaming']=='supported' for m in d['models'])
assert all(m['vision']=='unsupported' for m in d['models'])
assert {m['tools'] for m in d['models']} <= {'supported','unverified'}
assert sum(1 for m in d['models'] if m['tools']=='supported')==2
assert sum(1 for m in d['models'] if m['uncensored'])==8
assert sum(1 for m in d['models'] if m['zdr'])==1
assert any(m['contextTokens'] is None for m in d['models'])
assert len(d['endpoints'])==6 and len(d['setupGroups'])==6 and len(d['deepLinks'])==13
print("data.js integrity: OK")
PY
```

Expected: `data.js integrity: OK`.

### 2. HTML wiring (`index.html` ↔ `app.js`)

Every DOM id `app.js` references exists in `index.html`; scripts are classic (no
`type="module"`) and assets are referenced relatively (no `file://` paths):

```sh
cd satellites/compatibility-hub
python3 - <<'PY'
import re
html=open('index.html').read(); app=open('app.js').read()
ids=set(re.findall(r'id="([^"]+)"', html))
refs=set(re.findall(r'getElementById\(["\']([^"\']+)["\']\)', app))
refs|=set(re.findall(r'\$\(["\']#([A-Za-z0-9_-]+)["\']', app))
missing=[r for r in refs if r not in ids]
assert not missing, missing
assert 'src="data.js"' in html and 'src="app.js"' in html
assert 'type="module"' not in html
assets=re.findall(r'(?:src|href)="([^"]+)"', html)
assert not any(a.startswith('file://') for a in assets), assets
print("HTML wiring: OK")
PY
```

Expected: `HTML wiring: OK`.

### 3. Behavior (`app.js` actually renders and filters) — verified

`app.js` was executed against a minimal DOM shim in JavaScriptCore (`jsc`) and every
assertion passed:

- universal facts render (7 `<dt>` + 7 `<dd>` = 14 rows);
- 6 endpoint rows and 5 endpoint behavior notes;
- 6 setup cards; 13 deep links;
- **49 model cards**, with count text `Showing 49 of 49 models.`;
- the "Tools supported" filter yields **2** (`glm-5.3-abliterated`, `deepseek-v4.1-flash`);
- reset returns to **49**; family `claude` yields **12**; an exact-id search
  (`glm-5.3-abliterated`) yields **1**;
- selecting a route chip keeps **49** (faithful — every model carries all three routes)
  and toggles `aria-pressed`.

The DOM-shim harness was a throwaway test file (not a deliverable); recreate it by
reading `data.js` and `app.js` into a `jsc` run with a minimal `document`/`window` shim
if you want to re-execute these assertions.

### 4. Live browser render — verified

The page was opened in the operator's external Google Chrome from a `file://` URL and
inspected (Chrome must allow "JavaScript from Apple Events"):

- `location.href` is the local `file://` path; `<script src>` = `["data.js","app.js"]`
  and stylesheet = `["styles.css"]` (all relative — confirms `file://` compatibility);
- `document.readyState === "complete"`; title and `h1` correct;
- **49 model cards**, first ID `gpt-6-astra`, last ID `gemini-4-argon`;
- first card capability labels read `["supported","unverified","unsupported",
  "400,000 tokens"]` — streaming/tools/vision exactly as the source records them;
- 6 setup cards, 13 deep links, 6 endpoint rows, 3 route chips, 10 family options;
- safety callout and operated-by disclosure present; no script errors.

(The test tab was closed afterward; the operator's existing tabs were left untouched.)

---

## Constraints honored

- Built only inside `satellites/compatibility-hub/`; nothing elsewhere was edited.
- No packages installed, nothing deployed, nothing posted.
- No dependencies; works from `file://`.
- Public facts come only from the dated, captured first-party sources; unknowns stay `null`;
  capability labels keep verified vs. unverified status.
- Operated-by / commercial-interest disclosure is visible; no fake official affiliation.