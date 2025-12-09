import pool from "../config/db.js";

export async function createFlegDB({ key, name, description, enabled }) {
  try {
    const result = await pool.query(
      `INSERT INTO flags (key, name, description, enabled)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [key, name, description ?? null, enabled ?? false]
    );

    return result.rows[0];
  } catch (err) {
    // erro on key duplicate (Postgres code 23505)
    if (err.code === "23505") {
      throw new Error("Flag key already exists");
    }

    console.error("Database error:", err);
    throw err;
  }
}

export async function listFlagsDB() {
  try {
    const result = await pool.query(
      `SELECT *
       FROM flags
       ORDER BY created_at DESC`
    );

    return result.rows;
  } catch (err) {
    console.error("Database error (ListFlagsDB):", err);
    throw err;
  }
}

export async function deletateFlagDB(key) {
  try {
    const result = await pool.query(
      `DELETE FROM flags
       WHERE key = $1
       RETURNING *`,
      [key]
    );

    return result.rows[0];

  } catch (err) {
    console.error("Database error (ListFlagsDB):", err);
    throw err;
  }
}

export async function editFlagDB(key, { key_new, name, description, enabled }) {
  try {
    const result = await pool.query(
      `UPDATE flags
       SET 
         key = COALESCE($1, key),
         name = COALESCE($2, name),
         description = COALESCE($3, description),
         enabled = COALESCE($4, enabled),
         updated_at = NOW()
       WHERE key = $5
       RETURNING *`,
      [
        key_new ?? null,
        name ?? null,
        description ?? null,
        enabled ?? null,
        key
      ]
    )

    if (result.rows.length === 0) {
      throw new Error("Flag not found");
    }

    return result.rows[0];
  } catch (err) {
    console.error("Database error (editFlagDB):", err);
    throw err;
  }
}

export async function getFlagByKeyDB(flagKey) {
  try {
    const result = await pool.query(
      `
      SELECT 
        f.id,
        f.key,
        f.name,
        f.description,
        f.enabled,
        f.created_at,
        f.updated_at,
        ROUND(AVG(fe.rating)::numeric, 1) AS average_rating,
        COUNT(fe.id)::INT AS feedback_count
      FROM flags f
      LEFT JOIN feedback fe ON fe.flag_id = f.id
      WHERE f.key = $1
      GROUP BY 
        f.id, f.key, f.name, f.description, 
        f.enabled, f.created_at, f.updated_at
      LIMIT 1;
      `,
      [flagKey]
    );

    return result.rows[0] || null;

  } catch (err) {
    console.error("Database error (getFlagByKeyDB):", err);
    throw err;
  }
}



export async function listFlagsWithStatsDB() {
  try {
    const result = await pool.query(
      `
      SELECT 
        f.id,
        f.key,
        f.name,
        f.description,
        f.enabled,
        f.created_at,
        f.updated_at,
        ROUND(AVG(fe.rating)::numeric, 1) AS average_rating,
        COUNT(fe.id)::INT AS feedback_count
      FROM flags f
      LEFT JOIN feedback fe ON fe.flag_id = f.id
      GROUP BY 
        f.id, f.key, f.name, f.description, 
        f.enabled, f.created_at, f.updated_at
      ORDER BY f.created_at DESC;
      `
    );

    return result.rows;
  } catch (err) {
    console.error('Database error (listFlagsWithStatsDB):', err);
    throw err;
  }
}