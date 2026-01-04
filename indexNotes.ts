import "dotenv/config";
import { promises as fs } from "fs";
import path from "path";
import { MongoClient } from "mongodb";

import { Document } from "langchain/document";
import { OpenAIEmbeddings } from "@langchain/openai";
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";

/* ------------------------------------------------------------------
   CONFIG
------------------------------------------------------------------ */
const MONGODB_URI = process.env.MONGODB_ATLAS_URI as string;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY as string;

const DB_NAME = "notes";
const COLLECTION_NAME = "notes_embeddings";
const VECTOR_INDEX_NAME = "notes_vector_index";

const DOCS_DIR = "assets/docs";

/* ------------------------------------------------------------------
   CREATE VECTOR SEARCH INDEX (RUN ONCE)
------------------------------------------------------------------ */
async function createVectorIndex(client: MongoClient) {
  const db = client.db(DB_NAME);

  const collections = await db
    .listCollections({ name: COLLECTION_NAME })
    .toArray();

  if (collections.length === 0) {
    await db.createCollection(COLLECTION_NAME);
    console.log(`Created collection: ${COLLECTION_NAME}`);
  }

  const collection = db.collection(COLLECTION_NAME);

  await collection.createSearchIndex({
    name: VECTOR_INDEX_NAME,
    type: "vectorSearch",
    definition: {
      fields: [
        {
          type: "vector",
          path: "embedding",
          numDimensions: 1536,
          similarity: "cosine",
        },
      ],
    },
  });

  console.log("Vector search index ready");
}

/* ------------------------------------------------------------------
   ADVANCED CHUNKING: SPLIT BY PROBLEM (### HEADINGS)
------------------------------------------------------------------ */
function splitByProblem(content: string, source: string): Document[] {
  const sections = content.split(/\n###\s+/);
  const docs: Document[] = [];

  for (let i = 0; i < sections.length; i++) {
    const rawSection = sections[i].trim();
    if (!rawSection) continue;

    const section =
      i === 0 && !content.startsWith("###") ? rawSection : `### ${rawSection}`;

    const titleMatch = section.match(/^###\s+(.*)/);
    const title = titleMatch ? titleMatch[1].trim() : "Unknown";

    docs.push(
      new Document({
        pageContent: section,
        metadata: {
          source,
          title,
          type: "solution",
        },
      })
    );
  }

  return docs;
}

/* ------------------------------------------------------------------
   LOAD ALL MARKDOWN FILES + APPLY STRUCTURED CHUNKING
------------------------------------------------------------------ */
async function loadMarkdownDocuments(): Promise<Document[]> {
  const fileNames = await fs.readdir(DOCS_DIR);
  const allDocs: Document[] = [];

  for (const fileName of fileNames) {
    if (!fileName.endsWith(".md")) continue;

    const filePath = path.join(DOCS_DIR, fileName);
    const content = await fs.readFile(filePath, "utf-8");

    console.log(`Vectorizing ${fileName}`);

    const docs = splitByProblem(content, fileName);
    allDocs.push(...docs);
  }

  return allDocs;
}

/* ------------------------------------------------------------------
   INDEX DOCUMENTS INTO MONGODB ATLAS VECTOR SEARCH
------------------------------------------------------------------ */
async function indexNotes() {
  const client = new MongoClient(MONGODB_URI);
  await client.connect();

  await createVectorIndex(client);

  const documents = await loadMarkdownDocuments();

  const embeddings = new OpenAIEmbeddings({
    apiKey: OPENAI_API_KEY,
    modelName: "text-embedding-3-small",
  });

  const db = client.db(DB_NAME);
  const collection = db.collection(COLLECTION_NAME);

  await MongoDBAtlasVectorSearch.fromDocuments(documents, embeddings, {
    collection,
    indexName: VECTOR_INDEX_NAME,
    textKey: "pageContent",
    embeddingKey: "embedding",
  });

  console.log(`Indexed ${documents.length} problem-level chunks`);

  await client.close();
}

/* ------------------------------------------------------------------
   ENTRY POINT
------------------------------------------------------------------ */
indexNotes().catch((err) => {
  console.error("Indexing failed:", err);
  process.exit(1);
});

// *********************************************************************
// import "dotenv/config";
// import { promises as fs } from "fs";
// import path from "path";
// import { MongoClient } from "mongodb";

// import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
// import { OpenAIEmbeddings } from "@langchain/openai";
// import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";

// /**
//  * CONFIG
//  */
// const MONGODB_URI = process.env.MONGODB_ATLAS_URI as string;
// const OPENAI_API_KEY = process.env.OPENAI_API_KEY as string;

// const DB_NAME = "notes";
// const COLLECTION_NAME = "notes_embeddings";
// const VECTOR_INDEX_NAME = "notes_vector_index";

// const DOCS_DIR = "assets/docs";

// /**
//  * Create vector search index (run once)
//  */
// async function createVectorIndex(client: MongoClient) {
//   const db = client.db(DB_NAME);

//   const collections = await db
//     .listCollections({ name: COLLECTION_NAME })
//     .toArray();

//   if (collections.length === 0) {
//     await db.createCollection(COLLECTION_NAME);
//     console.log(`Created collection: ${COLLECTION_NAME}`);
//   }

//   const collection = db.collection(COLLECTION_NAME);

//   await collection.createSearchIndex({
//     name: VECTOR_INDEX_NAME,
//     type: "vectorSearch",
//     definition: {
//       fields: [
//         {
//           type: "vector",
//           path: "embedding",
//           numDimensions: 1536,
//           similarity: "cosine",
//         },
//       ],
//     },
//   });

//   console.log("Vector search index ready");
// }

// /**
//  * Load + split ALL markdown files
//  */
// async function loadMarkdownDocuments() {
//   const fileNames = await fs.readdir(DOCS_DIR);

//   const splitter = RecursiveCharacterTextSplitter.fromLanguage("markdown", {
//     chunkSize: 800,
//     chunkOverlap: 100,
//   });

//   const allDocs = [];

//   for (const fileName of fileNames) {
//     if (!fileName.endsWith(".md")) continue;

//     const filePath = path.join(DOCS_DIR, fileName);
//     const content = await fs.readFile(filePath, "utf-8");

//     console.log(`Vectorizing ${fileName}`);

//     const docs = await splitter.createDocuments(
//       [content],
//       [{ source: fileName }]
//     );

//     allDocs.push(...docs);
//   }

//   return allDocs;
// }

// /**
//  * Index documents into MongoDB Atlas Vector Search
//  */
// async function indexNotes() {
//   const client = new MongoClient(MONGODB_URI);
//   await client.connect();

//   await createVectorIndex(client);

//   const documents = await loadMarkdownDocuments();

//   const embeddings = new OpenAIEmbeddings({
//     apiKey: OPENAI_API_KEY,
//     modelName: "text-embedding-3-small",
//   });

//   const db = client.db(DB_NAME);
//   const collection = db.collection(COLLECTION_NAME);

//   await MongoDBAtlasVectorSearch.fromDocuments(documents, embeddings, {
//     collection,
//     indexName: VECTOR_INDEX_NAME,
//     textKey: "pageContent",
//     embeddingKey: "embedding",
//   });

//   console.log(`Indexed ${documents.length} chunks`);
//   await client.close();
// }

// /**
//  * ENTRY POINT
//  */
// indexNotes().catch(console.error);
