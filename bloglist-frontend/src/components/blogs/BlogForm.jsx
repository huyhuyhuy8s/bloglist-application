import React from "react";
import { useBlog } from "../../hooks/useBlog";
import { Button, TextField, Flex, Text } from "@radix-ui/themes";

const BlogForm = () => {
  const { createBlogMutation } = useBlog();

  const handleNewBlog = (event) => {
    event.preventDefault();
    const title = event.target.BlogTitle.value;
    const author = event.target.BlogAuthor.value;
    const url = event.target.BlogUrl.value;
    event.target.BlogTitle.value = "";
    event.target.BlogAuthor.value = "";
    event.target.BlogUrl.value = "";

    createBlogMutation.mutate({ title, author, url });
  };

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={handleNewBlog}>
        <Flex direction="column" gap="4">
          <label>
            <Text as="div" size="2" mb="1" weight="bold">
              Title:
            </Text>
            <TextField.Root
              placeholder="title:"
              minLength="1"
              maxLength="100%"
              variant="surface"
              data-testid="title"
              id="blog-title"
              name="BlogTitle"
            />
          </label>
          <label>
            <Text as="div" size="2" mb="1" weight="bold">
              Author:
            </Text>
            <TextField.Root
              placeholder="author:"
              variant="surface"
              data-testid="author"
              id="blog-author"
              name="BlogAuthor"
            />
          </label>
          <label>
            <Text as="div" size="2" mb="1" weight="bold">
              Url:
            </Text>
            <TextField.Root
              placeholder="url:"
              variant="surface"
              data-testid="url"
              id="blog-url"
              name="BlogUrl"
            />
          </label>
          <Button type="submit" id="submit-button">
            create
          </Button>
        </Flex>
      </form>
    </div>
  );
};

export default BlogForm;
