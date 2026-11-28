# JavaScript Learning Platform

## Run locally

**Requirements** — Node.js 20 or newer and a PostgreSQL database.

1. Clone the repository and open the project folder.
2. Run `npm install`.
3. Create a PostgreSQL database and add a `.env` file in the project root.

   ```dotenv
   DATABASE_URL=postgresql://YOUR_USER:YOUR_PASSWORD@localhost:5432/YOUR_DATABASE
   SESSION_SECRET=replace-with-a-random-secret-of-at-least-32-characters
   PORT=3000
   ```

4. Run `npm start`. The app initializes its database tables on startup.
5. Open [http://localhost:3000](http://localhost:3000) and create an account.

Use `npm run dev` to restart the server automatically when server files change. Keep `.env` out of Git.
