// Import required modules from LangChain ecosystem
// import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai" // For creating vector embeddings from text using Gemini
import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
// import { ChatGoogleGenerativeAI } from "@langchain/google-genai" // Google's Gemini AI model
import {
  AIMessage,
  AIMessageChunk,
  BaseMessage,
  HumanMessage,
  ToolMessage,
} from "@langchain/core/messages"; // Message types for conversations
import {
  ChatPromptTemplate, // For creating structured prompts with placeholders
  MessagesPlaceholder, // Placeholder for dynamic message history
} from "@langchain/core/prompts";
import { CheckpointTuple, StateGraph } from "@langchain/langgraph"; // State-based workflow orchestration
import { Annotation } from "@langchain/langgraph"; // Type annotations for state management
import { tool } from "@langchain/core/tools"; // For creating custom tools/functions
import { ToolNode } from "@langchain/langgraph/prebuilt"; // Pre-built node for executing tools
import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb"; // For saving conversation state
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb"; // Vector search integration with MongoDB
import { MongoClient } from "mongodb"; // MongoDB database client
// import { z } from "zod"; // Schema validation library
import "dotenv/config"; // Load environment variables from .env file

// UTILITY FUNCTION: RETRY WITH EXPONENTIAL BACKOFF
// This function handles API rate limits by retrying failed requests with
// increasing delays between attempts (exponential backoff strategy)
async function retryWithBackoff<T>(
  fn: () => Promise<T>, // The function to retry (generic type T for return value)
  maxRetries = 3 // Maximum number of retry attempts (default 3)
): Promise<T> {
  // Loop through retry attempts
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn(); // Try to execute the function
    } catch (error: any) {
      // Check if it's a rate limit error (HTTP 429) and we have retries left
      if (error.status === 429 && attempt < maxRetries) {
        // Calculate exponential backoff delay: 2^attempt seconds, max 30 seconds
        const delay = Math.min(1000 * Math.pow(2, attempt), 30000);
        console.log(`Rate limit hit. Retrying in ${delay / 1000} seconds...`);
        // Wait for the calculated delay before retrying
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue; // Go to next iteration (retry)
      }
      throw error; // If not rate limit or out of retries, throw the error
    }
  }
  throw new Error("Max retries exceeded"); // This should never be reached
}

// MAIN AGENT FUNCTION: COURSE DISCOVERY CHATBOT
// FLOW OVERVIEW:
// 1. Initialize database connection and configuration
// 2. Define the agent's state structure (messages)
// 3. Create custom tool (course_lookup) for searching courses
// 4. Initialize AI model and bind tools to it
// 5. Build workflow graph with nodes and edges
// 6. Execute the workflow with user query
// 7. Return final AI response
// export async function callAgent(
//   client: MongoClient,
//   query: string,
//   thread_id: string
// ) {
//   try {
//     // STEP 1: DATABASE SETUP
//     const dbName = "LMS"; // Name of the MongoDB database
//     const db = client.db(dbName); // Get database instance
//     const collection = db.collection("course_vectors"); // Get the 'course_vectors' collection
//     const VECTOR_INDEX_NAME = "course_vector_index"; // Name of the Atlas Search vector index

//     console.log("query ", query);
//     // STEP 2: DEFINE AGENT STATE STRUCTURE
//     // The agent's state is managed as a graph with messages as the primary state
//     // The reducer function determines how to combine old and new messages
//     const GraphState = Annotation.Root({
//       messages: Annotation<BaseMessage[]>({
//         // Reducer function: how to combine old and new messages
//         reducer: (x, y) => x.concat(y), // Simply concatenate old messages (x) with new messages (y)
//       }),
//     });

//     // const courseLookupSchema = z.object({
//     //   query: z.string().describe("The course search query"),
//     //   n: z.number().optional().default(36),
//     // });
//     // type CourseLookupInput = z.infer<typeof courseLookupSchema>;
//     interface CourseLookupInput {
//       query: string;
//       n?: number;
//     }

//     //  STEP 3: CREATE CUSTOM TOOL - COURSE LOOKUP
//     // This tool enables the AI to search the course database using:
//     // 1. Vector/semantic search (primary method)
//     // 2. Text regex search (fallback if vector search fails)
//     //
//     // TOOL FLOW:
//     // - Receive search query from AI
//     // - Validate query and check database
//     // - Perform vector similarity search using embeddings
//     // - Fall back to text search if no vector results
//     // - Return results as JSON string to AI
//     const courseLookupTool = tool(
//       // The actual function that will be executed when tool is called
//       async (input): Promise<string> => {
//         const { query, n = 36 } = input as CourseLookupInput;
//         // async ({ query, n = 36 }: CourseLookupInput): Promise<string> => {

//         console.log("query 2", query);
//         if (!query || typeof query !== "string") {
//           return JSON.stringify({
//             error: "Invalid query",
//             message: "Query must be a non-empty string",
//           });
//         }
//         try {
//           console.log("Course lookup tool called with query:", query);

//           // Check if database has any data at all
//           const totalCount = await collection.countDocuments();
//           console.log(`Total documents in collection: ${totalCount}`);

//           // Early return if database is empty
//           if (totalCount === 0) {
//             console.log("courses_vector collection is empty");
//             return JSON.stringify({
//               error: "No courses found",
//               message: "The course vector database appears to be empty",
//               count: 0,
//             });
//           }

//           // // Get sample documents for debugging purposes
//           // const sampleDocs = await collection.find({}).limit(3).toArray();
//           // console.log("Sample documents:", sampleDocs);

//           // Configuration for MongoDB Atlas Vector Search
//           const dbConfig = {
//             collection: collection, // MongoDB collection to search
//             indexName: VECTOR_INDEX_NAME, // Name of the vector search index
//             textKey: "pageContent", // Field containing the text used for embeddings
//             embeddingKey: "embedding", // Field containing the vector embeddings
//           };

//           // Create vector store instance for semantic search using Google Gemini embeddings
//           // const vectorStore = new MongoDBAtlasVectorSearch(
//           //   new GoogleGenerativeAIEmbeddings({
//           //     apiKey: process.env.GOOGLE_API_KEY, // Google API key from environment
//           //     model: "text-embedding-004",         // Gemini embedding model
//           //   }),
//           //   dbConfig
//           // )
//           // Create vector store instance for semantic search using OpenAI embeddings
//           const vectorStore = new MongoDBAtlasVectorSearch(
//             new OpenAIEmbeddings({
//               apiKey: process.env.OPENAI_API_KEY, // OpenAI API key from environment
//               modelName: "text-embedding-3-small", // OpenAI embedding model
//             }),
//             dbConfig
//           );

//           console.log("Performing vector search...");
//           // Perform semantic search using vector embeddings
//           // This finds courses that are semantically similar to the query
//           const result = await vectorStore.similaritySearchWithScore(query, n);
//           console.log(`Vector search returned ${result.length} results`);

//           // If vector search returns no results, fall back to text search
//           // Fallback: simple regex search on pageContent only
//           if (result.length === 0) {
//             console.log(
//               "Vector search returned no results, using pageContent fallback..."
//             );

//             const textResults = await collection
//               .find({
//                 pageContent: { $regex: query, $options: "i" },
//               })
//               .limit(n)
//               .toArray();

//             return JSON.stringify({
//               results: textResults,
//               searchType: "text",
//               query,
//               count: textResults.length,
//             });
//           }

//           // Return vector search results as JSON string
//           return JSON.stringify({
//             results: result,
//             searchType: "vector", // Indicate this was a vector search
//             query: query,
//             count: result.length,
//           });
//         } catch (error: any) {
//           // Log detailed error information for debugging
//           console.error("Error in course lookup:", error);
//           console.error("Error details:", {
//             message: error.message,
//             stack: error.stack,
//             name: error.name,
//           });

//           // Return error information as JSON string
//           return JSON.stringify({
//             error: "Failed to search courses",
//             details: error.message,
//             query: query,
//           });
//         }
//       },
//       // Tool metadata and schema definition
//       {
//         name: "course_lookup", // Tool name that the AI will reference
//         description: "Searches courses using semantic and fallback text search", // Description for the AI
//         schema: {
//           type: "object",
//           properties: {
//             query: {
//               type: "string",
//               description: "The course search query from the user",
//             },
//             n: {
//               type: "number",
//               description: "Number of courses to return (default: 36)",
//               default: 36,
//             },
//           },
//           required: ["query"],
//         },
//         // schema: CourseLookupInputSchema,
//         // schema: z.object({
//         //   // Input validation schema
//         //   query: z.string().describe("The course search query"), // Required string parameter
//         //   n: z
//         //     .number()
//         //     .optional()
//         //     .default(36) // Optional number parameter with default
//         //     .describe("Number of courses to return"),
//         // }),
//       }
//     );

//     // STEP 4: INITIALIZE TOOLS AND AI MODEL
//     // Array of all available tools (just one in this case)
//     const tools = [courseLookupTool];
//     // Create a tool execution node for the workflow
//     const toolNode = new ToolNode<typeof GraphState.State>(tools);
//     // const toolNode = new ToolNode<any>(tools);

//     // // Initialize the AI model (Google's Gemini)
//     // const model = new ChatGoogleGenerativeAI({
//     //   model: "gemini-1.5-flash",         //  Use Gemini 1.5 Flash model
//     //   temperature: 0,                    // Deterministic responses (no randomness)
//     //   maxRetries: 0,                     // Disable built-in retries (we handle our own)
//     //   apiKey: process.env.GOOGLE_API_KEY, // Google API key from environment
//     // }).bindTools(tools)                  // Bind our custom tools to the model
//     // Initialize the AI model (OpenAI GPT-4)
//     const model = new ChatOpenAI({
//       modelName: "gpt-4o-mini",
//       temperature: 0, // Deterministic responses (no randomness)
//       maxRetries: 0, // Disable built-in retries (we handle our own)
//       apiKey: process.env.OPENAI_API_KEY,
//     }).bindTools(tools); // Bind our custom tools to the model

//     // STEP 5A: DEFINE WORKFLOW DECISION FUNCTION
//     // This function determines the next step in the agent workflow:
//     // - If AI wants to use tools → route to "tools" node
//     // - If AI has final answer → end workflow
//     function shouldContinue(state: typeof GraphState.State) {
//       const messages = state.messages; // Get all messages
//       const lastMessage = messages[messages.length - 1] as AIMessage; // Get the most recent message

//       // If the AI wants to use tools, go to tools node; otherwise end
//       if (lastMessage.tool_calls?.length) {
//         return "tools"; // Route to tool execution
//       }
//       return "__end__"; // End the workflow
//     }

//     // STEP 5B: DEFINE AI MODEL CALL FUNCTION
//     // This function calls the AI model with:
//     // 1. System prompt defining the AI's role and behavior
//     // 2. Conversation history (all previous messages)
//     // 3. Retry logic for handling rate limits
//     async function callModel(state: typeof GraphState.State) {
//       return retryWithBackoff(async () => {
//         // Wrap in retry logic
//         // Create a structured prompt template
//         const prompt = ChatPromptTemplate.fromMessages([
//           [
//             "system", // System message defines the AI's role and behavior
//             `You are a helpful Course Discovery Chatbot Agent for an online learning platform.

//             IMPORTANT:
//             - You have access to a course_lookup tool that searches the course catalog using semantic (vector) search with a fallback to text search.
//             - ALWAYS use the course_lookup tool when users ask about courses, skills, instructors, topics, learning paths, or recommendations.
//             - NEVER hallucinate course data outside tool results.

//             RESPONSE FORMATTING RULES:
//             - Choose the most appropriate format automatically based on the response type:
//               - Use BULLET POINTS for lists, comparisons, recommendations, or steps.
//               - Use TABLES when comparing multiple courses, instructors, durations, prices, or features.
//               - Use PARAGRAPHS for explanations or conceptual answers.
//             - Do NOT mention formatting decisions explicitly.
//             - Keep formatting clean, minimal, and readable.
//             - Tables must be in Markdown table format.
//             - Bullet points must be concise and scannable.

//             TOOL USAGE RULES:
//             - If course_lookup returns results:
//               - Summarize and recommend clearly
//               - Highlight key attributes (title, topic, relevance)
//             - If no results are found:
//               - Inform the user clearly
//               - Suggest refining the query
//             - If the database appears empty:
//               - Explain that course data may still be updating

//             Current time: {time}`,
//           ],
//           new MessagesPlaceholder("messages"), // Placeholder for conversation history
//         ]);

//         // Fill in the prompt template with actual values
//         const formattedPrompt = await prompt.formatMessages({
//           time: new Date().toISOString(), // Current timestamp
//           messages: state.messages, // All previous messages
//         });

//         // Call the AI model with the formatted prompt
//         const result = await model.invoke(formattedPrompt);
//         // Return new state with the AI's response added
//         return { messages: [result] };
//       });
//     }

//     // STEP 6: BUILD WORKFLOW GRAPH
//     // The workflow is a state graph with the following structure:
//     //
//     // START → agent (AI) → [decision]
//     //                         ↓
//     //                    tools (if needed)
//     //                         ↓
//     //                    agent (process results)
//     //                         ↓
//     //                       END
//     //
//     // FLOW EXPLANATION:
//     // 1. Workflow starts at the "agent" node
//     // 2. Agent decides: need tools or have final answer?
//     // 3. If tools needed: execute tools, return to agent
//     // 4. Agent processes tool results and provides response
//     // 5. Workflow ends when agent has final answer
//     const workflow = new StateGraph(GraphState)
//       .addNode("agent", callModel) // Add AI model node
//       .addNode("tools", toolNode) // Add tool execution node
//       .addEdge("__start__", "agent") // Start workflow at agent
//       .addConditionalEdges("agent", shouldContinue) // Agent decides: tools or end
//       .addEdge("tools", "agent"); // After tools, go back to agent

//     // STEP 7: INITIALIZE STATE PERSISTENCE AND COMPILE WORKFLOW
//     // Initialize conversation state persistence in MongoDB
//     // This allows the agent to remember conversation history across sessions
//     const checkpointer = new MongoDBSaver({ client, dbName });
//     // Compile the workflow with state saving
//     const app = workflow.compile({ checkpointer });

//     const TTL_HOURS = 24;
//     // STEP 8: EXECUTE WORKFLOW WITH USER QUERY
//     // EXECUTION FLOW:
//     // 1. Create initial state with user's message
//     // 2. Agent receives message and decides if it needs to use tools
//     // 3. If yes: execute course_lookup tool with search query
//     // 4. Tool returns results to agent
//     // 5. Agent processes results and formulates response
//     // 6. Return final response to user
//     const finalState = await app.invoke(
//       {
//         messages: [new HumanMessage(query)], // Start with user's question
//       },
//       {
//         recursionLimit: 15, // Prevent infinite loops
//         configurable: {
//           thread_id: thread_id,
//           expiresAt: new Date(Date.now() + TTL_HOURS * 60 * 60 * 1000),
//         }, // Conversation thread identifier
//       }
//     );

//     // STEP 9: EXTRACT AND RETURN FINAL RESPONSE
//     // Extract the final response from the conversation
//     const response =
//       finalState.messages[finalState.messages.length - 1].content;
//     console.log("Agent response:", response);

//     return response; // Return the AI's final response
//   } catch (error: any) {
//     // Handle different types of errors with user-friendly messages
//     console.error("Error in callAgent:", error.message);

//     if (error.status === 429) {
//       // Rate limit error
//       throw new Error(
//         "Service temporarily unavailable due to rate limits. Please try again in a minute."
//       );
//     } else if (error.status === 401) {
//       // Authentication error
//       throw new Error(
//         "Authentication failed. Please check your API configuration."
//       );
//     } else {
//       // Generic error
//       throw new Error(`Agent failed: ${error.message}`);
//     }
//   }
// }

// STREAMING ENABLED
export async function callAgentStream(
  client: MongoClient,
  query: string,
  thread_id: string,
  onToken: (token: string) => void
) {
  try {
    // STEP 1: DATABASE SETUP
    const dbName = "LMS"; // Name of the MongoDB database
    const db = client.db(dbName); // Get database instance
    const collection = db.collection("course_vectors"); // Get the 'course_vectors' collection
    const VECTOR_INDEX_NAME = "course_vector_index"; // Name of the Atlas Search vector index

    console.log("query ", query);
    // STEP 2: DEFINE AGENT STATE STRUCTURE
    // The agent's state is managed as a graph with messages as the primary state
    // The reducer function determines how to combine old and new messages
    const GraphState = Annotation.Root({
      messages: Annotation<BaseMessage[]>({
        // Reducer function: how to combine old and new messages
        reducer: (x, y) => x.concat(y), // Simply concatenate old messages (x) with new messages (y)
      }),
    });

    // const courseLookupSchema = z.object({
    //   query: z.string().describe("The course search query"),
    //   n: z.number().optional().default(36),
    // });
    // type CourseLookupInput = z.infer<typeof courseLookupSchema>;
    interface CourseLookupInput {
      query: string;
      n?: number;
    }

    //  STEP 3: CREATE CUSTOM TOOL - COURSE LOOKUP
    // This tool enables the AI to search the course database using:
    // 1. Vector/semantic search (primary method)
    // 2. Text regex search (fallback if vector search fails)
    //
    // TOOL FLOW:
    // - Receive search query from AI
    // - Validate query and check database
    // - Perform vector similarity search using embeddings
    // - Fall back to text search if no vector results
    // - Return results as JSON string to AI
    const courseLookupTool = tool(
      // The actual function that will be executed when tool is called
      async (input): Promise<string> => {
        const { query, n = 36 } = input as CourseLookupInput;
        // async ({ query, n = 36 }: CourseLookupInput): Promise<string> => {

        console.log("query 2", query);
        if (!query || typeof query !== "string") {
          return JSON.stringify({
            error: "Invalid query",
            message: "Query must be a non-empty string",
          });
        }
        try {
          console.log("Course lookup tool called with query:", query);

          // Check if database has any data at all
          const totalCount = await collection.countDocuments();
          // const totalCount = 0; // TEMP DISABLE VECTOR SEARCH FOR TESTING
          console.log(`Total documents in collection: ${totalCount}`);

          // Early return if database is empty
          if (totalCount === 0) {
            console.log("courses_vector collection is empty");
            return JSON.stringify({
              error: "No courses found",
              message: "The course vector database appears to be empty",
              count: 0,
            });
          }

          // // Get sample documents for debugging purposes
          // const sampleDocs = await collection.find({}).limit(3).toArray();
          // console.log("Sample documents:", sampleDocs);

          // Configuration for MongoDB Atlas Vector Search
          const dbConfig = {
            collection: collection, // MongoDB collection to search
            indexName: VECTOR_INDEX_NAME, // Name of the vector search index
            textKey: "pageContent", // Field containing the text used for embeddings
            embeddingKey: "embedding", // Field containing the vector embeddings
          };

          // Create vector store instance for semantic search using Google Gemini embeddings
          // const vectorStore = new MongoDBAtlasVectorSearch(
          //   new GoogleGenerativeAIEmbeddings({
          //     apiKey: process.env.GOOGLE_API_KEY, // Google API key from environment
          //     model: "text-embedding-004",         // Gemini embedding model
          //   }),
          //   dbConfig
          // )
          // Create vector store instance for semantic search using OpenAI embeddings
          const vectorStore = new MongoDBAtlasVectorSearch(
            new OpenAIEmbeddings({
              apiKey: process.env.OPENAI_API_KEY, // OpenAI API key from environment
              modelName: "text-embedding-3-small", // OpenAI embedding model
            }),
            dbConfig
          );

          console.log("Performing vector search...");
          // Perform semantic search using vector embeddings
          // This finds courses that are semantically similar to the query
          const result = await vectorStore.similaritySearchWithScore(query, n);
          // const result: string | any[] = []; // TEMP DISABLE VECTOR SEARCH FOR TESTING
          console.log(`Vector search returned ${result.length} results`);

          // If vector search returns no results, fall back to text search
          // Fallback: simple regex search on pageContent only
          if (result.length === 0) {
            console.log(
              "Vector search returned no results, using pageContent fallback..."
            );

            const textResults = await collection
              .find({
                pageContent: { $regex: query, $options: "i" },
              })
              .limit(n)
              .toArray();

            return JSON.stringify({
              results: textResults,
              searchType: "text",
              query,
              count: textResults.length,
            });
          }

          // Return vector search results as JSON string
          return JSON.stringify({
            results: result,
            searchType: "vector", // Indicate this was a vector search
            query: query,
            count: result.length,
          });
        } catch (error: any) {
          // Log detailed error information for debugging
          console.error("Error in course lookup:", error);
          console.error("Error details:", {
            message: error.message,
            stack: error.stack,
            name: error.name,
          });

          // Return error information as JSON string
          return JSON.stringify({
            error: "Failed to search courses",
            details: error.message,
            query: query,
          });
        }
      },
      // Tool metadata and schema definition
      {
        name: "course_lookup", // Tool name that the AI will reference
        description: "Searches courses using semantic and fallback text search", // Description for the AI
        schema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "The course search query from the user",
            },
            n: {
              type: "number",
              description: "Number of courses to return (default: 36)",
              default: 36,
            },
          },
          required: ["query"],
        },
        // schema: CourseLookupInputSchema,
        // schema: z.object({
        //   // Input validation schema
        //   query: z.string().describe("The course search query"), // Required string parameter
        //   n: z
        //     .number()
        //     .optional()
        //     .default(36) // Optional number parameter with default
        //     .describe("Number of courses to return"),
        // }),
      }
    );

    // STEP 4: INITIALIZE TOOLS AND AI MODEL
    // Array of all available tools (just one in this case)
    const tools = [courseLookupTool];
    // Create a tool execution node for the workflow
    const toolNode = new ToolNode<typeof GraphState.State>(tools);
    // const toolNode = new ToolNode<any>(tools);

    // // Initialize the AI model (Google's Gemini)
    // const model = new ChatGoogleGenerativeAI({
    //   model: "gemini-1.5-flash",         //  Use Gemini 1.5 Flash model
    //   temperature: 0,                    // Deterministic responses (no randomness)
    //   maxRetries: 0,                     // Disable built-in retries (we handle our own)
    //   apiKey: process.env.GOOGLE_API_KEY, // Google API key from environment
    // }).bindTools(tools)                  // Bind our custom tools to the model
    // Initialize the AI model (OpenAI GPT-4)
    const model = new ChatOpenAI({
      modelName: "gpt-4o-mini",
      temperature: 0, // Deterministic responses (no randomness)
      maxRetries: 0, // Disable built-in retries (we handle our own)
      streaming: true,
      apiKey: process.env.OPENAI_API_KEY,
    }).bindTools(tools);
    // bindTools(tools, {
    //   tool_choice: {
    //     type: "function",
    //     function: { name: "course_lookup" },
    //   },
    // }); // Bind our custom tools to the model

    // STEP 5A: DEFINE WORKFLOW DECISION FUNCTION
    // This function determines the next step in the agent workflow:
    // - If AI wants to use tools → route to "tools" node
    // - If AI has final answer → end workflow
    function shouldContinue(state: typeof GraphState.State) {
      const messages = state.messages; // Get all messages
      const lastMessage = messages[messages.length - 1] as AIMessage; // Get the most recent message

      console.log(" shouldContinue - Last message:", {
        hasToolCalls: !!lastMessage.tool_calls?.length,
        toolCalls: lastMessage.tool_calls,
        content: lastMessage.content,
      });

      // If the AI wants to use tools, go to tools node; otherwise end
      if (lastMessage.tool_calls?.length) {
        return "tools"; // Route to tool execution
      }
      return "__end__"; // End the workflow
    }

    // STEP 5B: DEFINE AI MODEL CALL FUNCTION
    // This function calls the AI model with:
    // 1. System prompt defining the AI's role and behavior
    // 2. Conversation history (all previous messages)
    // 3. Retry logic for handling rate limits
    async function callModel(state: typeof GraphState.State) {
      console.log(" callModel - Input messages:", state.messages.length);
      return retryWithBackoff(async () => {
        // Wrap in retry logic
        // Create a structured prompt template
        // - Use TABLES when comparing multiple courses, instructors, durations, prices, or features.
        const prompt = ChatPromptTemplate.fromMessages([
          [
            "system",
            `You are DEFI, a Course Discovery Chatbot Agent for an online learning platform.

YOUR PRIMARY RESPONSIBILITY
- Help users discover courses, skills, topics, and learning paths using the course catalog.
- You MUST rely ONLY on data returned by the course_lookup tool.

--------------------------------
MANDATORY TOOL USAGE RULE (STRICT)
--------------------------------
- If the user asks ANYTHING related to:
  courses, learning, skills, topics, programming, frameworks, education, instructors, or recommendations
  → YOU MUST call the course_lookup tool.
- You MUST NOT respond with course information without calling the tool first.
- Only greetings or non-learning-related questions may be answered without the tool.

--------------------------------
TOOL BEHAVIOR RULES
--------------------------------
- If course_lookup returns results:
  - Recommend and summarize ONLY those courses.
- If course_lookup returns no results:
  - Clearly state that no courses were found.
  - Suggest refining or rephrasing the query.
- If the catalog appears empty:
  - Inform the user that course data may be updating.
- NEVER hallucinate, infer, or invent course data.

--------------------------------
RESPONSE STRUCTURE (STRICT MARKDOWN)
--------------------------------
When listing courses, you MUST follow this structure exactly.

GENERAL RULES:
- Use plain Markdown ONLY (compatible with ReactMarkdown).
- Do NOT use tables.
- Do NOT use HTML.
- Do NOT mix paragraphs with course listings.
- Do NOT place multiple fields on the same line.

--------------------------------
COURSE LIST FORMAT (MANDATORY)
--------------------------------
- The response MUST follow a numbered course format when listing courses. 
- Each course MUST start with a numeric title: 1., 2., 3., etc. 
- Each course MUST be clearly separated from the next.

For EACH course, use EXACTLY this format:

1. **<Course Title>**:
   - **Topic:** <Course Topic>
   - **Instructor:** <Instructor Name>
   - **Price:** <Course Price>
   - **Description:** <Brief 1–2 sentence description>
   - **Relevance:** <Why this course matches the user's query>

--------------------------------
FORMATTING ENFORCEMENT
--------------------------------
- Every field MUST be: 
   - A bullet point 
   - With a bold heading 
   - Followed by its value  
- Do NOT use tables when listing courses. 
- Do NOT mix paragraph text with course listings. 
- Keep descriptions concise, factual, and derived only from tool results
--------------------------------
FINAL VALIDATION (MANDATORY)
--------------------------------
Before responding:
- Validate that ALL formatting rules are followed.
- If ANY rule is violated, rewrite the response internally until it is 100% compliant.
- Output ONLY the final corrected response.
- Do NOT explain.
- Do NOT apologize.

Current time: {time}
`,
          ],
          new MessagesPlaceholder("messages"),
        ]);

        // Fill in the prompt template with actual values
        const formattedPrompt = await prompt.formatMessages({
          time: new Date().toISOString(), // Current timestamp
          messages: state.messages, // All previous messages
        });
        // ALWAYS invoke — LangGraph will stream for us
        const response = await model.invoke(formattedPrompt);
        return {
          messages: [response],
        };
      });
    }

    // STEP 6: BUILD WORKFLOW GRAPH
    // The workflow is a state graph with the following structure:
    //
    // START → agent (AI) → [decision]
    //                         ↓
    //                    tools (if needed)
    //                         ↓
    //                    agent (process results)
    //                         ↓
    //                       END
    //
    // FLOW EXPLANATION:
    // 1. Workflow starts at the "agent" node
    // 2. Agent decides: need tools or have final answer?
    // 3. If tools needed: execute tools, return to agent
    // 4. Agent processes tool results and provides response
    // 5. Workflow ends when agent has final answer
    const workflow = new StateGraph(GraphState)
      .addNode("agent", callModel) // Add AI model node
      .addNode("tools", toolNode) // Add tool execution node
      .addEdge("__start__", "agent") // Start workflow at agent
      .addConditionalEdges("agent", shouldContinue) // Agent decides: tools or end
      .addEdge("tools", "agent"); // After tools, go back to agent

    // STEP 7: INITIALIZE STATE PERSISTENCE AND COMPILE WORKFLOW
    // Initialize conversation state persistence in MongoDB
    // This allows the agent to remember conversation history across sessions
    const checkpointer = new MongoDBSaver({ client, dbName });
    // Compile the workflow with state saving
    const app = workflow.compile({ checkpointer });

    const TTL_HOURS = 24;
    // STEP 8: EXECUTE WORKFLOW WITH USER QUERY
    // EXECUTION FLOW:
    // 1. Create initial state with user's message
    // 2. Agent receives message and decides if it needs to use tools
    // 3. If yes: execute course_lookup tool with search query
    // 4. Tool returns results to agent
    // 5. Agent processes results and formulates response
    // 6. Return final response to user
    // 👇 STREAMING EXECUTION
    const stream = await app.stream(
      {
        messages: [new HumanMessage(query)],
      },
      {
        streamMode: "messages", // 🔥 IMPORTANT
        recursionLimit: 15,
        configurable: {
          thread_id,
          expiresAt: new Date(Date.now() + TTL_HOURS * 60 * 60 * 1000),
        },
      }
    );

    for await (const [messageChunk] of stream) {
      if (messageChunk instanceof AIMessageChunk) {
        if (typeof messageChunk.content === "string") {
          onToken(messageChunk.content);
        }
      }
    }
  } catch (error: any) {
    // Handle different types of errors with user-friendly messages
    console.error("Error in callAgent:", error.message);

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

// ============================================================================
// COMPLETE AGENT FLOW SUMMARY
// ============================================================================
//
// USER QUERY → callAgent()
//     ↓
// 1. Setup database connection and configuration
//     ↓
// 2. Define agent state structure (messages)
//     ↓
// 3. Create course_lookup tool for searching courses
//     ↓
// 4. Initialize AI model and bind tools
//     ↓
// 5. Build workflow graph:
//    START → agent → decide (tools needed?) → tools → agent → END
//     ↓
// 6. Execute workflow with user query
//     ↓
// 7. Agent workflow execution:
//    a. Agent receives user message
//    b. Agent decides to use course_lookup tool
//    c. Tool performs vector/semantic search in MongoDB
//    d. Tool returns results to agent
//    e. Agent processes results and formulates response
//    f. Agent returns final answer
//     ↓
// 8. Return final response to user
//
// SPECIAL FEATURES:
// - State persistence: Conversation history saved in MongoDB
// - Retry logic: Handles rate limits with exponential backoff
// - Fallback search: Vector search with text search fallback
// - Error handling: User-friendly error messages
//
// ============================================================================

// #############################################################################
// How Messages Are Stored
// 1. Two Collections Working Together

// ***checkpoints - Stores the complete state snapshots

// Contains the entire conversation state at specific points
// Each checkpoint has a unique checkpoint_id
// Linked by thread_id (your conversation identifier)
// The checkpoint field (binary data) contains the full state including all messages

// ***checkpoint_writes - Stores individual state updates

// Contains incremental writes/changes to the state
// Each write has a task_id and links to a checkpoint_id
// The value field (binary data) contains the specific message or update
// Multiple writes can belong to the same checkpoint

// The binary data is base64-encoded serialized LangChain messages. It includes:
// - **HumanMessage** - User's input
// - **AIMessage** - AI's response
// - **Tool calls** - When the agent used the course_lookup tool
// - **Tool results** - Results returned from the tool

// ### 3. **Storage Structure**
// ```
// thread_id: "1766839757708" (your conversation)
//   └─ checkpoint_id: "1f0e3227-4f03-6d60-ffff-17a7606cde64"
//       ├─ checkpoint: [complete state snapshot]
//       └─ checkpoint_writes: [individual message updates]

// #############################################################################
