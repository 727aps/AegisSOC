# Contributing Guidelines

Thank you for participating in the development of the **Agentic SOC Platform**!

## Code Style & Guidelines

### Python (Backend & CLI)
- Follow **PEP 8** standard formatting.
- Explicitly import modules and avoid wildcard `from module import *` statements.
- Group imports logically:
  1. Standard library imports
  2. Third-party imports
  3. Django core imports
  4. Local app imports
- Ensure new models include corresponding Django ORM migrations (`manage.py makemigrations`).

### TypeScript / React (Frontend)
- Leverage **Ant Design 6** components and built-in CSS tokens wherever possible.
- Use explicit TypeScript type annotations for component props, API parameters, and state stores.
- Store shared layout constants in `frontend/src/constants/index.ts`.

---

## Submodule Handling

Documentation site (`asp-doc`) and Claude Code marketplace plugin (`asp-marketplace`) are managed as separate Git submodules.
When making documentation updates:
1. Update Chinese documentation (`zh`) first.
2. Once finalized, update corresponding English documentation (`en`).

---

## Submitting Pull Requests

1. Fork the repository and create a feature branch (`feature/your-feature-name`).
2. Ensure unit tests pass before submitting.
3. Open a Pull Request with a clear title and description of your changes.
