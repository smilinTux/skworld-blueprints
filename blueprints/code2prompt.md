# 🔧 Blueprint: Codebase Context Converter

> **Purpose**: Convert codebases into structured LLM prompts with source trees, templates, and token counting.

---

## 🎯 Overview

**code2prompt** is a powerful Rust CLI tool that transforms entire codebases into well-structured prompts for Large Language Models. Perfect for AI-assisted coding, code reviews, documentation generation, and agent context preparation.

---

## 🏗️ Architecture

### Project Structure
```
code2prompt/
├── Cargo.toml                    # Workspace root
├── crates/
│   ├── code2prompt-core/         # Core Rust library
│   │   ├── src/
│   │   │   ├── lib.rs
│   │   │   ├── file_traversal/
│   │   │   ├── git_integration/
│   │   │   └── token_counter/
│   │   └── Cargo.toml
│   ├── code2prompt-cli/          # CLI + TUI
│   │   ├── src/
│   │   │   ├── main.rs
│   │   │   ├── tui/
│   │   │   └── commands/
│   │   └── Cargo.toml
│   ├── code2prompt-python/       # Python bindings
│   │   └── src/lib.rs
│   └── code2prompt-mcp/          # MCP Server
│       └── src/server.rs
├── templates/
│   ├── default.hbs               # Default prompt template
│   ├── review.hbs                # Code review template
│   └── docs.hbs                  # Documentation template
└── .github/workflows/
    └── release.yml
```

---

## 📦 Tech Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Core** | Rust | High-performance file processing |
| **TUI** | Ratatui (BubbleTea-style) | Interactive terminal interface |
| **Templating** | Handlebars | Custom prompt generation |
| **Git** | git2-rs | Git metadata integration |
| **Tokenizer** | tiktoken-rs | Token counting for LLMs |
| **Python** | PyO3 | Python SDK bindings |
| **MCP** | mcp-core | Agent context protocol |

---

## ⚙️ Core Features

### 1. File Traversal
```rust
// Respects .gitignore, handles nested projects
let files = FileWalker::new(".")
    .respect_gitignore(true)
    .include("*.rs")
    .exclude("target/**")
    .collect();
```

### 2. Git Integration
```rust
// Include diffs, logs, branch comparisons
let diff = Git::diff("main..feature");
let log = Git::log(10);
```

### 3. Template System
```handlebars
{{! templates/default.hbs }}
Project Path: {{ path }}

{{#if files }}
Source Tree:
{{#each files}}
{{ path }}
{{/each}}
{{/if}}

{{#each code_files}}
`{{ path }}`:

```{{ language }}
{{ content }}
```
{{/each}}
```

### 4. Output Formats
- Markdown (default)
- JSON
- XML
- YAML

---

## 📋 Specifications

### CLI Interface
```bash
# Basic usage
code2prompt .

# Save to file
code2prompt path/to/project --output prompt.md

# Custom template
code2prompt . --template review.hbs

# Git diff
code2prompt . --diff HEAD~1

# Tokens only
code2prompt . --tokens --no-output

# Interactive TUI
code2prompt . --interactive
```

### Configuration File
```toml
# .code2prompt.toml
[output]
format = "markdown"
include_tree = true
max_tokens = 128000

[filter]
include = ["*.rs", "*.py", "*.ts"]
exclude = ["target/**", "node_modules/**", ".git/**"]
respect_gitignore = true

[templates]
directory = "./templates"
default = "default.hbs"

[git]
include_diff = false
include_log = false
```

---

## 💻 Installation

### Cargo (Recommended)
```bash
cargo install code2prompt

# With Wayland clipboard support
cargo install --features wayland code2prompt
```

### Homebrew
```bash
brew install code2prompt
```

### Python SDK
```bash
pip install code2prompt-rs
```

### Binary Releases
Download from [GitHub Releases](https://github.com/mufeedvh/code2prompt/releases)

---

## 🚀 Usage Examples

### Code Review Context
```bash
code2prompt . --template review.hbs --diff main..HEAD | \
  openai-cli chat "Review this code and suggest improvements"
```

### Documentation Generation
```bash
code2prompt . --template docs.hbs --output /tmp/docs.md
```

### Agent Context
```python
import code2prompt_rs as c2p

context = c2p.ingest("./src", {
    "include": ["*.py"],
    "max_tokens": 32000
})

response = agent.complete(context)
```

### MCP Server Integration
```json
{
  "mcpServers": {
    "code2prompt": {
      "command": "code2prompt-mcp",
      "args": ["--port", "3000"]
    }
  }
}
```

---

## 🔄 MCP Server

The MCP (Model Context Protocol) server enables agents to:

```json
{
  "name": "code_context",
  "description": "Get codebase context",
  "parameters": {
    "path": {
      "type": "string",
      "description": "Project root path"
    },
    "include": {
      "type": "array",
      "description": "Glob patterns to include"
    }
  }
}
```

---

## 📁 Output Format

```markdown
# Project: code2prompt

## Overview
- **Files**: 47
- **Lines**: 2,847
- **Tokens**: 12,400

## Source Tree
```
code2prompt/
├── Cargo.toml
├── crates/
│   ├── code2prompt-core/
│   ├── code2prompt-cli/
│   ├── code2prompt-python/
│   └── code2prompt-mcp/
└── templates/
```

## Files

### `src/lib.rs`
```rust
use std::path::Path;

pub struct Code2Prompt {
    // ...
}
```

### `Cargo.toml`
```toml
[package]
name = "code2prompt"
version = "1.0.0"
```
```

---

## 🧪 Testing

```bash
# Run tests
cargo test

# Integration tests
cargo test --test integration

# Benchmarks
cargo bench
```

---

## 📊 Performance

| Operation | Time | Memory |
|-----------|------|--------|
| 1,000 files | 50ms | 15MB |
| 10,000 files | 500ms | 120MB |
| 100,000 files | 5s | 800MB |

---

## 🎛️ Advanced Configuration

### Custom Template
```handlebars
{{! templates/custom.hbs }}
{{> header}}

## Project Analysis
Model: {{ model }}
Context Length: {{ tokens }} tokens

{{> file_listing }}

{{> source_code }}

{{> footer}}
```

### Git Integration
```toml
[git]
enabled = true
diff_range = "HEAD~5..HEAD"
include_log = true
log_limit = 20
```

---

## 🔐 Security

- Respects `.gitignore` and `.ignore` files
- Supports custom ignore patterns
- No file content sent externally (local processing)
- Optional: redact secrets with `--redact`

---

## 📝 License

MIT License - See [LICENSE](https://github.com/mufeedvh/code2prompt/blob/master/LICENSE)

---

## 🌟 Resources

- **Website**: https://code2prompt.dev
- **Documentation**: https://code2prompt.dev/docs/welcome/
- **GitHub**: https://github.com/mufeedvh/code2prompt
- **Discord**: https://discord.com/invite/ZZyBbsHTwH

---

**Forgeprint Tier**: 2 (Professional)  
**Category**: Developer Tools  
**Generated**: 2026-02-16

*This blueprint was generated from research of the code2prompt project.*