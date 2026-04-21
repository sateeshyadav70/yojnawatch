const express = require('express');
const router = express.Router();
const workPhotosController = require('../controllers/workPhotosController');

router.get('/', workPhotosController.getWorkPhotos);

module.exports = router;
