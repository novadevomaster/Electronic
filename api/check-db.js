import { Pool } from 'pg';

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

export default async function handler(request, response) {
    try {
        const client = await pool.connect();
        const result = await client.query('SELECT NOW()');
        const results = { 'results': (result) ? result.rows : null };
        client.release();
        return response.status(200).json(results);
    } catch (err) {
        console.error(err);
        return response.status(500).json({ error: 'Internal Server Error', details: err.message });
    }
}
