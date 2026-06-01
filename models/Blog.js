const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is Required"],
    },
    content: {
        type: String,
        required: [true, "Content is Required"],
    },
    author: {
        username: String,
        email: String,
    },
    comments: {
        type: Array,
        default: [],
    },
});

module.exports = mongoose.model("Blog", blogSchema);
