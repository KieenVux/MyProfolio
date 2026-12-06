# API Flows

## 1. Content Publication & AI Chatbot Sync Flow

When HR administrators create new company policies or announcements:

- **Action**: Administrator drafts content using the Tiptap rich-text editor in the SvelteKit portal.
- **Processing**: The payload is sanitized and sent to the NestJS backend.
- **Persistence**: NestJS validates the data and saves it into the MySQL database (as News or Documents).
- **AI Sync**: The newly published content is immediately registered into the catalog for the Gemini AI Chatbot, allowing it to be used in future Retrieval-Augmented Generation (RAG) queries.

## 2. Feedback Flow (Opinions)

When employees send an opinion:

- **Action**: Employee writes an opinion, picks the recipient (managers or the president), and can turn on the anonymous option (`isAnonymus`).
- **Persistence**: NestJS saves it to the `opinions` table. For an anonymous opinion, the API does not show the sender to the people who read it.
- **Notification**: A background job sends a LINE WORKS message to the recipient and retries for about an hour if sending fails.

## 3. AI Chatbot (RAG) Flow

When employees query the internal knowledge base:

- **Action**: User inputs a question into the chat interface.
- **Stage 1 (Router)**: The backend sends the question and recent conversation history to the Gemini Router. Gemini selects relevant Document/News IDs and classifies the topic.
- **Stage 2 (Fetch)**: The NestJS backend queries the MySQL database to fetch the exact text context of the selected Documents and News.
- **Stage 3 (Answer)**: The fetched context is sent back to Gemini to generate a highly accurate, grounded answer. The response is returned to the user, and the topic statistics are incremented.
