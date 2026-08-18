# Rose After Dark

1. Copy `.env.server.example` to `.env` and choose secure event codes. These are checked only by the server.
2. Run `npm install`, then `npm run dev`.
3. Edit `src/content.ts` for names, letter text, memories, photos, and music. Never commit real codes.

## Render deployment

This project includes `render.yaml`. Push it to a private GitHub repository, create a **Blueprint** from that repository in Render, then replace all four generated environment variables with the codes you want to use. Render builds the client and runs the Socket.IO server together, so everyone uses the same realtime session.

The in-memory session survives refreshes and reconnects while the service is running. For long-term archival across a Render restart, attach Render Postgres in a later step.
