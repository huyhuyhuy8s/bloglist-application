const mongoose = require("mongoose");

const commentSchema = mongoose.Schema({
  message: {
    type: String,
    required: true,
    minlength: 1,
    maxlength: 500
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

const blogSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  comments: [commentSchema],
  title: String,
  author: String,
  url: String,
  likes: Number,
});

blogSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;

    if (returnedObject.comments) {
      returnedObject.comments = returnedObject.comments.map(comment => ({
        ...comment,
        id: comment._id.toString(),
        _id: undefined,
        __v: undefined,
      }))
    }
  },

});

module.exports = mongoose.model("Blog", blogSchema);
