import React from "react";
import { useParams } from "react-router-dom";
import CommentForm from "./CommentForm";
import { useBlog } from "../../hooks/useBlog";

const CommentList = () => {
  const { id } = useParams();
  const { blogs } = useBlog();

  const blog = blogs.find((blog) => blog.id === id);
  const comments = blog.comments;

  return (
    <div>
      <h3>comments</h3>
      <CommentForm />
      <ul>
        {comments.map((comment, index) => (
          <li key={index}>{comment.message}</li>
        ))}
      </ul>
    </div>
  );
};

export default CommentList;
