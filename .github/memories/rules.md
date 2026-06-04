## Global rules

- Keep changes small and local to the requested behavior.
- Preserve semantic HTML and responsive layout.
- Use GSAP for motion work already established in the homepage.
- Keep the contact form payload aligned with `app.py`:
  `name`, `email`, `subject`, `message`.
- Validate backend changes with `python -m py_compile app.py`.
- Validate form persistence with a local POST to `/api/contact`.
- Do not commit `data/contacts.db`, `.venv`, or cache folders.

## Review bar

- Prioritize functional regressions before styling feedback.
- Flag `debug=True` when the context suggests deployment.
- Prefer straightforward fixes over new abstractions.
