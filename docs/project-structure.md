# Project Directory Structure

```
.
├── AGENTS.md                   # Agentic developer guidance and repository rules
├── README.md                   # Project landing documentation (English)
├── README_ZH.md                # Project landing documentation (Chinese)
├── backend/                    # Django 6.0 REST API & WebSockets Backend
│   ├── apps/                   # Django Application Modules
│   │   ├── accounts/           # Auth, User model, LDAP, API Keys
│   │   ├── agent_api/          # Agent API controllers (/api/agent/v1/)
│   │   ├── agentic/            # LLM investigation & decision engine
│   │   ├── alerts/             # Security alert ingestion & lifecycle
│   │   ├── artifacts/          # IOC extraction & artifact tracking
│   │   ├── attachments/        # S3 storage file upload module
│   │   ├── audit/              # Compliance audit logging signals & endpoints
│   │   ├── cases/              # Incident case management
│   │   ├── comments/           # Case & alert discussion threads
│   │   ├── common/             # Shared constants, helpers, filters & pagination
│   │   ├── dashboard/          # Aggregated metrics & Redis cache runner
│   │   ├── enrichments/        # Threat intelligence & CMDB enrichment
│   │   ├── inbox/              # In-app notifications & WebSockets
│   │   ├── knowledge/          # Knowledge base & case process synthesis
│   │   ├── playbooks/          # Automation playbooks & task execution
│   │   ├── preferences/        # UI table layout & saved filter views
│   │   ├── realtime/           # ASGI WebSocket consumers & middleware
│   │   ├── settings/           # SIEM, LLM, LDAP, and system settings
│   │   └── webhook/            # Webhook payload ingestion endpoints
│   ├── asp/                    # Core Django settings, ASGI/WSGI entrypoints, URL routing
│   ├── custom/                 # Runtime dynamic playbooks & custom user modules
│   ├── integrations/           # Third-party integrations (LLM, Threat Intel, SIEM)
│   ├── manage.py               # Django administrative CLI runner
│   └── pyproject.toml          # Python backend dependencies (managed via `uv`)
├── frontend/                   # React 19 + Vite 8 + Ant Design 6.5 Web Client
│   ├── src/
│   │   ├── api/                # Modular REST API clients
│   │   ├── components/         # Reusable Ant Design UI components & layouts
│   │   ├── constants/          # UI constants, status color mappings & defaults
│   │   ├── contexts/           # React context definitions (Realtime WebSocket context)
│   │   ├── hooks/              # Custom React hooks
│   │   ├── pages/              # Application view pages
│   │   ├── providers/          # Top-level React providers (RealtimeProvider)
│   │   ├── stores/             # Zustand state management stores
│   │   ├── types/              # TypeScript interface & API response definitions
│   │   └── utils/              # Helper & formatting functions
│   └── package.json            # Node.js dependencies (managed via `pnpm`)
├── cli/                        # `asp-cli` Command-Line Tool
│   ├── src/asp_cli/            # CLI implementation (Typer + Rich)
│   └── pyproject.toml          # CLI package configuration (managed via `hatchling`)
├── deploy/                     # Docker Compose Production Deployment Package
│   └── asp-compose/            # Multi-container Compose configuration & setup scripts
├── development/                # Infrastructure Environment for Local Development
│   └── docker/compose.yaml     # Local PostgreSQL 17, Redis, and RustFS S3 services
└── docs/                       # Technical Specifications & Release Runbooks
    ├── architecture.md         # System architectural overview
    ├── project-structure.md    # Repository layout documentation
    ├── development.md          # Local setup and development guide
    └── contributing.md         # Guidelines for repository contributions
```
