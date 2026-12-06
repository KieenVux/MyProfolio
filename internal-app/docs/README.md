# Internal Portal — News, Documents & AI Chatbot

A comprehensive internal platform for distributing company news, policies, and manuals, alongside an employee feedback box and an AI-powered Chatbot (Gemini RAG). Used by 400+ employees.

## Overview

Administrators manage content with a rich-text editor (Tiptap). Employees read news and documents, send opinions to managers or the president (anonymously if they choose), and ask the chatbot about internal rules and manuals in Japanese, Vietnamese or Myanmar.

## Tech Stack

- **Frontend**: SvelteKit (Svelte 5), Tiptap
- **Backend**: NestJS, TypeScript, RESTful API
- **Database**: MySQL, TypeORM
- **AI Integration**: Google Gemini (Retrieval-Augmented Generation, no vector database)
- **Notifications**: LINE WORKS bot, web push
- **Hosting**: Xserver, PM2

## Documentation Structure

- [Architecture](architecture.md)
- [Database Schema (ER Diagram)](er-diagram.md)
- [API Flows](api-flow.md)
- [Features](features.md)
- [Functional Map](functional-map.md)
