const express = require('express');
const router = express.Router();
const cropController = require('../controllers/cropController');

router.post('/add', cropController.addCrop);
router.get('/list', cropController.listCrops);
router.get('/search', cropController.searchCrops);

module.exports = router;