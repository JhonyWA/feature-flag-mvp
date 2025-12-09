import express from 'express';
import flagController from './flagController.js';
import feedbackRouter from './feedback/feedbackRouters.js';
import validateBodyIsJson from '../utils/validateBodyIsJson.js';

const router = express.Router();

router.post('/', validateBodyIsJson, flagController.register);
router.get('/', flagController.list);
router.delete('/:key', flagController.delete);
router.put('/:key', validateBodyIsJson, flagController.edit);
router.get('/:key', flagController.getByKey, (req,res)=>{return res.status(200).json(req.flag)});


router.patch("/:id/toggle", async (req, res) => {
  const { id } = req.params;
  const { enabled } = req.body; // true / false

  try {
    const result = await pool.query(
      "UPDATE flags SET enabled = $1, updated_at = NOW() WHERE id = $2 RETURNING key, enabled",
      [enabled, id]
    );

    const updatedFlag = result.rows[0];

    // avisa todo mundo no WebSocket
    emitFlagUpdated(updatedFlag.key, updatedFlag.enabled);

    res.json(updatedFlag);
  } catch (error) {
    console.error("Error updating flag:", error);
    res.status(500).json({ error: "Failed to update flag" });
  }
});


router.use('/:key/feedback', flagController.getByKey, feedbackRouter)

export default router