const express = require('express');
const router = express.Router();
const fundsController = require('../controllers/fundsController');

router.get('/', fundsController.getFunds);
router.get('/:id', fundsController.getFundById);
router.post('/', fundsController.createFund);
router.put('/:id', fundsController.updateFund);

module.exports = router;
