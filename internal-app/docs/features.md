# Features

- **AI Chatbot Assistant (Gemini RAG)**: A highly intelligent conversational agent capable of accurately answering HR and policy queries by retrieving context directly from the company's internal News and Documents library.
- **Feedback Box (Opinions)**: Employees send opinions to managers (a shared inbox) or the president. With the anonymous option, the sender's name is hidden from the people who read it. Recipients are told by a LINE WORKS bot message, retried if sending fails.
- **Rich-Text Communication Engine**: Deep integration of SvelteKit and Tiptap, enabling complex HTML/JSON rich-text editing, media embedding, and clean data storage.
- **Role-Based Access Control (RBAC)**: Secure authentication and authorization using Passport-JWT, ensuring strict separation of concerns between HR Administrators and standard Employees.
- **Deployment**: Hosted on Xserver; PM2 keeps the frontend and backend processes running. CI with GitHub Actions runs lint, tests and the build.
