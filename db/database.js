import pg from 'pg';

// This module owns one pool per server process. Requests and the session
// store share it, and the pool manages individual database connections.
export const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL
});
