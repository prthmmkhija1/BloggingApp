const { Schema, model } = require("mongoose");

const blogSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    body: {
        type: String, 
        required: true,
    },
    coverImageURL: {
        type: String,
    },
    createdBy: {
        //mongo ID: built-in type
        type: Schema.Types.ObjectId,
        ref: "user", //model name, createdBy automatically now points to user
    },
}, { timestamps: true} );

const Blog = model("blog", blogSchema);

module.exports = Blog;