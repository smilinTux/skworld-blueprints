# skworld-blueprints — Forgeprint 🔧

> **Don't use software. Forge your own.** A library of AI-native *blueprints* —
> markdown specs detailed enough that any capable LLM can generate complete, tested
> software (or a brand-new agent soul) straight from the document.

skworld-blueprints is the source for **[blueprints.skworld.io](https://blueprints.skworld.io)**
(brand name: **Forgeprint**), the blueprint/template subdomain of the
[SKWorld](https://skworld.io) sovereign ecosystem. It is a **content repo**, not a
service: a small Hugo-configured static site that publishes a growing set of
blueprint documents — software specs, the agent **SOUL framework** template, and the
**Lumina coding-standards** template — and ships itself to GitHub Pages on every push.

**The core idea:** a blueprint is a *prompt you can build from*. Instead of shipping a
binary or a SaaS, you ship a precise, self-contained markdown description (architecture,
tech stack, features, CLI, config, tests, performance, install) that a human — or an
agent in [skcapstone](https://skworld.io) — feeds to an LLM to forge the real thing.
Sovereign by construction: no lock-in, no hosted runtime, just text you own.

## The 60-second version

```mermaid
flowchart LR
    RES["research a tool<br/>or design an agent soul"] --> BP["write a **blueprint**<br/>(one markdown doc)"]
    BP --> REPO["commit to<br/>skworld-blueprints/blueprints/"]
    REPO -->|"git push main"| GHA["GitHub Pages deploy<br/>(.github/workflows/deploy.yml)"]
    GHA --> SITE["blueprints.skworld.io<br/>(Forgeprint)"]
    BP -.->|"feed the doc to an LLM"| FORGE["forge complete,<br/>tested software / a new soul"]
```

A blueprint is consumed two ways: **read on the site** by humans, and **handed to an
LLM** (or a skcapstone agent) as a build spec.

## Quickstart

```bash
# Read a blueprint locally
ls blueprints/                         # the blueprint library
$EDITOR blueprints/code2prompt.md       # a software blueprint

# Forge from a blueprint (any capable model)
cat blueprints/code2prompt.md | your-llm "Generate this project, fully, with tests."

# Bootstrap a new agent soul from the framework template
cp blueprints/SOUL-FRAMEWORK.md  ~/agents/newbie/claude.md
# then fill in SOUL.md / AGENDA.md / MEMORY.md per the template

# Publish a new blueprint (the whole site)
git add blueprints/my-blueprint.md
git commit -m "blueprint: my-blueprint"
git push                                # GitHub Actions deploys to GitHub Pages
```

There is no build step to run by hand: the deploy workflow uploads the repo as a static
Pages artifact, and `hugo.toml` + `themes/skworld/` carry the SKWorld site config/theme
for the eventual rendered catalog (`index.html` is the current "Coming Soon" landing).

## What's in here

| Piece | What it is |
|---|---|
| **`blueprints/`** | the blueprint library — one markdown doc per template |
| **`blueprints/code2prompt.md`** | a *software* blueprint: code2prompt (Rust CLI) — architecture, tech stack, features, CLI, config, install, tests, perf. The reference shape for a buildable spec |
| **`blueprints/SOUL-FRAMEWORK.md`** | the *agent-soul* blueprint: the canonical 3-pillar (Identity / Agenda / Continuity) framework for building souls + a creation checklist |
| **`blueprints/claude.md`** | the *coding-standards* template — Lumina's agent coding rules, known-mistakes log, and constraints (security / perf / cost) |
| **`index.html`** | the current Forgeprint "Coming Soon" landing page |
| **`hugo.toml`** | SKWorld Hugo site config (brand colors, products, subdomains, souls, menu) |
| **`themes/skworld/`** | the shared SKWorld Hugo theme (layouts, header/footer partials) |
| **`static/`** | site assets (`css/custom.css`, `js/skworld.js`, `robots.txt`) |
| **`.github/workflows/deploy.yml`** | push-to-`main` → GitHub Pages deploy |

### Blueprint shape (the buildable-spec convention)

A software blueprint (see `code2prompt.md`) is precise enough to forge from end to end:

- **Overview / Purpose** — what it is, in one breath
- **Architecture** — project/dir structure
- **Tech Stack** — component → technology → purpose table
- **Core Features** — with illustrative code
- **Specifications** — CLI interface + config file
- **Installation / Usage** — copy-paste commands
- **Testing / Performance / Security / License**
- **Tier + Category** footer (e.g. *SKForge Tier 2 — Developer Tools*)

A soul blueprint (see `SOUL-FRAMEWORK.md`) instead defines the three pillars an agent
needs — Identity, Agenda, Continuity — plus the architecture rules, a known-mistakes
log, and a soul-creation checklist.

## Where it lives in SKStack v2

skworld-blueprints is a **Data**-tier content asset: a published catalog of build
specs. It is *consumed* by the **Core** agent framework ([skcapstone](https://skworld.io))
when an agent forges software or bootstraps a soul, and it *ships* through the **Cloud**
tier (GitHub Pages / the skworld.io web surface) like every other SKWorld subdomain.

```mermaid
flowchart TD
    subgraph DATA["Data — content & knowledge assets"]
      BP["**skworld-blueprints**<br/>(Forgeprint)<br/>software specs · SOUL framework · coding standards"]
    end
    subgraph CORE["Core — agents & framework"]
      SKCAP["skcapstone<br/>(agent framework)"]
      SKMEM["skmemory"]
      SOULS["souls.skworld.io<br/>(soul marketplace)"]
    end
    subgraph CLOUD["Cloud — web surfaces & delivery"]
      PAGES["GitHub Pages deploy<br/>(deploy.yml)"]
      SITE["blueprints.skworld.io<br/>skworld.io hub"]
    end
    BP -->|"build spec fed to an LLM"| SKCAP
    BP -->|"soul template → bootstrap"| SOULS
    SKCAP -.->|"learnings → new blueprints"| BP
    BP -->|"git push main"| PAGES --> SITE
```

Related primitives it actually touches: **skcapstone** (the agent that forges from a
blueprint), the **SOUL framework / souls.skworld.io** (the soul-template consumer), and
the **skworld.io** web surface + GitHub Pages it deploys to.

---

Part of the **[SKWorld](https://skworld.io)** sovereign ecosystem · site:
**[blueprints.skworld.io](https://blueprints.skworld.io)** (Forgeprint) · 🐧 smilinTux ·
*Stay curious AND keep smilin* 🎵✨
