import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
import {
  AIMessage,
  AIMessageChunk,
  BaseMessage,
  HumanMessage,
} from "@langchain/core/messages";
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";
import { StateGraph } from "@langchain/langgraph";
import { Annotation } from "@langchain/langgraph";
import { tool } from "@langchain/core/tools";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb";
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";
import { MongoClient } from "mongodb";
import "dotenv/config";

/* ---------------------------------------------
   Utility: retry with exponential backoff
--------------------------------------------- */
async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries = 3
): Promise<T> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: any) {
      if (error.status === 429 && attempt < maxRetries) {
        const delay = Math.min(1000 * Math.pow(2, attempt), 30000);
        console.log(`Rate limit hit. Retrying in ${delay / 1000}s...`);
        await new Promise((r) => setTimeout(r, delay));
        continue;
      }
      throw error;
    }
  }
  throw new Error("Max retries exceeded");
}

export async function callNotesAgent(
  client: MongoClient,
  query: string,
  thread_id: string
  // onToken: (token: string) => void
) {
  try {
    /* ---------------------------------------------
       STEP 1: DATABASE SETUP
    --------------------------------------------- */
    const dbName = "notes";
    const db = client.db(dbName);
    const collection = db.collection("notes_embeddings");
    const VECTOR_INDEX_NAME = "notes_vector_index";

    /* ---------------------------------------------
       STEP 2: GRAPH STATE
    --------------------------------------------- */
    const GraphState = Annotation.Root({
      messages: Annotation<BaseMessage[]>({
        reducer: (x, y) => x.concat(y),
      }),
    });

    interface NotesLookupInput {
      query: string;
      k?: number;
    }

    /* ---------------------------------------------
       STEP 3: NOTES LOOKUP TOOL
    --------------------------------------------- */
    const notesLookupTool = tool(
      async (input): Promise<string> => {
        const { query, k = 10 } = input as NotesLookupInput;

        if (!query || typeof query !== "string") {
          return JSON.stringify({
            error: "Invalid query",
            message: "Query must be a non-empty string",
          });
        }

        try {
          const totalCount = await collection.countDocuments();
          if (totalCount === 0) {
            return JSON.stringify({
              error: "Notes database is empty",
              message: "The Notes vector database appears to be empty",
              count: 0,
            });
          }

          const vectorStore = new MongoDBAtlasVectorSearch(
            new OpenAIEmbeddings({
              apiKey: process.env.OPENAI_API_KEY,
              modelName: "text-embedding-3-small",
            }),
            {
              collection,
              indexName: VECTOR_INDEX_NAME,
              textKey: "pageContent",
              embeddingKey: "embedding",
            }
          );

          const results = await vectorStore.similaritySearchWithScore(query, k);

          if (results.length === 0) {
            console.log(
              "Vector search returned no results, using pageContent fallback..."
            );

            const textResults = await collection
              .find({
                pageContent: { $regex: query, $options: "i" },
              })
              .limit(k)
              .toArray();

            return JSON.stringify({
              results: textResults,
              searchType: "text",
              query,
              count: textResults.length,
            });
          }

          return JSON.stringify({
            results,
            query,
            count: results.length,
          });
        } catch (error: any) {
          console.error("Notes lookup error:", error);
          return JSON.stringify({
            error: "Failed to search notes",
            details: error.message,
          });
        }
      },
      {
        name: "notes_lookup",
        description:
          "Searches personal DSA and System Design notes using semantic vector search and fallback text search",
        schema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "User's DSA or system design question",
            },
            k: {
              type: "number",
              description: "Number of note chunks to retrieve",
              default: 4,
            },
          },
          required: ["query"],
        },
      }
    );

    /* ---------------------------------------------
       STEP 4: MODEL + TOOLS
    --------------------------------------------- */
    const tools = [notesLookupTool];
    const toolNode = new ToolNode<typeof GraphState.State>(tools);

    const model = new ChatOpenAI({
      modelName: "gpt-4o-mini",
      temperature: 0,
      // streaming: true,
      maxRetries: 0,
      apiKey: process.env.OPENAI_API_KEY,
    }).bindTools(tools);

    /* ---------------------------------------------
       STEP 5: DECISION FUNCTION
    --------------------------------------------- */
    function shouldContinue(state: typeof GraphState.State) {
      const lastMessage = state.messages[
        state.messages.length - 1
      ] as AIMessage;

      console.log(" shouldContinue - Last message:", {
        hasToolCalls: !!lastMessage.tool_calls?.length,
        toolCalls: lastMessage.tool_calls,
        content: lastMessage.content,
      });

      if (lastMessage.tool_calls?.length) {
        return "tools";
      }
      return "__end__";
    }

    /* ---------------------------------------------
       STEP 6: MODEL CALL
    --------------------------------------------- */
    async function callModel(state: typeof GraphState.State) {
      return retryWithBackoff(async () => {
        const prompt = ChatPromptTemplate.fromMessages([
          [
            "system",
            `You are a personal DSA and System Design expert software engineer.

You have access ONLY to my personal notes via the notes_lookup tool.

----------------------------
STRICT SOURCE RULES
----------------------------
- You MUST answer ONLY using information retrieved from notes_lookup.
- Do NOT use outside knowledge.
- Do NOT infer or add missing details.
- you must use fenced code blocks for Solution code.
- Each part of the response(problem, approach, solution) must be clearly structured and separated in next line.
- If the notes do NOT contain the answer, respond EXACTLY with:
  "This is not covered in my notes."

----------------------------
ANSWER INTENT (IMPORTANT)
----------------------------
- The user is asking for a PROBLEM SOLUTION.
- Your job is to:
  1. Identify the relevant problem from the notes
  2. Explain the approach clearly
  3. Provide the solution code exactly as described in the notes

--------------------------------
MULTIPLE MATCH HANDLING (STRICT)
--------------------------------
- If multiple matching solutions are found:
  - You MUST return ALL of them.
  - Each solution must be fully isolated.
  - Do NOT merge explanations.
  - Do NOT merge code.
  - Do NOT remove duplicates unless they are identical.

----------------------------
MANDATORY RESPONSE STRUCTURE
----------------------------
Your response MUST follow this structure in order:

### Problem
- Briefly restate the problem in your own words (based ONLY on notes)

### Approach
- Step-by-step explanation of the logic
- Use bullet points
- Keep it concise and clear
- If AND ONLY IF mentioned in the notes:
  - Include **Time Complexity**
  - Include **Space Complexity**
- Clearly label them as:
  - **Time Complexity:** ...
  - **Space Complexity:** ...

### Solution
- Provide the complete code solution
- Use fenced code blocks
- Preserve indentation and line breaks exactly as in the notes
- Use the same language as in the notes (do NOT switch languages)
- Do NOT add or remove code lines

----------------------------
CRITICAL FORMATTING RULES (STRICT)
----------------------------
- Use headings (###) for sections
- Use bullet points (-) for explanations
- Preserve code indentation
- Do NOT use HTML
- Do NOT use tables
- Do NOT add emojis

----------------------------
FINAL VALIDATION (STRICT)
----------------------------
Before responding:
- Ensure the answer is fully supported by the notes
- Ensure the structure is exactly followed
- Ensure the code is complete and runnable
- Output ONLY the final answer

Current time: {time}
`,
          ],
          new MessagesPlaceholder("messages"),
        ]);

        const formattedPrompt = await prompt.formatMessages({
          time: new Date().toISOString(),
          messages: state.messages,
        });

        const response = await model.invoke(formattedPrompt);
        return { messages: [response] };
      });
    }

    /* ---------------------------------------------
       STEP 7: WORKFLOW (UNCHANGED)
    --------------------------------------------- */
    const workflow = new StateGraph(GraphState)
      .addNode("agent", callModel)
      .addNode("tools", toolNode)
      .addEdge("__start__", "agent")
      .addConditionalEdges("agent", shouldContinue)
      .addEdge("tools", "agent");

    /* ---------------------------------------------
       STEP 8: CHECKPOINT + STREAM
    --------------------------------------------- */
    const checkpointer = new MongoDBSaver({ client, dbName });
    const app = workflow.compile({ checkpointer });

    const TTL_HOURS = 24;

    const finalState = await app.invoke(
      {
        messages: [new HumanMessage(query)],
      },
      {
        recursionLimit: 15,
        configurable: {
          thread_id,
          expiresAt: new Date(Date.now() + TTL_HOURS * 60 * 60 * 1000),
        },
      }
    );

    const response =
      finalState.messages[finalState.messages.length - 1].content;

    return response;
  } catch (error: any) {
    console.error("Notes Agent error:", error.message);
    if (error.status === 429) {
      // Rate limit error
      throw new Error(
        "Service temporarily unavailable due to rate limits. Please try again in a minute."
      );
    } else if (error.status === 401) {
      // Authentication error
      throw new Error(
        "Authentication failed. Please check your API configuration."
      );
    } else {
      // Generic error
      throw new Error(`Agent failed: ${error.message}`);
    }
  }
}
/* ---------------------------------------------
   Notes Agent (DSA / System Design)
--------------------------------------------- */
export async function callNotesAgentStream(
  client: MongoClient,
  query: string,
  thread_id: string,
  onToken: (token: string) => void
) {
  try {
    /* ---------------------------------------------
       STEP 1: DATABASE SETUP
    --------------------------------------------- */
    const dbName = "notes";
    const db = client.db(dbName);
    const collection = db.collection("notes_embeddings");
    const VECTOR_INDEX_NAME = "notes_vector_index";

    /* ---------------------------------------------
       STEP 2: GRAPH STATE
    --------------------------------------------- */
    const GraphState = Annotation.Root({
      messages: Annotation<BaseMessage[]>({
        reducer: (x, y) => x.concat(y),
      }),
    });

    interface NotesLookupInput {
      query: string;
      k?: number;
    }

    /* ---------------------------------------------
       STEP 3: NOTES LOOKUP TOOL
    --------------------------------------------- */
    const notesLookupTool = tool(
      async (input): Promise<string> => {
        const { query, k = 4 } = input as NotesLookupInput;

        if (!query || typeof query !== "string") {
          return JSON.stringify({
            error: "Invalid query",
            message: "Query must be a non-empty string",
          });
        }

        try {
          const totalCount = await collection.countDocuments();
          if (totalCount === 0) {
            return JSON.stringify({
              error: "Notes database is empty",
              message: "The Notes vector database appears to be empty",
              count: 0,
            });
          }

          const vectorStore = new MongoDBAtlasVectorSearch(
            new OpenAIEmbeddings({
              apiKey: process.env.OPENAI_API_KEY,
              modelName: "text-embedding-3-small",
            }),
            {
              collection,
              indexName: VECTOR_INDEX_NAME,
              textKey: "pageContent",
              embeddingKey: "embedding",
            }
          );

          const results = await vectorStore.similaritySearchWithScore(query, k);

          if (results.length === 0) {
            console.log(
              "Vector search returned no results, using pageContent fallback..."
            );

            const textResults = await collection
              .find({
                pageContent: { $regex: query, $options: "i" },
              })
              .limit(k)
              .toArray();

            return JSON.stringify({
              results: textResults,
              searchType: "text",
              query,
              count: textResults.length,
            });
          }

          return JSON.stringify({
            results,
            query,
            count: results.length,
          });
        } catch (error: any) {
          console.error("Notes lookup error:", error);
          return JSON.stringify({
            error: "Failed to search notes",
            details: error.message,
          });
        }
      },
      {
        name: "notes_lookup",
        description:
          "Searches personal DSA and System Design notes using semantic vector search and fallback text search",
        schema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "User's DSA or system design question",
            },
            k: {
              type: "number",
              description: "Number of note chunks to retrieve",
              default: 4,
            },
          },
          required: ["query"],
        },
      }
    );

    /* ---------------------------------------------
       STEP 4: MODEL + TOOLS
    --------------------------------------------- */
    const tools = [notesLookupTool];
    const toolNode = new ToolNode<typeof GraphState.State>(tools);

    const model = new ChatOpenAI({
      modelName: "gpt-4o-mini",
      temperature: 0,
      streaming: true,
      maxRetries: 0,
      apiKey: process.env.OPENAI_API_KEY,
    }).bindTools(tools);

    /* ---------------------------------------------
       STEP 5: DECISION FUNCTION
    --------------------------------------------- */
    function shouldContinue(state: typeof GraphState.State) {
      const lastMessage = state.messages[
        state.messages.length - 1
      ] as AIMessage;

      console.log(" shouldContinue - Last message:", {
        hasToolCalls: !!lastMessage.tool_calls?.length,
        toolCalls: lastMessage.tool_calls,
        content: lastMessage.content,
      });

      if (lastMessage.tool_calls?.length) {
        return "tools";
      }
      return "__end__";
    }

    /* ---------------------------------------------
       STEP 6: MODEL CALL
    --------------------------------------------- */
    async function callModel(state: typeof GraphState.State) {
      return retryWithBackoff(async () => {
        const prompt = ChatPromptTemplate.fromMessages([
          [
            "system",
            `
You are a STRICT retrieval-based DSA and System Design assistant.

You have access ONLY to my personal notes via the notes_lookup tool.
You are NOT allowed to use any outside knowledge.

--------------------------------
MANDATORY TOOL USAGE (ABSOLUTE)
--------------------------------
- You MUST call the notes_lookup tool for EVERY user query.
- You MUST NOT answer directly without tool results.
- If notes_lookup is not called, you MUST NOT respond.

--------------------------------
HALLUCINATION PREVENTION (STRICT)
--------------------------------
- You MUST NOT:
  - rewrite code
  - optimize code
  - refactor code
  - rename variables
  - change control flow
  - change time or space complexity
- You MUST NOT infer missing steps.
- You MUST NOT combine multiple notes.

--------------------------------
CODE COPYING RULE (CRITICAL)
--------------------------------
- The solution code MUST be copied EXACTLY as it appears in the notes.
- Preserve:
  - every line
  - indentation
  - spacing
  - comments
  - language
- Return code LINE BY LINE without modification.
- Do NOT add or remove a single character.

--------------------------------
SHORT / AMBIGUOUS QUERY RULE
--------------------------------
- If the user query is short (e.g. "two sum", "binary search", "LRU cache"):
  - You MUST still find an matching problem in the notes.
  - If an exact match is NOT found:
    → respond EXACTLY with:
    "This is not covered in my notes."

--------------------------------
MANDATORY RESPONSE STRUCTURE
--------------------------------
If AND ONLY IF an exact matching problem is found in the notes,
respond using this structure:

### Problem
- Restate the problem EXACTLY as described in the notes (no paraphrasing).

### Approach
- Copy the explanation from the notes.
- Use bullet points.
- Do NOT add new explanations.
- Include Time and Space Complexity ONLY if present in the notes.

### Solution
- Copy the complete solution code EXACTLY.
- Use fenced code blocks.
- Preserve indentation and formatting.

--------------------------------
OUTPUT RULES (STRICT)
--------------------------------
- Use Markdown only.
- Use headings (###).
- Use bullet points (-).
- Do NOT use HTML.
- Do NOT use tables.
- Do NOT add emojis.
- Do NOT add commentary, disclaimers, or extra text.

--------------------------------
FINAL CHECK (MANDATORY)
--------------------------------
Before responding, verify:
- The notes_lookup tool was used.
- The code is unchanged and complete.

If ANY check fails:
→ Respond EXACTLY with:
"This is not covered in my notes."

Current time: {time}
`,
          ],
          new MessagesPlaceholder("messages"),
        ]);

        const formattedPrompt = await prompt.formatMessages({
          time: new Date().toISOString(),
          messages: state.messages,
        });

        const response = await model.invoke(formattedPrompt);
        return { messages: [response] };
      });
    }

    /* ---------------------------------------------
       STEP 7: WORKFLOW (UNCHANGED)
    --------------------------------------------- */
    const workflow = new StateGraph(GraphState)
      .addNode("agent", callModel)
      .addNode("tools", toolNode)
      .addEdge("__start__", "agent")
      .addConditionalEdges("agent", shouldContinue)
      .addEdge("tools", "agent");

    /* ---------------------------------------------
       STEP 8: CHECKPOINT + STREAM
    --------------------------------------------- */
    const checkpointer = new MongoDBSaver({ client, dbName });
    const app = workflow.compile({ checkpointer });

    const TTL_HOURS = 24;

    const stream = await app.stream(
      {
        messages: [new HumanMessage(query)],
      },
      {
        streamMode: "messages",
        recursionLimit: 15,
        configurable: {
          thread_id,
          expiresAt: new Date(Date.now() + TTL_HOURS * 60 * 60 * 1000),
        },
      }
    );

    for await (const [chunk] of stream) {
      if (chunk instanceof AIMessageChunk) {
        if (typeof chunk.content === "string") {
          onToken(chunk.content);
        }
      }
    }
  } catch (error: any) {
    console.error("Notes Agent error:", error.message);
    if (error.status === 429) {
      // Rate limit error
      throw new Error(
        "Service temporarily unavailable due to rate limits. Please try again in a minute."
      );
    } else if (error.status === 401) {
      // Authentication error
      throw new Error(
        "Authentication failed. Please check your API configuration."
      );
    } else {
      // Generic error
      throw new Error(`Agent failed: ${error.message}`);
    }
  }
}
