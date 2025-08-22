import { createContext, useReducer } from "react";
import { useNotification } from "../hooks/useNotification";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import blogServices from "../services/blogs";
import commentService from "../services/comment";

const BlogContext = createContext();

const blogReducer = (state, action) => {
  switch (action.type) {
    case "SET_BLOGS":
      return action.payload;
    case "ADD_BLOG":
      return [...state, action.payload];
    case "UPDATE_BLOG":
      return state.map((blog) =>
        blog.id === action.payload.id ? action.payload : blog,
      );
    case "DELETE_BLOG":
      return state.filter((blog) => blog.id !== action.payload);
    default:
      return state;
  }
};

export const BlogContextProvider = ({ children }) => {
  const [, dispatch] = useReducer(blogReducer, []);
  const { setNotification } = useNotification();
  const queryClient = useQueryClient();

  const {
    data: blogs = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["blogs"],
    queryFn: blogServices.getAll,
  });

  const addCommentMutation = useMutation({
    mutationFn: ({ id, comment }) => commentService.addComment(id, comment),
    onSuccess: (newComment, { blogId }) => {
      const newBlogs = blogs.map((blog) => {
        if (blog.id === blogId)
          return { ...blog, comments: [...blog, newComment] };
        return blog;
      });
      dispatch({ type: "SET_BLOGS", payload: newBlogs });
      queryClient.invalidateQueries(["blogs"]);
      setNotification("Comment added successfully", "success");
    },
    onError: (error) => {
      setNotification(
        `Error adding comment: ${error.response?.data?.error || error.message}`,
        "error",
      );
    },
  });

  const createBlogMutation = useMutation({
    mutationFn: blogServices.create,
    onSuccess: (newBlog) => {
      dispatch({ type: "ADD_BLOG", payload: newBlog });
      queryClient.invalidateQueries(["blogs"]);
      setNotification(
        `A new blog "${newBlog.title}" by ${newBlog.author} added`,
        "success",
      );
    },
    onError: (error) => {
      setNotification(
        `Error creating blog: ${error.response?.data?.error || error.message}`,
        "error",
      );
    },
  });

  const updateBlogMutation = useMutation({
    mutationFn: blogServices.update,
    onSuccess: (updatedBlog) => {
      dispatch({ type: "UPDATE_BLOG", payload: updatedBlog });
      queryClient.invalidateQueries(["blogs"]);
      setNotification(`updated a blog`, "success");
    },
    onError: (error) => {
      setNotification(
        `Error creating blog: ${error.response?.data?.error || error.message}`,
        "error",
      );
    },
  });

  const deleteBlogMutation = useMutation({
    mutationFn: blogServices.remove,
    onSuccess: (id) => {
      dispatch({ type: "DELETE_BLOG", payload: id });
      queryClient.invalidateQueries(["blogs"]);
      setNotification("removed a blog", "success");
    },
    onError: (error) => {
      setNotification(
        `Error creating blog: ${error.response?.data?.error || error.message}`,
        "error",
      );
    },
  });

  const value = {
    blogs,
    isLoading,
    isError,
    createBlogMutation,
    updateBlogMutation,
    deleteBlogMutation,
    addCommentMutation,
  };

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
};

export default BlogContext;
