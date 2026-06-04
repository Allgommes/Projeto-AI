---
name: security-scan
description: "Scan this repository for common website and Flask security risks. Use when asked to review secrets, unsafe form handling, Flask debug mode, weak input validation, or suspicious dependency changes in this project."
license: MIT
---

# Security Scan

This skill provides a lightweight repository scan focused on the current
Projeto-AI stack: static frontend assets, Flask endpoints, and SQLite-backed
form persistence.

## When to Use This Skill

- User asks for a security review of the website.
- User wants to check if secrets were committed.
- User asks whether the Flask backend is safe enough for deployment.
- User changes the contact form, backend validation, or dependencies.

## Prerequisites

- Python 3.10 or later available in the environment.
- Run the bundled script from the repository root.

## Step-by-Step Workflows

1. Run the scanner:

   ```bash
   python .github/skills/security-scan/scanner.py
   ```

2. Review the findings grouped by category.
3. Fix confirmed issues before changing the deployment profile.

## Gotchas

- **Do not** treat this script as a full security audit. It is a fast heuristic
  scan for common mistakes.
- **Do not** ignore Flask debug mode when publishing the app online.
- **Never** commit real credentials, API keys, or production database files.

## Troubleshooting

| Issue                       | Solution                                                        |
| --------------------------- | --------------------------------------------------------------- |
| Script reports no files     | Run it from the repository root                                 |
| Too many matches in `.venv` | The script already skips `.venv`; confirm the working directory |
| False positive on secrets   | Review the matched line manually before changing code           |

## References

- Use the bundled scanner at [scanner.py](./scanner.py).
