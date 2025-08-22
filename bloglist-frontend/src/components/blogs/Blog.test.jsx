import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Blog from "./Blog";

test("renders content that only displaying blog's title and blog's author, while hiding it's url and likes", () => {
  const blog = {
    title: "Journey to the South",
    author: "Arthur Camavor",
    likes: 1234,
    url: "https://books.google.com/author/arthur_camavor/journey_to_the_south",
  };

  render(<Blog blog={blog} />);

  const element = screen.getByText("Journey to the South Arthur Camavor");
  expect(element).toBeDefined();

  const urlElement = screen.queryByText(blog.url);
  expect(urlElement).toBeNull();

  const likesElement = screen.queryByText(`likes ${blog.likes}`);
  expect(likesElement).toBeNull();
});

test("blog's url and number of likes are shown when the button controlling in shown details has been clicked", async () => {
  const blog = {
    title: "Journey to the South",
    author: "Arthur Camavor",
    likes: 1234,
    url: "https://books.google.com/author/arthur_camavor/journey_to_the_south",
  };

  render(<Blog blog={blog} />);

  const user = userEvent.setup();
  const button = screen.getByText("view");
  await user.click(button);

  const urlElement = screen.queryByText(blog.url);
  expect(urlElement).toBeDefined();

  const likesElement = screen.queryByText(`likes ${blog.likes}`);
  expect(likesElement).toBeDefined();
});

test("if the like button is clicked twice, the event handler the component received as props is called twice", async () => {
  const blog = {
    title: "Journey to the South",
    author: "Arthur Camavor",
    likes: 1234,
    url: "https://books.google.com/author/arthur_camavor/journey_to_the_south",
  };

  const mockHandler = vi.fn();

  const { container } = render(<Blog blog={blog} updateBlog={mockHandler} />);

  const user = userEvent.setup();
  const viewButton = screen.getByText("view");
  await user.click(viewButton);

  const likeButton = container.querySelector(".like-button");
  await user.click(likeButton);
  await user.click(likeButton);

  expect(mockHandler.mock.calls).toHaveLength(2);
});
