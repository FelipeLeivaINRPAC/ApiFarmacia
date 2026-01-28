# API Authentication (TypeScript)

This README explains how to build and deploy this TypeScript API project.

## Overview
Small backend API written in TypeScript. Build produces JavaScript in `dist/`. This document covers local dev, production start, Docker, and Windows/IIS deployment notes.

## Prerequisites
- Node 18+ and npm
- TypeScript (project has dev dependency)
- Git
Optional:
- Docker & docker-compose (for containerized deployment)

## Environment
Duplicate the file `.env.dist`, rename it as `.env`  and complete it with required values.

## Install
From repo root:
- npm:
    - `npm install`

## Build
- To build the App run the code `npm run build`.

## Run (production)
- After build: `npm run start` (serves app on configured PORT)

## Run (development)
- `npm run dev` — starts with hot reload (requires `ts-node-dev` or similar).

## Docker (optional)
For testing, the database SqlServer was installed using Docker.

## CI/CD
- The pipeline using has the next steps:
    1. Checkout
    2. Install deps
    3. Run tests (lint is pending at this moment)
    4. Execute `npm run build`
    5. If the branch is QA, Jenkins build a Docker image and push it to DockerHub
    6. If the branch is QA, Jenkins update the deployment in K8s

## Security & Best Practices
- Do not commit `.env` or secrets.
- Use strong JWT secrets and rotation.
- Run behind HTTPS (terminate TLS at proxy/load balancer or use IIS).
- Keep dependencies up to date and scan for vulnerabilities.

## Troubleshooting
- If 500 errors, run locally in dev to see stack traces.