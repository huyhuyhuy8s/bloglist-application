import React from "react";
import { useParams } from "react-router-dom";
import { useBlog } from "../../hooks/useBlog";
import FailSafe from "../utils/FailSafe";
import CommentList from "../comments/CommentList";
import { Button, Flex } from "@radix-ui/themes";

const Blog = () => {
  const { id } = useParams();
  const { blogs, isLoading, isError, updateBlogMutation } = useBlog();

  const blog = blogs.find((blog) => blog.id === id);

  const likeBlog = () => {
    updateBlogMutation.mutate({ ...blog, likes: blog.likes + 1 });
  };

  return (
    <Flex direction="column" gap="4">
      {!blog ? (
        <FailSafe isLoading={isLoading} isError={isError} />
      ) : (
        <div>
          <h2>{blog.title}</h2>
          <a href={blog.url}>{blog.url}</a>
          <Flex gap="4" pt="4" align="center">
            {blog.likes} likes{" "}
            <Button variant="soft" onClick={likeBlog}>
              like
            </Button>
          </Flex>
          <p>added by {blog.author}</p>
          <CommentList />
        </div>
      )}
    </Flex>
  );
};

export default Blog;
