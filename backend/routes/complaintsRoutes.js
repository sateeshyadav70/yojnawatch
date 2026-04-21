const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const complaintsController = require('../controllers/complaintsController');

// simple multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

router.post('/', upload.array('photos', 5), complaintsController.createComplaint);
router.get('/:id', complaintsController.getComplaintById);

module.exports = router;
