const Comment = require('../models/comment.model');

async function addComment(req, res, next) {
    try {
        const { text, foodId } = req.body;
        const user = req.user;

        if (!text || !foodId) {
            return res.status(400).json({ message: "Text and foodId are required" });
        }

        const comment = await Comment.create({
            text,
            user: user._id,
            foodItem: foodId
        });

        // Populate user for return
        await comment.populate('user', 'username');

        res.status(201).json({ message: "Comment added", comment });
    } catch (error) {
        next(error);
    }
}

async function getCommentsByFoodId(req, res, next) {
    try {
        const { foodId } = req.params;
        const comments = await Comment.find({ foodItem: foodId })
            .populate('user', 'username')
            .sort({ createdAt: -1 });

        res.status(200).json({ comments });
    } catch (error) {
        next(error);
    }
}

async function deleteComment(req, res, next) {
    try {
        const { commentId } = req.params;
        const user = req.user;

        const comment = await Comment.findById(commentId);
        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        if (comment.user.toString() !== user._id.toString()) {
            return res.status(403).json({ message: "Unauthorized to delete this comment" });
        }

        await Comment.deleteOne({ _id: commentId });
        res.status(200).json({ message: "Comment deleted" });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    addComment,
    getCommentsByFoodId,
    deleteComment
};
