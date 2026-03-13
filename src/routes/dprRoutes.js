const express = require('express');
const router = express.Router({ mergeParams: true });
const { createDPR, getDPRsByProject } = require('../controllers/dprController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.post('/', createDPR);
router.get('/', getDPRsByProject);

module.exports = router;
