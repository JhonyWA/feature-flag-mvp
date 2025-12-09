// sdkRouter.js
import express from "express";
import pool from "../config/db.js"; // ajusta o caminho se precisar

const router = express.Router();

/**
 * GET /sdk/flags
 * Retorna todos os flags da tabela `flags` como:
 * { flags: { [key]: enabled } }
 */
router.get("/flags", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT key, enabled FROM flags ORDER BY key ASC"
    );

    const flags = {};

    for (const row of result.rows) {
      flags[row.key] = row.enabled;
    }

    res.json({ flags });
  } catch (error) {
    console.error("Error loading flags for SDK:", error);
    res.status(500).json({ error: "Failed to load flags" });
  }
});

export default router;
