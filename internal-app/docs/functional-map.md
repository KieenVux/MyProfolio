# Functional Map

The Internal App acts as a centralized portal for both top-down communication (Policies & News) and bottom-up feedback (Opinions).

![Functional Map](/internal-app-images/functional_map.png)

## Modules

### 1. AI Chatbot Knowledge Base

Employees interact with an AI Assistant powered by Google Gemini. Utilizing a Retrieval-Augmented Generation (RAG) pipeline, the chatbot searches the internal Document and News databases to provide accurate, context-aware answers to complex HR policies and operational manuals.

### 2. 360-Degree Feedback (Opinions)

A dedicated module where peers and managers can submit evaluations. The core functional requirement of this module is absolute anonymity, achieved through backend anonymization engines before records reach the database.

### 3. HR Content Management

A comprehensive administration dashboard where HR personnel can utilize the Tiptap rich-text editor to publish company news, upload PDF manuals, and analyze real-time usage statistics for the AI Chatbot (e.g., frequently queried topics).
