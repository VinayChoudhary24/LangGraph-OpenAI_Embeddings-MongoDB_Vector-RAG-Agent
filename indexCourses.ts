// Import Google's Gemini embeddings for converting text into AI vector representations
// Embeddings are numerical representations of text that capture semantic meaning
// import {
//   ChatGoogleGenerativeAI,
//   GoogleGenerativeAIEmbeddings,
// } from "@langchain/google-genai";
import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
// Import MongoDB client for establishing database connections
// ObjectId is used to work with MongoDB's unique identifier format
import { MongoClient, ObjectId } from "mongodb";
// Import MongoDB Atlas vector search functionality for storing and querying vector embeddings
// This allows semantic search capabilities in MongoDB
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";
import "dotenv/config";

// pipeline IS this:
// MongoDB → Text → Embedding Model → Vector

// Create MongoDB client instance using connection string from environment variables
const client = new MongoClient(process.env.MONGODB_ATLAS_URI as string);
// Database and collection names - centralized for easy maintenance
const DB_NAME = "LMS";
const COURSE_COLLECTION = "courses"; // Main collection storing course documents
const VECTOR_COLLECTION = "course_vectors"; // Collection storing vector embeddings for semantic search
const VECTOR_INDEX_NAME = "course_vector_index"; // Name of the Atlas Search vector index

/**
 * VECTOR INDEX CREATION
 * Creates a vector search index in MongoDB Atlas
 * This function should only be run once during initial setup
 * The index enables fast similarity searches on vector embeddings
 */
async function createVectorSearchIndex() {
  // Connect to the specified database
  await client.connect();
  const db = client.db(DB_NAME);

  const collections = await db
    .listCollections({ name: VECTOR_COLLECTION })
    .toArray();

  if (collections.length === 0) {
    await db.createCollection(VECTOR_COLLECTION);
    console.log(`Created collection: ${VECTOR_COLLECTION}`);
  }
  // Get reference to the vector storage collection
  const collection = db.collection(VECTOR_COLLECTION);

  // Create a specialized search index for vector similarity searches
  await collection.createSearchIndex({
    name: VECTOR_INDEX_NAME, // Unique identifier for this index
    type: "vectorSearch", // Specifies this is a vector search index (not text search)
    definition: {
      fields: [
        {
          type: "vector", // Field type is vector (array of numbers)
          path: "embedding", // The document field containing the vector
          // numDimensions: 768, // Vector size (must match Google's text-embedding-004 model output)
          numDimensions: 1536, // Vector size for OpenAI text-embedding-3-small
          similarity: "cosine", // Use cosine similarity for comparing vectors (measures angle between vectors)
        },
      ],
    },
  });

  console.log("Vector search index ready");
}

/**
 * TEXT PREPARATION FOR EMBEDDING
 * Builds a comprehensive text representation of a course for embedding generation
 * Combines all relevant course information into a single searchable text
 *
 * @param course - The course document from MongoDB with populated relations
 * @returns A formatted string containing all course details
 */
async function buildCourseEmbeddingTextWithSummary(
  course: any
): Promise<string> {
  const instructor = `${course.instructor?.firstName || ""} ${
    course.instructor?.lastName || ""
  }`.trim();
  const tags = (course.tags || []).join(", ");

  // Use AI to create a concise, searchable summary
  // Gemini
  // const model = new ChatGoogleGenerativeAI({
  //   apiKey: process.env.GOOGLE_API_KEY,
  //   model: "gemini-1.0-pro", // Fast and cheap for summarization
  //   temperature: 0.7, // Set creativity level (0.7 = moderately creative)
  // });

  const model = new ChatOpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    modelName: "gpt-4o-mini", // fast + cheap + stable
    temperature: 0.7,
  });

  const promptTemplate = PromptTemplate.fromTemplate(`
Create a concise, natural summary for a course optimized for semantic search.

Course Details:
- Title: {title}
- Description: {description}
- Tags: {tags}
- Duration: {duration} hours
- Category: {category}
- Instructor: {instructor}
- Language: {language}

Generate a 3-5 sentence summary that naturally incorporates all key information for semantic search. Focus on what students will learn and who it's for.
  `);

  const chain = promptTemplate.pipe(model);

  const result = await chain.invoke({
    title: course.title,
    description: course.description,
    tags: tags,
    duration: course.duration,
    category: course.category?.name || "general",
    instructor: instructor,
    language: course.language,
  });

  return result.content.toString();
}
// function buildCourseEmbeddingText(course: any): string {
//   return `
//   Course Title: ${course.title}
//   Description: ${course.description}
//   Tags: ${(course.tags || []).join(", ")}
//   Level: ${course.level}
//   Language: ${course.language}
//   Duration: ${course.duration} hours
//   Category: ${course.category?.name || ""}
//   Instructor: ${course.instructor?.firstName || ""} ${
//     course.instructor?.lastName || ""
//   }
//   `;
//   // Average Rating: ${course.ratingStats?.averageRating || 0} // Default to 0 if no ratings
//   // Total Reviews: ${course.ratingStats?.totalReviews || 0}
// }

/**
 * COURSE INDEXING PROCESS
 * Main function to index all existing courses into the vector search collection
 * This processes each course, generates embeddings, and stores them for semantic search
 */
async function indexCourses() {
  //  Establish connection to MongoDB
  await client.connect();
  const db = client.db(DB_NAME);

  // Fetch all courses with related data using MongoDB aggregation pipeline
  const courses = await db
    .collection(COURSE_COLLECTION)
    .aggregate([
      // Join with users collection to get instructor details
      {
        $lookup: {
          from: "users", // Collection to join with
          localField: "instructor", // Field in courses collection (instructor ID)
          foreignField: "_id", // Field in users collection to match against
          as: "instructor", // Output array field name
        },
      },
      // Convert instructor array to single object (assumes one instructor per course)
      { $unwind: "$instructor" },
      // Join with categories collection to get category details
      {
        $lookup: {
          from: "categories", // Collection to join with
          localField: "category", // Field in categories collection (category ID)
          foreignField: "_id", // Field in categories collection to match against
          as: "category", // Output array field name
        },
      },
      // Convert category array to single object
      { $unwind: "$category" },
    ])
    .toArray(); // Convert to array of documents

  // Initialize Google's embedding model
  // const embeddings = new GoogleGenerativeAIEmbeddings({
  //   apiKey: process.env.GOOGLE_API_KEY, // API key for authentication
  //   modelName: "text-embedding-004", // Specific model version (produces 768-dimensional vectors)
  //   // taskType: "retrieval_document",
  // });
  // OpenAI Embeddings
  const embeddings = new OpenAIEmbeddings({
    apiKey: process.env.OPENAI_API_KEY,
    modelName: "text-embedding-3-small", // 1536 dims
  });

  // // / **KEY FIX: Generate embeddings explicitly and verify they work**
  // const vectorCollection = db.collection(VECTOR_COLLECTION);
  // // Clear existing vectors (optional - remove if you want to keep old data)
  // await vectorCollection.deleteMany({});
  // let successCount = 0;
  // let errorCount = 0;

  // for (const course of courses) {
  //   try {
  //     const textContent = buildCourseEmbeddingText(course);
  //     console.log(`Processing course: ${course.title}`);

  //     // Generate embedding explicitly
  //     const embedding = await embeddings.embedQuery(textContent);

  //     // Verify embedding was generated
  //     if (!embedding || embedding.length === 0) {
  //       console.error(
  //         `Failed to generate embedding for course: ${course.title}`
  //       );
  //       errorCount++;
  //       continue;
  //     }

  //     console.log(`Generated embedding with ${embedding.length} dimensions`);

  //     // Insert document with embedding
  //     await vectorCollection.insertOne({
  //       pageContent: textContent,
  //       embedding: embedding,
  //       metadata: {
  //         courseId: course._id,
  //         price: course.price,
  //         level: course.level,
  //         isFeatured: course.isFeatured,
  //         status: course.status,
  //       },
  //     });

  //     successCount++;
  //   } catch (error) {
  //     console.error(`Error processing course ${course.title}:`, error);
  //     errorCount++;
  //   }
  // }

  // Transform course documents into the format required by LangChain (await summaries)
  const vectorDocs = await Promise.all(
    courses.map(async (course) => ({
      pageContent: await buildCourseEmbeddingTextWithSummary(course), // The text that will be converted to vectors
      metadata: {
        courseId: course._id,
        price: course.price,
        isFeatured: course.isFeatured,
        status: course.status,
      },
    }))
  );

  // Create vector embeddings and store them in MongoDB
  // This automatically:
  // 1. Generates embeddings for each document's pageContent
  // 2. Stores the embeddings in the vector collection
  // 3. Associates metadata with each vector
  await MongoDBAtlasVectorSearch.fromDocuments(
    vectorDocs, // Array of documents to embed
    embeddings, // Embedding model instance
    {
      collection: db.collection(VECTOR_COLLECTION), // Where to store vectors
      indexName: VECTOR_INDEX_NAME, // Which index to use for searches
      embeddingKey: "embedding", // Field name for storing the vector
      textKey: "pageContent", // Field name for storing the original text
    }
  );

  console.log(`Indexed ${vectorDocs.length} courses`);
  // Clean up: close database connection
  await client.close();
}

/**
 * SCRIPT EXECUTION
 * Main execution function
 * Orchestrates the complete indexing workflow:
 * 1. Create the vector search index (if it doesn't exist)
 * 2. Process and index all courses
 */
async function run() {
  await createVectorSearchIndex();
  await new Promise((resolve) => setTimeout(resolve, 5000));
  await indexCourses();
}

run().catch(console.error);

// ###################   OLD CODE ###################################
// // Import Google's Gemini chat model and embeddings for AI text generation and vector creation
// import { ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings } from "@langchain/google-genai"
// // Import structured output parser to ensure AI returns data in specific format
// import { StructuredOutputParser } from "@langchain/core/output_parsers"
// // Import MongoDB client for database connection
// import { MongoClient } from "mongodb"
// // Import MongoDB Atlas vector search for storing and searching embeddings
// import { MongoDBAtlasVectorSearch } from "@langchain/mongodb"
// // Import Zod for data schema validation and type safety
// import { z } from "zod"
// // Load environment variables from .env file (API keys, connection strings)
// import "dotenv/config"

// // Create MongoDB client instance using connection string from environment variables
// const client = new MongoClient(process.env.MONGODB_ATLAS_URI as string)

// // Initialize Google Gemini chat model for generating synthetic furniture data
// const llm = new ChatGoogleGenerativeAI({
//   model: "gemini-1.5-flash",  // Use Gemini 1.5 Flash model
//   temperature: 0.7,               // Set creativity level (0.7 = moderately creative)
//   apiKey: process.env.GOOGLE_API_KEY, // Google API key from environment variables
// })

// // Define schema for furniture item structure using Zod validation
// const itemSchema = z.object({
//   item_id: z.string(),                    // Unique identifier for the item
//   item_name: z.string(),                  // Name of the furniture item
//   item_description: z.string(),           // Detailed description of the item
//   brand: z.string(),                      // Brand/manufacturer name
//   manufacturer_address: z.object({        // Nested object for manufacturer location
//     street: z.string(),                   // Street address
//     city: z.string(),                     // City name
//     state: z.string(),                    // State/province
//     postal_code: z.string(),              // ZIP/postal code
//     country: z.string(),                  // Country name
//   }),
//   prices: z.object({                      // Nested object for pricing information
//     full_price: z.number(),               // Regular price
//     sale_price: z.number(),               // Discounted price
//   }),
//   categories: z.array(z.string()),        // Array of category tags
//   user_reviews: z.array(                  // Array of customer reviews
//     z.object({
//       review_date: z.string(),            // Date of review
//       rating: z.number(),                 // Numerical rating (1-5)
//       comment: z.string(),                // Review text comment
//     })
//   ),
//   notes: z.string(),                      // Additional notes about the item
// })

// // Create TypeScript type from Zod schema for type safety
// type Item = z.infer<typeof itemSchema>

// // Create parser that ensures AI output matches our item schema
// const parser = StructuredOutputParser.fromZodSchema(z.array(itemSchema))

// // Function to create database and collection before seeding
// async function setupDatabaseAndCollection(): Promise<void> {
//   console.log("Setting up database and collection...")

//   // Get reference to the inventory_database database
//   const db = client.db("inventory_database")

//   // Create the items collection if it doesn't exist
//   const collections = await db.listCollections({ name: "items" }).toArray()

//   if (collections.length === 0) {
//     await db.createCollection("items")
//     console.log("Created 'items' collection in 'inventory_database' database")
//   } else {
//     console.log("'items' collection already exists in 'inventory_database' database")
//   }
// }

// // Function to create vector search index
// async function createVectorSearchIndex(): Promise<void> {
//   try {
//     const db = client.db("inventory_database")
//     const collection = db.collection("items")
//     await collection.dropIndexes()
//     const vectorSearchIdx = {
//       name: "vector_index",
//       type: "vectorSearch",
//       definition: {
//         "fields": [
//           {
//             "type": "vector",
//             "path": "embedding",
//             "numDimensions": 768,
//             "similarity": "cosine"
//           }
//         ]
//       }
//     }
//     console.log("Creating vector search index...")
//     await collection.createSearchIndex(vectorSearchIdx);

//     console.log("Successfully created vector search index");
//   } catch (e) {
//     console.error('Failed to create vector search index:', e);
//   }
// }

// async function generateSyntheticData(): Promise<Item[]> {
//   // Create detailed prompt instructing AI to generate furniture store data
//   const prompt = `You are a helpful assistant that generates furniture store item data. Generate 10 furniture store items. Each record should include the following fields: item_id, item_name, item_description, brand, manufacturer_address, prices, categories, user_reviews, notes. Ensure variety in the data and realistic values.

//   ${parser.getFormatInstructions()}`  // Add format instructions from parser

//   // Log progress to console
//   console.log("Generating synthetic data...")

//   // Send prompt to AI and get response
//   const response = await llm.invoke(prompt)
//   // Parse AI response into structured array of Item objects
//   return parser.parse(response.content as string)
// }

// // Function to create a searchable text summary from furniture item data
// async function createItemSummary(item: Item): Promise<string> {
//   // Return Promise for async compatibility (though this function is synchronous)
//   return new Promise((resolve) => {
//     // Extract manufacturer country information
//     const manufacturerDetails = `Made in ${item.manufacturer_address.country}`
//     // Join all categories into comma-separated string
//     const categories = item.categories.join(", ")
//     // Convert user reviews array into readable text format
//     const userReviews = item.user_reviews
//       .map(
//         (review) =>
//           `Rated ${review.rating} on ${review.review_date}: ${review.comment}`
//       )
//       .join(" ")  // Join multiple reviews with spaces
//     // Create basic item information string
//     const basicInfo = `${item.item_name} ${item.item_description} from the brand ${item.brand}`
//     // Format pricing information
//     const price = `At full price it costs: ${item.prices.full_price} USD, On sale it costs: ${item.prices.sale_price} USD`
//     // Get additional notes
//     const notes = item.notes

//     // Combine all information into comprehensive summary for vector search
//     const summary = `${basicInfo}. Manufacturer: ${manufacturerDetails}. Categories: ${categories}. Reviews: ${userReviews}. Price: ${price}. Notes: ${notes}`

//     // Resolve promise with complete summary
//     resolve(summary)
//   })
// }

// // Main function to populate database with AI-generated furniture data
// async function seedDatabase(): Promise<void> {
//   try {
//     // Establish connection to MongoDB Atlas
//     await client.connect()
//     // Ping database to verify connection works
//     await client.db("admin").command({ ping: 1 })
//     // Log successful connection
//     console.log("You successfully connected to MongoDB!")

//     // Setup database and collection
//     await setupDatabaseAndCollection()

//     // Create vector search index
//     await createVectorSearchIndex()

//     // Get reference to specific database
//     const db = client.db("inventory_database")
//     // Get reference to items collection
//     const collection = db.collection("items")

//     // Clear existing data from collection (fresh start)
//     await collection.deleteMany({})
//     console.log("Cleared existing data from items collection")

//     // Generate new synthetic furniture data using AI
//     const syntheticData = await generateSyntheticData()

//     // Process each item: create summary and prepare for vector storage
//     const recordsWithSummaries = await Promise.all(
//       syntheticData.map(async (record) => ({
//         pageContent: await createItemSummary(record),  // Create searchable summary
//         metadata: {...record},                         // Preserve original item data
//       }))
//     )

//     // Store each record with vector embeddings in MongoDB
//     for (const record of recordsWithSummaries) {
//       // Create vector embeddings and store in MongoDB Atlas using Gemini
//       await MongoDBAtlasVectorSearch.fromDocuments(
//         [record],                    // Array containing single record
//         new GoogleGenerativeAIEmbeddings({            // Google embedding model
//           apiKey: process.env.GOOGLE_API_KEY,         // Google API key
//           modelName: "text-embedding-004",            // Google's standard embedding model (768 dimensions)
//         }),
//         {
//           collection,                // MongoDB collection reference
//           indexName: "vector_index", // Name of vector search index
//           textKey: "embedding_text", // Field name for searchable text
//           embeddingKey: "embedding", // Field name for vector embeddings
//         }
//       )

//       // Log progress for each successfully processed item
//       console.log("Successfully processed & saved record:", record.metadata.item_id)
//     }

//     // Log completion of entire seeding process
//     console.log("Database seeding completed")

//   } catch (error) {
//     // Log any errors that occur during database seeding
//     console.error("Error seeding database:", error)
//   } finally {
//     // Always close database connection when finished (cleanup)
//     await client.close()
//   }
// }

// // Execute the database seeding function and handle any errors
// seedDatabase().catch(console.error)
