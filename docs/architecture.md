# Agentic SOC Platform - System Architecture Specification

## Overview

The **Agentic SOC Platform (ASP)** is designed around a decoupled, microservices-ready architecture comprising five core layers:
1. **Ingestion & Integration Layer**: Adapter pipelines for SIEM systems, HTTP webhooks, CMDB databases, and Threat Intelligence APIs.
2. **Backend Services & Persistence Layer**: Django 6 REST APIs, PostgreSQL database, Redis caching/channel layer, and S3-compatible object storage (RustFS).
3. **Agentic AI & SOAR Automation Engine**: Dynamic Python playbook runners, IOC extractors, and LLM reasoning orchestrators.
4. **Operations Portal (UI Layer)**: React 19 single-page application built with Vite and Ant Design 6.
5. **Harness Agent API & CLI**: Command-line interface (`asp-cli`) and versioned REST endpoints (`/api/agent/v1/`) exposing ASP operations to AI coding agents like Claude Code.

---

## High-Level Architecture Diagram

```mermaid
graph TB
    subgraph Data Sources & Ingestion
        Splunk[Splunk SIEM]
        ELK[Elasticsearch]
        Webhook[Webhook Producers]
    end

    subgraph Infrastructure Services
        PG[(PostgreSQL 17)]
        Redis[(Redis Cache & Channels)]
        S3[(RustFS S3 Storage)]
    end

    subgraph Backend Core (Django + Channels)
        REST[REST API Controllers]
        ASGI[ASGI WebSocket Consumer]
        Auth[JWT & API Key Auth]
        ORM[Django ORM]
    end

    subgraph Agentic & Automation Core
        Correlator[Alert Correlator]
        Playbook[SOAR Playbook Executor]
        LLM[LLM Reasoning Engine]
    end

    subgraph Clients
        Web[React + AntD Operations Web UI]
        CLI[asp-cli Command Line]
        Agents[External Harness Agents]
    end

    Splunk --> REST
    ELK --> REST
    Webhook --> REST

    REST --> Auth
    Auth --> ORM
    ORM --> PG
    REST --> Redis
    ASGI --> Redis
    REST --> S3

    REST --> Correlator
    Correlator --> Playbook
    Playbook --> LLM

    Web <--> REST
    Web <--> ASGI
    CLI <--> REST
    Agents <--> REST
```

---

## Backend Component Topology

The backend application is structured as modular Django applications under `backend/apps/`:

| Module | Component Responsibility |
| :--- | :--- |
| `accounts` | Custom User model, SimpleJWT authentication, LDAP integration, API key management |
| `agent_api` | Versioned REST endpoints (`/api/agent/v1/`) tailored for AI agent execution |
| `agentic` | Core LLM reasoning engine, prompt templates, decision context builders |
| `alerts` | Ingested security alerts, deduplication keys, raw payload parsing |
| `artifacts` | Extracted IOCs (IPs, hashes, domains, URLs, hostnames) and tracking records |
| `attachments` | File upload handling targeting S3 object storage |
| `audit` | Automatic signal-driven audit logging for security compliance |
| `cases` | Security incident case lifecycle, severity scoring, verdict assignment |
| `comments` | Multi-threaded discussion streams attached to cases and alerts |
| `common` | Core shared helpers: pagination, advanced filtering, custom exception handlers |
| `dashboard` | Aggregated metric calculation and high-performance Redis caching |
| `enrichments` | Automated enrichment providers (OpenCTI, CMDB lookup, threat pulses) |
| `inbox` | Notification routing and WebSocket event dispatching |
| `knowledge` | Knowledge base article synthesis and case process extraction |
| `playbooks` | Python automation playbook definitions and execution records |
| `preferences` | User UI column settings and filter state persistence |
| `realtime` | Django Channels ASGI consumers and authentication middleware |
| `settings` | System-wide dynamic runtime configurations (LLM keys, SIEM hosts) |
| `webhook` | HTTP webhook payload ingestion controllers |

---

## Security & Compliance Model

- **Authentication**: Dual-mode support via standard JWT tokens for web sessions and secure API keys for programmatic agent access.
- **Authorization**: Role-based access control (RBAC) enforced on viewsets and action routes.
- **Data Isolation**: On-premise deployment model guarantees security logs never cross your network boundary.
- **Auditability**: Every write operation, setting mutation, and case update generates an immutable audit record in PostgreSQL.
