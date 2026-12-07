# Aryan AI — starter project

A responsive Hindi/English AI chat website with an Express backend. The API key stays on the server and is never placed in browser code.

## Requirements
- Node.js 18+
- An OpenAI API key (API billing is separate from a ChatGPT subscription)

## Run locally
1. Extract this folder.
2. Open a terminal in the folder and run `npm install`.
3. Copy `.env.example` to `.env`.
4. Put your API key in `.env` as `OPENAI_API_KEY=...`.
5. Run `npm start`.
6. Open `http://localhost:3000`.

## Before publishing
Deploy the Node app to a hosting provider that supports environment variables. Set `OPENAI_API_KEY`, `OPENAI_MODEL` and `PORT` in the host dashboard. Never commit `.env` or share your API key in chat. Add authentication, rate limits, privacy disclosures, and usage limits before opening it to the public.

This is a working starter, not yet a published Android app or public website. The same responsive website can be wrapped as an Android app after deployment.
