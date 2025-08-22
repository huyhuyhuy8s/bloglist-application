const blogsRouter = require("express").Router();
const Blog = require("../models/blog");
const { userExtractor } = require("../utils/middleware");

blogsRouter.get("/", async (request, response) => {
  const blogs = await Blog.find({}).populate("user", { username: 1, name: 1 }).populate('comments.user', { username: 1, name: 1 });
  response.json(blogs);
});

blogsRouter.post("/", userExtractor, async (request, response) => {
  const { user } = request;

  const { title, author, url, likes } = request.body;

  if (!title || !url) {
    return response.status(400).json({ error: "title or url is missing" });
  }

  const blog = new Blog({
    title,
    author,
    url,
    likes: likes ?? 0,
    user: user,
  });

  const savedBlog = await blog.save();

  user.blogs = user.blogs.concat(savedBlog._id);
  await user.save({ validateModifiedOnly: true });

  response.status(201).json(savedBlog);
});

blogsRouter.delete("/:id", userExtractor, async (request, response) => {
  const { user } = request;
  const blog = await Blog.findById(request.params.id);

  if (!blog.user || !blog.user.equals(user.id))
    return response.status(401).json({ error: "unauthorized access" });

  await Blog.findByIdAndDelete(request.params.id);
  response.status(204).end();
});

blogsRouter.put("/:id", async (request, response) => {
  const { title, author, url, likes } = request.body;
  const blog = {
    title: title,
    author: author,
    url: url,
    likes: likes,
  };

  const updatedBlog = await Blog.findByIdAndUpdate(request.params.id, blog, {
    new: true,
  });
  response.json(updatedBlog);
});

blogsRouter.post('/:id/comments', userExtractor, async (request, response) => {
  const { user } = request
  const { message } = request.body
  const blogId = request.params.id

  if (!message || message.trim().length === 0)
    return response.status(400).json({ error: 'message is required' })

  const blog = await Blog.findById(blogId)
  if (!blog)
    return response.status(404).json({ error: 'blog not found' })

  const newComment = {
    message: message.trim(),
    user: user.id,
    createdAt: new Date()
  }

  blog.comments.push(newComment)
  const savedBlog = await blog.save()
  await savedBlog.populate('comments.user', { username: 1, name: 1 })

  const addedComment = savedBlog.comments[savedBlog.comments.length - 1]
  response.status(201).json(addedComment)
})

module.exports = blogsRouter;
