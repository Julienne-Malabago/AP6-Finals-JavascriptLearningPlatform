# JavaScript Learning Platform — Original Design + Dashboard

## Setup on Windows
1. Extract this ZIP. Open the project folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL` and a random `SESSION_SECRET` (32+ characters). Never commit `.env`.
4. In pgAdmin, create/select your `AP6_db` database. The server automatically runs `db/schema.sql` at startup; you can also execute it in pgAdmin Query Tool.
5. Run `npm start`, then open http://localhost:3000.

Chapter 1 is built from your uploaded `index(1).html` and `script(1).js`, with Higher-Order Function and IIFE removed. Chapter 2 contains 20 factory examples. Accounts and completion are stored in PostgreSQL. Use the dashboard after signing in.

If `.env` is not read, ensure its filename is exactly `.env`, not `.env.txt`. Never share passwords or session secrets.
