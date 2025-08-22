import React from "react";
import BlogListElement from "./BlogListElement";
import { useBlog } from "../../hooks/useBlog";
import Togglable from "../utils/Togglable";
import BlogForm from "../blogs/BlogForm";
import FailSafe from "../utils/FailSafe";
import { Flex, Table, Skeleton } from "@radix-ui/themes";

const BlogList = () => {
  const { blogs, isLoading, isError } = useBlog();

  return (
    <Flex direction="column" gap="4">
      <Togglable titleLabel="create new">
        <BlogForm />
      </Togglable>

      {!isLoading && !isError ? (
        <>
          <FailSafe isLoading={isLoading} isError={isError} />
          <Table.Root>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeaderCell>Title</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Author</Table.ColumnHeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {blogs.map((blog) => (
                <BlogListElement key={blog.id} blog={blog} />
              ))}
            </Table.Body>
          </Table.Root>
        </>
      ) : (
        <Skeleton width="200px" height="20px" />
      )}
    </Flex>
  );
};

export default BlogList;
