const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const commentController = require('../controllers/comment.controller');

router.post('/', authMiddleware.foodUserAuth, commentController.addComment);
router.get('/:foodId', commentController.getCommentsByFoodId);
router.delete('/:commentId', authMiddleware.foodUserAuth, commentController.deleteComment);

module.exports = router;
