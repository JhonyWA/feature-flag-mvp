// server/config/db.js
import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "featureflag",
  password: "postgres",
  port: 5432,
});

async function initDB() {
  try {
    // 1) Garante tabelas
    await pool.query(`
      CREATE TABLE IF NOT EXISTS flags (
        id SERIAL PRIMARY KEY,
        key VARCHAR(100) NOT NULL UNIQUE,
        name VARCHAR(200) NOT NULL,
        description TEXT,
        enabled BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS feedback (
        id SERIAL PRIMARY KEY,
        flag_id INTEGER NOT NULL REFERENCES flags(id) ON DELETE CASCADE,
        rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
        comment TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    console.log("DB tables ensured (created if not exist).");

    // 2) Seed: flag "background_darkmode" + 3 feedbacks
    const flagKey = "background_darkmode";

    // Verifica se já existe
    const existing = await pool.query(
      `SELECT id FROM flags WHERE key = $1`,
      [flagKey]
    );

    let flagId;

    if (existing.rows.length === 0) {
      // cria a flag
      const insertFlagResult = await pool.query(
        `INSERT INTO flags (key, name, description, enabled)
         VALUES ($1, $2, $3, $4)
         RETURNING id`,
        [
          flagKey,
          "Background Dark Mode",
          "Enables the dark mode theme for the product UI",
          true,
        ]
      );

      flagId = insertFlagResult.rows[0].id;

      // cria 3 feedbacks variados
      await pool.query(
        `INSERT INTO feedback (flag_id, rating, comment)
         VALUES 
           ($1, 5, 'Dark mode looks great, easier on the eyes at night.'),
           ($1, 4, 'I like it, but some contrast could be better.'),
           ($1, 2, 'Not a fan, text is a bit hard to read in some sections.');`,
        [flagId]
      );

      console.log('Seed created: flag "background_darkmode" + 3 feedbacks.');
    } else {
      flagId = existing.rows[0].id;
      console.log('Seed already exists for flag "background_darkmode" (id = ' + flagId + ').');
    }
  } catch (err) {
    console.error("Error initializing database", err);
    process.exit(1);
  }
}

// test connection + initialize tables + seed
try {
  await pool.query("SELECT NOW()");
  console.log("DB connected successfully");

  await initDB();
} catch (error) {
  console.error("Error connecting to the database", error);
  process.exit(1);
}

export default pool;
