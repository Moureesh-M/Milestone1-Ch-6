const express = require('express')
const router = express.Router()
const confessionsController = require('../controllers/confessionsController')

// Route definitions delegate to controllers only; no business logic belongs here.

router.post('/', confessionsController.createConfession)
router.get('/', confessionsController.getAllConfessions)
router.get('/category/:category', confessionsController.getConfessionsByCategory)
router.get('/:id', confessionsController.getConfessionById)
router.delete('/:id', confessionsController.deleteConfession)

module.exports = router
