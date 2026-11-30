# AGENTS.md

## Repository state
- Simple static todo-list app: `index.html`, `style.css`, and `script.js`.
- Vanilla HTML/CSS/JavaScript; no framework, dependencies, or build tool.
- Git repository with an `origin` remote; do not commit or push unless explicitly asked.

## Run and test
- Open `index.html` directly in a browser, or run `xdg-open index.html`.
- Optional local server: `python3 -m http.server 8000`, then open `http://localhost:8000`.
- Data is stored in `localStorage` under the key `todos`.
- No automated tests, lint, or typecheck commands exist.

## Guidance for agents
- Keep the app dependency-free and build-free.
- Use `textContent` (not `innerHTML`) when inserting user-entered task text.
- If tooling is added later, update this file with verified commands.
