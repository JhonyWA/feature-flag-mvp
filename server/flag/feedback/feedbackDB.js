import pool from "../../config/db.js";

export async function createFeedbackDB({ flag_id, comment, rating }) {
    try{
        const result = await pool.query(
            `INSERT INTO feedback (flag_id, rating, comment)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [flag_id, rating, comment ?? null]
        )

        return result.rows[0];
    }catch(err){
        console.error("Database error:", err);
        throw err;
    }
}

export async function listFeedbackByFlagIdDB(flag_id, { limit, offset }) {
  try {
    const result = await pool.query(
      `
      SELECT 
        id,
        flag_id,
        rating,
        comment,
        created_at,
        COUNT(*) OVER() AS total_count
      FROM feedback
      WHERE flag_id = $1
      ORDER BY created_at DESC
      LIMIT $2 OFFSET $3
      `,
      [flag_id, limit, offset]
    );

    const rows = result.rows;
    const total = rows.length > 0 ? Number(rows[0].total_count) : 0;

    // remove o campo total_count de cada item
    const items = rows.map(({ total_count, ...rest }) => rest);

    return { items, total };
  } catch (err) {
    console.error('Database error (listFeedbackByFlagIdDB):', err);
    throw err;
  }
}

export async function deleteFeedbackDB(id) {
    try {
        const result = await pool.query(
            `DELETE FROM feedback
             WHERE id = $1
             RETURNING *`,
            [id]
        )
        return result.rows[0];
    } catch (error) {
        console.error("Database error (ListFlagsDB):", err);
        throw err; 
    }
}