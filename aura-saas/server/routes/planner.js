const express = require('express');
const router = express.Router();
const plannerController = require('../controllers/plannerController');

router.get('/log', plannerController.getDailyLog);
router.post('/upsert', plannerController.upsertDailyLog);

module.exports = router;
