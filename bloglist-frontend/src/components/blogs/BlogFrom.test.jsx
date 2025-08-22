import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BlogForm from "./BlogForm";

test("form calls the event handler it received as props with the right details when a new blog is created", async () => {
  const user = userEvent.setup();
  const mockHandler = vi.fn();

  const { container } = render(
    <BlogForm titleLabel="new form" createBlog={mockHandler} />,
  );

  const submitButton = container.querySelector("#submit-button");
  const blogTitle = container.querySelector("#blog-title");
  const blogAuthor = container.querySelector("#blog-author");
  const blogUrl = container.querySelector("#blog-url");

  await user.type(blogTitle, "Journey to the South");
  await user.type(blogAuthor, "Arthur Camavor");
  await user.type(
    blogUrl,
    "https://books.google.com/author/arthur_camavor/journey_to_the_south",
  );
  await user.click(submitButton);

  expect(mockHandler.mock.calls).toHaveLength(1);
  expect(mockHandler.mock.calls[0][0]).toEqual({
    title: "Journey to the South",
    author: "Arthur Camavor",
    url: "https://books.google.com/author/arthur_camavor/journey_to_the_south",
  });
});
