import express from 'express';
import feedbackController from './feedbackController.js';
import validateBodyIsJson  from '../../utils/validateBodyIsJson.js';

const router = express.Router();

router.post('/',validateBodyIsJson,feedbackController.register)
router.get('/',feedbackController.listByFlagId)
router.delete('/:id',feedbackController.delete)

export default router;