const Blog = require("../models/Blog");
const auth = require("../auth");

module.exports.addBlog = (req, res) => {
    const { title, content } = req.body;

    return new Blog({
        title,
        content,
        author: {
            username: req.user.username,
            email: req.user.email
        },
    }).save()
    .then((result) => res.status(201).send(result))
    .catch((err) => auth.errorHandler(err, req, res));
};

module.exports.updateBlog = (req, res) => {
    let updatedBlog = {
        title: req.body.title,
        content: req.body.content
    };
    return Blog.findByIdAndUpdate(req.params.id, updatedBlog)
        .then((blog) => {
            if (blog) {
                return res.status(200).send({
                    message: "Blog updated successfully",
                    updatedBlog: blog,
                });
            } else {
                return res.status(404).send({ error: "Blog not found" });
            }
        })
        .catch((error) => auth.errorHandler(error, req, res));
}

module.exports.deleteBlog = (req, res) => {
    return Blog.findByIdAndDelete(req.params.id)
        .then((blog) => {
            if (blog) {
                return res.status(200).send({
                    message: "Blog deleted successfully",
                });
            } else {
                return res.status(404).send({ error: "Blog not found" });
            }
        })
        .catch((error) => auth.errorHandler(error, req, res));
}

module.exports.getBlogs = (req, res) => {
    Blog.find()
        .then((blogs) => res.status(200).send(blogs))
        .catch((err) => auth.errorHandler(err, req, res));
};

module.exports.getBlog = (req, res) => {
    Blog.findById(req.params.id)
        .then((blog) => res.status(200).send(blog))
        .catch((err) => auth.errorHandler(err, req, res));
};

module.exports.addComment = (req, res) => {
    let newComment = {
        userId: req.user.id,
        username: req.user.username,
        comment: req.body.comment
    };

    return Blog.findByIdAndUpdate(req.params.id, {
        $push: { comments: newComment }
    }, {
        new: true
    })
    .then((updatedBlog) => {
        if (!updatedBlog) {
            return res.status(404).send({ error: "Blog not found" });
        }
        return res.status(201).send({
            message: "Comment added successfully",
            updatedBlog: updatedBlog
        });
    })
    .catch((err) => auth.errorHandler(err, req, res));
};

module.exports.getComments = (req, res) => {
    Blog.findById(req.params.id)
    .select("comments -_id")
    .then((comment) => {
        if (!comment) {
            return res.status(404).send({ error: "Blog not found" });
        }
        return res.status(200).send({
            comments: comment.comments
        })
    })
    .catch((err) => auth.errorHandler(err, req, res));
}
