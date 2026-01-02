# 🤖 DEFI - Course Discovery RAG Agent

A production-ready AI chatbot that helps users discover online courses through intelligent semantic search powered by LangGraph, OpenAI, and MongoDB Atlas Vector Search.

---

## 🎯 Overview

**DEFI** (Discovery and Education Finder Intelligence) is an intelligent course discovery agent that:

- Uses **semantic search** to understand user intent beyond keyword matching
- Provides **streaming responses** for real-time user experience
- Maintains **conversation context** across multiple interactions
- Ensures **accuracy** by only recommending courses from the actual database
- Formats responses in **clean, structured Markdown** for easy reading

---

## 🏗️ Architecture

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                    (Web/Mobile Chat Client)                     │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTP POST /chat
                             │ (Server-Sent Events)
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      EXPRESS API SERVER                         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Route: POST /chat                                       │  │
│  │  - Creates thread_id                                     │  │
│  │  - Establishes SSE connection                            │  │
│  │  - Calls callAgentStream()                               │  │
│  └──────────────────────┬───────────────────────────────────┘  │
└─────────────────────────┼──────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    LANGGRAPH AGENT (agent.ts)                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │               STATE GRAPH WORKFLOW                       │  │
│  │                                                          │  │
│  │    START → Agent Node → Decision                        │  │
│  │                  ↓           ↓                           │  │
│  │            GPT-4o-mini    Need Tool?                     │  │
│  │                  ↓        /      \                       │  │
│  │           System Prompt  YES    NO                       │  │
│  │                  ↓        ↓      ↓                       │  │
│  │           Conversation  Tools   END                      │  │
│  │                History    ↓                              │  │
│  │                          Tool Execution                  │  │
│  │                          (course_lookup)                 │  │
│  │                           ↓                              │  │
│  │                      Agent (process)                     │  │
│  │                           ↓                              │  │
│  │                     Stream Response                      │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────┬───────────────────────────────────────┘
                          │
          ┌───────────────┼───────────────┐
          │               │               │
          ▼               ▼               ▼
┌─────────────────┐ ┌──────────────┐ ┌────────────────────┐
│   OPENAI API    │ │   MONGODB    │ │  MONGODB ATLAS     │
│                 │ │   ATLAS      │ │  VECTOR SEARCH     │
│  GPT-4o-mini    │ │              │ │                    │
│  (Chat Model)   │ │ - State Save │ │ - course_vectors   │
│                 │ │ - Checkpoints│ │ - Embeddings       │
│  text-embedding │ │ - TTL: 24hrs │ │ - Cosine Similarity│
│  -3-small       │ │              │ │ - Index: 1536 dims │
│  (Embeddings)   │ │              │ │                    │
└─────────────────┘ └──────────────┘ └────────────────────┘
```

---

## 🛠️ Tech Stack

### Backend Framework

- **Express.js (TypeScript)**: RESTful API server with SSE support
- **Node.js**: Runtime environment

### AI & LLM

- **LangChain**: Framework for building LLM applications
- **LangGraph**: State-based workflow orchestration for AI agents
- **OpenAI GPT-4o-mini**: Fast, efficient language model for chat
- **OpenAI text-embedding-3-small**: 1536-dimensional embeddings for semantic search

### Database & Search

- **MongoDB Atlas**: Cloud-hosted NoSQL database
- **MongoDB Atlas Vector Search**: Native vector search with cosine similarity
- **MongoDBSaver**: LangGraph checkpoint persistence

### Real-time Communication

- **Server-Sent Events (SSE)**: Token-by-token streaming responses

### Development

- **TypeScript**: Type-safe development
- **dotenv**: Environment variable management
- **CORS**: Cross-origin resource sharing

---

## 🔄 Complete Agent Flow

### 1️⃣ **User Query → Server**

```
User Input: "I want to learn React for web development"
     ↓
HTTP POST /chat
     ↓
Body: { message: "I want to learn React for web development" }
     ↓
Server creates thread_id: "1735714800000"
     ↓
Establishes SSE connection (text/event-stream)
     ↓
Calls: callAgentStream(client, message, threadId, onToken)
```

---

### 2️⃣ **Agent Initialization**

```
┌─────────────────────────────────────────────────────┐
│ STEP 1: Database Setup                              │
│ - Connect to MongoDB Atlas                          │
│ - Access LMS.course_vectors collection              │
│ - Initialize vector search index                    │
└─────────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────────┐
│ STEP 2: State Management Setup                      │
│ - Create GraphState with messages array             │
│ - Reducer: concatenate old + new messages           │
└─────────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────────┐
│ STEP 3: Tool Registration                           │
│ - Register course_lookup tool                       │
│ - Tool enables vector + text search                 │
└─────────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────────┐
│ STEP 4: Model Initialization                        │
│ - Initialize GPT-4o-mini (streaming enabled)        │
│ - Bind tools to model                               │
│ - Temperature: 0 (deterministic)                    │
└─────────────────────────────────────────────────────┘
```

---

### 3️⃣ **Workflow Graph Execution**

```
┌─────────────────────────────────────────────────────────────────┐
│                    WORKFLOW STARTS                              │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
                    ┌────────────────┐
                    │  AGENT NODE    │
                    │  (callModel)   │
                    └────────┬───────┘
                             ↓
        ┌────────────────────────────────────────┐
        │  System Prompt Injection:              │
        │  "You are DEFI, a Course Discovery     │
        │   Chatbot. You MUST use course_lookup  │
        │   tool for any course-related query."  │
        └────────────────┬───────────────────────┘
                         ↓
        ┌────────────────────────────────────────┐
        │  Conversation History Included:        │
        │  - Previous HumanMessages              │
        │  - Previous AIMessages                 │
        │  - Previous ToolMessages               │
        └────────────────┬───────────────────────┘
                         ↓
        ┌────────────────────────────────────────┐
        │  GPT-4o-mini Processes:                │
        │  1. Analyzes user query                │
        │  2. Determines if tool needed          │
        │  3. Generates tool call OR response    │
        └────────────────┬───────────────────────┘
                         ↓
              ┌──────────────────┐
              │ DECISION POINT   │
              │ (shouldContinue) │
              └────┬─────────┬───┘
                   │         │
          AI has   │         │   AI needs
          answer   │         │   to search
                   ↓         ↓
              ┌────────┐  ┌──────────┐
              │  END   │  │  TOOLS   │
              └────────┘  │   NODE   │
                          └────┬─────┘
                               ↓
                  ┌────────────────────────┐
                  │ Execute course_lookup  │
                  │ Tool                   │
                  └────────┬───────────────┘
                           ↓
                           │
                           ▼
              ┌────────────────────────────┐
              │  BACK TO AGENT NODE        │
              │  (Process Tool Results)    │
              └────────────────────────────┘
```

---

### 4️⃣ **Tool Execution: course_lookup**

```
┌─────────────────────────────────────────────────────────────────┐
│           COURSE_LOOKUP TOOL EXECUTION FLOW                     │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
                ┌────────────────────────┐
                │ Input Validation       │
                │ - Query is string?     │
                │ - Query not empty?     │
                └──────────┬─────────────┘
                           ↓
                ┌────────────────────────┐
                │ Check Database         │
                │ - Count documents      │
                │ - Is DB empty?         │
                └──────────┬─────────────┘
                           ↓
                ┌────────────────────────────────────┐
                │ VECTOR SEARCH (Primary Method)    │
                │                                    │
                │ 1. User query: "React"             │
                │        ↓                           │
                │ 2. Convert to embedding:           │
                │    OpenAI text-embedding-3-small   │
                │    → [0.123, -0.456, ...] (1536)   │
                │        ↓                           │
                │ 3. MongoDB Atlas Vector Search:    │
                │    - Index: course_vector_index    │
                │    - Similarity: Cosine            │
                │    - Compare with all embeddings   │
                │        ↓                           │
                │ 4. Return top N courses (36)       │
                │    with similarity scores          │
                └──────────┬─────────────────────────┘
                           ↓
                  ┌────────────────┐
                  │ Has Results?   │
                  └───┬────────┬───┘
                  YES │        │ NO
                      ↓        ↓
            ┌────────────┐  ┌─────────────────────┐
            │   Return   │  │ TEXT SEARCH FALLBACK│
            │  Results   │  │                     │
            │ (Vector)   │  │ 1. Regex search:    │
            └────────────┘  │    { pageContent:   │
                            │      $regex: query  │
                            │      $options: "i" }│
                            │         ↓           │
                            │ 2. Return results   │
                            │    (Text search)    │
                            └──────────┬──────────┘
                                       ↓
                            ┌────────────────────┐
                            │  Format Response:  │
                            │  {                 │
                            │   results: [...],  │
                            │   searchType,      │
                            │   query,           │
                            │   count            │
                            │  }                 │
                            └──────────┬─────────┘
                                       ↓
                            ┌────────────────────┐
                            │ Return JSON to AI  │
                            └────────────────────┘
```

---

### 5️⃣ **AI Response Generation & Streaming**

```
┌─────────────────────────────────────────────────────────────────┐
│              AI PROCESSES TOOL RESULTS                          │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
                ┌────────────────────────────┐
                │ State Updated:             │
                │ messages: [                │
                │   HumanMessage(query),     │
                │   AIMessage(tool_calls),   │
                │   ToolMessage(results)     │
                │ ]                          │
                └────────────┬───────────────┘
                             ↓
                ┌────────────────────────────┐
                │ Agent (callModel) Again:   │
                │ - Receives tool results    │
                │ - Applies system prompt    │
                │ - Formats response         │
                └────────────┬───────────────┘
                             ↓
        ┌─────────────────────────────────────────┐
        │  STREAMING RESPONSE GENERATION          │
        │                                         │
        │  GPT-4o-mini generates tokens:          │
        │  Token 1: "I"                           │
        │  Token 2: " found"                      │
        │  Token 3: " 5"                          │
        │  Token 4: " React"                      │
        │  Token 5: " courses"                    │
        │  Token 6: ":"                           │
        │  Token 7: "\n\n"                        │
        │  Token 8: "1"                           │
        │  Token 9: "."                           │
        │  Token 10: " **"                        │
        │  ...                                    │
        └─────────────────┬───────────────────────┘
                          ↓
        ┌─────────────────────────────────────────┐
        │  Each token sent via callback:          │
        │  onToken(token) →                       │
        │    res.write(`data: {token}\n\n`)       │
        └─────────────────┬───────────────────────┘
                          ↓
        ┌─────────────────────────────────────────┐
        │  CLIENT RECEIVES (SSE):                 │
        │  data: {"token":"I"}                    │
        │  data: {"token":" found"}               │
        │  data: {"token":" 5"}                   │
        │  data: {"token":" React"}               │
        │  ...                                    │
        │  data: {"done":true,"threadId":"..."}   │
        └─────────────────┬───────────────────────┘
                          ↓
        ┌─────────────────────────────────────────┐
        │  State Saved to MongoDB:                │
        │  - thread_id: "1735714800000"           │
        │  - Full conversation history            │
        │  - TTL: 24 hours                        │
        └─────────────────────────────────────────┘
```

---

### 6️⃣ **Response Format Example**

```markdown
I found 5 React courses that match your needs:

1. **React - The Complete Guide 2024**:

   - **Topic:** Frontend Web Development
   - **Instructor:** John Smith
   - **Price:** $49.99
   - **Description:** Comprehensive React course covering hooks, Redux, and modern practices. Build real-world projects from scratch.
   - **Relevance:** Perfect match for learning React fundamentals and advanced concepts for web development.

2. **React & TypeScript - Build Professional Apps**:
   - **Topic:** Frontend Development
   - **Instructor:** Sarah Johnson
   - **Price:** $59.99
   - **Description:** Learn to build type-safe React applications using TypeScript with best practices.
   - **Relevance:** Combines React with TypeScript for professional-grade web development.

[... more courses ...]
```

---

## ✨ Key Features

### 🔍 **Intelligent Semantic Search**

- Uses OpenAI embeddings to understand query intent
- Finds courses based on meaning, not just keywords
- Example: "build websites" matches "frontend development" courses

### 💬 **Streaming Responses**

- Token-by-token delivery via Server-Sent Events
- Real-time user experience (no waiting for full response)
- Smooth, ChatGPT-like interaction

### 🧠 **Conversation Memory**

- Maintains context across multiple messages
- Stored in MongoDB with 24-hour TTL
- Supports follow-up questions: "What about the cheapest one?"

### 🎯 **Accuracy Guarantee**

- AI MUST use course_lookup tool for course queries
- Zero hallucination - only recommends real courses
- Transparent when no courses found

### 📋 **Structured Formatting**

- Clean Markdown output (ReactMarkdown compatible)
- No HTML or tables (security + simplicity)
- Consistent, readable course listings

### 🔄 **Fallback Mechanisms**

- Primary: Vector search (semantic)
- Fallback: Text regex search (keyword)
- Error handling with user-friendly messages

### ⚡ **Rate Limit Handling**

- Exponential backoff retry logic
- Handles OpenAI API 429 errors gracefully
- Up to 3 retries with increasing delays (2s, 4s, 8s)

---

### File Purposes

| File                | Purpose                                                                                      |
| ------------------- | -------------------------------------------------------------------------------------------- |
| **index.ts**        | Express server with `/chat` and `/chat/:threadId` endpoints. Handles SSE streaming.          |
| **agent.ts**        | LangGraph agent with state management, tool execution, and streaming logic.                  |
| **indexCourses.ts** | One-time setup script: creates vector search index and generates embeddings for all courses. |

---

## 📦 Prerequisites

- **Node.js**: v18+ (for native fetch support)
- **MongoDB Atlas Account**: Free tier works
- **OpenAI API Key**: GPT-4o-mini + embeddings access
- **npm or yarn**: Package manager

---

## 🚀 Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd rag-agent
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Required Packages

```bash
npm install express cors dotenv
npm install mongodb
npm install @langchain/openai @langchain/core @langchain/mongodb @langchain/langgraph @langchain/langgraph-checkpoint-mongodb
npm install -D @types/express @types/cors @types/node typescript ts-node
```

---

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB Atlas Connection
MONGODB_ATLAS_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority

# OpenAI API Key
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Server Port (optional)
PORT=8000
```

## 🎬 Setup & Deployment

### Step 1: Prepare Database

Ensure your MongoDB has the following collections with data:

- `courses` (with fields: title, description, tags, instructor, category, etc.)
- `users` (instructor details)
- `categories` (course categories)

### Step 2: Create Vector Search Index

Run the indexing script (ONE-TIME SETUP):

```bash
npm run index
# or
ts-node src/indexCourses.ts
```

**What this does:**

1. Creates `course_vectors` collection
2. Creates vector search index (1536 dimensions, cosine similarity)
3. Generates AI summaries for each course using GPT-4o-mini
4. Creates embeddings using OpenAI text-embedding-3-small
5. Stores vectors in MongoDB Atlas

**Expected Output:**

```
Created collection: course_vectors
Vector search index ready
Indexed 150 courses
```

⏱️ **Time:** ~2-5 minutes for 100-200 courses

### Step 3: Start Server

```bash
npm run dev
# or
ts-node src/index.ts
```

**Expected Output:**

```
You successfully connected to MongoDB!
Server running on port 8000
```

### Step 4: Test

```bash
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"I want to learn Python"}'
```

---

## 🌐 API Endpoints

### 1. Health Check

**Endpoint:** `GET /`

**Response:**

```
LangGraph Agent Server
```

---

### 2. Start New Conversation

**Endpoint:** `POST /chat`

**Request:**

```json
{
  "message": "I want to learn React"
}
```

**Response:** (Server-Sent Events)

```
data: {"token":"I"}
data: {"token":" found"}
data: {"token":" 5"}
data: {"token":" React"}
data: {"token":" courses"}
...
data: {"done":true,"threadId":"1735714800000"}
```

**Headers:**

- `Content-Type: text/event-stream`
- `Cache-Control: no-cache`
- `Connection: keep-alive`

---

### 3. Continue Existing Conversation

**Endpoint:** `POST /chat/:threadId`

**Request:**

```json
{
  "message": "Which one is best for beginners?"
}
```

**Response:** (Server-Sent Events - same format as above)

**Use Case:** Follow-up questions that need conversation context

---

## ⚙️ How It Works

### Vector Indexing Process

```
1. Course Data (MongoDB)
      ↓
2. AI Summary Generation (GPT-4o-mini)
      ↓
3. Text Embedding (OpenAI text-embedding-3-small)
      ↓
4. Vector Storage (MongoDB Atlas)
      ↓
5. Search Index Creation (Cosine Similarity)
```

**Why AI Summaries?**

- Better semantic representation
- Highlights key learning outcomes
- Optimized for search queries
- More natural language flow

---

### Search Process

**Vector Search (Primary):**

```
User query → Embedding → Cosine similarity → Top N results
```

**Text Search (Fallback):**

```
User query → Regex match on pageContent → Results
```

**When fallback triggers:**

- Vector search returns 0 results
- Useful for exact title matches
- Less intelligent but more predictable

---

### State Management

**Conversation State:**

```javascript
{
  thread_id: "1735714800000",
  checkpoint: {
    messages: [
      HumanMessage("I want to learn React"),
      AIMessage(tool_calls=[...]),
      ToolMessage(results),
      AIMessage("I found 5 React courses...")
    ]
  },
  expiresAt: Date (24 hours)
}
```

**Auto-Cleanup:** TTL index removes expired conversations

---

## 📝 System Prompts & Behavior

### Core Principles

1. **Tool Usage Mandate:**

   - AI MUST use `course_lookup` for course-related queries
   - No responses without tool data
   - Prevents hallucination

2. **Response Rules:**

   - Only recommend courses from tool results
   - State when no courses found
   - Suggest query refinement if needed

3. **Formatting Standards:**

   - Numbered course listings (1., 2., 3., ...)
   - Bold headings for each field
   - Bullet points for details
   - No HTML, no tables
   - ReactMarkdown compatible

4. **Validation:**
   - AI self-checks formatting before responding
   - Internal rewrite if rules violated
   - No apologies or meta-commentary

---

## 🛡️ Error Handling

### Rate Limit (429)

**Strategy:** Exponential backoff

```
Attempt 1: Wait 2 seconds → Retry
Attempt 2: Wait 4 seconds → Retry
Attempt 3: Wait 8 seconds → Retry
Max retries exceeded → User-friendly error
```

### Authentication (401)

**Response:**

```json
{
  "error": "Authentication failed. Please check your API configuration."
}
```

### Tool Failures

**Scenarios:**

- Empty database → Inform user data is updating
- Invalid query → Explain what's needed
- Search failure → Suggest trying again

### Streaming Errors

**Handling:**

```javascript
try {
  await callAgentStream(...)
} catch (error) {
  res.write(`data: ${JSON.stringify({ error: "Streaming failed" })}\n\n`);
  res.end();
}
```

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---


## 🐛 Troubleshooting

### "Vector search index ready" but searches fail

**Solution:** Wait 5-10 minutes for Atlas to fully build the index. Restart server.

### "Rate limit exceeded" errors

**Solution:**

- Reduce concurrent requests
- Upgrade OpenAI plan
- Implement request queuing

### "No courses found" despite having data

**Solution:**

1. Verify `course_vectors` collection has documents
2. Check vector index status in Atlas
3. Ensure embeddings match dimension (1536)
4. Re-run indexing script

### Streaming stops mid-response

**Solution:**

- Check OpenAI API status
- Verify network stability
- Increase timeout limits
- Check server logs for errors

---

## 📞 Support

For issues, questions, or suggestions:

- Open an issue on GitHub
- Email: [vinaychoudhary2401@gmail.com]

---

## 🙏 Acknowledgments

- **LangChain**: Framework for LLM applications
- **LangGraph**: State-based agent orchestration
- **OpenAI**: GPT-4o-mini and embeddings
- **MongoDB**: Atlas Vector Search

---

**Built with ❤️ using LangGraph, OpenAI, and MongoDB Atlas**

---

## 🎓 Learning Resources

### LangChain & LangGraph

- [LangChain Documentation](https://js.langchain.com/docs/)
- [LangGraph Guide](https://langchain-ai.github.io/langgraphjs/)

### MongoDB Atlas

- [Vector Search Tutorial](https://www.mongodb.com/docs/atlas/atlas-vector-search/)
- [Cosine Similarity Explained](https://www.mongodb.com/docs/atlas/atlas-vector-search/vector-search-overview/)

### OpenAI

- [Embeddings Guide](https://platform.openai.com/docs/guides/embeddings)
- [GPT-4 Best Practices](https://platform.openai.com/docs/guides/gpt-best-practices)

---

**Happy Coding! 🚀**
