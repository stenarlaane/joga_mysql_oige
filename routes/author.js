const express = require('express')
const router = express.Router()

const authorController = require('../controllers/author')

// only define part after /author (because in index.js we mount it on /author)
router.get('/:author_id', authorController.getAuthorArticles)

module.exports = router
