# System Architecture

## Overview

The application is built on a modern 2-tier architecture with a SvelteKit frontend and a NestJS backend. It is hosted on an XSERVER Linux environment managed by PM2, integrating Google Gemini for powerful AI RAG capabilities.

## Frontend (SvelteKit)

- **Role**: Backend-For-Frontend (BFF) and UI rendering layer.
- **Key Modules**:
  - Dynamic UI generation.
  - Rich-text block editing using **Tiptap**.
  - Media and document uploads.
  - Interactive AI chat interface for employees.

## Backend (NestJS)

- **Role**: Core business logic and API layer.
- **Key Modules**:
  - PM2-clustered Node.js server.
  - RESTful APIs for managing users, opinions (feedback), news, and documents.
  - **TypeORM** for transactional interactions with a **MySQL** database.
  - **Gemini RAG Pipeline**: Orchestrates the Router, Fetch, and Answer stages to provide highly contextual AI responses based on internal policies.
