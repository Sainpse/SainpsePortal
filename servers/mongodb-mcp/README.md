# MongoDB MCP Server

This MCP server exposes the `SainpsePortal.watchlist` collection via tools that an AI agent can call to insert, query, update, delete, count, or aggregate documents.

## Quick start

```bash
cd servers/mongodb-mcp
cp .env.example .env   # optional, or export the variables inline
npm install            # already run once, keep dependencies in sync
npm run dev            # runs the MCP server over stdio

# Optional: start the HTTP API (POST /watchlist)
npm run dev:http
```

### Required environment

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | Your MongoDB connection string (defaults to the provided Sainpse Atlas cluster). |
| `MONGODB_DB` | Database name, defaults to `SainpsePortal`. |
| `WATCHLIST_COLLECTION` | Collection name, defaults to `watchlist`. |

## Available tools

| Tool | Description |
## HTTP API

The lightweight Fastify server in `src/httpServer.ts` exposes a REST surface that the frontend can call directly.

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/health` | Basic liveness probe. |
| `POST` | `/watchlist` | Validate and insert a watchlist entry. |

Environment variables:

| Variable | Description | Default |
| --- | --- | --- |
| `PORT` or `WATCHLIST_API_PORT` | Port to listen on | `8787` |
| `HOST` | Host binding | `0.0.0.0` |
| `CORS_ORIGIN` | Comma-separated list of allowed origins. If omitted, all origins are allowed. | `*` |

| --- | --- |
| `watchlist.ensure` | Creates the collection and default indexes if they are missing. |
| `watchlist.insert` | Inserts a new join-waitlist document. |
| `watchlist.find` | Queries the collection with MongoDB find options. |
| `watchlist.update` | Runs an updateOne/updateMany operation. |
| `watchlist.delete` | Deletes one or many documents. |
| `watchlist.aggregate` | Runs an aggregation pipeline. |
| `watchlist.count` | Counts documents that match a filter. |

## Testing

Unit tests spin up an in-memory MongoDB instance:

```bash
cd servers/mongodb-mcp
npm test
```

The tests perform an insert/find/update/delete cycle to ensure the service is wired correctly without touching the production cluster.
