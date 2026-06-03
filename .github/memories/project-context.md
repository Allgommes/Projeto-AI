## Application summary

Projeto-AI is a small web application about artificial intelligence with a
single-page frontend and a lightweight Python backend.

## Current stack

- Frontend: `index.html`, Bootstrap 5, custom CSS, Chart.js, GSAP
- Backend: `app.py` with Flask
- Persistence: SQLite in `data/contacts.db`
- Package management: `requirements.txt`

## Runtime behavior

- `/` serves the website
- `/api/health` exposes a healthcheck
- `/api/contact` stores contact form submissions in SQLite

## Important files

- `index.html`: page structure and content
- `css/styles.css`: visual system and responsive layout
- `js/script.js`: charts, animations, chatbot, and form submission
- `app.py`: Flask routes and database initialization

## Development notes

- The repository currently favors local development over production hardening.
- CI should at minimum validate Python syntax and the contact API flow.
- Frontend work should preserve the current premium editorial visual direction.
