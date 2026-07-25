<div align="center">

![Agentic SOC Platform Cover](img/img.png)

# 🛡️ Agentic SOC Platform (智能安全运营平台)

**基于大语言模型（LLM）驱动的开源、自主化、Agent 为核心的安全运营与事件响应平台。**

[![Release](https://img.shields.io/github/v/release/funnywolf/agentic-soc-platform?style=flat-square&label=Release&color=12b76a)](https://github.com/funnywolf/agentic-soc-platform/releases)
[![Commit Activity](https://img.shields.io/github/commit-activity/m/funnywolf/agentic-soc-platform?style=flat-square&label=Activity&color=32b583)](https://github.com/funnywolf/agentic-soc-platform/graphs/commit-activity)
[![Issues Closed](https://img.shields.io/github/issues-search?query=repo%3Afunnywolf%2Fagentic-soc-platform%20is%3Aclosed&label=Issues%20Resolved&style=flat-square&color=5d6b98)](https://github.com/funnywolf/agentic-soc-platform/issues)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)

[English](./README.md) • [简体中文](./README_ZH.md) • [官方文档](https://asp.viperrtp.com/zh/asp/overview/) • [快速开始](https://asp.viperrtp.com/zh/asp/quick-start/deployment/)

</div>

---

## 💡 平台简介

**Agentic SOC Platform (ASP)** 致力于弥合海量安全告警与自主响应处置之间的鸿沟。通过将确定性的 SOAR 自动化剧本与大模型驱动的推理决策引擎结合，ASP 帮助安全团队从告警疲劳走向 AI 辅助高效决策。

- **告警收敛与关联**：流式消费 SIEM 日志与 Webhook 告警，自动提取 IOC 并聚合为可处置案件（Case）。
- **AI 研判与分析**：秒级自动生成包含严重性、置信度、受影响资产与应对建议的结构化调查报告。
- **多 SIEM 接入**：原生支持 Splunk、ElasticSearch 以及通用 Webhook 入口。
- **Harness Agent 集成**：提供内置 CLI 工具与 API 网关，无缝集成 Claude Code、Codex 等 AI 智能体。
- **知识库持续沉淀**：从闭环案件中自动萃取处置经验，持续丰富企业级安全知识库。

---

## 🏛️ 平台架构图

```mermaid
graph TD
    subgraph 接入层 (Ingestion)
        A1[Splunk SIEM] -->|Search API| B[ASP 告警接入引擎]
        A2[Elasticsearch Logstack] -->|Query Engine| B
        A3[Custom Webhooks] -->|REST Ingest| B
    end

    subgraph 核心引擎层 (Core Engine)
        B --> C{告警关联与 IOC 提取}
        C --> D[案件管理引擎 (Case Engine)]
        D --> E[Playbook 剧本执行器]
        E --> F[威胁情报与 CMDB 富化]
        E --> G[LLM Agent 研判引擎]
    end

    subgraph 运营与交互层 (Operations & Interface)
        G --> H[结构化调查报告]
        G --> I[安全知识库沉淀]
        D --> J[React + Ant Design 运营工作台]
        G --> K[asp-cli 与 Agent API 网关]
    end
```

---

## 🚀 核心功能特性

### 1. 告警洪水收敛
通过 IOC 提取、时间关联与资产边界聚拢，将海量原始日志收敛为极少数可处置的真实案件。

### 2. AI 研判与分钟级调查
告别繁琐的人工日志梳理，大模型引擎自动研判事件严重程度、置信度与潜在攻击路径。

### 3. SOAR 自动化剧本
在统一剧本中结合 Python 自动化模块与 LLM 推理步骤，灵活编排复杂响应流程。

### 4. 知识沉淀与越用越聪明
从闭环案件处置记录与研判讨论中自动萃取可复用规则与处置指引。

### 5. 完善的审计与治理
内置 RBAC 权限控制、LDAP 统一认证、API Key 管理、全量审计日志与 WebSocket 实时消息通知。

---

## 📁 目录结构概览

```
.
├── backend/            # Django 6.0 REST API、WebSocket 及 AI 研判后端
├── frontend/           # React 19 + Vite + Ant Design 安全运营工作台
├── cli/                # `asp-cli` 命令行工具 (Typer + Rich)
├── deploy/             # Docker Compose 生产部署包
├── development/        # 本地开发依赖环境 (PostgreSQL 17, Redis, RustFS S3)
├── docs/               # 系统架构说明、开发指南与发布手册
├── asp-doc/            # VitePress 文档 Portal (Git 子模块)
└── asp-marketplace/    # Claude Code 插件代码 (Git 子模块)
```

详细的模块与目录说明请参见 [docs/project-structure.md](./docs/project-structure.md)。

---

## 🛠️ 本地快速开发

### 1. 启动基础设施
```bash
cd development/docker
docker compose up -d
```

### 2. 启动 Backend 服务
```bash
cd ../../backend
uv sync
.venv/Scripts/python.exe manage.py migrate
.venv/Scripts/python.exe manage.py runserver 0.0.0.0:8000
```

### 3. 启动 Frontend 服务
```bash
cd ../frontend
pnpm install
pnpm dev
```

访问 `http://localhost:5173`。默认初始账号/密码：`admin` / `admin`。

---

## 📄 许可证

本项目基于 MIT 许可证开源。详见 `LICENSE` 文件。

