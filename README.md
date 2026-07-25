<div align="center">

![AegisSOC Cover](img/img.png)

# 🛡️ AegisSOC - Autonomous Security Operations & AI Incident Response Platform

**An enterprise-grade, autonomous, agent-centric Security Operations Center (SOC) platform powered by AI.**

[![Release](https://img.shields.io/github/v/release/727aps/AegisSOC?style=flat-square&label=Release&color=12b76a)](https://github.com/727aps/AegisSOC/releases)
[![Commit Activity](https://img.shields.io/github/commit-activity/m/727aps/AegisSOC?style=flat-square&label=Activity&color=32b583)](https://github.com/727aps/AegisSOC/graphs/commit-activity)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)

[English](./README.md) • [简体中文](./README_ZH.md)

</div>

---

## 💡 Overview

**AegisSOC** bridges the gap between high-volume security alerts and autonomous incident response. By combining deterministic SOAR automation with LLM-powered decision engines, AegisSOC enables security teams to automate alert triage, threat intelligence enrichment, investigation analysis, and knowledge synthesis.

- **Alert Consolidation**: Ingest raw SIEM logs, Webhooks, and EDR events into deduplicated, contextualized Cases.
- **Autonomous AI Investigation**: Generate structured incident verdicts, impact assessments, and actionable mitigation plans in seconds.
- **Unified SIEM Ingestion**: Native adapters for Splunk, ElasticSearch, and custom HTTP webhooks.
- **Agent Integration**: Built-in CLI client and API gateway for integration with AI coding agents and security harnesses.
- **Continuous Knowledge Graph**: Auto-extract reusable incident patterns and response processes into an enterprise Knowledge Base.

---

## 🏛️ Platform Architecture

```mermaid
graph TD
    subgraph Ingestion Layer
        A1[Splunk SIEM] -->|Search API| B[Aegis Ingestion Engine]
        A2[Elasticsearch Logstack] -->|Query Engine| B
        A3[Custom Webhooks] -->|REST Ingest| B
    end

    subgraph Core Engine
        B --> C{Alert Correlation & IOC Extraction}
        C --> D[Case Management Engine]
        D --> E[Playbook Automation Runner]
        E --> F[Threat Intel & CMDB Enrichment]
        E --> G[LLM Agentic Engine]
    end

    subgraph Operations & Interface
        G --> H[Interactive Incident Reports]
        G --> I[Knowledge Base Synthesis]
        D --> J[React + Ant Design Portal]
        G --> K[aegis-cli & Harness Gateway]
    end
```

---

## 🚀 Key Capabilities

### 1. Alert Flood Suppression & Correlation
Filter out log noise by grouping related SIEM events and security alerts by IOCs, temporal proximity, and host boundaries into manageable, actionable Cases.

### 2. Autonomous AI Triage
Compress hours of manual log parsing into seconds. The LLM engine evaluates alert severity, confidence levels, affected assets, and potential breach paths.

### 3. Integrated SOAR Playbooks
Execute Python-based automation modules alongside LLM reasoning steps in a unified playbook workflow.

### 4. Enterprise Knowledge Synthesis
Capture lessons learned from closed cases and automatically update organizational response handbooks and threat intelligence context.

### 5. Role-Based Governance & Auditability
Built-in RBAC, LDAP authentication, API key rotation, granular audit logging, and WebSocket-driven real-time inbox notifications.

---

## 📁 Repository Structure

```
.
├── backend/            # Django 6.0 REST API, Channels WebSockets, and AI Agent Engine
├── frontend/           # React 19 + Vite + Ant Design Security Portal
├── cli/                # `aegis-cli` Python package (Typer + Rich) for AI Security Agents
├── deploy/             # Production Docker Compose orchestration package
├── development/        # Local service definitions (PostgreSQL 17, Redis, RustFS S3)
└── docs/               # System architecture, specifications, and development runbooks
```

For detailed component descriptions, see [docs/project-structure.md](./docs/project-structure.md).

---

## 🛠️ Quick Start Guide

### Prerequisites
- Docker Engine 24.0+ & Docker Compose v2+
- Python 3.14+ (with `uv` installed)
- Node.js 22+ & pnpm (for local frontend development)

### 1. Local Infrastructure Setup
Spin up local PostgreSQL 17, Redis Stack, and RustFS S3 storage:

```bash
cd development/docker
docker compose up -d
```

### 2. Backend Initialization
Setup backend environment dependencies and run database migrations:

```bash
cd ../../backend
uv sync
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

### 3. Frontend Development Server
Start the React development server:

```bash
cd ../frontend
pnpm install
pnpm dev
```

Access the UI at `http://localhost:5173`. Default credentials: `admin` / `admin`.

---

## 📚 Documentation & Resources

- [System Architecture Specification](./docs/architecture.md)
- [Project Directory Breakdown](./docs/project-structure.md)
- [Local Development Guide](./docs/development.md)
- [Contribution Guidelines](./docs/contributing.md)

---

## ❓ Frequently Asked Questions (FAQ)

<details>
<summary><b>Does AegisSOC require an external cloud LLM API?</b></summary>
No. AegisSOC supports standard OpenAI-compatible REST endpoints, so you can connect local models (e.g. vLLM, Ollama, DeepSeek) or private cloud deployments.
</details>

<details>
<summary><b>How are sensitive security logs protected?</b></summary>
All log ingestion, enrichment, and storage take place inside your private network perimeter. No security logs leave your infrastructure unless explicitly configured in LLM provider settings.
</details>

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.


