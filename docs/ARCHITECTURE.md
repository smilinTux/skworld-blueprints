# Architecture — skworld-blueprints (Forgeprint)

skworld-blueprints is a **content + static-site repo**, not a running service. It does
two jobs:

1. **Curate blueprints** — self-contained markdown documents that are precise enough for
   an LLM (or a [skcapstone](https://skworld.io) agent) to *forge* the real artifact:
   working, tested software, or a brand-new agent soul.
2. **Publish them** — ship the repo to GitHub Pages as the
   [blueprints.skworld.io](https://blueprints.skworld.io) subdomain (brand: **Forgeprint**),
   using the shared SKWorld Hugo config + theme.

There is no application code and no server. The "architecture" is the *blueprint
convention* plus the *publish pipeline*.

---

## What a blueprint is

A blueprint is **a prompt you can build from**. Two kinds live here today:

### 1. Software blueprint (e.g. `code2prompt.md`)

A buildable spec, structured so an LLM can generate the whole project. The reference
sections, grounded in `blueprints/code2prompt.md`:

| Section | Purpose |
|---|---|
| Overview / Purpose | one-line "what + why" |
| Architecture | the project directory tree |
| Tech Stack | component → technology → purpose table |
| Core Features | each feature with illustrative code |
| Specifications | CLI interface + config-file schema |
| Installation / Usage | copy-paste commands + real examples |
| Testing / Performance | how to verify + expected envelope |
| Security / License | constraints + licensing |
| Footer | **Tier** (e.g. *SKForge Tier 2*) + **Category** + generated-date |

### 2. Soul / standards blueprint (`SOUL-FRAMEWORK.md`, `claude.md`)

Templates for the *agent* side of SKWorld rather than software. `SOUL-FRAMEWORK.md`
defines the canonical **three pillars** of an agent soul plus a creation checklist;
`claude.md` is the companion coding-standards / known-mistakes / constraints template
(the file an agent keeps next to its `SOUL.md`).

```mermaid
flowchart TD
    SOUL["SOUL.md<br/>identity · voice · the promise"]
    AGENDA["AGENDA.md<br/>focus · priorities · cadence"]
    CONT["MEMORY.md + memory/*.md<br/>daily log → curated memory"]
    SOUL --> AGENT["a complete agent soul"]
    AGENDA --> AGENT
    CONT --> AGENT
    STD["claude.md<br/>architecture rules · known mistakes · constraints"] -.->|"keeps the soul honest"| AGENT
```

---

## How it works — the forge flow

A blueprint is *consumed*, not executed. The same document serves a human reader and a
machine builder.

```mermaid
flowchart LR
    AUTHOR["author<br/>(human / agent)"] -->|"research + write"| MD["blueprint .md<br/>blueprints/*.md"]
    MD --> COMMIT["git commit + push (main)"]

    subgraph CONSUME["consumption — two paths"]
      direction TB
      READ["human reads<br/>blueprints.skworld.io"]
      LLM["LLM / skcapstone agent<br/>gets the doc as a build spec"]
    end

    MD --> READ
    MD --> LLM
    LLM -->|"forge"| OUT["complete, tested software<br/>· or a bootstrapped soul"]
    OUT -.->|"new learnings"| MD
```

The loop closes: things forged (and the mistakes learned doing it — see the
known-mistakes logs in `claude.md` / `SOUL-FRAMEWORK.md`) feed back into new and
improved blueprints.

---

## How it ships — the publish pipeline

The site is delivered by GitHub Actions, not by a hand-run build. `.github/workflows/deploy.yml`
fires on push to `main`/`master` (or manual dispatch) and uploads the repo as a static
GitHub Pages artifact:

```mermaid
flowchart LR
    PUSH["push → main"] --> CO["actions/checkout"]
    CO --> CFG["configure-pages"]
    CFG --> ART["upload-pages-artifact<br/>(path: . — the repo root)"]
    ART --> DEP["deploy-pages"]
    DEP --> LIVE["blueprints.skworld.io<br/>(Forgeprint)"]
```

`index.html` is the current Forgeprint "Coming Soon" landing page. `hugo.toml` +
`themes/skworld/` carry the full SKWorld site config (brand palette, product/subdomain/
soul listings, menu) and theme for the rendered blueprint catalog as the library grows.

---

## Source / content map

| Path | What it is |
|---|---|
| `blueprints/` | the blueprint library (one markdown doc per template) |
| `blueprints/code2prompt.md` | software blueprint — code2prompt Rust CLI; the reference *buildable-spec* shape |
| `blueprints/SOUL-FRAMEWORK.md` | agent-soul blueprint — the 3-pillar framework + creation checklist |
| `blueprints/claude.md` | coding-standards template — rules, known-mistakes log, security/perf/cost constraints |
| `index.html` | Forgeprint landing page ("Coming Soon") |
| `hugo.toml` | SKWorld Hugo config — brand colors, products, subdomains, souls, menu, goldmark unsafe HTML |
| `themes/skworld/layouts/` | Hugo theme layouts (`index.html`, `_default/baseof.html`) |
| `themes/skworld/layouts/partials/` | shared header / footer partials |
| `static/css/custom.css` | site styling |
| `static/js/skworld.js` | site JavaScript |
| `static/robots.txt` | crawler directives |
| `.github/workflows/deploy.yml` | push-to-`main` → GitHub Pages deploy |

---

## Where it lives in the ecosystem

skworld-blueprints is a **Data**-tier content asset whose blueprints are *consumed* by
the **Core** agent framework and *delivered* through the **Cloud** web surface.

```mermaid
flowchart TD
    subgraph DATA["Data — content & knowledge"]
      BP["**skworld-blueprints**<br/>(Forgeprint)"]
    end
    subgraph CORE["Core — agents & framework"]
      SKCAP["skcapstone<br/>(forges from a blueprint)"]
      SOULS["souls.skworld.io<br/>(soul marketplace)"]
      SKMEM["skmemory<br/>(continuity the soul pillar relies on)"]
    end
    subgraph CLOUD["Cloud — web delivery"]
      PAGES["GitHub Pages<br/>(deploy.yml)"]
      HUB["blueprints.skworld.io · skworld.io"]
    end

    BP -->|"build spec"| SKCAP
    BP -->|"soul template"| SOULS
    SKMEM -.->|"backs the Continuity pillar"| SOULS
    SKCAP -.->|"learnings → blueprints"| BP
    BP -->|"git push"| PAGES --> HUB
```

---

Part of the **[SKWorld](https://skworld.io)** sovereign ecosystem · site:
**[blueprints.skworld.io](https://blueprints.skworld.io)** (Forgeprint) · 🐧 smilinTux
