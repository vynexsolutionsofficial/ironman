# Architecture Implementation Plan: MongoDB + Qdrant + Redis

Since we are proceeding with the modular, high-performance architecture, this document outlines the exact technical implementation steps required to refactor the system over the next 2 weeks to handle TB-scale uploads and deliver lightning-fast, highly accurate search results.

## Proposed Architecture

A highly decoupled microservice pattern ensures that heavy tasks do not block the main API, vector math is handled efficiently by Rust, and state is preserved cleanly in document layouts.

1. **MongoDB**: Acts strictly as the primary Metadata Store (Document paths, User data, Logs, File status).
2. **Qdrant**: Acts as the dedicated Vector Engine for holding document chunks and executing semantic queries.
3. **Redis & BullMQ**: Acts as the rugged message broker, ensuring uploads are queued, retried securely, and processed asynchronously across multiple worker threads.

---

## Sprint 1: Redis & Robust Ingestion Pipeline (Days 1-5)

We will stabilize the ingestion side first, as this prevents the Node.js server from crashing under heavy loads.

### 1. Redis Queue Integration
- Install and spin up a local **Redis** instance (via Docker or native deployment).
- Install `bullmq` alongside `ioredis` in the Node.js backend.
- Replace the primitive `db.collection('processing_queue')` with a specialized BullMQ instance.

#### [NEW] `backend/services/queueService.js`
- Instantiate BullMQ's `Queue` class connected to the Redis host.
- Provide helper methods: `enqueueDocument(fileData)` and `getQueueStatus()`.

#### [MODIFY] `backend/routes/upload.js`
- Remove all `processing_queue` inserts into MongoDB.
- Instead, upon successful file ingestion, call `enqueueDocument(filePath, metadata)`. 
- Return an instant `{ status: 'queued', jobId }` response to the client.

### 2. Stream-Based Extraction & Worker Refactor
- Refactor the `processWorker.js` to utilize BullMQ's `Worker` class, giving us multi-threading capabilities, concurrency limits, and automatic stall recovery.

#### [MODIFY] `backend/workers/processWorker.js`
- Create a new BullMQ `Worker` instance to listen to the `enqueueDocument` events.
- **Critical Memory Fix:** Modify `documentExtractor.js` to parse streams rather than `fs.readFileSync`. If extracting heavy PDFs, we will route them iteratively or offload the extraction completely to a Python subprocess, ensuring V8 heap memory remains low.

---

## Sprint 2: Qdrant Integration & Hybrid Search (Days 6-10)

We will offload mathematical embeddings to Qdrant, making the search feature highly accurate and extremely fast without blowing up MongoDB's limits.

### 1. Connecting Qdrant
- Deploy Qdrant locally (via Docker: `qdrant/qdrant`).
- Connect the Node.js backend using `@qdrant/js-client-rest`.
- We will establish a collection named `document_chunks` with `1536` dimensions (matching the Python Embedder).

### 2. Refactoring The Workflow
#### [MODIFY] `backend/workers/processWorker.js`
- During ingestion, after the Text Chunker creates snippets, we no longer save `chunks` in MongoDB.
- We will transmit the embeddings directly to Qdrant alongside their contextual payload (e.g., `document_id`, `client`, `text`).

#### [MODIFY] `backend/routes/search.js`
- Rewrite the search algorithm to perform a **Dual-Query Hybrid Retrieval**:
    - **Query A (Mongo)**: Executes a lightweight `$regex` metadata string search against the `documents` collection to find exact file name, tag, or project matches.
    - **Query B (Qdrant)**: Sends the User's query vector to Qdrant to retrieve the top 20 semantically related textual chunks.
- Implement **Reciprocal Rank Fusion (RRF)** in JavaScript to seamlessly blend exact metadata matches with conceptual vector similarities, generating one flawless Result Array.

---

## Verification Plan

### Automated Pipeline Load Test
- Initiate an automated script `hammer_upload.js` that loops heavily, pushing 100+ documents (mix of PDF, TXT, DOCX) into the endpoint concurrently.
- Monitor Redis via a UI like Bull-Board to visualize the Queue smoothly digesting files safely at a configured concurrency of `3` workers.

### Hybrid Accuracy Test
- Run a search query using a highly conceptual phrase (e.g., "power specifications for generic HVAC unit").
- Validate that Query B correctly leverages Qdrant to find the exact paragraph.
- Add an exact filename to the query and run it again.
- Validate that Query A correctly identifies the MongoDB document and the Javascript RRF engine boosts it to position #1.
