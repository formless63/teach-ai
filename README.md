# Teach + AI

A practical, researched guide for teachers using Claude — real educator workflows, example prompts with inputs and outputs, and a curated library of trusted resources. Built with a junior-high social studies focus.

**Live site:** https://formless63.github.io/teach-ai/

## Structure

Pure static HTML/CSS/JS — no build step, no dependencies. Edit any `.html` file and push; GitHub Pages redeploys automatically.

| Page | What it covers |
|---|---|
| `index.html` | Home — the pathways overview |
| `start.html` | The Claude for Teachers program, first-hour setup, official training |
| `restyle.html` | Reformatting materials into a consistent look & feel (Cowork) |
| `special-ed.html` | Adapting readings/assignments for special education needs |
| `review.html` | Study guides + Blooket/Kahoot/Quizlet/Gimkit import workflows |
| `lessons.html` | Lesson planning workflows from published teacher practice |
| `sources.html` | Primary source archives + Claude scaffolding (social studies) |
| `students.html` | Student side: academic integrity, AI literacy, safe artifact hand-offs |
| `follow.html` | Who to Follow — dated, re-runnable directory of the best people/orgs in the space |
| `skills.html` | Building durable, repeatable custom Skills (SKILL.md walkthrough) |
| `classroom.html` | Google Classroom playbook + knowledge-management recommendation |
| `prompts.html` | The Prompt Shelf — copy-paste prompt library incl. parent comms, ELL, feedback, data |
| `tools.html` | Every Claude tool explained: chat, Projects, Artifacts, Skills, Cowork, Claude Code |
| `library.html` | Every external resource, categorized, with verification dates |

All external links were verified at build time (August 2026) via web research.

### Refreshing the "Who to Follow" page

`follow.html` is a dated snapshot designed to be regenerated. To produce a new version, run the same review with Claude: research current top educators/orgs publishing AI-for-teaching workflows (verify each profile URL, check 2026+ activity, collect free repos/templates, flag paid content), then update the entries and the snapshot date in the page header. The entry format (name / role / platforms / free resources / "best for") is stable — keep it so versions stay comparable. Content is grounded in official Anthropic documentation, published teacher workflows, and primary-source archive sites — see `library.html` for the full sourced list.

## Deploying elsewhere

Cloudflare Pages: create a project from this repo, framework preset "None", build command empty, output directory `/`.
